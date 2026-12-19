/* Overlays + feedback: toast, modal, confirm, drawer, state boxes, skeletons. */
import { h, mount } from './utils.js';
import { icon } from './icons.js';
import { t } from './i18n.js';

const modalRoot = () => document.getElementById('modal-root');
const toastRoot = () => document.getElementById('toast-root');

/* ---------------- toast ---------------- */
const TOAST_ICON = { ok: 'checkCircle', bad: 'xCircle', warn: 'alertTriangle', info: 'info' };

export function toast(message, kind = 'info', ms = 4200) {
  const root = toastRoot();
  if (!root) return () => {};
  const el = h('div', { class: `toast toast-${kind}`, role: 'status' },
    h('span', { class: 'toast-icon' }, icon(TOAST_ICON[kind] || 'info', 'icon-sm')),
    h('span', { style: { flex: '1', minWidth: '0' } }, String(message)),
    h('button', { type: 'button', class: 'toast-close', 'aria-label': t('close'), onClick: () => kill() }, icon('close', 'icon-xs')),
  );
  root.appendChild(el);
  let timer = setTimeout(() => kill(), ms);
  function kill() {
    clearTimeout(timer);
    el.remove();
  }
  el.addEventListener('mouseenter', () => clearTimeout(timer));
  el.addEventListener('mouseleave', () => { timer = setTimeout(() => kill(), 1600); });
  return kill;
}

/* ---------------- modal ---------------- */
export function openModal({ title, body, footer, onClose, wide }) {
  const root = modalRoot();
  const closeBtn = h('button', {
    type: 'button', class: 'btn btn-ghost btn-icon btn-sm', 'aria-label': t('close'),
  }, icon('close', 'icon-sm'));

  const modal = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': title || '' },
    h('div', { class: 'modal-head' }, h('h2', {}, title || ''), closeBtn),
    h('div', { class: 'modal-body' }, body || ''),
    footer ? h('div', { class: 'modal-foot' }, footer) : null,
  );
  if (wide) modal.style.maxWidth = '700px';

  const overlay = h('div', { class: 'overlay' }, modal);
  overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(); });

  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  document.addEventListener('keydown', onKey, true);
  closeBtn.addEventListener('click', close);

  function close() {
    document.removeEventListener('keydown', onKey, true);
    overlay.remove();
    if (typeof onClose === 'function') onClose();
  }

  mount(root).appendChild(overlay);
  const first = modal.querySelector('input, select, textarea, button.btn-primary');
  setTimeout(() => { if (first) first.focus(); }, 40);
  return { close, modal, overlay };
}

export function confirmDialog({ title, message, confirmLabel, cancelLabel, danger }) {
  return new Promise((resolve) => {
    let answered = false;
    const ok = h('button', { type: 'button', class: `btn ${danger ? 'btn-danger-solid' : 'btn-primary'}` }, confirmLabel || t('confirm'));
    const cancel = h('button', { type: 'button', class: 'btn btn-ghost' }, cancelLabel || t('cancel'));
    const ref = openModal({
      title,
      body: h('p', { style: { margin: '0', color: 'var(--muted)', fontSize: '13px', lineHeight: '1.5' } }, message || ''),
      footer: [cancel, ok],
      onClose: () => { if (!answered) resolve(false); },
    });
    ok.addEventListener('click', () => { answered = true; ref.close(); resolve(true); });
    cancel.addEventListener('click', () => { answered = true; ref.close(); resolve(false); });
    setTimeout(() => ok.focus(), 60);
  });
}

/* ---------------- drawer ---------------- */
export function openDrawer({ title, subtitle, badge, body }) {
  const root = modalRoot();
  const closeBtn = h('button', { type: 'button', class: 'btn btn-ghost btn-icon btn-sm', 'aria-label': t('close') }, icon('close', 'icon-sm'));
  const head = h('div', { class: 'drawer-head' },
    h('div', { style: { minWidth: '0' } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
        h('span', { class: 'mono', style: { fontSize: '16px', fontWeight: '700', direction: 'ltr', unicodeBidi: 'isolate' } }, title || ''),
        badge || ''),
      subtitle ? h('div', { class: 'item-row-sub' }, subtitle) : null),
    closeBtn,
  );
  const drawer = h('div', { class: 'drawer', role: 'dialog', 'aria-modal': 'true' },
    head, h('div', { class: 'drawer-body' }, body || ''));
  const overlay = h('div', { class: 'drawer-overlay' }, drawer);
  overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(); });
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  document.addEventListener('keydown', onKey, true);
  closeBtn.addEventListener('click', close);
  function close() {
    document.removeEventListener('keydown', onKey, true);
    overlay.remove();
  }
  mount(root).appendChild(overlay);
  return { close, drawer, overlay };
}

/* ---------------- states ---------------- */
export function stateBox({ iconName = 'info', title, description, actionLabel, onAction }) {
  return h('div', { class: 'state-box' },
    h('div', { class: 'state-icon' }, icon(iconName, 'icon')),
    h('h3', {}, title || t('none')),
    description ? h('p', {}, description) : null,
    actionLabel ? h('button', { type: 'button', class: 'btn btn-primary btn-sm', onClick: onAction }, icon('refresh', 'icon-xs'), actionLabel) : null,
  );
}

export function skeletonRows(n = 5) {
  const widths = ['92%', '74%', '86%', '62%', '80%', '70%'];
  const box = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px', padding: '6px 0' } });
  for (let i = 0; i < n; i++) {
    box.appendChild(h('div', { class: 'skeleton', style: { width: widths[i % widths.length] } }));
  }
  return box;
}

export function skeletonCards(n = 3) {
  const box = h('div', { class: 'kpi-grid' });
  for (let i = 0; i < n; i++) {
    box.appendChild(h('div', { class: 'card', style: { padding: '16px 17px' } },
      h('div', { class: 'skeleton', style: { width: '48%', marginBottom: '12px' } }),
      h('div', { class: 'skeleton', style: { width: '32%', height: '26px' } }),
    ));
  }
  return box;
}
