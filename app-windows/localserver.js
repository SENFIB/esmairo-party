'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const hashPw = (p) => sha('sen-room|' + String(p));
/* بدون وابستگی به امکانات تازهٔ Node (روی گوشی Node 12 است) */
const b64u = (buf) => Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s) => Buffer.from(String(s).replace(/-/g, '+').replace(/_/g, '/'), 'base64');
const rid = () => crypto.randomBytes(4).toString('hex');
const tok = () => b64u(crypto.randomBytes(9));
const safeEq = (a, b) => { const A = Buffer.from(String(a)), B = Buffer.from(String(b)); return A.length === B.length && crypto.timingSafeEqual(A, B); };
/* بدون \p{L}: روی Node گوشی پشتیبانی نمی‌شود. حروف هر زبان مجاز است؛ فاصله و علامت‌های نگارشی نه */
const NAME_RE = /^[A-Za-z0-9_.\-\u00A1-\u1FFF\u200C\u2070-\u2FFF\u3001-\uFFFF]{3,20}$/;
const ROOM_RE = /^[A-Za-z0-9_\-\u00A1-\u1FFF\u200C\u2070-\u2FFF\u3001-\uFFFF]{2,32}$/;
const normRoom = (x) => { const r = String(x || '').trim().toLowerCase().slice(0, 32); return ROOM_RE.test(r) ? r : null; };
const okName = (n) => NAME_RE.test(String(n || '').trim());
const sendS = (ws, m) => { try { if (ws.readyState === 1) ws.send(m); } catch {} };
const sendJ = (ws, o) => sendS(ws, JSON.stringify(o));
/* ───────── فایل‌های سایت: همه از داخل خود برنامه ───────── */
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf',
  '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8',
};
function inside(base, rel) {
  const b = path.resolve(base);
  const f = path.resolve(path.join(b, rel));
  return f !== b && f.startsWith(b + path.sep) ? f : null;
}
function findFile(base, rel) {
  for (const c of [rel, rel + '.html']) {
    const f = inside(base, c);
    if (!f) continue;
    try { if (fs.statSync(f).isFile()) return f; } catch {}
  }
  return null;
}
const VZ = /https:\/\/cdn\.jsdelivr\.net\/npm\/vazirmatn(?:@[^\/"')\s]+)?\//g;
function readAsset(siteDir, fontDir, p) {
  let rel;
  try { rel = decodeURIComponent(p); } catch { return null; }
  const f = rel.startsWith('/_vz/') ? (fontDir ? findFile(fontDir, rel.slice(4)) : null) : findFile(siteDir, rel === '/' ? '/app4' : rel);
  if (!f) return null;
  const ext = path.extname(f).toLowerCase();
  let buf = fs.readFileSync(f);
  if (ext === '.html' || ext === '.css' || ext === '.js') {
    const t = buf.toString('utf8');
    if (t.includes('cdn.jsdelivr.net/npm/vazirmatn')) buf = Buffer.from(t.replace(VZ, '/_vz/'));
  }
  return { buf, ct: MIME[ext] || 'application/octet-stream' };
}
/* ───────── اتاق (همان منطق سرور اصلی، در حافظه) ───────── */
const cm = (m) => {
  if (!m || typeof m !== 'object') return null;
  const mode = ['file', 'url', 'live'].includes(m.mode) ? m.mode : null;
  if (!mode) return null;
  const o = { mode, type: m.type === 'audio' ? 'audio' : 'video', name: String(m.name || '').slice(0, 160) };
  if (m.size) o.size = Number(m.size) || 0;
  if (m.dur) o.dur = Number(m.dur) || 0;
  if (m.key) o.key = String(m.key).slice(0, 200);
  if (m.q) o.q = String(m.q).slice(0, 12);
  if (mode === 'url') {
    const u = String(m.url || '');
    if (!/^https?:\/\//i.test(u) || u.length > 1500) return null;
    o.url = u;
  }
  return o;
};
const cleanAct = (a) => {
  if (!a || typeof a !== 'object') return null;
  if (a.type === 'seek') return { type: 'seek', pos: Math.max(0, Number(a.pos) || 0) };
  if (a.type === 'media') { const m = cm(a.media); return m && m.mode !== 'live' ? { type: 'media', media: m } : null; }
  return null;
};
const cleanTz = (z) => {
  if (!z || typeof z !== 'object') return null;
  const t = ['link', 'img', 'aud', 'vid'].includes(z.t) ? z.t : null;
  if (!t) return null;
  if (t === 'link') {
    const u = String(z.url || '').trim();
    return /^https?:\/\//i.test(u) && u.length <= 500 ? { t, url: u } : null;
  }
  const key = String(z.key || '');
  return /^tz_[\w-]{4,48}$/.test(key) ? { t, key } : null;
};
/* پاک‌سازی گزینه‌ها؛ cur = گزینه‌های موجود (برای جلوگیری از تکرار و سقف) */
function cleanOpts(list, cur, by, max) {
  const out = [];
  let nz = cur.filter((o) => o.tz && o.tz.key).length;
  const ks = new Set(cur.map((o) => o.k));
  const ls = new Set(cur.map((o) => String(o.label).trim().toLowerCase()));
  for (const o of (Array.isArray(list) ? list : [])) {
    if (cur.length + out.length >= max) break;
    const k = String((o && o.k) ?? '').slice(0, 40);
    const label = String((o && o.label) ?? '').slice(0, 100);
    const lk = label.trim().toLowerCase();
    if (!k || !lk || ks.has(k) || ls.has(lk)) continue;
    let tz = cleanTz(o && o.tz);
    if (tz && tz.key) { if (nz >= 6) tz = null; else nz++; }
    ks.add(k); ls.add(lk);
    out.push({ k, label, desc: String((o && o.desc) ?? '').slice(0, 200), tz, act: cleanAct(o && o.act), by });
  }
  return out;
}
/* رأی‌گیری ستاره‌ای: pv = فیلم، pa = آهنگ. مرحلهٔ معرفی (add) ← مرحلهٔ رأی (vote) ← پایانِ ادمین */
const isRate = (p) => !!p && (p.kind === 'pv' || p.kind === 'pa');
const rankKey = (k) => (k === 'pv' ? 'rank_v' : k === 'pa' ? 'rank_a' : '');
const lastKey = (k) => (k === 'pv' ? 'rank_lv' : k === 'pa' ? 'rank_la' : '');
const rateStats = (p) => p.options.map((o) => {
  const rs = (p.rates && p.rates[o.k]) || {};
  let s = 0, c = 0;
  for (const n of Object.keys(rs)) { s += rs[n]; c++; }
  return { o, s, c, a: c ? s / c : 0 };
}).sort((x, y) => y.a - x.a || y.c - x.c);
function rankMerge(cur, stats) {
  const l = cur && Array.isArray(cur.l) ? cur.l.slice() : [];
  for (const x of stats) {
    if (!x.c) continue;
    const id = String(x.o.label).trim().toLowerCase();
    let e = l.find((y) => String(y.n).trim().toLowerCase() === id);
    if (!e) { e = { n: x.o.label, d: '', w: 0, s: 0, c: 0 }; l.push(e); }
    e.w = (e.w || 0) + 1;
    e.s = (e.s || 0) + x.s;
    e.c = (e.c || 0) + x.c;
    e.ts = Date.now();
    if (x.o.desc) e.d = x.o.desc;
    if (x.o.tz && x.o.tz.t === 'link') e.z = x.o.tz.url;
  }
  const av = (y) => (y.c ? y.s / y.c : 0);
  l.sort((a, b) => av(b) - av(a) || (b.c || 0) - (a.c || 0) || (b.ts || 0) - (a.ts || 0));
  return { l: l.slice(0, 150) };
}
const lastRes = (stats, by) => ({
  l: stats.map((x) => {
    const r = { n: x.o.label, d: x.o.desc || '', a: Math.round(x.a * 100) / 100, c: x.c };
    if (x.o.by) r.u = x.o.by;
    if (x.o.tz && x.o.tz.t === 'link') r.z = x.o.tz.url;
    return r;
  }),
  ts: Date.now(), by: by || '',
});
const freshS = () => ({ media: null, playing: false, pos: 0, at: Date.now(), polls: {}, owner: '', ownerName: '', open: false, allow: {}, pw: '', rk: '', inv: '', dep: '', depName: '', ban: {}, areq: {} });
/* واکنش‌های سریع (فقط شماره از کلاینت می‌آید) */
const RX = ['❤️', '😂', '👏', '🔥', '😍', '🥰', '😭', '😢', '😱', '😮', '🤯', '😡', '😴', '🥳', '🎉', '💔', '🙏', '👍', '👎', '💯'];
class Room {
  constructor(name, data, h) {
    this.name = name; this.h = h;
    this.S = Object.assign(freshS(), (data && data.S) || {});
    if (!this.S.ban || typeof this.S.ban !== 'object') this.S.ban = {};
    if (!this.S.areq || typeof this.S.areq !== 'object') this.S.areq = {};
    this.kv = new Map(Object.entries((data && data.kv) || {}));
    this.mem = new Map(); this.reqs = {}; this.pend = new Map(); this.rt = {};
  }
  dump() { return { S: this.S, kv: Object.fromEntries(this.kv) }; }
  save() { this.h.save(); }
  cur() { const S = this.S; return S.playing ? S.pos + (Date.now() - S.at) / 1000 : S.pos; }
  playObj() { return { playing: this.S.playing, pos: this.cur(), at: Date.now() }; }
  members() { return [...this.mem.values()].map((a) => ({ id: a.id, name: a.name })); }
  /* تماس و نمایش صفحه (در شبکهٔ محلی همه باز است؛ سقف ۴ نفر چون اتصال‌ها مستقیم و چندبه‌چند است) */
  callList() { return [...this.mem.values()].filter((a) => a.call).map((a) => ({ id: a.id, name: a.name, v: a.call === 2 ? 1 : 0 })); }
  scrList() { return [...this.mem.values()].filter((a) => a.scr).map((a) => ({ id: a.id, name: a.name })); }
  bcCall() { this.bc({ t: 'call', list: this.callList() }); }
  bcScr() { this.bc({ t: 'scr', list: this.scrList() }); }
  bc(o, except) { const m = JSON.stringify(o); for (const [w] of this.mem) if (w !== except) sendS(w, m); }
  dropTz(p) {
    for (const o of (p && p.options) || []) {
      if (o.tz && o.tz.key) {
        this.kv.delete(o.tz.key);
        this.bc({ t: 'set', key: o.tz.key, value: null, by: '', id: '' });
      }
    }
  }
  roomInfo() { const S = this.S; return { owner: S.ownerName || '', dep: S.depName || '', open: !!S.open, allow: Object.keys(S.allow || {}), locked: !!S.pw }; }
  isOwner(a) { return !!a && !!this.S.owner && a.name.toLowerCase() === this.S.owner; }
  isDep(a) { return !!a && !!this.S.dep && a.name.toLowerCase() === this.S.dep; }
  priv(a) { return this.isOwner(a) || this.isDep(a); }
  infoFor(a) {
    const S = this.S, o = this.roomInfo();
    if (this.isOwner(a)) o.inv = S.inv;
    if (this.priv(a)) {
      o.ban = Object.values(S.ban).map((x) => x.name);
      o.areq = Object.values(S.areq).map((x) => x.name);
    }
    return o;
  }
  bcRoom() { for (const [w, b] of this.mem) sendJ(w, { t: 'room', ...this.infoFor(b) }); }
  ownerOnline() { return this.members().some((x) => x.name.toLowerCase() === this.S.owner); }
  canPick(a) { const S = this.S; return this.isOwner(a) || S.open || !!S.allow[a.name.toLowerCase()] || !S.owner || !this.ownerOnline(); }
  findById(id) { for (const [w, b] of this.mem) if (b.id === id) return w; return null; }
  sendOwner(o) { const m = JSON.stringify(o); for (const [w, b] of this.mem) if (this.isOwner(b)) sendS(w, m); }
  prune() { const n = Date.now(); for (const k of Object.keys(this.reqs)) if (n - this.reqs[k].ts > 300000) delete this.reqs[k]; }
  request(ws, a, o) {
    this.prune();
    for (const k of Object.keys(this.reqs)) if (this.reqs[k].mid === a.id) delete this.reqs[k];
    const r = rid();
    this.reqs[r] = { rid: r, by: a.name, mid: a.id, media: o, ts: Date.now() };
    this.sendOwner({ t: 'perm-req', rid: r, by: a.name, name: o.name, type: o.type, mode: o.mode });
    sendJ(ws, { t: 'perm', st: 'wait', owner: this.S.ownerName });
  }
  /* درخواست دسترسی کاربر مسدودشده */
  reqAccess(ws, name) {
    const S = this.S, low = name.toLowerCase();
    const old = Object.keys(S.areq);
    if (!S.areq[low] && old.length >= 30) delete S.areq[old[0]];
    S.areq[low] = { name, ts: Date.now() };
    this.pend.set(ws, low);
    this.save();
    sendJ(ws, { t: 'areq', st: 'sent' });
    this.bcRoom();
  }
  answer(low, ok) { for (const [w, l] of this.pend) if (l === low) sendJ(w, { t: 'areq', st: ok ? 'ok' : 'no' }); }
  join(ws, name, q) {
    const S = this.S, low = name.toLowerCase();
    const g = (k, n) => (q.get(k) || '').slice(0, n);
    const cid = g('cid', 40);
    const rej = (code, n) => { sendJ(ws, { t: 'err', code }); try { ws.close(n, code); } catch {} };
    if (g('areq', 2) === '1') {
      if (S.owner && S.owner !== low && S.ban[low]) return this.reqAccess(ws, name);
      sendJ(ws, { t: 'areq', st: 'free' });
      try { ws.close(1000, 'free'); } catch {}
      return;
    }
    if (!S.owner) {
      const rp = g('rp', 40).trim();
      S.owner = low; S.ownerName = name;
      S.pw = rp.length >= 4 ? hashPw(rp) : '';
      S.rk = tok(); S.inv = tok();
      this.save();
    } else {
      if (S.owner !== low && S.ban[low]) return rej('banned', 4009);
      if (!S.rk) { S.rk = tok(); S.inv = tok(); this.save(); }
      if (S.pw && S.owner !== low) {
        const rp = g('rp', 40), rk = g('rk', 60), inv = g('inv', 60);
        let ok = (rk && safeEq(rk, S.rk)) || (inv && safeEq(inv, S.inv));
        if (!ok && rp) ok = safeEq(hashPw(rp), S.pw);
        if (!ok) return rej(rp ? 'bad_pw' : 'need_pw', 4008);
      }
    }
    let replaced = false;
    for (const [w, a] of [...this.mem]) {
      if (cid && a.cid === cid && a.name === name) { replaced = true; this.mem.delete(w); try { w.close(4005, 'replaced'); } catch {} }
    }
    if (!replaced && this.mem.size >= 10) return rej('full', 4003);
    if (replaced) { this.bcCall(); this.bcScr(); }
    const id = rid();
    const rec = { id, name, cid };
    this.mem.set(ws, rec);
    sendJ(ws, { t: 'init', you: { id, name }, members: this.members(), media: S.media, play: this.playObj(), now: Date.now(), polls: Object.values(S.polls), room: this.infoFor(rec), rk: S.rk });
    for (const [k, v] of this.kv) sendJ(ws, { t: 'set', key: k, value: v, init: 1 });
    const cl = this.callList();
    if (cl.length) sendJ(ws, { t: 'call', list: cl });
    const sc = this.scrList();
    if (sc.length) sendJ(ws, { t: 'scr', list: sc });
    if (S.owner === low) {
      this.prune();
      for (const r of Object.values(this.reqs)) sendJ(ws, { t: 'perm-req', rid: r.rid, by: r.by, name: r.media.name, type: r.media.type, mode: r.media.mode });
    }
    if (!replaced) this.bc({ t: 'log', k: 'join', name, members: this.members() }, ws);
    if (this.priv(rec)) this.bcRoom();
  }
  setMedia(m, byName, byId) {
    const S = this.S;
    const o = { ...m, id: rid(), by: byName };
    if (o.mode === 'live') o.owner = byId;
    S.media = o; S.playing = false; S.pos = 0; S.at = Date.now();
    this.save();
    this.bc({ t: 'media', media: o, play: this.playObj(), by: byName });
  }
  resolve(id, force) {
    const S = this.S;
    const p = S.polls[id]; if (!p) return;
    /* رأی‌گیری ستاره‌ای: فقط با دستور ادمین تمام می‌شود */
    if (isRate(p)) {
      if (!force) return;
      const st = rateStats(p);
      const has = st.some((x) => x.c > 0);
      this.dropTz(p);
      delete S.polls[id];
      if (!has) { this.save(); this.bc({ t: 'poll-end', id, k: null }); return; }
      const key = rankKey(p.kind), lk = lastKey(p.kind);
      const val = rankMerge(this.kv.get(key), st);
      const last = lastRes(st, p.by);
      this.kv.set(key, val); this.kv.set(lk, last);
      this.save();
      this.bc({ t: 'set', key, value: val, by: '', id: '' });
      this.bc({ t: 'set', key: lk, value: last, by: '', id: '' });
      this.bc({ t: 'poll-end', id, k: 'rank', kind: p.kind, title: p.title, n: st.length });
      return;
    }
    /* رأی‌گیری بله/خیر */
    const names = new Set(this.members().map((x) => x.name.toLowerCase()));
    const voted = Object.keys(p.votes).filter((n) => names.has(n));
    if (!force && (names.size === 0 || voted.length < names.size)) return;
    const cnt = {};
    for (const n of voted) cnt[p.votes[n]] = (cnt[p.votes[n]] || 0) + 1;
    const ent = Object.entries(cnt).sort((x, y) => y[1] - x[1]);
    if (!ent.length) { this.dropTz(p); delete S.polls[id]; this.save(); this.bc({ t: 'poll-end', id, k: null }); return; }
    if (ent.length > 1 && ent[0][1] === ent[1][1]) { p.votes = {}; this.save(); this.bc({ t: 'poll-tie', poll: p }); return; }
    const opt = p.options.find((o) => o.k === ent[0][0]);
    this.dropTz(p);
    delete S.polls[id];
    this.bc({ t: 'poll-end', id, k: opt.k, label: opt.label, kind: p.kind, title: p.title });
    if (opt.act && opt.act.type === 'seek') {
      S.pos = opt.act.pos; S.at = Date.now(); this.save();
      this.bc({ t: 'seek', pos: S.pos, playing: S.playing, at: S.at, by: null });
    } else if (opt.act && opt.act.type === 'media') this.setMedia(opt.act.media, p.by, '');
    else this.save();
  }
  onMsg(ws, raw) {
    if (raw === 'ping') { sendS(ws, 'pong'); return; }
    if (raw.length > 900000) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    const a = this.mem.get(ws); if (!a || !m || typeof m !== 'object') return;
    const S = this.S;
    switch (m.t) {
      case 'time': sendJ(ws, { t: 'time', c: m.c, s: Date.now() }); break;
      case 'get-state': sendJ(ws, { t: 'state', media: S.media, play: this.playObj() }); break;
      case 'chat': {
        const text = String(m.text || '').trim().slice(0, 500);
        if (text) this.bc({ t: 'chat', id: a.id, name: a.name, text, ts: Date.now() });
        break;
      }
      case 'react': {
        const e = RX[Number(m.i)];
        if (!e) break;
        const n = Date.now();
        if (n - (this.rt[a.id] || 0) < 250) break;
        this.rt[a.id] = n;
        this.bc({ t: 'react', e, name: a.name, id: a.id });
        break;
      }
      case 'call-join': {
        const v = m.v ? 2 : 1;
        if (!a.call && this.callList().length >= 4) { sendJ(ws, { t: 'call-no', why: 'full' }); break; }
        if (a.call !== v) { a.call = v; this.bcCall(); }
        break;
      }
      case 'call-cam': {
        if (!a.call) break;
        const v = m.v ? 2 : 1;
        if (a.call !== v) { a.call = v; this.bcCall(); }
        break;
      }
      case 'call-leave': { if (a.call) { a.call = 0; this.bcCall(); } break; }
      case 'csig': {
        if (!a.call) return;
        const w = this.findById(m.to), b = w && this.mem.get(w);
        if (b && b.call) sendJ(w, { t: 'csig', from: a.id, d: m.d });
        break;
      }
      case 'scr-start': {
        if (a.scr) { this.bcScr(); break; }
        if (this.scrList().length >= 4) { sendJ(ws, { t: 'scr-no', why: 'full' }); break; }
        a.scr = 1; this.bcScr();
        break;
      }
      case 'scr-stop': { if (a.scr) { a.scr = 0; this.bcScr(); } break; }
      case 'ssig': {
        const w = this.findById(m.to), b = w && this.mem.get(w);
        if (b && (a.scr || b.scr)) sendJ(w, { t: 'ssig', from: a.id, d: m.d });
        break;
      }
      case 'media': {
        const o = cm(m.media); if (!o) break;
        if (this.canPick(a)) this.setMedia(o, a.name, a.id); else this.request(ws, a, o);
        break;
      }
      case 'perm-res': {
        if (!this.isOwner(a)) return;
        const r = this.reqs[m.rid]; if (!r) return;
        delete this.reqs[m.rid];
        const to = this.findById(r.mid);
        if (m.ok) {
          if (m.always) { S.allow[r.by.toLowerCase()] = 1; this.save(); this.bcRoom(); }
          if (Date.now() - r.ts < 300000) this.setMedia(r.media, r.by, r.mid);
          if (to) sendJ(to, { t: 'perm', st: 'ok' });
        } else if (to) sendJ(to, { t: 'perm', st: 'no' });
        break;
      }
      case 'room-set': {
        if (!this.isOwner(a)) return;
        if (typeof m.open === 'boolean') S.open = m.open;
        if (m.clearAllow) S.allow = {};
        if (typeof m.revoke === 'string') delete S.allow[m.revoke.toLowerCase()];
        if (typeof m.owner === 'string') {
          const t = this.members().find((x) => x.name.toLowerCase() === m.owner.toLowerCase());
          if (t) {
            S.owner = t.name.toLowerCase(); S.ownerName = t.name;
            if (S.dep === S.owner) { S.dep = ''; S.depName = ''; }
          }
        }
        if (typeof m.pass === 'string') {
          const p = m.pass.trim().slice(0, 40);
          if (p === '' || p.length >= 4) { S.pw = p ? hashPw(p) : ''; S.rk = tok(); this.bc({ t: 'rk', rk: S.rk }); }
        }
        if (m.newInv) S.inv = tok();
        this.save(); this.bcRoom();
        break;
      }
      /* معاون: فقط ادمین */
      case 'dep': {
        if (!this.isOwner(a)) return;
        const n = String(m.name || '').trim().toLowerCase();
        if (!n) {
          if (S.dep) {
            const old = S.depName;
            S.dep = ''; S.depName = '';
            this.save(); this.bcRoom();
            this.bc({ t: 'log', k: 'undep', name: old, by: a.name, members: this.members() });
          }
          break;
        }
        if (n === S.owner) return;
        const t = this.members().find((x) => x.name.toLowerCase() === n);
        if (!t) return;
        S.dep = n; S.depName = t.name;
        this.save(); this.bcRoom();
        this.bc({ t: 'log', k: 'dep', name: t.name, by: a.name, members: this.members() });
        break;
      }
      /* اخراج و مسدودکردن: ادمین (همه) و معاون (فقط اعضای عادی) */
      case 'kick': {
        if (!this.priv(a)) return;
        const n = String(m.name || '').trim().toLowerCase();
        if (!n || n === a.name.toLowerCase() || n === S.owner) return;
        if (!this.isOwner(a) && n === S.dep) return;
        const hit = [...this.mem].filter(([, b]) => b.name.toLowerCase() === n);
        if (!hit.length) return;
        const nm = hit[0][1].name;
        const keys = Object.keys(S.ban);
        if (!S.ban[n] && keys.length >= 100) delete S.ban[keys[0]];
        S.ban[n] = { name: nm, ts: Date.now(), by: a.name };
        delete S.areq[n]; delete S.allow[n];
        if (S.dep === n) { S.dep = ''; S.depName = ''; }
        for (const [w] of hit) {
          sendJ(w, { t: 'err', code: 'banned' });
          this.mem.delete(w);
          try { w.close(4009, 'banned'); } catch {}
        }
        this.save();
        this.bc({ t: 'log', k: 'kick', name: nm, by: a.name, members: this.members() });
        this.bcRoom(); this.bcCall(); this.bcScr();
        for (const id of Object.keys(S.polls)) this.resolve(id, false);
        break;
      }
      /* اجازهٔ ورود دوباره / پاسخ به درخواست دسترسی */
      case 'unban': case 'areq-res': {
        if (!this.priv(a)) return;
        const n = String(m.name || '').trim().toLowerCase();
        if (!n) return;
        const ok = m.t === 'unban' ? true : !!m.ok;
        const had = S.ban[n];
        const nm = (S.areq[n] && S.areq[n].name) || (had && had.name) || n;
        delete S.areq[n];
        if (ok && had) {
          delete S.ban[n];
          this.bc({ t: 'log', k: 'unban', name: nm, by: a.name, members: this.members() });
        }
        this.save(); this.bcRoom();
        this.answer(n, ok);
        break;
      }
      case 'room-delete': {
        if (!this.isOwner(a)) return;
        this.bc({ t: 'room-deleted', by: a.name });
        for (const [w] of [...this.mem]) { try { w.close(4006, 'deleted'); } catch {} }
        this.mem.clear();
        this.h.del(this.name);
        break;
      }
      case 'play': case 'pause': case 'seek': {
        const pos = Math.max(0, Number(m.pos) || 0);
        if (m.t === 'play') { S.playing = true; S.pos = pos; }
        else if (m.t === 'pause') { S.playing = false; S.pos = pos; }
        else S.pos = pos;
        S.at = Date.now(); this.save();
        this.bc({ t: m.t, pos: S.pos, playing: S.playing, at: S.at, by: a.name, id: a.id });
        break;
      }
      case 'ended': {
        if (S.media && S.media.id === m.mid) {
          const nx = cm(m.next);
          if (nx) this.setMedia(nx, a.name, a.id);
          else { S.playing = false; S.at = Date.now(); this.save(); this.bc({ t: 'pause', pos: S.pos, playing: false, at: S.at, by: null }); }
        }
        break;
      }
      case 'sig': {
        for (const [w, b] of this.mem) if (b.id === m.to) sendJ(w, { t: 'sig', from: a.id, data: m.data });
        break;
      }
      case 'relay': this.bc({ t: 'relay', from: a.id, data: m.data }, ws); break;
      case 'set': {
        const key = String(m.key || '').slice(0, 64);
        if (!/^[\w:.-]+$/.test(key)) return;
        /* فهرست رتبه‌ها فقط به دست ادمین پاک یا ویرایش می‌شود */
        if (key.startsWith('rank_') && !this.isOwner(a)) return;
        if (m.value === null || m.value === undefined) this.kv.delete(key);
        else {
          if (JSON.stringify(m.value).length > 600000) return;
          this.kv.set(key, m.value);
        }
        this.save();
        this.bc({ t: 'set', key, value: m.value === undefined ? null : m.value, by: a.name, id: a.id });
        break;
      }
      case 'poll-start': {
        const p = m.poll || {};
        const kind = String(p.kind || '').slice(0, 20);
        const rk = kind === 'pv' || kind === 'pa';
        const options = cleanOpts(p.options, [], a.name, 20);
        if (options.length < (rk ? 1 : 2) || Object.keys(S.polls).length >= 5) return;
        if (rk && Object.values(S.polls).some((x) => x.kind === kind)) return;
        const title = kind === 'pv' ? '🎬 امشب چی ببینیم؟' : kind === 'pa' ? '🎵 امشب چی گوش بدیم؟' : String(p.title || '').slice(0, 120);
        const id = rid();
        S.polls[id] = { id, kind, title, options, votes: {}, rates: {}, phase: rk ? 'add' : 'vote', by: a.name, ts: Date.now() };
        this.save();
        this.bc({ t: 'poll', poll: S.polls[id], isNew: true });
        break;
      }
      /* معرفی فیلم/آهنگ تازه: هر عضو، تا وقتی ادمین معرفی را نبسته */
      case 'poll-add': {
        const p = S.polls[String(m.id)];
        if (!p || !isRate(p) || p.phase !== 'add') return;
        const add = cleanOpts(m.options, p.options, a.name, 20);
        if (!add.length) return;
        p.options.push(...add);
        this.save();
        this.bc({ t: 'poll', poll: p });
        break;
      }
      /* بستن مرحلهٔ معرفی: فقط ادمین */
      case 'poll-lock': {
        if (!this.isOwner(a)) return;
        const p = S.polls[String(m.id)];
        if (!p || !isRate(p) || p.phase !== 'add') return;
        p.phase = 'vote';
        this.save();
        this.bc({ t: 'poll', poll: p });
        break;
      }
      /* حذف یک مورد: معرفی‌کننده (تا پیش از بستن معرفی) یا ادمین */
      case 'poll-rm': {
        const p = S.polls[String(m.id)];
        if (!p || !isRate(p)) return;
        const o = p.options.find((x) => x.k === String(m.k));
        if (!o) return;
        if (!(this.isOwner(a) || (p.phase === 'add' && o.by === a.name))) return;
        this.dropTz({ options: [o] });
        p.options = p.options.filter((x) => x.k !== o.k);
        if (p.rates) delete p.rates[o.k];
        if (!p.options.length) {
          delete S.polls[p.id];
          this.save();
          this.bc({ t: 'poll-end', id: p.id, k: null });
          break;
        }
        this.save();
        this.bc({ t: 'poll', poll: p });
        break;
      }
      case 'vote': {
        const p = S.polls[m.id];
        if (!p || isRate(p) || !p.options.some((o) => o.k === m.k)) return;
        p.votes[a.name.toLowerCase()] = m.k;
        this.save();
        this.bc({ t: 'poll', poll: p });
        this.resolve(p.id, false);
        break;
      }
      case 'rate': {
        const p = S.polls[m.id];
        if (!p || !isRate(p) || !p.options.some((o) => o.k === m.k)) return;
        const v = Math.round(Number(m.v));
        if (!p.rates) p.rates = {};
        const r = p.rates[m.k] || (p.rates[m.k] = {});
        const n = a.name.toLowerCase();
        if (v >= 1 && v <= 5) r[n] = v; else delete r[n];
        this.save();
        this.bc({ t: 'poll', poll: p });
        break;
      }
      case 'poll-end': {
        const p = S.polls[String(m.id)];
        if (!p) break;
        if (!(this.isOwner(a) || (!isRate(p) && p.by === a.name))) return;
        this.resolve(p.id, true);
        break;
      }
      case 'poll-del': {
        if (!this.isOwner(a)) return;
        const p = S.polls[String(m.id)];
        if (!p) break;
        this.dropTz(p);
        delete S.polls[p.id];
        this.save();
        this.bc({ t: 'poll-end', id: p.id, k: null });
        break;
      }
    }
  }
  gone(ws) {
    this.pend.delete(ws);
    const a = this.mem.get(ws); if (!a) return;
    this.mem.delete(ws);
    if (a.call) this.bcCall();
    if (a.scr) this.bcScr();
    const members = this.members();
    this.bc({ t: 'log', k: 'leave', name: a.name, members });
    for (const id of Object.keys(this.S.polls)) this.resolve(id, false);
    if (!members.length) {
      const S = this.S;
      if (S.playing) { S.pos = this.cur(); S.playing = false; S.at = Date.now(); }
      /* رأی‌گیری ستاره‌ای می‌ماند تا ادمین ببندد؛ فقط بله/خیرها پاک می‌شوند */
      for (const id of Object.keys(S.polls)) {
        if (!isRate(S.polls[id])) { this.dropTz(S.polls[id]); delete S.polls[id]; }
      }
      this.save();
    }
  }
}
/* ───────── سرور ───────── */
function startLocal(opt) {
  const dir = opt.dir, siteDir = opt.siteDir, fontDir = opt.fontDir || null;
  fs.mkdirSync(dir, { recursive: true });
  const rf = path.join(dir, 'rooms.json');
  const rooms = new Map();
  let tm = 0;
  const save = () => {
    clearTimeout(tm);
    tm = setTimeout(() => {
      const o = {}; rooms.forEach((r, k) => { o[k] = r.dump(); });
      try { fs.writeFileSync(rf, JSON.stringify(o)); } catch {}
    }, 800);
  };
  const h = { save, del: (n) => { rooms.delete(n); save(); } };
  try { const o = JSON.parse(fs.readFileSync(rf, 'utf8')); for (const k in o) rooms.set(k, new Room(k, o[k], h)); } catch {}
  const J = (res, o, s = 200) => { res.writeHead(s, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
  const userObj = (n) => ({ name: n, exp: Date.now() + 3650 * 864e5, active: true, created: Date.now() });
  const mkTok = (n) => 'L.' + b64u(Buffer.from(n, 'utf8'));
  const rdTok = (t) => {
    t = String(t || ''); if (!t.startsWith('L.')) return null;
    try { const n = unb64u(t.slice(2)).toString('utf8'); return okName(n) ? n : null; } catch { return null; }
  };
  const readBody = (req) => new Promise((ok) => {
    let d = '';
    req.on('data', (c) => { d += c; if (d.length > 200000) req.destroy(); });
    req.on('end', () => { try { ok(JSON.parse(d || '{}')); } catch { ok({}); } });
    req.on('error', () => ok({}));
  });
  async function api(req, res, u) {
    const p = u.pathname;
    const b = req.method === 'POST' ? await readBody(req) : {};
    if (p === '/api/config') return J(res, { contact: '' });
    if (p === '/api/debug') return J(res, { v: 4, local: true });
    if (p === '/api/register' || p === '/api/login') {
      const n = String(b.username || '').trim();
      if (!okName(n)) return J(res, { err: 'bad_username' }, 400);
      if (!String(b.password || '')) return J(res, { err: 'short_pass' }, 400);
      return J(res, { token: mkTok(n), user: userObj(n) });
    }
    const bearer = (req.headers.authorization || '').replace(/^Bearer\s+/i, '') || u.searchParams.get('token');
    const n = rdTok(bearer);
    if (!n) return J(res, { err: 'relogin' }, 401);
    if (p === '/api/me' || p === '/api/redeem') return J(res, { ok: 1, user: userObj(n) });
    /* شبکهٔ محلی: بدون STUN/TURN (اتصال مستقیم داخل همان شبکه) */
    if (p === '/api/ice') return J(res, { iceServers: [] });
    if (p === '/api/room-info') {
      const room = normRoom(b.room);
      if (!room) return J(res, { err: 'bad_room' }, 400);
      const r = rooms.get(room);
      return J(res, { exists: !!(r && r.S.owner), locked: !!(r && r.S.pw) });
    }
    J(res, { err: 'nf' }, 404);
  }
  const noSite = '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;background:#040b18;color:#fff;padding:30px;direction:rtl"><h2>SENParty</h2><p>این نسخه‌ی برنامه فایل‌های سایت را همراه خود ندارد. نسخه‌ی جدید برنامه را از GitHub Actions دانلود کن.</p>';
  const srv = http.createServer(async (req, res) => {
    let isApi = false;
    try {
      const u = new URL(req.url, 'http://x');
      const p = u.pathname;
      if (p.startsWith('/api/')) { isApi = true; return await api(req, res, u); }
      if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
      if (p.startsWith('/admin')) { res.writeHead(404); return res.end('local mode'); }
      const a = readAsset(siteDir, fontDir, p);
      if (!a) {
        if (p === '/') { res.writeHead(503, { 'content-type': 'text/html; charset=utf-8' }); return res.end(noSite); }
        res.writeHead(404); return res.end('not found');
      }
      res.writeHead(200, { 'content-type': a.ct, 'cache-control': 'no-cache' });
      res.end(req.method === 'HEAD' ? undefined : a.buf);
    } catch (e) {
      try {
        if (isApi) { res.writeHead(500, { 'content-type': 'application/json; charset=utf-8' }); res.end('{"err":"server"}'); }
        else { res.writeHead(500); res.end('error'); }
      } catch {}
    }
  });
  const wss = new WebSocketServer({ noServer: true, maxPayload: 1000000 });
  srv.on('upgrade', (req, sock, head) => {
    let u; try { u = new URL(req.url, 'http://x'); } catch { sock.destroy(); return; }
    if (u.pathname !== '/ws') { sock.destroy(); return; }
    wss.handleUpgrade(req, sock, head, (ws) => conn(ws, u));
  });
  function conn(ws, u) {
    const q = u.searchParams;
    const rej = (code, n) => { sendJ(ws, { t: 'err', code }); try { ws.close(n, code); } catch {} };
    ws.on('error', () => {});
    const name = rdTok(q.get('token'));
    if (!name) return rej('relogin', 4001);
    const room = normRoom(q.get('room'));
    if (!room) return rej('bad_room', 4004);
    let r = rooms.get(room);
    if (!r || !r.S.owner) {
      if (q.get('create') !== '1' || q.get('areq') === '1') return rej('no_room', 4007);
      r = new Room(room, null, h); rooms.set(room, r);
    }
    ws.on('message', (d, bin) => { if (!bin) r.onMsg(ws, d.toString()); });
    ws.on('close', () => r.gone(ws));
    r.join(ws, name, q);
  }
  const stat = () => {
    let clients = 0; rooms.forEach((r) => { clients += r.mem.size; });
    return {
      siteOk: !!findFile(siteDir, '/app4'),
      fontOk: !!(fontDir && findFile(fontDir, '/Vazirmatn-font-face.css')),
      rooms: rooms.size, clients,
    };
  };
  return new Promise((resolve, reject) => {
    let port = opt.port || 8787, tries = 0;
    srv.on('error', (e) => {
      if (e.code === 'EADDRINUSE' && tries++ < 5) { port++; srv.listen(port, '0.0.0.0'); } else reject(e);
    });
    srv.on('listening', () => resolve({ port, stat, close: () => { try { srv.close(); wss.close(); } catch {} } }));
    srv.listen(port, '0.0.0.0');
  });
}
module.exports = { startLocal };
