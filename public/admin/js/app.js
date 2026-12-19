/* Shell: login ↔ panel, hash routing, theme, language, 60s auto-refresh. */
import { h, mount, fmtTime, fmtNum, statusOf, planOf, DAY } from './utils.js';
import { icon } from './icons.js';
import { LANGS, LANG_LABEL, t, getLang, setLang as setLangStore, dirOf } from './i18n.js';
import * as api from './api.js';
import { toast } from './ui.js';
import * as loginView from './views/login.js';
import * as overviewView from './views/overview.js';
import * as licensesView from './views/licenses.js';
import * as auditView from './views/audit.js';
import * as settingsView from './views/settings.js';

const THEME_KEY = 'esmairo_hub_admin_theme';
const AUTO_KEY = 'esmairo_hub_admin_auto';
const PAGES = ['overview', 'licenses', 'audit', 'settings'];
const VIEWS = { overview: overviewView, licenses: licensesView, audit: auditView, settings: settingsView };

export const state = {
  page: 'overview',
  theme: 'dark',
  lang: getLang(),
  auto: false,
  loading: false,
  lastSync: 0,
  data: null,
  filters: { status: 'all', plan: 'all', sort: 'activity', q: '', view: 'users' },
  installPrompt: null,
  debug: {},
  cfg: {},
};

let current = null;
let rootEl = null;
let workspaceEl = null;
let headingEl = null;
let subtitleEl = null;
let pillEl = null;
let autoBtn = null;
let refreshBtn = null;
let langSelect = null;
let themeBtn = null;
let shellEl = null;
let timer = null;

/* ---------------- theme ---------------- */
export function applyTheme(theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  state.theme = next;
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem(THEME_KEY, next); } catch {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'dark' ? '#070d19' : '#f1f5fb');
  if (themeBtn) mount(themeBtn, icon(next === 'dark' ? 'moon' : 'sun', 'icon-sm'));
}

export function toggleTheme() {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark');
}

/* ---------------- language ---------------- */
export function applyLang(lang) {
  state.lang = setLangStore(lang);
  document.documentElement.dir = dirOf(state.lang);
  document.documentElement.dataset.lang = state.lang;
  renderShellChrome();
  renderPage();
}

export function setAuto(on) {
  state.auto = !!on;
  try { localStorage.setItem(AUTO_KEY, state.auto ? '1' : '0'); } catch {}
  schedule();
  renderShellChrome();
}

/* ---------------- routing ---------------- */
export function navigate(page, filters) {
  if (!PAGES.includes(page)) page = 'overview';
  if (filters) Object.assign(state.filters, filters);
  state.page = page;
  if (location.hash.slice(1) !== page) history.replaceState(null, '', '#' + page);
  closeNav();
  renderPage();
}

function readHash() {
  const p = location.hash.replace(/^#/, '').split('?')[0];
  return PAGES.includes(p) ? p : 'overview';
}

/* ---------------- data ---------------- */
export function derive(data) {
  const now = Date.now();
  const codes = data.codes || [];
  const orders = data.orders || [];
  const licenses = (data.users || []).map((u) => {
    const own = codes.filter((c) => c.used && String(c.used.by).toLowerCase() === String(u.name).toLowerCase());
    const planDays = own.length ? own[0].days : 0;
    const lastCode = own.reduce((a, c) => Math.max(a, c.used.at || 0), 0);
    const lastOrder = orders.filter((o) => String(o.u).toLowerCase() === String(u.name).toLowerCase()).reduce((a, o) => Math.max(a, o.paidAt || o.created || 0), 0);
    const status = u.tr && !u.paid && !(u.exp > now) ? 'trial' : statusOf(u.exp);
    return {
      name: u.name,
      exp: u.exp,
      created: u.created,
      tr: u.tr,
      paid: u.paid,
      codes: own,
      key: own.length ? own[0].code : '',
      planDays,
      plan: planOf(planDays || (u.exp > now ? Math.round((u.exp - now) / DAY) : 0)),
      status,
      days: u.exp > now ? Math.ceil((u.exp - now) / DAY) : 0,
      lastActivity: Math.max(lastCode, lastOrder, u.created || 0),
    };
  });

  const events = [];
  for (const o of orders) {
    events.push({
      at: o.created, action: 'order_created', target: o.u, ok: true, key: o.id,
      detail: `${o.months} × ${o.days}d`,
    });
    if (o.st === 'paid') events.push({ at: o.paidAt || o.created, action: 'order_paid', target: o.u, ok: true, key: o.tx || o.id, detail: `${(o.amount / 1e6).toFixed(3)} USDT` });
  }
  for (const c of codes) {
    events.push({ at: c.created, action: 'code_created', target: c.code, ok: true, key: c.code, detail: `${c.days}d` });
    if (c.used) events.push({ at: c.used.at, action: 'code_redeemed', target: c.used.by, ok: true, key: c.code, detail: c.code });
  }
  events.sort((a, b) => b.at - a.at);

  return { users: data.users || [], codes, orders, licenses, events };
}

export async function refresh(silent) {
  if (state.loading) return false;
  state.loading = true;
  if (!silent && current && current.loading) current.loading();
  try {
    const snap = await api.snapshot();
    if (!snap) {
      state.loading = false;
      if (!silent) toast(t('invalidKey'), 'bad');
      signOut(false);
      return false;
    }
    state.data = derive(snap);
    state.lastSync = Date.now();
    state.loading = false;
    renderShellChrome();
    if (current && current.update) current.update();
    else renderPage();
    return true;
  } catch (e) {
    state.loading = false;
    if (e && e.name === 'RateError') toast(t('rateLimited'), 'warn');
    else if (!silent) toast(t('loadFail'), 'bad');
    if (current && current.update) current.update();
    return false;
  } finally {
    state.loading = false;
  }
}

function schedule() {
  clearInterval(timer);
  timer = setInterval(() => {
    if (!state.auto) return;
    if (document.hidden) return;
    if (!api.getKey()) return;
    refresh(true);
  }, 60000);
  const clock = setInterval(() => {
    if (!shellEl) return;
    if (headingEl && subtitleEl) {
      const tEl = subtitleEl.querySelector('[data-ts]');
      if (tEl) tEl.textContent = `${t('lastUpdate')}: ${fmtTime(state.lastSync)}`;
    }
    if (pillEl) {
      const v = pillEl.querySelector('[data-ts]');
      if (v) v.textContent = state.lastSync ? fmtTime(state.lastSync) : '—';
    }
  }, 30000);
  timer2 = clock;
}
let timer2 = null;

/* ---------------- shell chrome ---------------- */
function titleFor(page) {
  return t('page' + page.charAt(0).toUpperCase() + page.slice(1));
}
function subFor(page) {
  return t('sub' + page.charAt(0).toUpperCase() + page.slice(1));
}

export function renderShellChrome() {
  if (!shellEl) return;
  document.title = t('brandSubtitle');
  const brand = state.cfg && (state.cfg.brand || state.cfg.brandEn) ? state.cfg.brand || state.cfg.brandEn : 'SENParty';
  document.title = `${brand} · ${t('brandSubtitle')}`;

  const brandTitle = shellEl.querySelector('.sidebar-brand-title');
  if (brandTitle) brandTitle.textContent = brand;
  const brandSub = shellEl.querySelector('.sidebar-brand-sub');
  if (brandSub) brandSub.textContent = t('brandSubtitle');

  shellEl.querySelectorAll('.nav-item').forEach((b) => {
    b.classList.toggle('active', b.dataset.page === state.page);
    const label = b.querySelector('span');
    if (label) label.textContent = t('nav' + b.dataset.page.charAt(0).toUpperCase() + b.dataset.page.slice(1));
  });

  if (headingEl) headingEl.textContent = `${titleFor(state.page)} — ${brand}`;
  if (subtitleEl) {
    mount(subtitleEl,
      h('span', {}, subFor(state.page)),
      h('span', { 'aria-hidden': 'true' }, '·'),
      h('span', { class: 'tabular', 'data-ts': '1' }, `${t('lastUpdate')}: ${fmtTime(state.lastSync)}`),
    );
  }
  if (pillEl) {
    mount(pillEl,
      h('strong', {}, t('sessionPill')),
      h('span', { class: 'tabular', 'data-ts': '1' }, state.lastSync ? fmtTime(state.lastSync) : '—'),
    );
  }
  if (autoBtn) {
    autoBtn.className = `btn btn-sm hide-sm ${state.auto ? 'btn-primary' : 'btn-ghost'}`;
    autoBtn.setAttribute('aria-pressed', state.auto ? 'true' : 'false');
    mount(autoBtn, icon('clock', 'icon-sm'), h('span', {}, '60s'));
  }
  if (refreshBtn) {
    refreshBtn.disabled = state.loading;
    mount(refreshBtn, icon('refresh', 'icon-sm'), h('span', {}, t('refresh')));
  }
  if (langSelect) {
    mount(langSelect, LANGS.map((l) => h('option', { value: l, selected: l === state.lang }, LANG_LABEL[l])));
    langSelect.value = state.lang;
  }
  if (themeBtn) {
    themeBtn.setAttribute('title', t('theme'));
    themeBtn.setAttribute('aria-label', t('theme'));
    mount(themeBtn, icon(state.theme === 'dark' ? 'moon' : 'sun', 'icon-sm'));
  }
  const closeLabel = shellEl.querySelector('.sidebar-close');
  if (closeLabel) closeLabel.setAttribute('aria-label', t('close'));
  const foot = shellEl.querySelector('.app-footer span');
  if (foot) foot.textContent = t('footerNote');
}

function openNav() { shellEl && shellEl.classList.add('nav-open'); }
function closeNav() { shellEl && shellEl.classList.remove('nav-open'); }

/* ---------------- render page ---------------- */
function renderPage() {
  if (!workspaceEl) return;
  if (current && current.destroy) current.destroy();
  const view = (VIEWS[state.page] || VIEWS.overview).create(ctx());
  current = view;
  mount(workspaceEl, view.el);
  renderShellChrome();
}

export function ctx() {
  return {
    state,
    navigate,
    refresh,
    applyLang,
    applyTheme,
    setAuto,
    data: () => state.data,
    chrome: renderShellChrome,
    signOut,
  };
}

/* ---------------- auth ---------------- */
export function signOut(notify = true) {
  api.clearKey();
  state.data = null;
  shellEl = null;
  workspaceEl = null;
  headingEl = subtitleEl = pillEl = autoBtn = refreshBtn = langSelect = themeBtn = null;
  if (timer) clearInterval(timer);
  if (timer2) clearInterval(timer2);
  mount(rootEl, loginView.create(ctx(), (key) => startSession(key)));
  if (notify) toast(t('logout'), 'info', 1800);
}

async function startSession(key) {
  api.setKey(key);
  const snap = await api.snapshot();
  if (!snap) {
    api.clearKey();
    return false;
  }
  const cfg = await api.getConfig();
  state.cfg = cfg && typeof cfg === 'object' ? cfg : {};
  state.data = derive(snap);
  state.lastSync = Date.now();
  state.page = readHash();
  buildShell();
  schedule();
  return true;
}

/* ---------------- shell ---------------- */
function buildShell() {
  const navIcon = { overview: 'dashboard', licenses: 'key', audit: 'history', settings: 'settings' };

  const nav = h('nav', { class: 'sidebar-nav' }, PAGES.map((p) => h('button', {
    type: 'button', class: 'nav-item' + (p === state.page ? ' active' : ''), 'data-page': p,
    onClick: () => navigate(p),
  }, icon(navIcon[p], 'icon-sm'), h('span', {}, t('nav' + p.charAt(0).toUpperCase() + p.slice(1))))));

  pillEl = h('div', { class: 'session-pill' });

  const sidebar = h('aside', { class: 'sidebar', 'aria-label': 'SENParty' },
    h('div', { class: 'sidebar-brand' },
      h('img', { src: '/admin/assets/logo.png', class: 'brand-logo-sm', alt: 'SENParty' }),
      h('div', { class: 'sidebar-brand-text' },
        h('div', { class: 'sidebar-brand-title' }, 'SENParty'),
        h('div', { class: 'sidebar-brand-sub' }, t('brandSubtitle'))),
      h('button', { type: 'button', class: 'btn btn-ghost btn-icon btn-sm sidebar-close', 'aria-label': t('close'), onClick: closeNav }, icon('close', 'icon-sm')),
    ),
    nav,
    h('div', { class: 'sidebar-footer' }, pillEl,
      h('button', { type: 'button', class: 'btn btn-danger btn-sm btn-block', onClick: () => signOut() }, icon('logout', 'icon-sm'), h('span', {}, t('logout')))),
  );

  const backdrop = h('div', { class: 'sidebar-backdrop', onClick: closeNav });

  headingEl = h('h1', {}, '');
  subtitleEl = h('div', { class: 'subtitle' });

  autoBtn = h('button', { type: 'button', class: 'btn btn-sm hide-sm btn-ghost', 'aria-pressed': 'false', onClick: () => setAuto(!state.auto) });
  refreshBtn = h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onClick: () => refresh(false) });
  langSelect = h('select', {
    class: 'select lang-select', 'aria-label': t('langSwitch'),
    onChange: (e) => applyLang(e.target.value),
  });
  themeBtn = h('button', { type: 'button', class: 'btn btn-ghost btn-icon btn-sm', onClick: toggleTheme });

  const topbar = h('header', { class: 'topbar' },
    h('div', { class: 'topbar-start' },
      h('button', { type: 'button', class: 'btn btn-ghost btn-icon btn-sm menu-btn', 'aria-label': 'menu', onClick: openNav }, icon('menu', 'icon-sm')),
      h('div', { class: 'page-heading' }, headingEl, subtitleEl)),
    h('div', { class: 'topbar-end' }, autoBtn, refreshBtn, langSelect, themeBtn),
  );

  workspaceEl = h('main', { class: 'workspace' });
  const footer = h('footer', { class: 'app-footer' },
    h('span', {}, t('footerNote')),
    h('bdi', { class: 'mono', dir: 'ltr' }, 'SENParty'));

  shellEl = h('div', { class: 'app-shell' },
    sidebar, backdrop,
    h('div', { class: 'main-col' }, topbar, workspaceEl, footer),
  );

  mount(rootEl, shellEl);
  renderShellChrome();
  renderPage();
}

/* ---------------- boot ---------------- */
function boot() {
  rootEl = document.getElementById('root');

  let theme = 'dark';
  try { theme = localStorage.getItem(THEME_KEY) || 'dark'; } catch {}
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.dir = dirOf(state.lang);
  document.documentElement.lang = state.lang;
  try { state.auto = localStorage.getItem(AUTO_KEY) === '1'; } catch {}

  window.addEventListener('hashchange', () => {
    const p = readHash();
    if (p !== state.page) navigate(p);
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const typing = /INPUT|TEXTAREA|SELECT/.test(tag);
    if (e.key === '/' && !typing && workspaceEl) {
      const box = workspaceEl.querySelector('input[type="search"], input.input');
      if (box) { e.preventDefault(); box.focus(); }
    }
    if (e.key === 'Escape') closeNav();
  });

  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.installPrompt = e;
    document.dispatchEvent(new CustomEvent('esmairo:installable'));
  });

  const key = api.getKey();
  if (key) startSession(key).then((ok) => { if (!ok) signOut(false); });
  else mount(rootEl, loginView.create(ctx(), (k) => startSession(k)));
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
