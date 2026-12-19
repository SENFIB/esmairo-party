/* Stroke-only inline SVG icon set (no icon library, no emoji, no icon font). */
const NS = 'http://www.w3.org/2000/svg';

const P = {
  dashboard: [
    ['rect', { x: 3, y: 3, width: 7, height: 7, rx: 1.6 }],
    ['rect', { x: 14, y: 3, width: 7, height: 7, rx: 1.6 }],
    ['rect', { x: 3, y: 14, width: 7, height: 7, rx: 1.6 }],
    ['rect', { x: 14, y: 14, width: 7, height: 7, rx: 1.6 }],
  ],
  key: [
    ['circle', { cx: 8, cy: 8, r: 3.6 }],
    ['path', { d: 'M10.7 10.7 20 20' }],
    ['path', { d: 'M16 16l2-2' }],
    ['path', { d: 'M13.4 13.4l2-2' }],
  ],
  history: [
    ['circle', { cx: 12, cy: 12, r: 9 }],
    ['path', { d: 'M12 7v5.3l3.6 2.1' }],
  ],
  settings: [
    ['circle', { cx: 12, cy: 12, r: 3.2 }],
    ['path', { d: 'M12 3v2.4M12 18.6V21M4.2 7.5l2.1 1.2M17.7 15.3l2.1 1.2M4.2 16.5l2.1-1.2M17.7 8.7l2.1-1.2' }],
  ],
  logout: [
    ['path', { d: 'M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3' }],
    ['path', { d: 'M10 8l-4 4 4 4' }],
    ['path', { d: 'M6 12h9' }],
  ],
  refresh: [
    ['path', { d: 'M20 12a8 8 0 1 1-2.3-5.6' }],
    ['path', { d: 'M20 4v4h-4' }],
  ],
  plus: [
    ['path', { d: 'M12 5v14' }],
    ['path', { d: 'M5 12h14' }],
  ],
  search: [
    ['circle', { cx: 11, cy: 11, r: 6.5 }],
    ['path', { d: 'm20 20-4.2-4.2' }],
  ],
  close: [
    ['path', { d: 'M6 6l12 12' }],
    ['path', { d: 'M18 6 6 18' }],
  ],
  check: [['path', { d: 'M4 12.5l5 5L20 6.5' }]],
  checkCircle: [
    ['circle', { cx: 12, cy: 12, r: 9 }],
    ['path', { d: 'M8 12.4l2.6 2.6L16 9.6' }],
  ],
  xCircle: [
    ['circle', { cx: 12, cy: 12, r: 9 }],
    ['path', { d: 'M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6' }],
  ],
  alertTriangle: [
    ['path', { d: 'M12 4 21 20H3Z' }],
    ['path', { d: 'M12 9.2v5' }],
    ['path', { d: 'M12 17.2h.01' }],
  ],
  info: [
    ['circle', { cx: 12, cy: 12, r: 9 }],
    ['path', { d: 'M12 11v5.2' }],
    ['path', { d: 'M12 7.8h.01' }],
  ],
  clock: [
    ['circle', { cx: 12, cy: 12, r: 8.6 }],
    ['path', { d: 'M12 7.4V12l3 1.8' }],
  ],
  sun: [
    ['circle', { cx: 12, cy: 12, r: 4 }],
    ['path', { d: 'M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' }],
  ],
  moon: [['path', { d: 'M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z' }]],
  menu: [
    ['path', { d: 'M4 7h16' }],
    ['path', { d: 'M4 12h16' }],
    ['path', { d: 'M4 17h16' }],
  ],
  eye: [
    ['path', { d: 'M2.5 12s3.5-6.6 9.5-6.6S21.5 12 21.5 12 18 18.6 12 18.6 2.5 12 2.5 12Z' }],
    ['circle', { cx: 12, cy: 12, r: 3 }],
  ],
  eyeOff: [
    ['path', { d: 'M10.6 6.2A9.6 9.6 0 0 1 12 5.4c6 0 9.5 6.6 9.5 6.6a17 17 0 0 1-3.4 4.2' }],
    ['path', { d: 'M6.3 8.1A17 17 0 0 0 2.5 12S6 18.6 12 18.6c2 0 3.7-.7 5.1-1.6' }],
    ['path', { d: 'M9.9 9.9a3 3 0 0 0 4.2 4.2' }],
    ['path', { d: 'M3 3l18 18' }],
  ],
  lock: [
    ['rect', { x: 5, y: 10.5, width: 14, height: 10, rx: 2.2 }],
    ['path', { d: 'M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7' }],
  ],
  shield: [
    ['path', { d: 'M12 3 20 6v6c0 4.6-3.2 7.8-8 9-4.8-1.2-8-4.4-8-9V6Z' }],
    ['path', { d: 'm8.6 12 2.4 2.4 4.4-4.4' }],
  ],
  trash: [
    ['path', { d: 'M4 7h16' }],
    ['path', { d: 'M9 7V5.2a1.2 1.2 0 0 1 1.2-1.2h3.6A1.2 1.2 0 0 1 15 5.2V7' }],
    ['path', { d: 'M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13' }],
    ['path', { d: 'M10 11v6M14 11v6' }],
  ],
  copy: [
    ['rect', { x: 9, y: 9, width: 11, height: 11, rx: 2 }],
    ['path', { d: 'M5 15V5a2 2 0 0 1 2-2h8' }],
  ],
  download: [
    ['path', { d: 'M12 4v11' }],
    ['path', { d: 'm7.5 10.5 4.5 4.5 4.5-4.5' }],
    ['path', { d: 'M5 20h14' }],
  ],
  activity: [['polyline', { points: '3 12 7 12 10 5 14 19 17 12 21 12' }]],
  pause: [
    ['rect', { x: 7, y: 5, width: 3.4, height: 14, rx: 1 }],
    ['rect', { x: 13.6, y: 5, width: 3.4, height: 14, rx: 1 }],
  ],
  infinity: [['path', { d: 'M8.2 8.6c2.1 0 3.1 3.4 5.2 3.4s3.6-3.4 5.7-3.4a3.4 3.4 0 0 1 0 6.8c-2.1 0-3.6-3.4-5.7-3.4s-3.1 3.4-5.2 3.4a3.4 3.4 0 0 1 0-6.8Z' }]],
  sparkles: [
    ['path', { d: 'M12 3.5 13.7 8 18 9.7 13.7 11.4 12 16l-1.7-4.6L6 9.7 10.3 8Z' }],
    ['path', { d: 'M18.5 15.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z' }],
  ],
  creditCard: [
    ['rect', { x: 2.6, y: 5.4, width: 18.8, height: 13.2, rx: 2.6 }],
    ['path', { d: 'M2.6 10h18.8' }],
    ['path', { d: 'M6.4 14.6h3.2' }],
  ],
  server: [
    ['rect', { x: 3, y: 4, width: 18, height: 7, rx: 2 }],
    ['rect', { x: 3, y: 13, width: 18, height: 7, rx: 2 }],
    ['path', { d: 'M7 7.5h.01M7 16.5h.01' }],
  ],
  chevronLeft: [['path', { d: 'm14.5 6-6 6 6 6' }]],
  chevronRight: [['path', { d: 'm9.5 6 6 6-6 6' }]],
  externalLink: [
    ['path', { d: 'M14 4h6v6' }],
    ['path', { d: 'M20 4 11 13' }],
    ['path', { d: 'M18 14.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.5' }],
  ],
};

const FLIP = new Set(['chevronLeft', 'chevronRight']);

export function icon(name, cls = 'icon') {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.9');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('class', cls + (FLIP.has(name) ? ' icon-flip-rtl' : ''));
  for (const [tag, attrs] of P[name] || []) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    svg.appendChild(node);
  }
  return svg;
}

export const hasIcon = (name) => Object.prototype.hasOwnProperty.call(P, name);
