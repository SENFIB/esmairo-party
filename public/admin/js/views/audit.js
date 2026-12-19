/* Audit log: searchable, filterable event feed with pagination. */
import { h, mount, fmtNum, ltr, relative, fmtDateTime, outcomeBadge } from '../utils.js';
import { icon } from '../icons.js';
import { t, actionLabel } from '../i18n.js';
import { stateBox, skeletonRows } from '../ui.js';

const ACTIONS = ['order_created', 'order_paid', 'code_created', 'code_redeemed'];
const PAGE = 25;

export function create(ctx) {
  const el = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '14px' } });
  const ui = { q: '', action: 'all', result: 'all', page: 1 };

  function rows() {
    const data = ctx.data();
    if (!data) return [];
    let list = data.events.slice();
    if (ui.action !== 'all') list = list.filter((e) => e.action === ui.action);
    if (ui.result !== 'all') list = list.filter((e) => (ui.result === 'ok' ? e.ok : !e.ok));
    const q = ui.q.trim().toLowerCase();
    if (q) list = list.filter((e) => String(e.target || '').toLowerCase().includes(q) || String(e.key || '').toLowerCase().includes(q) || actionLabel(e.action).toLowerCase().includes(q));
    return list;
  }

  function render() {
    if (!ctx.data()) {
      mount(el, h('section', { class: 'card' }, skeletonRows(3)), h('section', { class: 'card' }, skeletonRows(6)));
      return;
    }

    const search = h('input', {
      type: 'search', class: 'input', dir: 'auto', placeholder: t('auditSearch'), value: ui.q,
      onInput: (e) => { ui.q = e.target.value; ui.page = 1; render(); },
    });

    const actionSelect = h('select', {
      class: 'select', 'aria-label': t('actionType'),
      onChange: (e) => { ui.action = e.target.value; ui.page = 1; render(); },
    }, [h('option', { value: 'all', selected: ui.action === 'all' }, t('all'))]
      .concat(ACTIONS.map((a) => h('option', { value: a, selected: ui.action === a }, actionLabel(a)))));

    const resultSelect = h('select', {
      class: 'select', 'aria-label': t('result'),
      onChange: (e) => { ui.result = e.target.value; ui.page = 1; render(); },
    },
      h('option', { value: 'all', selected: ui.result === 'all' }, t('resAll')),
      h('option', { value: 'ok', selected: ui.result === 'ok' }, t('resOkOnly')),
      h('option', { value: 'fail', selected: ui.result === 'fail' }, t('resFailOnly')));

    const toolbar = h('section', { class: 'card' },
      h('div', { class: 'toolbar' },
        h('div', { class: 'input-icon-wrap search-box' },
          h('span', { class: 'leading-icon' }, icon('search', 'icon-sm')), search),
        actionSelect, resultSelect,
        h('div', { class: 'toolbar-spacer' }),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onClick: () => ctx.refresh(false) }, icon('refresh', 'icon-sm'), h('span', {}, t('refresh'))),
      ));

    const list = rows();
    const pages = Math.max(1, Math.ceil(list.length / PAGE));
    ui.page = Math.min(Math.max(1, ui.page), pages);
    const start = (ui.page - 1) * PAGE;
    const slice = list.slice(start, start + PAGE);

    const feed = h('div', { class: 'item-list' }, slice.map((ev) => h('div', { class: 'item-row' },
      h('div', { class: 'item-row-main' },
        h('div', { class: 'item-row-title' }, actionLabel(ev.action)),
        h('div', { class: 'item-row-sub' }, ltr(ev.target || '—', 'mono'), ' · ', h('bdi', { class: 'tabular' }, fmtDateTime(ev.at)), ' · ', relative(ev.at))),
      outcomeBadge(ev.ok),
    )));

    const pagination = h('div', { class: 'pagination' },
      h('span', {}, `${fmtNum(list.length ? start + 1 : 0)}–${fmtNum(Math.min(start + PAGE, list.length))} ${t('of')} ${fmtNum(list.length)}`),
      h('div', { class: 'pagination-controls' },
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', disabled: ui.page <= 1, onClick: () => { ui.page--; render(); } }, icon('chevronLeft', 'icon-sm'), h('span', {}, t('prev'))),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', disabled: ui.page >= pages, onClick: () => { ui.page++; render(); } }, h('span', {}, t('next')), icon('chevronRight', 'icon-sm'))),
    );

    mount(el, toolbar, h('section', { class: 'card' },
      slice.length ? feed : stateBox({ iconName: 'history', title: t('emptyAudit'), description: t('emptyAuditSub') }),
      list.length ? pagination : null,
    ));
  }

  render();
  return { el, update: render, loading: () => {} };
}
