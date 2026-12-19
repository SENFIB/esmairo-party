/* Settings: general, branding, texts, install, security, service info. */
import { h, mount, fmtTime, maskKey, ltr } from '../utils.js';
import { icon } from '../icons.js';
import { LANGS, LANG_LABEL, t } from '../i18n.js';
import { toast, skeletonRows } from '../ui.js';
import * as api from '../api.js';

export function create(ctx) {
  const el = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '18px' } });
  const CK = ['brand', 'brandEn', 'brandAr', 'power', 'powerEn', 'powerAr', 'contact', 'site'];
  let meta = null;

  function switchRow(titleKey, descKey, checked, onChange) {
    const input = h('input', { type: 'checkbox', checked, onChange: (e) => onChange(e.target.checked) });
    return h('div', { class: 'switch-row' },
      h('div', { class: 'switch-info' },
        h('div', { class: 'switch-title' }, t(titleKey)),
        h('div', { class: 'switch-desc' }, t(descKey))),
      h('label', { class: 'switch' }, input, h('span', { class: 'switch-slider' })));
  }

  function field(labelKey, key, opts) {
    const o = opts || {};
    return h('div', { class: 'field' },
      h('label', {}, t(labelKey)),
      h('input', {
        class: 'input' + (o.mono ? ' mono' : ''),
        dir: o.mono ? 'ltr' : null,
        maxlength: o.max || null,
        placeholder: o.ph || '',
        value: (ctx.state.cfg && ctx.state.cfg[key]) || '',
        onInput: (e) => { ctx.state.cfg[key] = e.target.value; if (o.onInput) o.onInput(e.target.value); },
      }));
  }

  function render() {
    if (!ctx.data()) {
      mount(el, h('section', { class: 'card' }, skeletonRows(4)), h('section', { class: 'card' }, skeletonRows(4)));
      return;
    }
    if (!meta) {
      mount(el, h('section', { class: 'card' }, skeletonRows(4)), h('section', { class: 'card' }, skeletonRows(3)));
      return;
    }

    const preview = h('b', { style: { display: 'block', fontSize: '18px' } }, (ctx.state.cfg.brand || 'SENParty'));
    const previewSub = h('span', { style: { color: 'var(--muted)', fontSize: '12.5px' } }, ctx.state.cfg.power || '');

    /* 1 — general */
    const general = h('section', { class: 'card', style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
      h('h2', { class: 'card-title', style: { marginBottom: '6px' } }, icon('settings', 'icon-sm'), t('generalTitle')),
      switchRow('darkSwitch', 'darkSwitchDesc', ctx.state.theme === 'dark', (on) => ctx.applyTheme(on ? 'dark' : 'light')),
      switchRow('autoSwitch', 'autoSwitchDesc', ctx.state.auto, (on) => ctx.setAuto(on)),
      h('div', { class: 'switch-row' },
        h('div', { class: 'switch-info' },
          h('div', { class: 'switch-title' }, t('langSwitch')),
          h('div', { class: 'switch-desc' }, t('langSwitchDesc'))),
        h('select', {
          class: 'select', style: { width: 'auto', minWidth: '130px' }, 'aria-label': t('langSwitch'),
          onChange: (e) => ctx.applyLang(e.target.value),
        }, LANGS.map((l) => h('option', { value: l, selected: l === ctx.state.lang }, LANG_LABEL[l])))),
    );

    /* 2 — branding */
    const branding = h('section', { class: 'card', style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
      h('div', {},
        h('h2', { class: 'card-title' }, icon('sparkles', 'icon-sm'), t('brandingTitle')),
        h('p', { class: 'card-sub' }, t('brandingSub'))),
      h('div', { class: 'field-row' },
        field('brandFa', 'brand', { max: 30, onInput: (v) => { preview.textContent = v || 'SENParty'; } }),
        field('brandEn', 'brandEn', { max: 30, mono: true })),
      h('div', { class: 'field-row' },
        field('brandAr', 'brandAr', { max: 30 }),
        h('div', { class: 'field' }, h('label', {}, t('preview')),
          h('div', { style: { background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '10px 12px' } }, preview, previewSub))),
    );

    /* 3 — texts */
    const texts = h('section', { class: 'card', style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
      h('div', {},
        h('h2', { class: 'card-title' }, icon('activity', 'icon-sm'), t('textsTitle')),
        h('p', { class: 'card-sub' }, t('textsSub'))),
      h('div', { class: 'field-row' },
        field('powerFa', 'power', { max: 80, onInput: (v) => { previewSub.textContent = v; } }),
        field('powerEn', 'powerEn', { max: 80, mono: true })),
      h('div', { class: 'field-row' },
        field('powerAr', 'powerAr', { max: 80 }),
        field('siteLabel', 'site', { max: 200, mono: true, ph: 'https://' })),
      field('contactLabel', 'contact', { max: 300 }),
      h('p', { class: 'field-help' }, t('siteHelp')),
      h('div', { style: { display: 'flex', justifyContent: 'flex-end', gap: '8px' } },
        h('button', { type: 'button', class: 'btn btn-primary', onClick: (e) => save(e.currentTarget) }, icon('check', 'icon-sm'), h('span', {}, t('save')))),
    );

    /* 4 — install */
    const installBtn = h('button', { type: 'button', class: 'btn btn-primary', onClick: async () => {
      const p = ctx.state.installPrompt;
      if (!p) return;
      p.prompt();
      await p.userChoice;
      ctx.state.installPrompt = null;
    } }, icon('download', 'icon-sm'), h('span', {}, t('installBtn')));
    installBtn.disabled = !ctx.state.installPrompt;

    const install = h('section', { class: 'card', style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
      h('div', {},
        h('h2', { class: 'card-title' }, icon('download', 'icon-sm'), t('installTitle')),
        h('p', { class: 'card-sub' }, t('installSub'))),
      installBtn,
      h('p', { class: 'field-help' }, t('installHelp')),
    );

    /* 5 — security */
    const security = h('section', { class: 'card', style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
      h('div', {},
        h('h2', { class: 'card-title' }, icon('shield', 'icon-sm'), t('securityTitle')),
        h('p', { class: 'card-sub' }, t('securitySub'))),
      h('dl', { class: 'detail-kv' },
        h('dt', {}, t('sessionKey')), h('dd', {}, ltr(maskKey(api.getKey()))),
        h('dt', {}, t('lastUpdate')), h('dd', { class: 'tabular' }, fmtTime(ctx.state.lastSync) || '—')),
      h('div', { style: { display: 'flex', justifyContent: 'flex-end' } },
        h('button', { type: 'button', class: 'btn btn-danger btn-sm', onClick: () => ctx.signOut() }, icon('logout', 'icon-sm'), h('span', {}, t('revokeSession')))),
    );

    /* 6 — service info */
    const yesNo = (v) => (v ? h('span', { class: 'badge badge-ok' }, icon('checkCircle', 'icon-xs'), t('yes')) : h('span', { class: 'badge badge-danger' }, icon('xCircle', 'icon-xs'), t('no')));
    const service = h('section', { class: 'card' },
      h('h2', { class: 'card-title', style: { marginBottom: '10px' } }, icon('server', 'icon-sm'), t('serviceTitle')),
      h('dl', { class: 'detail-kv' },
        h('dt', {}, t('version')), h('dd', {}, ltr('v' + (meta.debug.v || '—'))),
        h('dt', {}, t('domain')), h('dd', {}, ltr(location.origin.replace(/^https?:\/\//, ''))),
        h('dt', {}, t('apiKeySet')), h('dd', {}, yesNo(meta.debug.adminKeySet)),
        h('dt', {}, t('tokenSecretSet')), h('dd', {}, yesNo(meta.debug.tokenSecretSet)),
        h('dt', {}, t('turnSet')), h('dd', {}, yesNo(meta.debug.turnSet)),
        h('dt', {}, t('lastUpdate')), h('dd', { class: 'tabular' }, fmtTime(ctx.state.lastSync) || '—')),
    );

    mount(el, general, branding, texts, install, security, service);
  }

  async function save(btn) {
    const cfg = ctx.state.cfg || {};
    const site = String(cfg.site || '').trim();
    if (site && !/^https?:\/\/[^\s"']{3,}$/i.test(site)) {
      toast(t('badSite'), 'warn');
      return;
    }
    btn.disabled = true;
    const label = btn.querySelector('span');
    const old = label ? label.textContent : '';
    if (label) label.textContent = t('saving');
    try {
      const res = await api.api('setCfg', cfg);
      if (res.err) {
        toast(t('saveFail'), 'bad');
      } else {
        if (res.cfg) ctx.state.cfg = Object.assign({}, ctx.state.cfg, res.cfg);
        toast(t('saved'), 'ok');
        if (ctx.chrome) ctx.chrome();
      }
    } catch {
      toast(t('saveFail'), 'bad');
    } finally {
      btn.disabled = false;
      if (label) label.textContent = old;
      render();
    }
  }

  async function loadMeta() {
    const [cfg, debug] = await Promise.all([api.getConfig(), api.getDebug()]);
    ctx.state.cfg = Object.assign({}, ctx.state.cfg, cfg || {});
    meta = { cfg: cfg || {}, debug: debug || {} };
    ctx.state.debug = debug || {};
    render();
  }

  loadMeta();
  document.addEventListener('esmairo:installable', render, { once: true });
  render();

  return { el, update: render, loading: () => {} };
}
