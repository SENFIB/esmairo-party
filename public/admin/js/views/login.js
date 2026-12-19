/* Login screen: server status, admin key + eye, error alert, 429 countdown. */
import { h, mount } from '../utils.js';
import { icon } from '../icons.js';
import { LANGS, LANG_LABEL, t } from '../i18n.js';
import { RateError } from '../api.js';
import * as api from '../api.js';

export function create(ctx, onSubmit) {
  const langSelect = h('select', {
    class: 'select lang-select', 'aria-label': t('langSwitch'),
    onChange: (e) => ctx.applyLang(e.target.value),
  }, LANGS.map((l) => h('option', { value: l, selected: l === ctx.state.lang }, LANG_LABEL[l])));

  const themeBtn = h('button', {
    type: 'button', class: 'btn btn-ghost btn-icon btn-sm', title: t('theme'), 'aria-label': t('theme'),
    onClick: () => {
      ctx.applyTheme(ctx.state.theme === 'dark' ? 'light' : 'dark');
      mount(themeBtn, icon(ctx.state.theme === 'dark' ? 'moon' : 'sun', 'icon-sm'));
    },
  }, icon(ctx.state.theme === 'dark' ? 'moon' : 'sun', 'icon-sm'));

  const dot = h('span', { class: 'dot' });
  const dotText = h('span', {}, t('serverChecking'));
  const statusRow = h('div', { style: { display: 'flex', alignItems: 'center', gap: '9px', minWidth: '0' } }, dot, dotText);
  const statusRefresh = h('button', {
    type: 'button', class: 'btn btn-ghost btn-icon btn-sm', 'aria-label': t('refresh'), title: t('refresh'),
    onClick: () => checkServer(),
  }, icon('refresh', 'icon-sm'));

  const alert = h('div', { class: 'alert alert-danger', role: 'alert', style: { display: 'none' } });
  const setAlert = (msg) => {
    if (!msg) { alert.style.display = 'none'; alert.textContent = ''; return; }
    mount(alert, icon('alertTriangle', 'icon-sm'), h('span', {}, msg));
    alert.style.display = '';
  };

  const input = h('input', {
    id: 'admin-key-input', type: 'password', class: 'input mono',
    placeholder: t('keyPh'), autocomplete: 'current-password', dir: 'ltr',
  });
  const eyeBtn = h('button', { type: 'button', class: 'input-action', 'aria-label': t('theme') }, icon('eye', 'icon-sm'));
  eyeBtn.addEventListener('click', () => {
    const locked = input.type === 'password';
    input.type = locked ? 'text' : 'password';
    mount(eyeBtn, icon(locked ? 'eyeOff' : 'eye', 'icon-sm'));
  });

  const submit = h('button', { type: 'submit', class: 'btn btn-primary btn-block' }, icon('lock', 'icon-sm'), h('span', {}, t('loginButton')));

  const form = h('form', { class: 'login-form', novalidate: true, onSubmit: (e) => { e.preventDefault(); go(); } },
    h('div', { class: 'field' },
      h('label', { for: 'admin-key-input' }, t('keyLabel')),
      h('div', { class: 'input-group' }, input, eyeBtn)),
    submit,
  );

  const brandName = h('h1', {}, 'SENParty');

  const card = h('main', { class: 'login-card' },
    h('div', { class: 'login-brand' },
      h('img', { src: '/admin/assets/logo.png', class: 'brand-logo', alt: 'SENParty' }),
      h('div', {}, brandName, h('p', {}, t('loginSub')))),
    h('div', { class: 'login-status' }, statusRow, statusRefresh),
    h('div', {},
      h('h2', { style: { margin: '0', fontSize: '16px', fontWeight: '700' } }, t('loginHeading')),
      h('p', { style: { margin: '4px 0 0', fontSize: '13px', color: 'var(--muted)' } }, t('loginHeadingSub'))),
    alert,
    form,
    h('div', { class: 'login-footer-note' }, icon('shield', 'icon-sm'), h('span', {}, t('loginNote'))),
  );

  const shell = h('div', { class: 'login-shell' },
    h('div', { class: 'login-topbar' }, langSelect, themeBtn),
    h('div', { class: 'login-center' }, card),
  );

  let busy = false;
  let lockTimer = null;

  function setDot(stateName) {
    dot.className = 'dot' + (stateName === 'ok' ? ' ok' : stateName === 'bad' ? ' bad' : stateName === 'warn' ? ' warn' : '');
    dotText.textContent = stateName === 'ok' ? t('workerOnline') : stateName === 'bad' ? t('workerOffline') : stateName === 'warn' ? t('workerMaintenance') : t('serverChecking');
  }

  async function checkServer() {
    setDot('checking');
    const ok = await api.ping();
    setDot(ok ? 'ok' : 'bad');
  }

  async function go() {
    if (busy) return;
    const key = input.value.trim();
    if (!key) { input.focus(); return; }
    busy = true;
    submit.disabled = true;
    setAlert('');
    try {
      const ok = await onSubmit(key);
      if (!ok) {
        setAlert(t('invalidKey'));
        busy = false;
        submit.disabled = false;
        input.select();
      }
    } catch (e) {
      if (e && e.name === 'RateError') {
        setAlert(t('rateLimited'));
        countdown(e.seconds || 60);
      } else {
        setAlert(t('netErr'));
        busy = false;
        submit.disabled = false;
      }
    }
  }

  function countdown(seconds) {
    let left = seconds;
    clearInterval(lockTimer);
    const tick = () => {
      if (left <= 0) {
        clearInterval(lockTimer);
        busy = false;
        submit.disabled = false;
        setAlert('');
        return;
      }
      setAlert(t('rateLimited') + ' — ' + t('retryIn', { s: left }));
      left--;
    };
    tick();
    lockTimer = setInterval(tick, 1000);
  }

  card.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } });

  checkServer();
  api.getConfig().then((cfg) => {
    ctx.state.cfg = cfg || {};
    const name = cfg.brand || cfg.brandEn || 'SENParty';
    brandName.textContent = name;
    document.title = `${name} · ${t('brandSubtitle')}`;
  });
  setTimeout(() => input.focus(), 40);

  return shell;
}
