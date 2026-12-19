(() => {
'use strict';
const SEN = window.SEN;
if (!SEN || !SEN.on || !SEN.send || window.__senQ) return;
window.__senQ = 1;
const $ = (s, r) => (r || document).querySelector(s);
const T = (k, p) => SEN.t(k, p);
SEN.addI18n({
  fa: {
    'cl.voice': 'صوتی', 'cl.video': 'تصویری', 'cl.leave': 'قطع',
    'cl.voiceT': 'تماس صوتی (میکروفون)', 'cl.videoT': 'تماس تصویری (دوربین)', 'cl.muteT': 'قطع و وصل میکروفون', 'cl.leaveT': 'قطع تماس',
    'cl.free': 'در پلن رایگان تماس تا ۲ نفر است. اگر یکی از حاضران در تماس Premium باشد، تا ۴ نفر می‌شود.',
    'cl.full': 'ظرفیت تماس پر است.',
    'cl.nomic': 'اجازهٔ میکروفون داده نشد. از تنظیمات مرورگر یا برنامه اجازه بده.',
    'cl.nocam': 'اجازهٔ دوربین داده نشد.',
    'cl.insecure': 'این آدرس اجازهٔ میکروفون و دوربین نمی‌دهد (باید https یا همان دستگاه میزبان باشد).',
    'cl.tip': 'برای جلوگیری از پژواک صدا، هدفون بزن.',
    'cl.inCall': 'در تماس: {names}. برای پیوستن، دکمهٔ صوتی یا تصویری را بزن.',
    'cl.emoji': 'ایموجی', 'cl.react': 'واکنش روی تصویر',
    'cl.listen': 'میکروفون یا دوربین در دسترس نیست (یا اجازه داده نشد)؛ فقط تصویر و صدای بقیه را می‌بینی و می‌شنوی.',
    'cl.flip': 'عوض کردن دوربین', 'cl.flipErr': 'عوض کردن دوربین ممکن نشد.',
    'cl.keep': 'باز ماندن پنل بعد از هر واکنش',
    'cl.chatn': 'اعلان پیام گفتگو در تمام‌صفحه',
    'cl.tapSee': 'برای دیدن بزن',
    'cl.freeTip': 'در پلن رایگان هر بار تصویر یک نفر را می‌بینی. روی تصویر هر کس بزن تا او را ببینی.',
  },
  en: {
    'cl.voice': 'Voice', 'cl.video': 'Video', 'cl.leave': 'Hang up',
    'cl.voiceT': 'Voice call (microphone)', 'cl.videoT': 'Video call (camera)', 'cl.muteT': 'Mute / unmute microphone', 'cl.leaveT': 'Leave the call',
    'cl.free': 'Free plan calls are limited to 2 people. If someone in the call has Premium, it allows up to 4.',
    'cl.full': 'The call is full.',
    'cl.nomic': 'Microphone permission was denied. Allow it in the browser or app settings.',
    'cl.nocam': 'Camera permission was denied.',
    'cl.insecure': 'This address does not allow microphone or camera (it must be https, or the host device itself).',
    'cl.tip': 'Use headphones to avoid echo.',
    'cl.inCall': 'In call: {names}. Press Voice or Video to join.',
    'cl.emoji': 'Emoji', 'cl.react': 'Reactions on screen',
    'cl.listen': 'Microphone or camera is not available (or not allowed); you can only see and hear the others.',
    'cl.flip': 'Switch camera', 'cl.flipErr': 'Could not switch the camera.',
    'cl.keep': 'Keep panel open after each reaction',
    'cl.chatn': 'Chat message alerts in fullscreen',
    'cl.tapSee': 'tap to watch',
    'cl.freeTip': 'On the Free plan you see one person’s video at a time. Tap anyone’s tile to watch them.',
  },
  ar: {
    'cl.voice': 'صوت', 'cl.video': 'فيديو', 'cl.leave': 'إنهاء',
    'cl.voiceT': 'مكالمة صوتية (ميكروفون)', 'cl.videoT': 'مكالمة فيديو (كاميرا)', 'cl.muteT': 'كتم / تشغيل الميكروفون', 'cl.leaveT': 'مغادرة المكالمة',
    'cl.free': 'المكالمة في الخطة المجانية حتى شخصين. إذا كان أحد المشاركين Premium تصل إلى 4.',
    'cl.full': 'المكالمة ممتلئة.',
    'cl.nomic': 'لم يتم السماح بالميكروفون. اسمح به من إعدادات المتصفح أو التطبيق.',
    'cl.nocam': 'لم يتم السماح بالكاميرا.',
    'cl.insecure': 'هذا العنوان لا يسمح بالميكروفون أو الكاميرا (يجب أن يكون https أو جهاز المضيف نفسه).',
    'cl.tip': 'استخدم سماعات لتجنب الصدى.',
    'cl.inCall': 'في المكالمة: {names}. اضغط صوت أو فيديو للانضمام.',
    'cl.emoji': 'إيموجي', 'cl.react': 'تفاعلات على الشاشة',
    'cl.listen': 'الميكروفون أو الكاميرا غير متاحة (أو لم يُسمح بها)؛ ستشاهد وتسمع الآخرين فقط.',
    'cl.flip': 'تبديل الكاميرا', 'cl.flipErr': 'تعذر تبديل الكاميرا.',
    'cl.keep': 'إبقاء اللوحة مفتوحة بعد كل تفاعل',
    'cl.chatn': 'تنبيه رسائل الدردشة في ملء الشاشة',
    'cl.tapSee': 'اضغط للمشاهدة',
    'cl.freeTip': 'في الخطة المجانية ترى فيديو شخص واحد في كل مرة. اضغط على صورة أي شخص لمشاهدته.',
  },
});
const AC = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
const VC = { width: { ideal: 640 }, height: { ideal: 360 }, frameRate: { ideal: 24, max: 30 }, facingMode: 'user' };
const me = { joined: false };
let myId = '', aTrack = null, vTrack = null, muted = false, list = [], busy = false, tip = false, ice = null;
let facing = 'user', camMulti = false;
let pick = '', pickAuto = true, tipV = false;
const peers = new Map(), tiles = new Map();
const isLocal = () => !!(SEN.isLocal && SEN.isLocal());
const gum = (c) => navigator.mediaDevices.getUserMedia(c);
const lsG = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
const lsS = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
let keepOpen = lsG('sen-rxkeep', '0') === '1';
let chatN = lsG('sen-fschat', '1') === '1';
const premV = () => { try { return SEN.premium ? !!SEN.premium() : true; } catch (e) { return true; } };
const dn = (n) => (SEN.dispName ? SEN.dispName(n) : n);
function tok() {
  let t = '';
  try { t = (SEN.st && SEN.st.token) || localStorage.getItem('sen-token') || ''; } catch (e) { t = ''; }
  if (t && t[0] === '"') { try { t = JSON.parse(t); } catch (e) {} }
  return String(t);
}
async function getIce() {
  if (ice) return ice;
  if (isLocal()) { ice = []; return ice; }
  const base = [{ urls: 'stun:stun.l.google.com:19302' }];
  try {
    const r = await fetch('/api/ice', { headers: { authorization: 'Bearer ' + tok() } });
    const j = await r.json();
    ice = j && j.iceServers && j.iceServers.length ? j.iceServers : base;
  } catch (e) { ice = base; }
  return ice;
}
const sig = (to, d) => SEN.send({ t: 'csig', to, d });
function stopLocal() {
  try { if (aTrack) aTrack.stop(); } catch (e) {}
  try { if (vTrack) vTrack.stop(); } catch (e) {}
  aTrack = null; vTrack = null;
}
function tune(s) {
  try {
    const pr = s.getParameters();
    if (!pr.encodings || !pr.encodings.length) pr.encodings = [{}];
    pr.encodings[0].maxBitrate = list.length > 2 ? 350000 : 700000;
    s.setParameters(pr).catch(() => {});
  } catch (e) {}
}
/* ───────── چه کسی تصویر چه کسی را می‌بیند ─────────
   Premium: تصویر همه. رایگان: فقط یک نفر (انتخاب خودش).
   هر کس فقط برای کسانی تصویر می‌فرستد که آن را می‌خواهند. */
function effPick() {
  const others = list.filter((x) => x.id !== myId);
  const cur = others.find((x) => x.id === pick);
  if (!cur) { pick = ''; pickAuto = true; }
  if (!pick || (pickAuto && cur && !cur.v)) {
    const f = others.find((x) => x.v);
    if (f) { pick = f.id; pickAuto = true; }
  }
  return pick;
}
const sees = (id) => premV() || id === effPick();
const vFor = (p) => (vTrack && p.pw !== false ? vTrack : null);
function applyV(p) {
  if (!p.vs) return;
  const t = vFor(p);
  p.vs.replaceTrack(t).catch(() => {});
  if (t) tune(p.vs);
}
function syncWants() {
  peers.forEach((p) => {
    const w = sees(p.id) ? 1 : 0;
    if (p.sw !== w) { p.sw = w; sig(p.id, { w }); }
  });
}
function choose(id) {
  if (premV() || id === myId) return;
  const o = list.find((x) => x.id === id);
  if (!o || !o.v) return;
  pick = id; pickAuto = false;
  syncWants();
  renderTiles();
}
async function doOffer(p, restart) {
  try {
    const o = await p.pc.createOffer(restart ? { iceRestart: true } : undefined);
    await p.pc.setLocalDescription(o);
    const d = p.pc.localDescription;
    sig(p.id, { s: { type: d.type, sdp: d.sdp } });
  } catch (e) {}
}
function createPeer(id) {
  if (peers.has(id)) return peers.get(id);
  const pc = new RTCPeerConnection({ iceServers: ice || (isLocal() ? [] : [{ urls: 'stun:stun.l.google.com:19302' }]) });
  const p = { id, pc, q: [], as: null, vs: null, stream: new MediaStream(), off: myId < id, tries: 0, pw: undefined, sw: undefined };
  peers.set(id, p);
  pc.onicecandidate = (e) => { if (e.candidate) sig(id, { c: e.candidate }); };
  pc.ontrack = (e) => {
    if (!p.stream.getTracks().includes(e.track)) p.stream.addTrack(e.track);
    renderTiles();
  };
  pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' && p.off && p.tries++ < 1) doOffer(p, true); };
  if (p.off) {
    const at = pc.addTransceiver(aTrack || 'audio', { direction: 'sendrecv' });
    const vt = pc.addTransceiver(vFor(p) || 'video', { direction: 'sendrecv' });
    p.as = at.sender; p.vs = vt.sender;
    if (vFor(p)) tune(p.vs);
    doOffer(p);
  }
  return p;
}
function closePeer(p) {
  try { p.pc.close(); } catch (e) {}
  peers.delete(p.id);
}
async function flush(p) {
  const q = p.q.splice(0);
  for (const c of q) { try { await p.pc.addIceCandidate(c); } catch (e) {} }
}
SEN.on('ws:csig', async (m) => {
  if (!me.joined || !m || !m.from) return;
  const p = peers.get(m.from) || createPeer(m.from);
  const pc = p.pc, d = m.d || {};
  try {
    if (d.s) {
      await pc.setRemoteDescription(d.s);
      if (d.s.type === 'offer') {
        if (!p.as) {
          for (const t of pc.getTransceivers()) {
            const k = t.receiver && t.receiver.track && t.receiver.track.kind;
            if (k === 'audio') { p.as = t.sender; t.direction = 'sendrecv'; if (aTrack) await t.sender.replaceTrack(aTrack); }
            else if (k === 'video') {
              p.vs = t.sender; t.direction = 'sendrecv';
              const vt = vFor(p);
              if (vt) { await t.sender.replaceTrack(vt); tune(t.sender); }
            }
          }
        }
        await flush(p);
        const an = await pc.createAnswer();
        await pc.setLocalDescription(an);
        const ld = pc.localDescription;
        sig(p.id, { s: { type: ld.type, sdp: ld.sdp } });
      } else await flush(p);
    } else if (d.c) {
      if (pc.remoteDescription) { try { await pc.addIceCandidate(d.c); } catch (e) {} }
      else p.q.push(d.c);
    } else if (d.w !== undefined) {
      p.pw = !!d.w;
      applyV(p);
    }
  } catch (e) {}
});
function onList(l) {
  list = Array.isArray(l) ? l : [];
  if (me.joined) {
    const ids = new Set(list.map((x) => x.id));
    list.forEach((x) => { if (x.id !== myId && !peers.has(x.id)) createPeer(x.id); });
    peers.forEach((p) => { if (!ids.has(p.id)) closePeer(p); });
    peers.forEach((p) => { if (p.vs && vTrack) tune(p.vs); });
    syncWants();
  }
  ui(); renderTiles();
}
SEN.on('ws:call', (m) => onList(m && m.list));
SEN.on('ws:call-no', (m) => {
  cleanup(false);
  SEN.toast(T('cl.full'));
});
SEN.on('user', () => { if (me.joined) { syncWants(); renderTiles(); } });
SEN.on('nicks', () => { renderTiles(); });
async function chkCams() {
  try {
    const d = await navigator.mediaDevices.enumerateDevices();
    const coarse = !!(window.matchMedia && matchMedia('(pointer:coarse)').matches);
    camMulti = d.filter((x) => x.kind === 'videoinput').length > 1 || coarse;
  } catch (e) { camMulti = false; }
  ui();
}
async function join(withCam) {
  if (busy || me.joined) return;
  if (!window.RTCPeerConnection) { SEN.toast(T('cl.insecure')); return; }
  busy = true;
  try {
    const canGum = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && window.isSecureContext !== false;
    let a = null, vd = null;
    if (canGum) {
      try {
        const s = await gum({ audio: AC, video: withCam ? VC : false });
        a = s.getAudioTracks()[0] || null;
        vd = s.getVideoTracks()[0] || null;
      } catch (e) {
        try { const s1 = await gum({ audio: AC }); a = s1.getAudioTracks()[0] || null; } catch (e1) {}
        if (withCam) {
          try { const s2 = await gum({ video: VC }); vd = s2.getVideoTracks()[0] || null; } catch (e2) {}
          if (!vd) SEN.toast(T('cl.nocam'));
        }
      }
    }
    aTrack = a; vTrack = vd;
    if (vTrack) { try { vTrack.contentHint = 'motion'; } catch (e) {} }
    if (!aTrack && !vTrack) SEN.toast(T(canGum ? 'cl.listen' : 'cl.insecure'));
    muted = false; facing = 'user';
    await getIce();
    me.joined = true;
    if (!SEN.send({ t: 'call-join', v: vTrack ? 1 : 0 })) { cleanup(false); SEN.toast(T('offline')); return; }
    if (aTrack && !tip) { tip = true; SEN.toast(T('cl.tip')); }
    if (vTrack) chkCams();
  } finally { busy = false; ui(); renderTiles(); }
}
async function camOn() {
  if (busy || !me.joined || vTrack) return;
  busy = true;
  try {
    const s = await gum({ video: VC });
    vTrack = s.getVideoTracks()[0] || null;
    if (vTrack) {
      try { vTrack.contentHint = 'motion'; } catch (e) {}
      peers.forEach(applyV);
      SEN.send({ t: 'call-cam', v: 1 });
      chkCams();
    }
  } catch (e) { SEN.toast(T('cl.nocam')); }
  finally { busy = false; ui(); renderTiles(); }
}
function camOff() {
  if (!vTrack) return;
  try { vTrack.stop(); } catch (e) {}
  vTrack = null;
  peers.forEach((p) => { if (p.vs) p.vs.replaceTrack(null).catch(() => {}); });
  SEN.send({ t: 'call-cam', v: 0 });
  ui(); renderTiles();
}
async function flipCam() {
  if (busy || !me.joined || !vTrack) return;
  busy = true;
  const old = vTrack;
  try {
    const coarse = !!(window.matchMedia && matchMedia('(pointer:coarse)').matches);
    let c;
    if (coarse) {
      facing = facing === 'user' ? 'environment' : 'user';
      c = Object.assign({}, VC, { facingMode: { ideal: facing } });
    } else {
      const ds = (await navigator.mediaDevices.enumerateDevices()).filter((x) => x.kind === 'videoinput');
      if (ds.length < 2) return;
      const cur = old.getSettings ? old.getSettings().deviceId : '';
      const i = ds.findIndex((x) => x.deviceId === cur);
      const nx = ds[(i + 1) % ds.length];
      c = Object.assign({}, VC, { deviceId: { exact: nx.deviceId } });
      delete c.facingMode;
    }
    try { old.stop(); } catch (e) {}
    let s = null;
    try { s = await gum({ video: c }); }
    catch (e) {
      if (coarse) facing = facing === 'user' ? 'environment' : 'user';
      try { s = await gum({ video: coarse ? Object.assign({}, VC, { facingMode: { ideal: facing } }) : VC }); } catch (e2) { s = null; }
      SEN.toast(T('cl.flipErr'));
    }
    vTrack = s ? (s.getVideoTracks()[0] || null) : null;
    if (vTrack) {
      try { vTrack.contentHint = 'motion'; } catch (e) {}
      peers.forEach(applyV);
    } else {
      peers.forEach((p) => { if (p.vs) p.vs.replaceTrack(null).catch(() => {}); });
      SEN.send({ t: 'call-cam', v: 0 });
    }
  } catch (e) {}
  finally { busy = false; ui(); renderTiles(); }
}
function cleanup(send) {
  if (send && me.joined) SEN.send({ t: 'call-leave' });
  peers.forEach(closePeer);
  stopLocal();
  me.joined = false; muted = false;
  pick = ''; pickAuto = true;
  ui(); renderTiles();
}
function toggleMute() {
  if (!aTrack) return;
  muted = !muted;
  aTrack.enabled = !muted;
  ui(); renderTiles();
}
function ui() {
  const v = $('#cVoice'), c = $('#cVideo'), mu = $('#cMute');
  if (!v || !c || !mu) return;
  v.classList.toggle('red', me.joined);
  $('#cVoiceT').textContent = me.joined ? T('cl.leave') : T('cl.voice');
  v.title = me.joined ? T('cl.leaveT') : T('cl.voiceT');
  c.classList.toggle('on', !!vTrack);
  $('#cVideoT').textContent = T('cl.video');
  c.title = T('cl.videoT');
  mu.hidden = !(me.joined && aTrack);
  mu.title = T('cl.muteT');
  mu.textContent = muted ? '🔇' : '🎙️';
  const fl = $('#cFlip');
  if (fl) { fl.hidden = !(me.joined && vTrack && camMulti); fl.title = T('cl.flip'); }
  const rb = $('#rxBtn');
  if (rb) rb.title = T('cl.react');
}
function play(v) { try { const r = v.play(); if (r && r.catch) r.catch(() => {}); } catch (e) {} }
function clearTiles() { tiles.forEach((t) => { t.v.srcObject = null; }); tiles.clear(); }
function renderTiles() {
  const box = $('#callTiles');
  if (!box) return;
  if (!list.length) { box.hidden = true; box.textContent = ''; clearTiles(); return; }
  box.hidden = false;
  if (!me.joined) {
    clearTiles();
    box.textContent = '';
    const d = document.createElement('div');
    d.className = 'cinfo';
    d.textContent = '🎙️ ' + T('cl.inCall', { names: list.map((x) => dn(x.name)).join('، ') });
    box.appendChild(d);
    box.classList.add('nov');
    return;
  }
  const ci = $('.cinfo', box);
  if (ci) ci.remove();
  effPick();
  const free = !premV();
  if (free && !tipV && list.filter((x) => x.id !== myId && x.v).length >= 2) { tipV = true; SEN.toast(T('cl.freeTip')); }
  const ids = new Set(list.map((x) => x.id));
  tiles.forEach((t, id) => { if (!ids.has(id)) { t.v.srcObject = null; t.el.remove(); tiles.delete(id); } });
  let anyV = false;
  list.forEach((x) => {
    let t = tiles.get(x.id);
    const mine = x.id === myId;
    if (!t) {
      const el = document.createElement('div');
      el.className = 'ct' + (mine ? ' me' : '');
      const v = document.createElement('video');
      v.autoplay = true; v.playsInline = true; v.muted = mine;
      const av = document.createElement('div'); av.className = 'cav';
      const nm = document.createElement('div'); nm.className = 'cn';
      el.append(v, av, nm);
      el.addEventListener('click', () => choose(x.id));
      box.appendChild(el);
      t = { el, v, av, nm, vt: null };
      tiles.set(x.id, t);
    }
    const watching = mine || sees(x.id);
    const canTap = !mine && !!x.v && free && !watching;
    t.nm.textContent = dn(x.name) + (canTap ? ' · ' + T('cl.tapSee') : '');
    t.el.style.cursor = canTap ? 'pointer' : '';
    t.av.textContent = Array.from(x.name)[0] || '?';
    const hv = mine ? !!vTrack : (!!x.v && watching);
    t.el.classList.toggle('hasv', hv);
    t.el.classList.toggle('mut', mine && muted);
    if (hv) anyV = true;
    if (mine) {
      if (hv) { if (t.vt !== vTrack) { t.vt = vTrack; t.v.srcObject = new MediaStream([vTrack]); play(t.v); } }
      else if (t.v.srcObject) { t.v.srcObject = null; t.vt = null; }
    } else {
      const p = peers.get(x.id);
      if (p && t.v.srcObject !== p.stream) { t.v.srcObject = p.stream; play(t.v); }
    }
  });
  box.classList.toggle('nov', !anyV);
}
/* ───────── واکنش‌ها روی تصویر ───────── */
(function () {
  const s = document.createElement('style');
  s.textContent =
    '#rxPanel{position:fixed;z-index:600;display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:10px;border-radius:16px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);width:min(320px,calc(100vw - 16px));box-sizing:border-box}'
    + '#rxPanel[hidden],#emoPanel[hidden]{display:none!important}'
    + '#rxPanel button,#rxFsP button{border:0;background:none;font-size:28px;line-height:1.3;padding:6px 0;border-radius:12px;cursor:pointer;transition:transform .12s;color:inherit}'
    + '#rxPanel button:hover{background:var(--card2)}#rxPanel button:active,#rxFsP button:active{transform:scale(1.3)}#rxBtn{font-size:16px}'
    + '#rxPanel button.rxOpt,#rxFsP button.rxOpt{grid-column:1/-1;font-size:12.5px;line-height:1.6;padding:7px 10px;text-align:start;border:1px solid rgba(155,217,255,.25);background:rgba(255,255,255,.06);border-radius:10px}'
    + '#rxPanel button.rxOpt:active,#rxFsP button.rxOpt:active{transform:none}'
    + '#rxLayer{position:fixed;z-index:500;pointer-events:none;overflow:hidden}'
    + '.rxf{position:absolute;bottom:6%;display:flex;flex-direction:column;align-items:center;animation:rxUp 2.6s ease-out forwards}'
    + '.rxf b{font-size:38px;line-height:1;filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))}'
    + '.rxf small{font-size:11px;color:#fff;background:rgba(0,0,0,.55);padding:1px 7px;border-radius:9px;margin-top:2px;white-space:nowrap}'
    + '@keyframes rxUp{0%{opacity:0;transform:translateY(0) scale(.5)}12%{opacity:1;transform:translateY(-12px) scale(1.15)}100%{opacity:0;transform:translateY(-190px) scale(1)}}'
    /* دکمه و پنل واکنش داخل تمام‌صفحه */
    + '#rxFs{position:absolute;right:10px;top:50%;margin-top:-22px;z-index:60;width:44px;height:44px;border-radius:50%;border:1px solid rgba(155,217,255,.4);background:rgba(8,18,34,.72);color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;transition:opacity .35s,visibility .35s;-webkit-tap-highlight-color:transparent}'
    + '#rxFs.rxHide{opacity:0;visibility:hidden}'
    + '#rxFsP{position:absolute;right:64px;top:50%;transform:translateY(-50%);z-index:61;display:grid;grid-template-columns:repeat(5,1fr);gap:2px;padding:8px;border-radius:16px;background:rgba(8,18,34,.94);border:1px solid rgba(155,217,255,.35);color:#fff;width:min(300px,calc(100% - 84px));max-height:calc(100% - 16px);overflow:auto;box-sizing:border-box}'
    + '#rxFsP[hidden]{display:none!important}#rxFsP button{font-size:22px;padding:4px 0}'
    + '#stageWrap:not(.senFs) #rxFs,#stageWrap:not(.senFs) #rxFsP,#stageWrap:not(.senFs) #fsChatN{display:none!important}'
    + '#stageWrap.lockW .rxKeep,#stageWrap.lockW .rxKeep *{pointer-events:auto!important}'
    + '#fsChatN{position:absolute;left:12px;bottom:12px;max-width:min(60%,420px);z-index:62;padding:5px 11px;border-radius:12px;background:rgba(8,18,34,.8);color:#fff;font-size:12px;line-height:1.5;pointer-events:none;opacity:0;transform:translateY(6px);transition:opacity .25s,transform .25s;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;unicode-bidi:plaintext}'
    + '#fsChatN.on{opacity:1;transform:none}'
    + '#cFlip[hidden]{display:none!important}';
  document.head.appendChild(s);
})();
function fx(e, name) {
  const f = document.fullscreenElement || document.webkitFullscreenElement;
  const fh = f && f.tagName !== 'VIDEO' && f !== document.documentElement && f !== document.body ? f : null;
  const h = fh || document.body;
  let L = $('#rxLayer');
  if (!L) { L = document.createElement('div'); L.id = 'rxLayer'; }
  if (L.parentNode !== h) h.appendChild(L);
  let x = 0, y = 0, w = window.innerWidth, ht = window.innerHeight;
  const sw = !fh && $('#stageWrap');
  if (sw) {
    const r = sw.getBoundingClientRect();
    const x1 = Math.max(0, r.left), y1 = Math.max(0, r.top);
    const x2 = Math.min(window.innerWidth, r.right), y2 = Math.min(window.innerHeight, r.bottom);
    if (x2 - x1 > 80 && y2 - y1 > 80) { x = x1; y = y1; w = x2 - x1; ht = y2 - y1; }
  }
  L.style.left = x + 'px'; L.style.top = y + 'px';
  L.style.width = w + 'px'; L.style.height = ht + 'px';
  const el = document.createElement('div');
  el.className = 'rxf';
  el.style.insetInlineStart = (6 + Math.random() * 82) + '%';
  const b = document.createElement('b'); b.textContent = e;
  const s = document.createElement('small'); s.textContent = name || '';
  el.append(b, s);
  L.appendChild(el);
  setTimeout(() => el.remove(), 2700);
}
SEN.on('ws:react', (m) => { if (m && m.e) fx(m.e, m.name); });
let lastRx = 0;
/* ۲۰ واکنش؛ ترتیب باید دقیقاً با فهرست سرور (RX) یکی باشد */
const RXL = ['❤️', '😂', '👏', '🔥', '😍', '🥰', '😭', '😢', '😱', '😮', '🤯', '😡', '😴', '🥳', '🎉', '💔', '🙏', '👍', '👎', '💯'];
function refreshOpts() {
  document.querySelectorAll('.rxOpt').forEach((b) => {
    const k = b.dataset.o === 'keep';
    const on = k ? keepOpen : chatN;
    b.textContent = (on ? '✅ ' : '⬜ ') + T(k ? 'cl.keep' : 'cl.chatn');
    b.dir = 'auto';
  });
}
function onRxClick(ev) {
  const p = ev.currentTarget;
  const o = ev.target.closest('button[data-o]');
  if (o) {
    ev.stopPropagation();
    if (o.dataset.o === 'keep') { keepOpen = !keepOpen; lsS('sen-rxkeep', keepOpen ? '1' : '0'); }
    else { chatN = !chatN; lsS('sen-fschat', chatN ? '1' : '0'); }
    refreshOpts();
    if (p.id === 'rxFsP') wakeRx();
    return;
  }
  const b = ev.target.closest('button[data-i]');
  if (!b) return;
  const n = Date.now();
  if (n - lastRx < 300) return;
  lastRx = n;
  const k = Number(b.dataset.i);
  SEN.send({ t: 'react', i: k, e: RXL[k] });
  if (!keepOpen) p.hidden = true;
  if (p.id === 'rxFsP') wakeRx();
}
function fillRx(p) {
  RXL.forEach((e, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = e; b.dataset.i = i;
    p.appendChild(b);
  });
  ['keep', 'chat'].forEach((o) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'rxOpt'; b.dataset.o = o;
    p.appendChild(b);
  });
  p.addEventListener('click', onRxClick);
  refreshOpts();
}
function rxPanel() {
  let p = $('#rxPanel');
  if (p) return p;
  p = document.createElement('div');
  p.id = 'rxPanel';
  p.hidden = true;
  fillRx(p);
  document.body.appendChild(p);
  return p;
}
function placeRx(p) {
  const b = $('#rxBtn');
  if (!b) return;
  const r = b.getBoundingClientRect(), w = Math.min(320, window.innerWidth - 16), h = p.offsetHeight || 200;
  let l = r.left;
  if (l + w > window.innerWidth - 8) l = window.innerWidth - 8 - w;
  if (l < 8) l = 8;
  let t = r.bottom + 4;
  if (t + h > window.innerHeight - 8) t = Math.max(8, r.top - h - 4);
  p.style.left = l + 'px';
  p.style.top = t + 'px';
}
function mkRxBtn() {
  const bar = $('#callBar');
  if (!bar) return null;
  let b = $('#rxBtn');
  if (b) return b;
  const old = Array.from(bar.querySelectorAll('button.rx'));
  b = document.createElement('button');
  b.type = 'button'; b.id = 'rxBtn'; b.className = 'cb';
  b.textContent = '😍 ▾';
  b.title = T('cl.react');
  if (old.length) { old[0].before(b); old.forEach((x) => x.remove()); }
  else bar.appendChild(b);
  return b;
}
/* ───────── واکنش و اعلان گفتگو داخل تمام‌صفحه ───────── */
let rxT = 0, cnT = 0, lastFs = false, lastSend = 0, quietUntil = 0, lastMv = 0;
const fsOn = () => { const w = $('#stageWrap'); return !!(w && w.classList.contains('senFs')); };
function hideRx() {
  const b = $('#rxFs');
  if (!b) return;
  const p = $('#rxFsP');
  if (p && !p.hidden) { rxT = setTimeout(hideRx, 1500); return; }
  b.classList.add('rxHide');
}
function wakeRx() {
  const b = $('#rxFs');
  if (!b) return;
  b.classList.remove('rxHide');
  clearTimeout(rxT);
  rxT = setTimeout(hideRx, 3500);
}
function ensureFs() {
  const w = $('#stageWrap');
  if (!w) return;
  if (!$('#rxFs', w)) {
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'rxFs'; b.className = 'rxKeep';
    b.textContent = '😍';
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const p = $('#rxFsP');
      const ep = $('#emoPanel'); if (ep) ep.hidden = true;
      if (p) p.hidden = !p.hidden;
      wakeRx();
    });
    w.appendChild(b);
  }
  if (!$('#rxFsP', w)) {
    const p = document.createElement('div');
    p.id = 'rxFsP'; p.className = 'rxKeep'; p.hidden = true;
    fillRx(p);
    w.appendChild(p);
  }
  if (!$('#fsChatN', w)) {
    const n = document.createElement('div');
    n.id = 'fsChatN'; n.dir = 'auto';
    w.appendChild(n);
  }
  if (!w._rxw) {
    w._rxw = 1;
    w.addEventListener('pointerdown', () => { if (fsOn()) wakeRx(); }, true);
    w.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !fsOn()) return;
      const n = Date.now();
      if (n - lastMv > 400) { lastMv = n; wakeRx(); }
    }, true);
  }
}
function fsToast(txt) {
  if (!chatN || !fsOn()) return;
  const el = $('#fsChatN');
  if (!el) return;
  el.textContent = '💬 ' + txt;
  el.classList.add('on');
  clearTimeout(cnT);
  cnT = setTimeout(() => el.classList.remove('on'), 4000);
}
function watchMsgs() {
  const m = $('#msgs');
  if (!m) { setTimeout(watchMsgs, 1000); return; }
  new MutationObserver((l) => {
    l.forEach((r) => r.addedNodes.forEach((n) => {
      if (!n || n.nodeType !== 1) return;
      const n0 = Date.now();
      if (n0 < quietUntil || n0 - lastSend < 2500) return;
      if (/(^|\s)(me|mine|own|self|sys|system)(\s|$)/i.test(String(n.className || ''))) return;
      let t = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t) return;
      if (t.length > 80) t = t.slice(0, 80) + '…';
      fsToast(t);
    }));
  }).observe(m, { childList: true });
}
SEN.on('ctl:show', () => { if (fsOn()) wakeRx(); });
setInterval(() => {
  ensureFs();
  const f = fsOn();
  if (f !== lastFs) {
    lastFs = f;
    if (f) wakeRx();
    else { const p = $('#rxFsP'); if (p) p.hidden = true; }
  }
}, 400);
/* ───────── ایموجی در گفتگو ───────── */
const EMO = '😀 😃 😄 😁 😆 😅 🤣 😂 🙂 😉 😊 😇 🥰 😍 🤩 😘 😋 😛 😜 🤪 😎 🤓 🥳 😏 😒 😞 😔 😟 😕 🙁 😣 😖 😫 😩 🥺 😢 😭 😤 😠 😡 🤬 🤯 😳 🥵 🥶 😱 😨 😰 😥 😓 🤗 🤔 🤭 🤫 😐 😑 😶 🙄 😬 😴 🤤 😷 🤒 🤕 🤢 🤮 🥴 😈 💀 👻 👽 🤖 💩 👍 👎 👏 🙌 👐 🤝 🙏 ✌️ 🤞 🤟 🤘 👌 👈 👉 👆 👇 ✋ 💪 ❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💔 💕 💞 💓 💗 💖 💘 🔥 ✨ ⭐ 🌟 💥 💯 🎉 🎊 🎁 🎂 🍿 🎬 🎥 📺 🎵 🎶 🎤 🎧 🎸 🥁 🌹 🌙 ☀️ 🌈 ☕ 🍕 🍔 🍫 🍉 😺 🙈 🙉 🙊'.split(' ');
function emoPanel() {
  let p = $('#emoPanel');
  if (p) return p;
  p = document.createElement('div');
  p.id = 'emoPanel';
  p.hidden = true;
  EMO.forEach((e) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = e; b.dataset.e = e;
    p.appendChild(b);
  });
  ($('#pChat') || document.body).appendChild(p);
  p.addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-e]');
    const i = $('#chatIn');
    if (!b || !i) return;
    const em = b.dataset.e;
    const s = typeof i.selectionStart === 'number' ? i.selectionStart : i.value.length;
    const en = typeof i.selectionEnd === 'number' ? i.selectionEnd : s;
    i.value = i.value.slice(0, s) + em + i.value.slice(en);
    const c = s + em.length;
    try { if (!window.matchMedia('(pointer:coarse)').matches) i.focus(); i.setSelectionRange(c, c); } catch (e) {}
  });
  return p;
}
function wire() {
  const v = $('#cVoice'), c = $('#cVideo'), mu = $('#cMute'), eb = $('#emoBtn');
  if (!v || !c) return;
  v.onclick = () => { if (me.joined) cleanup(true); else join(false); };
  c.onclick = () => { if (!me.joined) join(true); else if (vTrack) camOff(); else camOn(); };
  if (mu) mu.onclick = toggleMute;
  let fl = $('#cFlip');
  if (!fl) {
    fl = document.createElement('button');
    fl.type = 'button'; fl.id = 'cFlip'; fl.className = 'cb';
    fl.textContent = '🔄'; fl.hidden = true;
    (mu || c).after(fl);
  }
  fl.onclick = flipCam;
  const rb = mkRxBtn();
  if (rb) rb.onclick = (e) => {
    e.stopPropagation();
    const p = rxPanel(), ep = $('#emoPanel');
    if (ep) ep.hidden = true;
    p.hidden = !p.hidden;
    if (!p.hidden) placeRx(p);
  };
  if (eb) eb.onclick = (e) => {
    e.stopPropagation();
    const rp = $('#rxPanel');
    if (rp) rp.hidden = true;
    const p = emoPanel();
    p.hidden = !p.hidden;
  };
  document.addEventListener('click', (e) => {
    const t = e.target;
    const p = $('#emoPanel');
    if (p && !p.hidden && !t.closest('#emoPanel') && !t.closest('#emoBtn')) p.hidden = true;
    if (keepOpen) return;
    [['#rxPanel', '#rxBtn'], ['#rxFsP', '#rxFs']].forEach((a) => {
      const r = $(a[0]);
      if (r && !r.hidden && !t.closest(a[0]) && !t.closest(a[1])) r.hidden = true;
    });
  });
  window.addEventListener('resize', () => { const r = $('#rxPanel'); if (r && !r.hidden) placeRx(r); });
  const f = $('#chatForm');
  if (f) f.addEventListener('submit', () => { lastSend = Date.now(); const p = $('#emoPanel'); if (p) p.hidden = true; });
  ui();
}
SEN.on('ws:init', (m, re) => {
  quietUntil = Date.now() + 1500;
  if (m && m.you) myId = m.you.id;
  if (re && me.joined) {
    peers.forEach(closePeer);
    SEN.send({ t: 'call-join', v: vTrack ? 1 : 0 });
  }
});
SEN.on('room:enter', () => { quietUntil = Date.now() + 1500; cleanup(false); list = []; ice = null; renderTiles(); });
SEN.on('room:leave', () => { cleanup(false); list = []; renderTiles(); });
SEN.on('lang', () => { ui(); refreshOpts(); renderTiles(); });
wire();
ensureFs();
watchMsgs();
})();
