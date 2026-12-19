/* Overview: 8 KPI cards, plan distribution, quick key check, watchlist, activity. */
import { h, mount, fmtNum, fmtTime, fmtDate, ltr, statusBadge, planChip, relative, keyCell, copyText } from '../utils.js';
import { icon } from '../icons.js';
import { t, actionLabel } from '../i18n.js';
import { stateBox, skeletonCards, skeletonRows, toast } from '../ui.js';

const DAY = 864e5;
const WATCH_DAYS = 7;

export function create(ctx) {
  const el = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '16px' } });

  const goLicenses = (patch) => ctx.navigate('licenses', Object.assign({ status: 'all', plan: 'all', q: '', view: 'users' }, patch));
  const activeCount = (list) => list.filter((x) => x.status !== 'expired').length;
  const byStatus = (list, s) => list.filter((x) => x.status === s).length;

  function kpi(id, label, tone, iconName, value, foot, onClick) {
    return h('button', { type: 'button', class: 'kpi-card', 'data-kpi': id, onClick },
      h('div', { class: 'kpi-top' },
        h('span', { class: 'kpi-label' }, label),
        h('span', { class: 'kpi-icon ' + tone }, icon(iconName, 'icon-sm'))),
      h('div', { class: 'kpi-value tabular' }, fmtNum(value)),
      h('div', { class: 'kpi-foot' }, foot),
    );
  }

  function render() {
    const data = ctx.data();
    if (!data) {
      mount(el,
        skeletonCards(8),
        h('div', { class: 'grid-asymmetric' }, h('section', { class: 'card' }, skeletonRows(4)), h('section', { class: 'card' }, skeletonRows(3))),
        h('div', { class: 'grid-2' }, h('section', { class: 'card' }, skeletonRows(5)), h('section', { class: 'card' }, skeletonRows(5))),
      );
      return;
    }

    const { licenses, codes, orders, events } = data;
    const total = licenses.length;
    const pct = (n) => (total ? Math.round((n / total) * 100) : 0);
    const orders24 = orders.filter((o) => Date.now() - (o.created || 0) < DAY).length;
    const paid = orders.filter((o) => o.st === 'paid').length;
    const freeCodes = codes.filter((c) => !c.used).length;

    const kpis = h('div', { class: 'kpi-grid' },
      kpi('total', t('kpiTotal'), 'info', 'dashboard', total, t('footUsers', { n: fmtNum(total + codes.length) }), () => goLicenses({ status: 'all' })),
      kpi('active', t('kpiActive'), 'ok', 'checkCircle', activeCount(licenses), t('footPercent', { n: fmtNum(pct(activeCount(licenses))) }), () => goLicenses({ status: 'active' })),
      kpi('unlimited', t('kpiUnlimited'), 'violet', 'infinity', byStatus(licenses, 'unlimited'), t('footPercent', { n: fmtNum(pct(byStatus(licenses, 'unlimited'))) }), () => goLicenses({ status: 'unlimited' })),
      kpi('soon', t('kpiSoon'), 'warn', 'clock', byStatus(licenses, 'soon'), t('footPercent', { n: fmtNum(pct(byStatus(licenses, 'soon'))) }), () => goLicenses({ status: 'soon' })),
      kpi('suspended', t('kpiSuspended'), 'warn', 'pause', byStatus(licenses, 'trial'), t('footPercent', { n: fmtNum(pct(byStatus(licenses, 'trial'))) }), () => goLicenses({ status: 'trial' })),
      kpi('expired', t('kpiExpired'), 'danger', 'xCircle', byStatus(licenses, 'expired'), t('footPercent', { n: fmtNum(pct(byStatus(licenses, 'expired'))) }), () => goLicenses({ status: 'expired' })),
      kpi('orders24', t('kpiOrders24'), 'info', 'activity', orders24, t('footOrders', { n: fmtNum(paid) }), () => ctx.navigate('audit')),
      kpi('free', t('kpiFreeCodes'), 'ok', 'key', freeCodes, t('footCodesTotal', { n: fmtNum(codes.length) }), () => goLicenses({ status: 'all', view: 'codes' })),
    );

    /* plan distribution */
    const groups = new Map();
    for (const l of licenses) {
      const p = l.plan || 'DIRECT';
      groups.set(p, (groups.get(p) || 0) + 1);
    }
    const plans = Array.from(groups.entries()).sort((a, b) => b[1] - a[1]);
    const max = plans.reduce((m, p) => Math.max(m, p[1]), 0) || 1;

    const planCard = h('section', { class: 'card' },
      h('div', { class: 'card-header' },
        h('div', {},
          h('h2', { class: 'card-title' }, icon('creditCard', 'icon-sm'), t('planDistTitle')),
          h('p', { class: 'card-sub' }, t('planDistSub'))),
        h('button', { type: 'button', class: 'btn btn-primary btn-sm', onClick: () => ctx.navigate('licenses', { create: true }) }, icon('plus', 'icon-sm'), h('span', {}, t('createLicense')))),
      plans.length
        ? h('div', { class: 'bar-list' }, plans.map(([plan, count]) => h('div', {
            style: { cursor: 'pointer' },
            onClick: () => goLicenses({ plan }),
          },
            h('div', { class: 'bar-item-head' }, h('span', { class: 'plan-chip' }, plan), h('strong', { class: 'tabular' }, fmtNum(count))),
            h('div', { class: 'bar-track' }, h('div', { class: 'bar-fill', style: { width: Math.max(4, Math.round((count / max) * 100)) + '%' } })),
          )))
        : stateBox({ iconName: 'creditCard', title: t('emptyPlan') }),
    );

    /* quick check */
    const qInput = h('input', { class: 'input mono', placeholder: t('quickCheckPh'), 'aria-label': t('quickCheckPh') });
    const qOut = h('div');
    const runCheck = () => {
      const key = qInput.value.trim().toUpperCase();
      if (!key) { mount(qOut); return; }
      const found = (data.codes || []).find((c) => String(c.code).toUpperCase() === key);
      if (!found) {
        mount(qOut, h('div', { class: 'alert alert-danger' }, icon('xCircle', 'icon-sm'), h('span', {}, t('quickCheckBad'))));
        return;
      }
      if (!found.used) {
        mount(qOut, h('div', { class: 'alert alert-info' }, icon('info', 'icon-sm'),
          h('span', {}, `${t('quickCheckFree')} · ${found.days} ${t('days')}`)));
        return;
      }
      const lic = licenses.find((l) => l.name.toLowerCase() === String(found.used.by).toLowerCase());
      mount(qOut, h('div', { class: 'alert alert-ok' }, icon('checkCircle', 'icon-sm'),
        h('span', { style: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' } },
          h('span', {}, t('quickCheckOk')),
          ltr(found.used.by, ''),
          lic ? statusBadge(lic.status) : '',
          lic ? planChip(lic.planDays) : ''),
      ));
    };

    const quickCard = h('section', { class: 'card' },
      h('div', {},
        h('h2', { class: 'card-title' }, icon('search', 'icon-sm'), t('quickCheckTitle')),
        h('p', { class: 'card-sub' }, t('quickCheckSub'))),
      h('form', {
        class: 'inline-row', style: { marginTop: '12px' },
        onSubmit: (e) => { e.preventDefault(); runCheck(); },
      }, qInput, h('button', { type: 'submit', class: 'btn btn-ghost' }, icon('search', 'icon-sm'), h('span', {}, t('quickCheckBtn')))),
      h('p', { class: 'field-help', style: { marginTop: '8px' } }, t('quickCheckHelp')),
      h('div', { style: { marginTop: '10px' } }, qOut),
    );

    /* watchlist */
    const watch = licenses
      .filter((l) => l.status === 'soon' || (l.status === 'active' && l.days <= WATCH_DAYS))
      .sort((a, b) => a.days - b.days)
      .slice(0, 5);

    const watchCard = h('section', { class: 'card' },
      h('div', { class: 'card-header' },
        h('div', {},
          h('h2', { class: 'card-title' }, icon('clock', 'icon-sm'), t('watchTitle')),
          h('p', { class: 'card-sub' }, t('watchSub', { n: WATCH_DAYS }))),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onClick: () => goLicenses({ status: 'soon' }) }, h('span', {}, t('watchAll')))),
      watch.length
        ? h('div', { class: 'item-list' }, watch.map((l) => h('div', {
            class: 'item-row', style: { cursor: 'pointer' }, onClick: () => goLicenses({ status: 'soon', q: l.name }),
          },
            h('div', { class: 'item-row-main' },
              h('div', { class: 'item-row-title' }, l.key ? h('span', { class: 'key-text' }, l.key) : h('span', {}, l.name)),
              h('div', { class: 'item-row-sub' }, `${l.name} · `, h('bdi', { class: 'tabular' }, fmtDate(l.exp)))),
            h('span', { class: 'badge badge-warn' }, icon('clock', 'icon-xs'), t('daysLeftN', { n: fmtNum(l.days) })),
          )))
        : stateBox({ iconName: 'checkCircle', title: t('emptyWatch') }),
    );

    /* activity */
    const feed = events.slice(0, 5);
    const activityCard = h('section', { class: 'card' },
      h('div', { class: 'card-header' },
        h('div', {},
          h('h2', { class: 'card-title' }, icon('activity', 'icon-sm'), t('activityTitle')),
          h('p', { class: 'card-sub' }, t('activitySub'))),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onClick: () => ctx.navigate('audit') }, h('span', {}, t('activityAll')))),
      feed.length
        ? h('div', { class: 'item-list' }, feed.map((ev) => h('div', { class: 'item-row' },
            h('div', { class: 'item-row-main' },
              h('div', { class: 'item-row-title' }, actionLabel(ev.action)),
              h('div', { class: 'item-row-sub' }, ltr(ev.target || ev.key || '—', 'mono'), ' · ', relative(ev.at))),
            h('span', { class: `badge ${ev.ok ? 'badge-ok' : 'badge-danger'}` }, icon(ev.ok ? 'checkCircle' : 'xCircle', 'icon-xs'), ev.ok ? t('resOk') : t('resFail')),
          )))
        : stateBox({ iconName: 'history', title: t('emptyActivity') }),
    );

    mount(el,
      kpis,
      h('div', { class: 'grid-asymmetric' }, planCard, quickCard),
      h('div', { class: 'grid-2' }, watchCard, activityCard),
    );
  }

  render();
  return { el, update: render, loading: render };
}
