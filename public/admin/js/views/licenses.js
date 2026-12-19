/* Licenses: toolbar, table + mobile cards, bulk bar, pagination, create modal, drawer. */
import {
  h, mount, fmtNum, fmtDate, fmtDateTime, ltr, keyCell, planChip, statusBadge,
  copyText, maskKey, planOf,
} from '../utils.js';
import { icon } from '../icons.js';
import { t, getLang } from '../i18n.js';
import { openModal, confirmDialog, openDrawer, stateBox, toast } from '../ui.js';
import * as api from '../api.js';

const PAGE_SIZES = [25, 50, 100];
const UNL = 20000;

export function create(ctx) {
  const el = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '14px' } });

  const ui = {
    page: 1,
    size: 25,
    sel: new Set(),
    view: ctx.state.filters.view || 'users',
  };

  const P = () => ctx.state.filters;

  const planOptions = () => {
    const data = ctx.data();
    const set = new Set();
    (data ? data.licenses : []).forEach((l) => set.add(l.plan));
    if (data) data.codes.forEach((c) => set.add(planOf(c.days)));
    return Array.from(set).filter(Boolean).sort();
  };

  function filtered() {
    const data = ctx.data();
    if (!data) return [];
    const f = P();
    const q = String(f.q || '').trim().toLowerCase();

    if (ui.view === 'codes') {
      let rows = data.codes.slice();
      if (f.status !== 'all') {
        rows = rows.filter((c) => {
          if (f.status === 'free') return !c.used;
          if (f.status === 'used') return !!c.used;
          return true;
        });
      }
      if (f.plan !== 'all') rows = rows.filter((c) => planOf(c.days) === f.plan);
      if (q) rows = rows.filter((c) => String(c.code).toLowerCase().includes(q) || String(c.used && c.used.by || '').toLowerCase().includes(q));
      rows.sort((a, b) => (b.created || 0) - (a.created || 0));
      return rows;
    }

    let rows = data.licenses.slice();
    if (f.status !== 'all') rows = rows.filter((l) => l.status === f.status);
    if (f.plan !== 'all') rows = rows.filter((l) => l.plan === f.plan);
    if (q) {
      rows = rows.filter((l) =>
        String(l.name).toLowerCase().includes(q) ||
        (l.key && String(l.key).toLowerCase().includes(q)) ||
        String(l.plan).toLowerCase().includes(q) ||
        l.codes.some((c) => String(c.code).toLowerCase().includes(q)));
    }
    if (f.sort === 'days') rows.sort((a, b) => a.days - b.days);
    else if (f.sort === 'key') rows.sort((a, b) => String(a.name).localeCompare(String(b.name)));
    else rows.sort((a, b) => b.lastActivity - a.lastActivity);
    return rows;
  }

  /* ---------------- actions ---------------- */
  const afterAction = async (res, okMsg) => {
    if (res && res.err) {
      toast(t(api.errors[res.err] || 'loadFail'), 'bad');
      return false;
    }
    toast(okMsg || t('done'), 'ok');
    await ctx.refresh(true);
    return true;
  };

  async function actUser(name, action, arg) {
    if (action === 'unlimited') return afterAction(await api.api('addDays', { u: name, days: UNL }), t('done'));
    if (action === 'add') return afterAction(await api.api('addDays', { u: name, days: arg }), t('done'));
    if (action === 'exact') {
      const lic = (ctx.data().licenses || []).find((l) => l.name === name);
      const current = lic ? Math.max(0, lic.days) : 30;
      const target = Math.max(0, Math.round(arg));
      const delta = target - current;
      if (!delta) return true;
      return afterAction(await api.api('addDays', { u: name, days: delta }), t('done'));
    }
    if (action === 'suspend') return afterAction(await api.api('revoke', { u: name }), t('done'));
    if (action === 'activate') return afterAction(await api.api('addDays', { u: name, days: 30 }), t('done'));
    if (action === 'password') return afterAction(await api.api('resetPass', { u: name, p: arg }), t('done'));
    if (action === 'delete') return afterAction(await api.api('delUser', { u: name }), t('done'));
    return false;
  }

  /* ---------------- drawer ---------------- */
  function openLicenseDrawer(name) {
    const lic = (ctx.data().licenses || []).find((l) => l.name === name);
    if (!lic) return;

    const refreshDrawer = async () => {
      ref.close();
      await ctx.refresh(true);
      const still = (ctx.data().licenses || []).find((l) => l.name === name);
      if (still) openLicenseDrawer(name);
    };

    const extendInput = h('input', { class: 'input', type: 'number', min: '1', value: '30', 'aria-label': t('extendMonths') });
    const exactInput = h('input', { class: 'input', type: 'number', min: '0', value: String(Math.max(0, lic.days)), 'aria-label': t('setExact') });
    const passInput = h('input', { class: 'input mono', type: 'text', placeholder: '••••••', 'aria-label': t('changePass') });

    const body = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '16px' } },
      h('dl', { class: 'detail-kv' },
        h('dt', {}, t('holder')), h('dd', {}, lic.name),
        h('dt', {}, t('colStatus')), h('dd', {}, statusBadge(lic.status)),
        h('dt', {}, t('colPlan')), h('dd', {}, planChip(lic.planDays || lic.days)),
        h('dt', {}, t('colExpiry')), h('dd', { class: 'tabular' }, lic.exp > Date.now() ? fmtDate(lic.exp) : '—'),
        h('dt', {}, t('colDays')), h('dd', { class: 'tabular' }, lic.status === 'unlimited' ? '∞' : fmtNum(lic.days)),
        h('dt', {}, t('createdAt')), h('dd', { class: 'tabular' }, fmtDate(lic.created)),
        h('dt', {}, t('lastActivity')), h('dd', { class: 'tabular' }, fmtDateTime(lic.lastActivity)),
        h('dt', {}, t('codesOwned')), h('dd', {}, lic.codes.length
          ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: '6px' } }, lic.codes.map((c) => keyCell(c.code, () => copyText(c.code).then((ok) => toast(ok ? t('copied') : t('copyFail'), ok ? 'ok' : 'bad')))))
          : h('span', { style: { color: 'var(--muted)' } }, t('noKey'))),
      ),
      h('div', { class: 'action-section' },
        h('h3', {}, icon('plus', 'icon-sm'), t('opsTitle')),
        h('div', { class: 'inline-row' }, extendInput,
          h('button', { type: 'button', class: 'btn btn-ok btn-sm', onClick: async () => {
            await actUser(name, 'add', Math.max(1, Math.round(Number(extendInput.value) || 0)));
            refreshDrawer();
          } }, h('span', {}, t('extendMonths')))),
        h('div', { class: 'inline-row' }, exactInput,
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onClick: async () => {
            await actUser(name, 'exact', Number(exactInput.value) || 0);
            refreshDrawer();
          } }, h('span', {}, t('setExact')))),
        h('div', { class: 'inline-row' }, passInput,
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onClick: async () => {
            const p = passInput.value.trim();
            if (p.length < 6) { toast(t('shortPass'), 'warn'); return; }
            await actUser(name, 'password', p);
            refreshDrawer();
          } }, h('span', {}, t('changePass')))),
      ),
      h('div', { class: 'action-section' },
        h('h3', {}, icon('shield', 'icon-sm'), t('statusTitle')),
        h('div', { class: 'inline-row' },
          h('button', { type: 'button', class: 'btn btn-ok btn-sm', onClick: async () => { await actUser(name, 'unlimited'); refreshDrawer(); } },
            icon('infinity', 'icon-sm'), h('span', {}, t('makeUnlimited'))),
          lic.status === 'expired' || lic.status === 'trial'
            ? h('button', { type: 'button', class: 'btn btn-warn btn-sm', onClick: async () => { await actUser(name, 'activate'); refreshDrawer(); } },
                icon('checkCircle', 'icon-sm'), h('span', {}, t('activate')))
            : h('button', { type: 'button', class: 'btn btn-warn btn-sm', onClick: async () => { await actUser(name, 'suspend'); refreshDrawer(); } },
                icon('pause', 'icon-sm'), h('span', {}, t('suspend'))),
        )),
      h('div', { class: 'action-section danger-zone' },
        h('h3', {}, icon('alertTriangle', 'icon-sm'), t('deleteTitle')),
        h('p', { class: 'field-help' }, t('deleteWarn')),
        h('button', { type: 'button', class: 'btn btn-danger-solid btn-sm', onClick: async () => {
          const ok = await confirmDialog({ title: t('deleteUser'), message: t('confirmDelete', { n: name }), confirmLabel: t('deleteUser'), danger: true });
          if (!ok) return;
          const done = await actUser(name, 'delete');
          if (done) ref.close();
        } }, icon('trash', 'icon-sm'), h('span', {}, t('deleteUser')))),
    );

    const ref = openDrawer({
      title: lic.key || lic.name,
      subtitle: lic.key ? lic.name : t('drawerTitle'),
      badge: statusBadge(lic.status),
      body,
    });
  }

  function openCodeDrawer(code) {
    const c = (ctx.data().codes || []).find((x) => x.code === code);
    if (!c) return;
    const lic = c.used ? (ctx.data().licenses || []).find((l) => l.name.toLowerCase() === String(c.used.by).toLowerCase()) : null;

    const body = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '16px' } },
      h('dl', { class: 'detail-kv' },
        h('dt', {}, t('colPlan')), h('dd', {}, planChip(c.days)),
        h('dt', {}, t('colDays')), h('dd', { class: 'tabular' }, fmtNum(c.days)),
        h('dt', {}, t('colStatus')), h('dd', {}, c.used
          ? h('span', { class: 'badge badge-info' }, icon('checkCircle', 'icon-xs'), t('status_used'))
          : h('span', { class: 'badge badge-ok' }, icon('key', 'icon-xs'), t('status_free'))),
        h('dt', {}, t('createdAt')), h('dd', { class: 'tabular' }, fmtDateTime(c.created)),
        h('dt', {}, t('holder')), h('dd', {}, c.used ? c.used.by : t('freeKey')),
        h('dt', {}, t('lastActivity')), h('dd', { class: 'tabular' }, c.used ? fmtDateTime(c.used.at) : '—'),
      ),
      h('div', { class: 'action-section' },
        h('h3', {}, icon('copy', 'icon-sm'), t('opsTitle')),
        h('div', { class: 'inline-row' },
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onClick: async () => {
            const ok = await copyText(c.code);
            toast(ok ? t('copied') : t('copyFail'), ok ? 'ok' : 'bad');
          } }, icon('copy', 'icon-sm'), h('span', {}, t('copy'))),
          lic ? h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onClick: () => { ref.close(); ctx.navigate('licenses', { view: 'users', q: lic.name }); } },
            icon('externalLink', 'icon-sm'), h('span', {}, t('navLicenses'))) : null)),
      h('div', { class: 'action-section danger-zone' },
        h('h3', {}, icon('alertTriangle', 'icon-sm'), t('deleteTitle')),
        h('button', { type: 'button', class: 'btn btn-danger-solid btn-sm', onClick: async () => {
          const ok = await confirmDialog({ title: t('deleteTitle'), message: `${c.code}`, confirmLabel: t('deleteTitle'), danger: true });
          if (!ok) return;
          await afterAction(await api.api('delCode', { code: c.code }), t('done'));
          ref.close();
        } }, icon('trash', 'icon-sm'), h('span', {}, t('deleteTitle')))),
    );

    const ref = openDrawer({
      title: c.code,
      subtitle: c.used ? `${c.used.by} · ${fmtDate(c.used.at)}` : t('freeKey'),
      badge: planChip(c.days),
      body,
    });
  }

  /* ---------------- create modal ---------------- */
  function openCreate(initialTab) {
    let tab = initialTab || 'user';
    const dash = 30;
    const planSelect = h('select', { class: 'select' },
      h('option', { value: '30' }, '30'),
      h('option', { value: '90' }, '90'),
      h('option', { value: '180' }, '180'),
      h('option', { value: '365' }, '365'),
      h('option', { value: String(UNL) }, t('unlimitedOpt')));
    const nameInput = h('input', { class: 'input', placeholder: t('holderName'), autocomplete: 'off' });
    const passInput = h('input', { class: 'input mono', placeholder: t('holderPass'), autocomplete: 'new-password' });
    const countInput = h('input', { class: 'input', type: 'number', min: '1', max: '100', value: '1' });
    const out = h('div');
    const errBox = h('div');

    const seg = h('div', { class: 'segmented' });
    const paintSeg = () => {
      mount(seg,
        h('button', { type: 'button', class: tab === 'user' ? 'active' : '', onClick: () => { tab = 'user'; paint(); } }, t('tabUser')),
        h('button', { type: 'button', class: tab === 'code' ? 'active' : '', onClick: () => { tab = 'code'; paint(); } }, t('tabCode')),
      );
    };

    const body = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '14px' } });
    const okBtn = h('button', { type: 'button', class: 'btn btn-primary' }, icon('plus', 'icon-sm'), h('span', {}, t('create')));
    const cancelBtn = h('button', { type: 'button', class: 'btn btn-ghost' }, h('span', {}, t('cancel')));

    function paint() {
      paintSeg();
      if (tab === 'user') {
        mount(body, seg,
          h('div', { class: 'field-row' },
            h('div', { class: 'field' }, h('label', {}, t('holderName')), nameInput),
            h('div', { class: 'field' }, h('label', {}, t('holderPass')), passInput)),
          h('div', { class: 'field' }, h('label', {}, t('planLabel')), planSelect),
          errBox, out);
      } else {
        mount(body, seg,
          h('div', { class: 'field-row' },
            h('div', { class: 'field' }, h('label', {}, t('planLabel')), planSelect),
            h('div', { class: 'field' }, h('label', {}, t('countLabel')), countInput)),
          errBox, out);
      }
    }
    paint();

    const ref = openModal({
      title: t('createTitle'),
      body,
      footer: [cancelBtn, okBtn],
    });
    cancelBtn.addEventListener('click', ref.close);

    okBtn.addEventListener('click', async () => {
      errBox.replaceChildren();
      okBtn.disabled = true;
      try {
        if (tab === 'user') {
          const name = nameInput.value.trim();
          const pass = passInput.value;
          if (pass.length < 6) { errBox.replaceChildren(h('div', { class: 'alert alert-danger' }, icon('alertTriangle', 'icon-sm'), h('span', {}, t('shortPass')))); okBtn.disabled = false; return; }
          const days = Number(planSelect.value) || dash;
          const res = await api.api('createUser', { u: name, p: pass, days });
          if (res.err) {
            errBox.replaceChildren(h('div', { class: 'alert alert-danger' }, icon('alertTriangle', 'icon-sm'), h('span', {}, t(api.errors[res.err] || 'loadFail'))));
            okBtn.disabled = false;
            return;
          }
          toast(t('created'), 'ok');
          ref.close();
          await ctx.refresh(true);
        } else {
          const days = Number(planSelect.value) || dash;
          const count = Math.max(1, Math.min(100, Number(countInput.value) || 1));
          const res = await api.api('gen', { days, count });
          if (!res.codes) {
            errBox.replaceChildren(h('div', { class: 'alert alert-danger' }, icon('alertTriangle', 'icon-sm'), h('span', {}, t('loadFail'))));
            okBtn.disabled = false;
            return;
          }
          toast(t('codesGenerated', { n: res.codes.length }), 'ok');
          await ctx.refresh(true);
          mount(out,
            h('div', { class: 'alert alert-ok' }, icon('checkCircle', 'icon-sm'), h('span', {}, t('codesGenerated', { n: res.codes.length }))),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '10px' } }, res.codes.map((c) => keyCell(c, () => copyText(c)))),
          );
          okBtn.disabled = true;
          okBtn.replaceChildren(icon('check', 'icon-sm'), h('span', {}, t('done')));
        }
      } catch (e) {
        errBox.replaceChildren(h('div', { class: 'alert alert-danger' }, icon('alertTriangle', 'icon-sm'), h('span', {}, t('netErr'))));
        okBtn.disabled = false;
      }
    });
  }

  /* ---------------- export ---------------- */
  function exportRows(masked) {
    const data = ctx.data();
    if (!data) return [];
    const header = [t('colKey'), t('colHolder'), t('colPlan'), t('colStatus'), t('colExpiry'), t('colDays')];
    const rows = data.licenses.map((l) => [
      masked ? maskKey(l.key) : l.key,
      l.name,
      l.plan,
      t('status_' + l.status),
      l.exp > Date.now() ? new Date(l.exp).toISOString().slice(0, 10) : '',
      l.status === 'unlimited' ? 'unlimited' : String(l.days),
    ]);
    return [header, ...rows];
  }

  const csv = (rows) => rows.map((r) => r.map((c) => `"${String(c == null ? '' : c).replace(/"/g, '""')}"`).join(',')).join('\n');

  function download(name, text, type) {
    const blob = new Blob(['\ufeff' + text], { type });
    const a = h('a', { href: URL.createObjectURL(blob), download: name });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  function exportMenu() {
    const wrap = h('div', { class: 'menu-wrap' });
    const panel = h('div', { class: 'dropdown', style: { display: 'none' } });
    const btn = h('button', { type: 'button', class: 'btn btn-ghost', onClick: (e) => {
      e.stopPropagation();
      panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
    } }, icon('download', 'icon-sm'), h('span', {}, t('export')));

    const close = () => { panel.style.display = 'none'; };
    document.addEventListener('click', close, { once: true });

    mount(panel,
      h('button', { type: 'button', onClick: () => { download('licenses-masked.csv', csv(exportRows(true)), 'text/csv;charset=utf-8'); close(); } }, icon('download', 'icon-sm'), h('span', {}, 'CSV · ' + t('masked'))),
      h('button', { type: 'button', onClick: () => { download('licenses.csv', csv(exportRows(false)), 'text/csv;charset=utf-8'); close(); } }, icon('download', 'icon-sm'), h('span', {}, 'CSV · ' + t('full'))),
      h('button', { type: 'button', onClick: () => {
        const rows = exportRows(false);
        const head = rows[0];
        const json = rows.slice(1).map((r) => Object.fromEntries(r.map((v, i) => [head[i], v])));
        download('licenses.json', JSON.stringify(json, null, 2), 'application/json');
        close();
      } }, icon('download', 'icon-sm'), h('span', {}, 'JSON')),
    );
    mount(wrap, btn, panel);
    return wrap;
  }

  /* ---------------- render ---------------- */
  function render() {
    const data = ctx.data();
    if (!data) {
      mount(el, h('section', { class: 'card' }, h('div', { class: 'toolbar' },
        h('div', { class: 'input-icon-wrap search-box' },
          h('span', { class: 'leading-icon' }, icon('search', 'icon-sm')),
          h('input', { type: 'search', class: 'input', placeholder: t('searchPh'), disabled: true })),
        h('div', { class: 'toolbar-spacer' }))),
        h('section', { class: 'card' }, stateBox({ iconName: 'key', title: t('emptyLicenses') })));
      return;
    }

    const rows = filtered();
    const pages = Math.max(1, Math.ceil(rows.length / ui.size));
    ui.page = Math.min(Math.max(1, ui.page), pages);
    const start = (ui.page - 1) * ui.size;
    const slice = rows.slice(start, start + ui.size);

    /* prune selection */
    const valid = new Set(rows.map((r) => (ui.view === 'codes' ? r.code : r.name)));
    Array.from(ui.sel).forEach((k) => { if (!valid.has(k)) ui.sel.delete(k); });

    const search = h('input', {
      type: 'search', class: 'input', dir: 'auto', placeholder: t('searchPh'), value: P().q || '',
      onInput: (e) => { P().q = e.target.value; ui.page = 1; render(); },
    });

    const statusSelect = h('select', {
      class: 'select', 'aria-label': t('filterStatus'),
      onChange: (e) => { P().status = e.target.value; ui.page = 1; render(); },
    }, (ui.view === 'codes'
      ? [['all', t('all')], ['free', t('status_free')], ['used', t('status_used')]]
      : [['all', t('all')], ['active', t('status_active')], ['unlimited', t('status_unlimited')], ['soon', t('status_soon')], ['trial', t('status_trial')], ['expired', t('status_expired')]]
    ).map(([v, label]) => h('option', { value: v, selected: P().status === v }, label)));

    const plans = planOptions();
    const planSelect = h('select', {
      class: 'select', 'aria-label': t('filterPlan'),
      onChange: (e) => { P().plan = e.target.value; ui.page = 1; render(); },
    }, [h('option', { value: 'all', selected: P().plan === 'all' }, t('all'))]
      .concat(plans.map((p) => h('option', { value: p, selected: P().plan === p }, p))));

    const sortSelect = h('select', {
      class: 'select', 'aria-label': t('sortBy'),
      onChange: (e) => { P().sort = e.target.value; render(); },
    },
      h('option', { value: 'activity', selected: P().sort === 'activity' }, t('sortActivity')),
      h('option', { value: 'days', selected: P().sort === 'days' }, t('sortDays')),
      h('option', { value: 'key', selected: P().sort === 'key' }, t('sortKey')),
    );

    const viewSeg = h('div', { class: 'segmented' },
      h('button', { type: 'button', class: ui.view === 'users' ? 'active' : '', onClick: () => { ui.view = 'users'; ui.page = 1; ui.sel.clear(); ctx.state.filters.view = 'users'; render(); } }, t('navLicenses')),
      h('button', { type: 'button', class: ui.view === 'codes' ? 'active' : '', onClick: () => { ui.view = 'codes'; ui.page = 1; ui.sel.clear(); ctx.state.filters.view = 'codes'; render(); } }, icon('key', 'icon-xs'), h('span', {}, t('status_free'))),
    );

    const toolbar = h('div', { class: 'toolbar' },
      h('div', { class: 'input-icon-wrap search-box' },
        h('span', { class: 'leading-icon' }, icon('search', 'icon-sm')), search),
      statusSelect, planSelect, ui.view === 'users' ? sortSelect : null,
      exportMenu(),
      h('div', { class: 'toolbar-spacer' }),
      viewSeg,
      h('button', { type: 'button', class: 'btn btn-primary', onClick: () => openCreate('user') }, icon('plus', 'icon-sm'), h('span', {}, t('createLicense'))),
    );

    /* bulk bar */
    const bulk = ui.sel.size
      ? h('div', { class: 'card', style: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', padding: '12px 16px' } },
          h('span', { style: { fontSize: '13px', fontWeight: '600' } }, t('selectedN', { n: fmtNum(ui.sel.size) })),
          h('div', { class: 'toolbar-spacer' }),
          h('button', { type: 'button', class: 'btn btn-danger btn-sm', onClick: async () => {
            const ok = await confirmDialog({ title: t('deleteSelected'), message: t('confirmDeleteN', { n: ui.sel.size }), confirmLabel: t('deleteSelected'), danger: true });
            if (!ok) return;
            const list = Array.from(ui.sel);
            for (const k of list) {
              if (ui.view === 'codes') await api.api('delCode', { code: k });
              else await api.api('delUser', { u: k });
            }
            ui.sel.clear();
            toast(t('done'), 'ok');
            await ctx.refresh(true);
          } }, icon('trash', 'icon-sm'), h('span', {}, t('deleteSelected'))),
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onClick: () => { ui.sel.clear(); render(); } }, h('span', {}, t('cancel'))),
        )
      : null;

    const toggle = (key) => {
      if (ui.sel.has(key)) ui.sel.delete(key); else ui.sel.add(key);
      render();
    };
    const allChecked = slice.length > 0 && slice.every((r) => ui.sel.has(ui.view === 'codes' ? r.code : r.name));

    const headBox = h('input', {
      type: 'checkbox', 'aria-label': t('all'), checked: allChecked,
      onChange: (e) => {
        slice.forEach((r) => {
          const k = ui.view === 'codes' ? r.code : r.name;
          if (e.target.checked) ui.sel.add(k); else ui.sel.delete(k);
        });
        render();
      },
    });

    const thead = h('thead', {}, h('tr', {},
      h('th', {}, headBox),
      h('th', {}, t('colKey')),
      h('th', {}, t('colHolder')),
      h('th', {}, t('colPlan')),
      h('th', {}, t('colStatus')),
      h('th', {}, t('colExpiry')),
      h('th', {}, t('colDays')),
    ));

    const body = h('tbody');
    if (!slice.length) {
      body.appendChild(h('tr', {}, h('td', { colspan: '7' },
        stateBox({
          iconName: 'search',
          title: rows.length ? t('noResults') : t('emptyLicenses'),
          description: rows.length ? t('noResultsSub') : t('emptyLicensesSub'),
          actionLabel: rows.length ? null : t('createLicense'),
          onAction: () => openCreate('user'),
        }))));
    }

    for (const r of slice) {
      if (ui.view === 'codes') {
        const k = r.code;
        const lic = r.used ? (data.licenses || []).find((l) => l.name.toLowerCase() === String(r.used.by).toLowerCase()) : null;
        body.appendChild(h('tr', { class: 'clickable', onClick: () => openCodeDrawer(k) },
          h('td', { onClick: (e) => { e.stopPropagation(); if (e.target.tagName !== 'INPUT') toggle(k); } }, h('input', { type: 'checkbox', checked: ui.sel.has(k), 'aria-label': k, onChange: () => toggle(k) })),
          h('td', {}, keyCell(k, () => copyText(k).then((ok) => toast(ok ? t('copied') : t('copyFail'), ok ? 'ok' : 'bad')))),
          h('td', {}, r.used ? r.used.by : h('span', { style: { color: 'var(--muted)' } }, t('freeKey'))),
          h('td', {}, planChip(r.days)),
          h('td', {}, r.used
            ? h('span', { class: 'badge badge-info' }, icon('checkCircle', 'icon-xs'), t('status_used'))
            : h('span', { class: 'badge badge-ok' }, icon('key', 'icon-xs'), t('status_free'))),
          h('td', { class: 'tabular' }, lic && lic.exp > Date.now() ? fmtDate(lic.exp) : '—'),
          h('td', { class: 'tabular' }, fmtNum(r.days)),
        ));
      } else {
        const k = r.name;
        body.appendChild(h('tr', { class: 'clickable', onClick: () => openLicenseDrawer(k) },
          h('td', { onClick: (e) => { e.stopPropagation(); if (e.target.tagName !== 'INPUT') toggle(k); } }, h('input', { type: 'checkbox', checked: ui.sel.has(k), 'aria-label': k, onChange: () => toggle(k) })),
          h('td', {}, r.key
            ? keyCell(r.key, () => copyText(r.key).then((ok) => toast(ok ? t('copied') : t('copyFail'), ok ? 'ok' : 'bad')))
            : h('span', { style: { color: 'var(--muted)' } }, t('noKey'))),
          h('td', {}, h('div', { style: { fontWeight: '600' } }, r.name),
            h('div', { class: 'cell-sub' }, r.tr && !r.paid ? t('status_trial') : r.codes.length ? fmtNum(r.codes.length) + ' · ' + t('codesOwned') : '')),
          h('td', {}, planChip(r.planDays || r.days)),
          h('td', {}, statusBadge(r.status)),
          h('td', { class: 'tabular' }, r.exp > Date.now() ? fmtDate(r.exp) : '—'),
          h('td', { class: 'tabular' }, r.status === 'unlimited' ? '∞' : fmtNum(r.days)),
        ));
      }
    }

    const table = h('div', { class: 'table-wrap responsive-table' }, h('table', { class: 'table' }, thead, body));

    const mobile = h('div', { class: 'mobile-cards' }, slice.map((r) => {
      const isCode = ui.view === 'codes';
      const title = isCode ? r.code : (r.key || r.name);
      const sub = isCode ? (r.used ? r.used.by : t('freeKey')) : r.name;
      const badge = isCode
        ? h('span', { class: `badge ${r.used ? 'badge-info' : 'badge-ok'}` }, icon(r.used ? 'checkCircle' : 'key', 'icon-xs'), r.used ? t('status_used') : t('status_free'))
        : statusBadge(r.status);
      return h('div', { class: 'lic-card', onClick: () => (isCode ? openCodeDrawer(r.code) : openLicenseDrawer(r.name)) },
        h('div', { class: 'lic-card-top' },
          h('span', { class: 'key-text' }, title),
          h('button', { type: 'button', class: 'btn btn-ghost btn-icon btn-sm', style: { minWidth: '32px', width: '32px', minHeight: '32px' }, onClick: (e) => { e.stopPropagation(); copyText(title); } }, icon('copy', 'icon-xs'))),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } }, badge, planChip(isCode ? r.days : (r.planDays || r.days))),
        h('dl', { class: 'lic-card-meta' },
          h('dt', {}, t('colHolder')), h('dd', {}, sub),
          h('dt', {}, t('colExpiry')), h('dd', { class: 'tabular' }, !isCode && r.exp > Date.now() ? fmtDate(r.exp) : '—'),
          h('dt', {}, t('colDays')), h('dd', { class: 'tabular' }, isCode ? fmtNum(r.days) : (r.status === 'unlimited' ? '∞' : fmtNum(r.days)))),
      );
    }));

    const sizeSelect = h('select', {
      class: 'select', style: { minHeight: '34px', width: 'auto', minWidth: '74px' }, 'aria-label': t('rowsPerPage'),
      onChange: (e) => { ui.size = Number(e.target.value) || 25; ui.page = 1; render(); },
    }, PAGE_SIZES.map((s) => h('option', { value: String(s), selected: ui.size === s }, String(s))));

    const from = rows.length ? start + 1 : 0;
    const to = Math.min(start + ui.size, rows.length);

    const pagination = h('div', { class: 'pagination' },
      h('span', {}, `${fmtNum(from)}–${fmtNum(to)} ${t('of')} ${fmtNum(rows.length)}`),
      h('div', { class: 'pagination-controls' },
        sizeSelect,
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', disabled: ui.page <= 1, onClick: () => { ui.page--; render(); } }, icon('chevronLeft', 'icon-sm'), h('span', {}, t('prev'))),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', disabled: ui.page >= pages, onClick: () => { ui.page++; render(); } }, h('span', {}, t('next')), icon('chevronRight', 'icon-sm'))),
    );

    const tableCard = h('section', { class: 'card' }, table, mobile, pagination);

    mount(el,
      h('section', { class: 'card' }, toolbar),
      bulk,
      tableCard,
    );
  }

  render();
  if (ctx.state.filters.create) {
    ctx.state.filters.create = false;
    setTimeout(() => openCreate('user'), 60);
  }
  return {
    el,
    update: () => { render(); },
    loading: () => {},
    openCreate: () => openCreate('user'),
  };
}
