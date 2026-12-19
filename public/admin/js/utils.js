/* DOM builder + formatting helpers (XSS-safe: never uses innerHTML) */
import { getLang, t } from './i18n.js';
import { icon } from './icons.js';

export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export function clear(node) {
  while (node && node.firstChild) node.removeChild(node.firstChild);
  return node;
}
export function mount(node, ...children) {
  clear(node);
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    node.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return node;
}

const LOCALES = { en: 'en-GB', fa: 'fa-IR', ar: 'ar-EG' };
export const locale = () => LOCALES[getLang()] || 'en-GB';

export function fmtNum(n) {
  const v = Number(n);
  if (!isFinite(v)) return '0';
  return v.toLocaleString(locale());
}

const pad2 = (n) => String(n).padStart(2, '0');

export function fmtTime(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  if (isNaN(d.getTime())) return '—';
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

export function fmtDate(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  if (isNaN(d.getTime())) return '—';
  try {
    return d.toLocaleDateString(locale(), { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }
}

export function fmtDateTime(ts) {
  if (!ts) return '—';
  return `${fmtDate(ts)} · ${fmtTime(ts)}`;
}

/** Always-LTR inline text (keys, ids, amounts). */
export function ltr(text, cls = 'mono') {
  return h('bdi', { class: cls, dir: 'ltr' }, String(text == null ? '' : text));
}

/** Technical key + copy button. */
export function keyCell(key, onCopy) {
  const value = key || '—';
  const wrap = h('div', { class: 'key-cell' });
  wrap.appendChild(h('span', { class: 'key-text' }, value));
  if (key) {
    const b = h('button', {
      type: 'button',
      class: 'btn btn-ghost btn-icon btn-sm',
      style: { minWidth: '28px', width: '28px', minHeight: '28px' },
      title: t('copy'),
      'aria-label': t('copy'),
      onClick: (e) => {
        e.stopPropagation();
        onCopy ? onCopy() : copyText(key);
      },
    }, icon('copy', 'icon-xs'));
    wrap.appendChild(b);
  }
  return wrap;
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(String(text));
    return true;
  } catch {
    return false;
  }
}

export function outcomeBadge(ok, okLabel, badLabel) {
  return ok
    ? h('span', { class: 'badge badge-ok' }, icon('checkCircle', 'icon-xs'), okLabel || t('resOk'))
    : h('span', { class: 'badge badge-danger' }, icon('xCircle', 'icon-xs'), badLabel || t('resFail'));
}

export function maskKey(key) {
  const s = String(key || '');
  if (!s) return '—';
  if (s.length <= 8) return s[0] + '••••';
  return `${s.slice(0, 4)}••••••${s.slice(-4)}`;
}

export const DAY = 864e5;
export const UNLIMITED_DAYS = 20000;

export function daysLeft(exp) {
  const d = (Number(exp) - Date.now()) / DAY;
  return d > 0 ? d : 0;
}

/** License state derived from the expiry timestamp (ms). */
export function statusOf(exp) {
  const ms = Number(exp) || 0;
  const left = (ms - Date.now()) / DAY;
  if (!(left > 0)) return 'expired';
  if (left > UNLIMITED_DAYS) return 'unlimited';
  if (left <= 7) return 'soon';
  return 'active';
}

export const STATUS_BADGE = { active: 'badge-ok', unlimited: 'badge-violet', soon: 'badge-warn', expired: 'badge-danger', trial: 'badge-warn' };
export const STATUS_ICON = { active: 'checkCircle', unlimited: 'infinity', soon: 'clock', expired: 'xCircle', trial: 'pause' };

export function statusBadge(status) {
  return h('span', { class: `badge ${STATUS_BADGE[status] || 'badge-info'}` }, icon(STATUS_ICON[status] || 'info', 'icon-xs'), t('status_' + status));
}

/** Plan chip derived from the license length in days. */
export function planOf(days) {
  const d = Math.round(Number(days) || 0);
  if (d >= UNLIMITED_DAYS) return 'UNL';
  if (d >= 365) return '365D';
  if (d >= 180) return '180D';
  if (d >= 90) return '90D';
  if (d >= 30) return '30D';
  return d > 0 ? `${d}D` : 'DIRECT';
}

export function planChip(days) {
  return h('span', { class: 'plan-chip' }, planOf(days));
}

export function relative(ts) {
  const diff = Date.now() - Number(ts || 0);
  const m = Math.floor(diff / 60000);
  if (m < 1) return t('justNow');
  if (m < 60) return t('minutesAgo', { n: m });
  const hr = Math.floor(m / 60);
  if (hr < 24) return t('hoursAgo', { n: hr });
  return t('daysAgo', { n: Math.floor(hr / 24) });
}
