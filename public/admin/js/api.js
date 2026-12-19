/* Network layer (same-origin Cloudflare Worker endpoints). */
const meta = document.querySelector('meta[name="esmairo-api-base"]');
const BASE = (meta && meta.content ? meta.content : '').replace(/\/$/, '');
const KEY_STORE = 'sen-ak';

export class RateError extends Error {
  constructor(seconds = 60) {
    super('rate');
    this.name = 'RateError';
    this.seconds = seconds;
  }
}

export function getKey() {
  try { return sessionStorage.getItem(KEY_STORE) || ''; } catch { return ''; }
}
export function setKey(k) {
  try { sessionStorage.setItem(KEY_STORE, k); } catch {}
}
export function clearKey() {
  try { sessionStorage.removeItem(KEY_STORE); } catch {}
}

export async function ping() {
  try {
    const r = await fetch(BASE + '/api/config', { cache: 'no-store' });
    return r.ok;
  } catch {
    return false;
  }
}

export async function getConfig() {
  try {
    const r = await fetch(BASE + '/api/config', { cache: 'no-store' });
    const j = await r.json();
    return j && typeof j === 'object' ? j : {};
  } catch {
    return {};
  }
}

export async function getDebug() {
  try {
    const r = await fetch(BASE + '/api/debug', { cache: 'no-store' });
    return await r.json();
  } catch {
    return {};
  }
}

/** POST /api/admin/<op> with the x-admin-key header. */
export async function api(op, body) {
  let r;
  try {
    r = await fetch(BASE + '/api/admin/' + op, {
      method: 'POST',
      cache: 'no-store',
      headers: { 'content-type': 'application/json', 'x-admin-key': getKey() },
      body: JSON.stringify(body || {}),
    });
  } catch {
    return { err: 'net' };
  }
  if (r.status === 429) throw new RateError(60);
  if (r.status === 401) return { err: 'unauthorized' };
  try {
    const j = await r.json();
    return j && typeof j === 'object' ? j : { err: 'server' };
  } catch {
    return { err: 'server' };
  }
}

/** Full snapshot used by every view. Returns null when the key is rejected. */
export async function snapshot() {
  const [u, c, o] = await Promise.all([api('users'), api('codes'), api('orders')]);
  if (!u || !u.users || !c || !c.codes || !o || !o.orders) return null;
  return { users: u.users, codes: c.codes, orders: o.orders };
}

export const errors = {
  net: 'netErr',
  unauthorized: 'invalidKey',
  server: 'netErr',
  taken: 'takenUser',
  bad_username: 'takenUser',
  short_pass: 'shortPass',
  nf: 'noResults',
  rate: 'rateLimited',
};
