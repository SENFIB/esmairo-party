(() => {
'use strict';
const SEN = window.SEN; if (!SEN) return;
const { $, $$, st } = SEN;
/* ───────── متن‌ها ───────── */
SEN.addI18n({
  fa: {
    welcome: 'وارد اتاق «{room}» شدی', j_join: '{name} وارد اتاق شد', j_leave: '{name} از اتاق رفت',
    a_play: '{name} {what} را پخش کرد', a_pause: '{name} {what} را متوقف کرد', a_seek: '{name} {what} را به {time} برد',
    m_pick: '{name} «{title}» را انتخاب کرد', m_live: '{name} پخش زنده را شروع کرد',
    what_video: 'فیلم', what_audio: 'آهنگ', you: 'تو', offline: 'به اتاق وصل نیستی',
    j_kick: '{name} توسط {by} از اتاق اخراج شد', j_dep: '{name} توسط {by} معاون اتاق شد',
    j_undep: '{by} معاونت {name} را برداشت', j_unban: '{by} اجازهٔ ورود دوباره به {name} داد',
    j_clock: '{by} گفتگو را قفل کرد', j_cunlock: '{by} قفل گفتگو را باز کرد',
    'ro.admin': 'ادمین', 'ro.dep': 'معاون', 'ro.mkdep': '🛡 معاون', 'ro.undep': '✕ معاونت', 'ro.kick': '🚪 اخراج',
    'ro.kickAsk': '«{name}» از اتاق اخراج شود؟ دیگر نمی‌تواند وارد شود، مگر اینکه درخواست بدهد و پذیرفته شود.',
    'ro.nick': '🏷 لقب', 'ro.nickSave': '✔ ثبت', 'ro.nickCancel': '✕', 'ro.nickPh': 'لقب (مثلاً راننده)',
    'ro.nickOwn': 'این عضو لقب شخصی خودش را دارد و همان نمایش داده می‌شود.',
    'ck.bar': 'گفتگو توسط {role} ({name}) قفل شده است', 'ck.admin': 'مدیر', 'ck.dep': 'معاون',
    'ck.on': 'قفل کردن گفتگو', 'ck.off': 'باز کردن قفل گفتگو', 'ck.no': 'گفتگو قفل است',
  },
  en: {
    welcome: 'You joined room "{room}"', j_join: '{name} joined the room', j_leave: '{name} left the room',
    a_play: '{name} played {what}', a_pause: '{name} paused {what}', a_seek: '{name} jumped to {time}',
    m_pick: '{name} picked "{title}"', m_live: '{name} started a live stream',
    what_video: 'the movie', what_audio: 'the song', you: 'you', offline: 'Not connected to the room',
    j_kick: '{name} was kicked out by {by}', j_dep: '{name} became room deputy by {by}',
    j_undep: '{by} removed {name} as deputy', j_unban: '{by} allowed {name} back in',
    j_clock: '{by} locked the chat', j_cunlock: '{by} unlocked the chat',
    'ro.admin': 'Admin', 'ro.dep': 'Deputy', 'ro.mkdep': '🛡 Deputy', 'ro.undep': '✕ Deputy', 'ro.kick': '🚪 Kick',
    'ro.kickAsk': 'Kick “{name}” out of the room? They cannot come back unless they request access and are accepted.',
    'ro.nick': '🏷 Title', 'ro.nickSave': '✔ Save', 'ro.nickCancel': '✕', 'ro.nickPh': 'Title (e.g. Driver)',
    'ro.nickOwn': 'This member set their own title, so that one is shown.',
    'ck.bar': 'The chat is locked by the {role} ({name})', 'ck.admin': 'admin', 'ck.dep': 'deputy',
    'ck.on': 'Lock the chat', 'ck.off': 'Unlock the chat', 'ck.no': 'The chat is locked',
  },
  ar: {
    welcome: 'دخلت الغرفة «{room}»', j_join: '{name} دخل الغرفة', j_leave: '{name} غادر الغرفة',
    a_play: '{name} شغّل {what}', a_pause: '{name} أوقف {what} مؤقتاً', a_seek: '{name} انتقل إلى {time}',
    m_pick: '{name} اختار «{title}»', m_live: '{name} بدأ بثاً مباشراً',
    what_video: 'الفيلم', what_audio: 'الأغنية', you: 'أنت', offline: 'غير متصل بالغرفة',
    j_kick: 'تم طرد {name} بواسطة {by}', j_dep: 'أصبح {name} نائب المشرف بواسطة {by}',
    j_undep: 'أزال {by} {name} من منصب النائب', j_unban: 'سمح {by} لـ {name} بالدخول مجدداً',
    j_clock: 'قفل {by} الدردشة', j_cunlock: 'فتح {by} قفل الدردشة',
    'ro.admin': 'مشرف', 'ro.dep': 'نائب', 'ro.mkdep': '🛡 نائب', 'ro.undep': '✕ النيابة', 'ro.kick': '🚪 طرد',
    'ro.kickAsk': 'طرد «{name}» من الغرفة؟ لن يستطيع العودة إلا إذا طلب الدخول وتم قبوله.',
    'ro.nick': '🏷 لقب', 'ro.nickSave': '✔ حفظ', 'ro.nickCancel': '✕', 'ro.nickPh': 'اللقب (مثلاً السائق)',
    'ro.nickOwn': 'هذا العضو وضع لقبه الشخصي، لذلك يظهر لقبه.',
    'ck.bar': 'الدردشة مقفلة بواسطة {role} ({name})', 'ck.admin': 'المشرف', 'ck.dep': 'النائب',
    'ck.on': 'قفل الدردشة', 'ck.off': 'فتح قفل الدردشة', 'ck.no': 'الدردشة مقفلة',
  },
});
/* ───────── اعداد و زمان ───────── */
const DIG = { fa: '۰۱۲۳۴۵۶۷۸۹', ar: '٠١٢٣٤٥٦٧٨٩' };
const num = (s) => { const d = DIG[st.lang]; return d ? String(s).replace(/\d/g, (x) => d[x]) : String(s); };
const p2 = (n) => String(n).padStart(2, '0');
const fmt = (sec) => {
  sec = Math.max(0, Math.floor(Number(sec) || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return num(h ? `${h}:${p2(m)}:${p2(s)}` : `${m}:${p2(s)}`);
};
SEN.num = num; SEN.fmtTime = fmt;
const lc = (s) => String(s || '').toLowerCase();
/* ───────── لقب‌ها ───────── */
// own: لقب شخصی (Premium)، adm: لقبی که ادمین اتاق داده؛ لقب شخصی اولویت دارد
let NK = { own: {}, adm: {} };
const nickOf = (name) => { const k = lc(name); return (NK.own && NK.own[k]) || (NK.adm && NK.adm[k]) || ''; };
const disp = (name) => { const n = nickOf(name); return n ? name + ' (' + n + ')' : name; };
SEN.dispName = disp; SEN.nickOf = nickOf;
/* ───────── تب‌ها ───────── */
// فیلم و موزیک دو تب جدا هستند؛ هر دو از یک پنل استفاده می‌کنند ولی هر کدام فقط نوع خودش را نشان می‌دهد
const PANELS = { chat: 'pChat', movie: 'pLib', music: 'pLib', lib: 'pLib', lyric: 'pLyric', vote: 'pVote' };
let tab = 'chat', unread = 0;
const msgs = $('#msgs');
const atBottom = () => msgs.scrollHeight - msgs.scrollTop - msgs.clientHeight < 80;
const toBottom = () => { msgs.scrollTop = msgs.scrollHeight; };
function setUnread(n) {
  unread = n;
  const u = $('#unread');
  u.hidden = !n; u.textContent = n > 99 ? '99+' : num(n);
}
SEN.showTab = (name) => {
  if (!PANELS[name]) return;
  tab = name;
  const target = PANELS[name];
  $$('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === name));
  Object.keys(PANELS).forEach((k) => { const el = $('#' + PANELS[k]); if (el) el.classList.toggle('on', PANELS[k] === target); });
  if (name === 'chat') { setUnread(0); requestAnimationFrame(toBottom); }
  SEN.emit('tab', name);
};
$('#tabs').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-tab]');
  if (b) SEN.showTab(b.dataset.tab);
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && tab === 'chat') setUnread(0); });
/* ───────── پیام‌های سیستمی ───────── */
let last = null;      // آخرین پیام گفتگو: { name, ts }
let lastSeek = null;  // آخرین پیام جلو/عقب: { el, name, ts }
function renderSys(el) {
  const p = JSON.parse(el.dataset.p || '{}');
  if (p.wk) p.what = SEN.t(p.wk);
  if (p.sec !== undefined) p.time = fmt(p.sec);
  el.textContent = SEN.t(el.dataset.k, p);
}
function trim() { while (msgs.children.length > 300) msgs.firstChild.remove(); }
function sys(k, p) {
  const stick = atBottom();
  const el = document.createElement('div');
  el.className = 'sys';
  el.dataset.k = k; el.dataset.p = JSON.stringify(p || {});
  renderSys(el);
  msgs.appendChild(el);
  last = null; trim();
  if (stick) toBottom();
  return el;
}
SEN.sys = sys;
SEN.on('lang', () => { $$('.sys', msgs).forEach(renderSys); if (unread) setUnread(unread); });
/* ───────── پیام‌های گفتگو ───────── */
const same = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase();
function addChat(m) {
  const mine = same(m.name, st.user && st.user.name);
  const stick = atBottom() || mine;
  const ts = m.ts || Date.now();
  const cont = !!(last && same(last.name, m.name) && ts - last.ts < 120000);
  const el = document.createElement('div');
  el.className = 'msg' + (mine ? ' me' : '') + (cont ? ' cont' : '');
  if (!mine && !cont) {
    const nm = document.createElement('span');
    nm.className = 'nm'; nm.dataset.n = m.name; nm.textContent = disp(m.name);
    el.appendChild(nm);
  }
  const tx = document.createElement('div');
  tx.dir = 'auto'; tx.textContent = m.text;
  el.appendChild(tx);
  msgs.appendChild(el);
  last = { name: m.name, ts };
  lastSeek = null;
  trim();
  if (stick) toBottom();
  if (!mine && (tab !== 'chat' || document.hidden)) setUnread(unread + 1);
}
SEN.on('ws:chat', addChat);
$('#chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const inp = $('#chatIn');
  const text = inp.value.trim();
  if (!text) return;
  if (!SEN.send({ t: 'chat', text })) { SEN.toast(SEN.t('offline')); return; }
  inp.value = '';
});
/* ───────── قفل گفتگو (فقط ادمین و معاون) ───────── */
let rinfo = null, cLock = '';
function lockBar() {
  let b = $('#chatLockBar');
  if (b) return b;
  const f = $('#chatForm');
  if (!f || !f.parentNode) return null;
  b = document.createElement('div');
  b.id = 'chatLockBar'; b.hidden = true; b.dir = 'auto';
  f.parentNode.insertBefore(b, f);
  return b;
}
function lockBtn() {
  let b = $('#chatLockBtn');
  if (b) return b;
  const f = $('#chatForm');
  if (!f) return null;
  b = document.createElement('button');
  b.type = 'button'; b.id = 'chatLockBtn'; b.className = 'ib'; b.hidden = true;
  b.textContent = '🔓';
  b.onclick = () => { SEN.send({ t: 'chat-lock', on: !cLock }); };
  const eb = $('#emoBtn');
  if (eb && eb.parentNode === f) f.insertBefore(b, eb); else f.appendChild(b);
  return b;
}
function applyLock() {
  const ri = rinfo || {}, meN = lc(st.user && st.user.name);
  const priv = !!meN && (lc(ri.owner) === meN || lc(ri.dep) === meN);
  const bar = lockBar(), btn = lockBtn(), inp = $('#chatIn');
  if (btn) {
    btn.hidden = !priv;
    btn.textContent = cLock ? '🔒' : '🔓';
    btn.title = SEN.t(cLock ? 'ck.off' : 'ck.on');
  }
  if (inp) inp.disabled = !!cLock && !priv;
  if (bar) {
    bar.hidden = !cLock;
    if (cLock) {
      const role = SEN.t(lc(cLock) === lc(ri.owner) ? 'ck.admin' : 'ck.dep');
      bar.textContent = '🔒 ' + SEN.t('ck.bar', { role, name: cLock });
    }
  }
}
SEN.on('ws:room', (m) => { rinfo = m || null; cLock = (m && m.cl) || ''; applyLock(); });
SEN.on('ws:chat-no', () => { SEN.toast(SEN.t('ck.no')); });
SEN.on('lang', applyLock);
/* ───────── رویدادهای اتاق ───────── */
let cur = null; // رسانه‌ی فعلی
const wk = () => (cur && cur.type === 'audio' ? 'what_audio' : 'what_video');
SEN.on('room:enter', () => { msgs.textContent = ''; last = null; lastSeek = null; cur = null; setUnread(0); NK = { own: {}, adm: {} }; rinfo = null; cLock = ''; applyLock(); SEN.showTab('chat'); });
SEN.on('room:leave', () => { msgs.textContent = ''; last = null; lastSeek = null; cur = null; setUnread(0); NK = { own: {}, adm: {} }; rinfo = null; cLock = ''; editing = ''; applyLock(); });
SEN.on('ws:init', (m, re) => {
  cur = m.media || null;
  rinfo = m.room || null; cLock = (rinfo && rinfo.cl) || '';
  applyLock();
  if (!re) sys('welcome', { room: st.room });
  renderMembers();
});
SEN.on('ws:log', (m) => {
  if (m.k === 'join') sys('j_join', { name: m.name });
  else if (m.k === 'leave') sys('j_leave', { name: m.name });
  else if (m.k === 'kick') sys('j_kick', { name: m.name, by: m.by });
  else if (m.k === 'dep') sys('j_dep', { name: m.name, by: m.by });
  else if (m.k === 'undep') sys('j_undep', { name: m.name, by: m.by });
  else if (m.k === 'unban') sys('j_unban', { name: m.name, by: m.by });
  else if (m.k === 'clock') sys('j_clock', { by: m.by });
  else if (m.k === 'cunlock') sys('j_cunlock', { by: m.by });
  renderMembers();
});
SEN.on('ws:media', (m) => {
  cur = m.media || null;
  if (!cur) return;
  if (cur.mode === 'live') sys('m_live', { name: m.by });
  else sys('m_pick', { name: m.by, title: cur.name });
  lastSeek = null;
});
SEN.on('ws:state', (m) => { if (m.media) cur = m.media; });
SEN.on('ws:play', (m) => { if (m.by) { sys('a_play', { name: m.by, wk: wk() }); lastSeek = null; } });
SEN.on('ws:pause', (m) => { if (m.by) { sys('a_pause', { name: m.by, wk: wk() }); lastSeek = null; } });
SEN.on('ws:seek', (m) => {
  if (!m.by) return;
  const now = Date.now();
  // اگر همان شخص پشت‌سرهم جلو و عقب می‌کند، فقط یک پیام نگه می‌داریم
  if (lastSeek && lastSeek.el.isConnected && lastSeek.el === msgs.lastElementChild && same(lastSeek.name, m.by) && now - lastSeek.ts < 5000) {
    lastSeek.el.dataset.p = JSON.stringify({ name: m.by, wk: wk(), sec: m.pos });
    renderSys(lastSeek.el);
    lastSeek.ts = now;
    return;
  }
  const el = sys('a_seek', { name: m.by, wk: wk(), sec: m.pos });
  lastSeek = { el, name: m.by, ts: now };
});
/* ───────── اعضا و نقش‌ها ───────── */
let editing = '';
function uniqueMembers() {
  const seen = new Set(), out = [];
  for (const x of st.members || []) {
    const k = String(x.name).toLowerCase();
    if (!seen.has(k)) { seen.add(k); out.push(x); }
  }
  return out;
}
function mkBtn(act, textKey, name) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'mbtn' + (act === 'kick' ? ' danger' : '');
  b.dataset.act = act; b.dataset.n = name;
  b.textContent = SEN.t(textKey);
  return b;
}
function renderMembers() {
  const list = uniqueMembers();
  $('#mcount').textContent = num(list.length);
  const box = $('#memList');
  const ae = document.activeElement;
  if (editing && ae && ae.tagName === 'INPUT' && box.contains(ae)) return;
  box.textContent = '';
  const meName = st.user && st.user.name;
  const ri = SEN.roomInfo ? SEN.roomInfo() : {};
  const ownerK = String(ri.owner || '').toLowerCase(), depK = String(ri.dep || '').toLowerCase();
  const amAdm = !!(SEN.isAdmin && SEN.isAdmin()), amDep = !!(SEN.isDeputy && SEN.isDeputy());
  list.forEach((x) => {
    const k = String(x.name).toLowerCase();
    const mine = same(x.name, meName);
    const row = document.createElement('div'); row.className = 'mem';
    const av = document.createElement('i'); av.textContent = Array.from(x.name)[0] || '?';
    const nm = document.createElement('span'); nm.textContent = x.name;
    row.append(av, nm);
    const nk = nickOf(x.name);
    if (nk) {
      const s = document.createElement('small'); s.className = 'mnick'; s.textContent = '(' + nk + ')';
      row.appendChild(s);
    }
    if (ownerK && k === ownerK) {
      const r = document.createElement('small'); r.className = 'mrole'; r.textContent = '👑 ' + SEN.t('ro.admin');
      row.appendChild(r);
    } else if (depK && k === depK) {
      const r = document.createElement('small'); r.className = 'mrole'; r.textContent = '🛡 ' + SEN.t('ro.dep');
      row.appendChild(r);
    }
    if (mine) {
      const y = document.createElement('small'); y.className = 'muted'; y.textContent = '(' + SEN.t('you') + ')';
      row.appendChild(y);
    }
    const act = document.createElement('span'); act.className = 'mact';
    let any = false;
    if (amAdm) { act.appendChild(mkBtn('nick', 'ro.nick', x.name)); any = true; }
    if (!mine && k !== ownerK && (amAdm || (amDep && k !== depK))) {
      if (amAdm) act.appendChild(k === depK ? mkBtn('undep', 'ro.undep', x.name) : mkBtn('dep', 'ro.mkdep', x.name));
      act.appendChild(mkBtn('kick', 'ro.kick', x.name));
      any = true;
    }
    if (any) row.appendChild(act);
    if (amAdm && editing === k) {
      const ed = document.createElement('div'); ed.className = 'mnedit';
      const inp = document.createElement('input');
      inp.maxLength = 20; inp.dir = 'auto'; inp.dataset.n = x.name;
      inp.value = (NK.adm && NK.adm[k]) || '';
      inp.placeholder = SEN.t('ro.nickPh');
      ed.append(inp, mkBtn('nicksave', 'ro.nickSave', x.name), mkBtn('nickx', 'ro.nickCancel', x.name));
      if (NK.own && NK.own[k]) {
        const h = document.createElement('div'); h.className = 'mnhint'; h.textContent = SEN.t('ro.nickOwn');
        ed.appendChild(h);
      }
      row.appendChild(ed);
    }
    box.appendChild(row);
  });
}
SEN.renderMembers = renderMembers;
function saveNick(name) {
  const i = $('#memList .mnedit input');
  SEN.send({ t: 'nick-set', name, nick: i ? i.value.trim() : '' });
  editing = '';
  renderMembers();
}
SEN.on('ws:nicks', (m) => {
  NK = { own: (m && m.own) || {}, adm: (m && m.adm) || {} };
  $$('.nm', msgs).forEach((el) => { if (el.dataset.n) el.textContent = disp(el.dataset.n); });
  renderMembers();
  SEN.emit('nicks');
});
$('#memList').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]');
  if (!b) return;
  const name = b.dataset.n, act = b.dataset.act;
  if (act === 'kick') {
    if (window.confirm(SEN.t('ro.kickAsk', { name }))) SEN.send({ t: 'kick', name });
  } else if (act === 'dep') SEN.send({ t: 'dep', name });
  else if (act === 'undep') SEN.send({ t: 'dep', name: '' });
  else if (act === 'nick') {
    editing = lc(name);
    renderMembers();
    const i = $('#memList .mnedit input'); if (i) i.focus();
  } else if (act === 'nicksave') saveNick(name);
  else if (act === 'nickx') { editing = ''; renderMembers(); }
});
$('#memList').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches && e.target.matches('.mnedit input')) {
    e.preventDefault();
    saveNick(e.target.dataset.n);
  }
});
SEN.on('lang', renderMembers);
$('#membersBtn').onclick = () => { editing = ''; renderMembers(); SEN.openModal('mMembers'); };
const sty = document.createElement('style');
sty.textContent =
'#memList .mem{flex-wrap:wrap}' +
'#memList .mrole{color:var(--gold,#3b82f6);font-weight:700;font-size:11px}' +
'#memList .mnick{color:var(--gold,#3b82f6);font-size:12px}' +
'#memList .mact{display:flex;gap:6px;margin-inline-start:auto;flex-wrap:wrap}' +
'#memList .mbtn{padding:5px 10px;border-radius:9px;border:1px solid var(--line,#ffffff22);background:var(--card2,#102441);color:var(--text,#fff);font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}' +
'#memList .mbtn.danger{color:#e5534b;border-color:#e5534b}' +
'#memList .mnedit{flex-basis:100%;display:flex;gap:6px;flex-wrap:wrap;align-items:center}' +
'#memList .mnedit input{flex:1;min-width:120px;padding:7px 9px;border-radius:9px;border:1px solid var(--line,#ffffff22);background:var(--card,#0b1a33);color:var(--text,#fff);font:inherit;font-size:13px}' +
'#memList .mnhint{flex-basis:100%;font-size:11.5px;color:var(--muted,#999);line-height:1.7}' +
'#chatLockBar{margin:6px 8px;padding:7px 12px;font-size:12.5px;line-height:1.7;border-radius:10px;background:rgba(60,170,255,.12);border:1px solid rgba(60,170,255,.35)}' +
'#chatLockBar[hidden],#chatLockBtn[hidden]{display:none!important}';
document.head.appendChild(sty);
applyLock();
})();
