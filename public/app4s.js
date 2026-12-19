(() => {
'use strict';
if (window.__senS) return; window.__senS = 1;
const SEN = window.SEN; if (!SEN) return;
const $ = (s) => document.querySelector(s);
const T = (k, p) => SEN.t(k, p);
/* گوشی: مرورگر داخلی اندروید و iOS اشتراک صفحه ندارند؛
   در اپ اندروید یک پلاگین بومی (MediaProjection) این کار را انجام می‌دهد */
const PH = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const CAP = () => {
  const c = window.Capacitor;
  if (!c || !c.Plugins || !c.Plugins.ScreenShare) return null;
  try { if (typeof c.isPluginAvailable === 'function' && !c.isPluginAvailable('ScreenShare')) return null; } catch (e) {}
  return c.Plugins.ScreenShare;
};
const NATIVE = !!CAP();
/* فروش خاموش است؟ (سرور تاریخ پایان بسیار دور می‌دهد) */
const subsOff = () => { const u = SEN.st.user; return !!u && u.exp > Date.now() + 2000 * 864e5; };
SEN.addI18n({
  fa: { 'sc.btn': '🖥️ صفحه', 'sc.stop': '⏹ توقف', 'sc.view': '👁 صفحه', 'sc.you': 'صفحهٔ تو برای بقیه نمایش داده می‌شود', 'sc.by': '{name} صفحهٔ خود را نمایش می‌دهد', 'sc.full': 'حداکثر ۴ نفر هم‌زمان می‌توانند صفحه نمایش بدهند', 'sc.nosup': 'این دستگاه نمایش صفحه را پشتیبانی نمی‌کند. با کامپیوتر (Chrome یا Edge) امتحان کن.', 'sc.insecure': 'این آدرس اجازهٔ نمایش صفحه نمی‌دهد (باید https یا همان دستگاه میزبان باشد).', 'sc.ended': 'نمایش صفحه تمام شد', 'sc.tap': 'برای شنیدن صدا روی تصویر بزن', 'sc.wait': 'در حال اتصال...', 'sc.fail': 'اتصال مستقیم برقرار نشد (شبکه‌ها اجازهٔ ارتباط مستقیم نمی‌دهند)', 'sc.pick': 'در پلن رایگان فقط یکی را می‌بینی؛ یکی را انتخاب کن (دیدن همه با Premium)', 'sc.starting': 'در حال آماده‌سازی اشتراک صفحه…', 'sc.allow': 'اجازهٔ ضبط صفحه را بده تا نمایش شروع شود' },
  en: { 'sc.btn': '🖥️ Screen', 'sc.stop': '⏹ Stop', 'sc.view': '👁 Screen', 'sc.you': 'Your screen is being shown to everyone', 'sc.by': '{name} is sharing their screen', 'sc.full': 'Up to 4 people can share their screen at once', 'sc.nosup': 'This device cannot share its screen. Try a computer (Chrome or Edge).', 'sc.insecure': 'This address does not allow screen sharing (it must be https, or the host device itself).', 'sc.ended': 'Screen sharing ended', 'sc.tap': 'Tap the picture to hear the sound', 'sc.wait': 'Connecting...', 'sc.fail': 'Direct connection failed (the networks do not allow it)', 'sc.pick': 'On the free plan you watch one at a time; pick one (Premium shows all)', 'sc.starting': 'Preparing screen sharing…', 'sc.allow': 'Allow screen capture to start sharing' },
  ar: { 'sc.btn': '🖥️ الشاشة', 'sc.stop': '⏹ إيقاف', 'sc.view': '👁 الشاشة', 'sc.you': 'شاشتك تُعرض للجميع الآن', 'sc.by': '{name} يعرض شاشته', 'sc.full': 'يمكن لـ 4 أشخاص كحد أقصى عرض شاشاتهم معًا', 'sc.nosup': 'هذا الجهاز لا يدعم مشاركة الشاشة. جرّب الكمبيوتر (Chrome أو Edge).', 'sc.insecure': 'هذا العنوان لا يسمح بمشاركة الشاشة (يجب أن يكون https أو جهاز المضيف نفسه).', 'sc.ended': 'انتهت مشاركة الشاشة', 'sc.tap': 'اضغط على الصورة لسماع الصوت', 'sc.wait': 'جارٍ الاتصال...', 'sc.fail': 'تعذّر الاتصال المباشر (الشبكات لا تسمح به)', 'sc.pick': 'في الخطة المجانية تشاهد واحدًا فقط؛ اختر واحدًا (Premium يعرض الكل)', 'sc.starting': 'جارٍ تحضير مشاركة الشاشة…', 'sc.allow': 'اسمح بتسجيل الشاشة لبدء العرض' },
});
/* list = من صفحه نشان می‌دهد؛ pcs = اتصال‌های من به بینندگان (وقتی خودم نشان می‌دهم)؛ vs = اتصال‌های من به نمایش‌دهنده‌ها */
let myId = '', stream = null, list = [], sel = '', aud = '', hidden = false, iceC = null, iceT = 0, nativeStop = null;
const pcs = {}, vs = {};
const sig = (to, d) => SEN.send({ t: 'ssig', to, d });
const others = () => list.filter((x) => x.id !== myId);
const nameOf = (id) => { const x = list.find((y) => y.id === id); return x ? x.name : ''; };
async function ice() {
  if (SEN.isLocal()) return [];
  if (iceC && Date.now() - iceT < 300000) return iceC;
  let l = [{ urls: 'stun:stun.l.google.com:19302' }];
  try { const r = await SEN.api('ice'); if (r && r.iceServers && r.iceServers.length) l = r.iceServers; } catch {}
  iceC = l; iceT = Date.now();
  return l;
}
/* ───── ظاهر ───── */
const css = document.createElement('style');
css.textContent =
  'body.senFree #buyJoin,body.senFree #buyRow,body.senFree #subInfo{display:none!important}' +
  '#scrView{position:absolute;inset:0;z-index:60;background:#000;display:flex;flex-direction:column}' +
  '#scrView .sv-b{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 10px;background:rgba(0,0,0,.75);color:#fff;font-size:13px}' +
  '#scrView .sv-b button{border:0;border-radius:8px;padding:4px 10px;cursor:pointer;background:rgba(255,255,255,.18);color:#fff;font:inherit}' +
  '#scrView .sv-b button.on{background:rgba(59,130,246,.6)}' +
  '#scrView .sv-g{flex:1;min-height:0;display:grid;gap:2px;grid-template-columns:repeat(var(--c,1),1fr);grid-auto-rows:1fr}' +
  '#scrView .sv-t{position:relative;min-height:0;min-width:0;background:#000;overflow:hidden;cursor:pointer}' +
  '#scrView .sv-t video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}' +
  '#scrView .sv-n{position:absolute;left:6px;bottom:6px;padding:2px 8px;border-radius:8px;background:rgba(0,0,0,.6);color:#fff;font-size:12px}' +
  '#scrView .sv-t.au .sv-n{background:rgba(59,130,246,.8);color:#000}' +
  '#scrView .sv-s{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:13px;text-align:center;padding:8px;pointer-events:none}' +
  '#cScr.red{background:rgba(255,70,70,.25)}' +
  '#cScrFloat{position:fixed;left:10px;bottom:10px;z-index:80;display:none;gap:6px}' +
  '#cScrFloat button{padding:8px 12px;border-radius:12px;border:0;cursor:pointer;font:inherit}';
document.head.appendChild(css);
function build() {
  const host = $('#stage') || $('#stageWrap') || document.body;
  if (host !== document.body && getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const ov = document.createElement('div'); ov.id = 'scrView';
  ov.innerHTML = '<div class="sv-b"><span class="sv-l" dir="auto"></span><span class="sv-c"></span><span style="flex:1"></span><button type="button" class="sv-f">⛶</button><button type="button" class="sv-x">✕</button></div><div class="sv-g"></div>';
  host.appendChild(ov);
  ov.querySelector('.sv-x').onclick = () => { hidden = true; paint(); };
  ov.querySelector('.sv-f').onclick = () => {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    const fn = ov.requestFullscreen || ov.webkitRequestFullscreen;
    if (fn) { try { fn.call(ov); } catch {} }
  };
  return ov;
}
function removeView() {
  const ov = $('#scrView'); if (!ov) return;
  try { if (document.fullscreenElement === ov) document.exitFullscreen(); } catch {}
  ov.remove();
}
function playV(e) {
  e.v.play().catch(() => { e.mm = true; e.v.muted = true; e.v.play().catch(() => {}); SEN.toast(T('sc.tap')); });
}
function paint() {
  const ids = Object.keys(vs);
  if (!ids.length) { hidden = false; removeView(); upd(); return; }
  const ov = $('#scrView') || build();
  ov.style.display = hidden ? 'none' : 'flex';
  const g = ov.querySelector('.sv-g');
  g.style.setProperty('--c', ids.length > 1 ? 2 : 1);
  [...g.children].forEach((t) => { if (!vs[t.dataset.id]) t.remove(); });
  ids.forEach((id) => {
    const e = vs[id];
    let t = [...g.children].find((x) => x.dataset.id === id);
    if (!t) {
      t = document.createElement('div'); t.className = 'sv-t'; t.dataset.id = id;
      const n = document.createElement('div'); n.className = 'sv-n';
      const s = document.createElement('div'); s.className = 'sv-s';
      t.append(e.v, n, s);
      t.onclick = () => { aud = id; e.mm = false; paint(); e.v.play().catch(() => {}); };
      g.appendChild(t);
    }
    t.classList.toggle('au', id === aud);
    t.querySelector('.sv-n').textContent = nameOf(id);
    t.querySelector('.sv-s').textContent = e.st === 'ok' ? '' : T(e.st === 'fail' ? 'sc.fail' : 'sc.wait');
    e.v.muted = hidden || id !== aud || e.mm;
  });
  const o = others(), free = !SEN.premium() && o.length > 1;
  ov.querySelector('.sv-l').textContent = free ? T('sc.pick') : '🖥️ ' + o.map((x) => x.name).join('، ');
  const c = ov.querySelector('.sv-c'); c.textContent = '';
  if (free) o.forEach((x) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = x.name;
    if (x.id === sel) b.className = 'on';
    b.onclick = () => { sel = x.id; sync(); };
    c.appendChild(b);
  });
  upd();
}
/* ───── دکمه‌ها ───── */
const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'cScr'; btn.className = 'cb';
const btnV = document.createElement('button'); btnV.type = 'button'; btnV.id = 'cScrV'; btnV.className = 'cb';
let fl = null;
function mount() {
  const bar = $('#callBar');
  if (bar) {
    const sep = bar.querySelector('.csep');
    [btn, btnV].forEach((b) => { if (sep) bar.insertBefore(b, sep); else bar.appendChild(b); });
  } else {
    fl = document.createElement('div'); fl.id = 'cScrFloat';
    fl.append(btn, btnV);
    document.body.appendChild(fl);
  }
}
function upd() {
  btn.textContent = stream ? T('sc.stop') : T('sc.btn');
  btn.classList.toggle('on', !!stream); btn.classList.toggle('red', !!stream);
  btn.style.display = (PH && !NATIVE && !stream) ? 'none' : '';
  const n = others().length;
  btnV.style.display = n ? '' : 'none';
  btnV.textContent = T('sc.view') + (n > 1 ? ' ' + n : '');
  btnV.classList.toggle('on', n > 0 && !hidden);
  if (fl) fl.style.display = SEN.st.room ? 'flex' : 'none';
  document.body.classList.toggle('senFree', subsOff());
}
btn.onclick = () => { if (stream) stop(); else start(); };
btnV.onclick = () => { hidden = !hidden; paint(); };
/* ───── نمایش‌دهنده ───── */
function tune() {
  const n = Object.keys(pcs).length;
  const br = n <= 1 ? 2500e3 : n <= 2 ? 1500e3 : n <= 4 ? 800e3 : 400e3;
  Object.values(pcs).forEach((pc) => pc.getSenders().forEach((s) => {
    if (!s.track || s.track.kind !== 'video') return;
    try {
      const p = s.getParameters();
      if (!p.encodings || !p.encodings.length) p.encodings = [{}];
      p.encodings[0].maxBitrate = br;
      s.setParameters(p).catch(() => {});
    } catch {}
  }));
}
function closeP(id) {
  const pc = pcs[id]; if (!pc) return;
  delete pcs[id];
  try { pc.close(); } catch {}
}
function addIce(pc, c) {
  if (!pc) return;
  if (pc.remoteDescription) pc.addIceCandidate(c).catch(() => {});
  else (pc._q = pc._q || []).push(c);
}
function flush(pc) {
  const q = pc._q || []; pc._q = [];
  q.forEach((c) => pc.addIceCandidate(c).catch(() => {}));
}
async function serve(id) {
  if (!stream) return;
  closeP(id);
  const pc = new RTCPeerConnection({ iceServers: await ice() });
  if (!stream) { pc.close(); return; }
  pcs[id] = pc;
  stream.getTracks().forEach((t) => pc.addTrack(t, stream));
  pc.onicecandidate = (e) => { if (e.candidate) sig(id, { k: 'ice', r: 's', c: e.candidate }); };
  pc.onconnectionstatechange = () => { if ((pc.connectionState === 'failed' || pc.connectionState === 'closed') && pcs[id] === pc) closeP(id); };
  await pc.setLocalDescription(await pc.createOffer());
  sig(id, { k: 'offer', r: 's', sdp: pc.localDescription });
}
/* اشتراک صفحه در اپ اندروید: فریم‌های MediaProjection → canvas → captureStream */
async function startNativeStream() {
  const P = CAP();
  if (!P) return null;
  const cv = document.createElement('canvas');
  cv.width = 720; cv.height = 1280;
  const c2 = cv.getContext('2d');
  const img = new Image();
  let busy = false, ready = false, me = false;
  let fh = null, sh = null;
  const draw = (ev) => {
    const d = ev && ev.d;
    if (!d || busy) return;
    busy = true;
    img.onload = () => {
      try {
        if (img.naturalWidth && img.naturalHeight && (cv.width !== img.naturalWidth || cv.height !== img.naturalHeight)) {
          cv.width = img.naturalWidth; cv.height = img.naturalHeight;
        }
        c2.drawImage(img, 0, 0, cv.width, cv.height);
        ready = true;
      } catch {}
      busy = false;
    };
    img.onerror = () => { busy = false; };
    img.src = 'data:image/jpeg;base64,' + d;
  };
  try {
    fh = await P.addListener('frame', draw);
    sh = await P.addListener('stopped', () => { if (!me && stream) stop(); });
    await P.start();
  } catch (e) {
    try { if (fh) fh.remove(); } catch {}
    try { if (sh) sh.remove(); } catch {}
    return null;
  }
  const t0 = Date.now();
  while (!ready && Date.now() - t0 < 6000) await new Promise((r) => setTimeout(r, 100));
  if (!ready) {
    try { await P.stop(); } catch {}
    try { if (fh) fh.remove(); } catch {}
    try { if (sh) sh.remove(); } catch {}
    return null;
  }
  const st = cv.captureStream(8);
  return {
    stream: st,
    stop: async () => {
      me = true;
      try { if (fh) fh.remove(); } catch {}
      try { if (sh) sh.remove(); } catch {}
      try { await P.stop(); } catch {}
      try { st.getTracks().forEach((t) => t.stop()); } catch {}
    },
  };
}
async function start() {
  if (!SEN.st.room || stream) return;
  if (!SEN.premium()) { SEN.needPrem('host'); return; }
  if (list.length >= 4) { SEN.toast(T('sc.full')); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
    if (NATIVE) {
      SEN.toast(T('sc.starting'), 2500);
      const nat = await startNativeStream();
      if (!nat) { SEN.toast(T('sc.nosup'), 5000); return; }
      stream = nat.stream;
      nativeStop = nat.stop;
      const nvt = stream.getVideoTracks ? stream.getVideoTracks()[0] : null;
      if (nvt) nvt.onended = () => stop();
      upd();
      SEN.send({ t: 'scr-start' });
      return;
    }
    SEN.toast(T(window.isSecureContext === false ? 'sc.insecure' : 'sc.nosup'), 5000);
    return;
  }
  let s;
  try { s = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 24, max: 30 } }, audio: true }); }
  catch (e) {
    if (!e || e.name !== 'NotAllowedError') {
      if (NATIVE) {
        const nat = await startNativeStream();
        if (nat) {
          stream = nat.stream; nativeStop = nat.stop;
          const t2 = stream.getVideoTracks ? stream.getVideoTracks()[0] : null;
          if (t2) t2.onended = () => stop();
          upd(); SEN.send({ t: 'scr-start' }); return;
        }
      }
      SEN.toast(T('sc.nosup'), 5000);
    }
    return;
  }
  stream = s;
  const vt = s.getVideoTracks()[0];
  if (vt) vt.onended = () => stop();
  upd();
  SEN.send({ t: 'scr-start' });
}
function stopLocal() {
  if (nativeStop) { const f = nativeStop; nativeStop = null; try { f(); } catch {} }
  Object.keys(pcs).forEach(closeP);
  if (stream) { try { stream.getTracks().forEach((t) => t.stop()); } catch {} stream = null; }
  upd();
}
function stop() { SEN.send({ t: 'scr-stop' }); stopLocal(); }
/* ───── بیننده ───── */
function openV(id) {
  const v = document.createElement('video'); v.autoplay = true; v.playsInline = true;
  const e = vs[id] = { v, pc: null, q: [], st: 'wait', mm: false, tm: 0 };
  /* اگر تا ۲۰ ثانیه وصل نشد، پیام روشن نشان بده (تلاش دوباره‌ی خودکار نداریم) */
  e.tm = setTimeout(() => { if (e.st === 'wait') { e.st = 'fail'; paint(); } }, 20000);
  sig(id, { k: 'want', r: 'v' });
}
function closeV(id, tell) {
  const e = vs[id]; if (!e) return;
  delete vs[id]; clearTimeout(e.tm);
  if (e.pc) { try { e.pc.close(); } catch {} }
  e.v.srcObject = null;
  if (tell) sig(id, { k: 'bye', r: 'v' });
}
async function onOffer(id, sdp) {
  const e = vs[id]; if (!e) return;
  if (e.pc) { try { e.pc.close(); } catch {} }
  const pc = new RTCPeerConnection({ iceServers: await ice() });
  if (vs[id] !== e) { pc.close(); return; }
  e.pc = pc;
  pc.onicecandidate = (ev) => { if (ev.candidate) sig(id, { k: 'ice', r: 'v', c: ev.candidate }); };
  pc.ontrack = (ev) => {
    if (ev.streams[0] && e.v.srcObject !== ev.streams[0]) e.v.srcObject = ev.streams[0];
    e.st = 'ok'; clearTimeout(e.tm);
    paint(); playV(e);
  };
  pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' && e.pc === pc) { e.st = 'fail'; paint(); } };
  await pc.setRemoteDescription(sdp);
  const q = e.q; e.q = [];
  q.forEach((c) => pc.addIceCandidate(c).catch(() => {}));
  await pc.setLocalDescription(await pc.createAnswer());
  sig(id, { k: 'answer', r: 'v', sdp: pc.localDescription });
}
/* Premium: همهٔ نمایش‌دهنده‌ها؛ رایگان: فقط یکی (انتخاب‌شده) */
function wanted() {
  const o = others();
  if (!o.length) return [];
  if (SEN.premium()) return o.map((x) => x.id);
  if (!o.some((x) => x.id === sel)) sel = o[0].id;
  return [sel];
}
function sync() {
  const w = wanted();
  Object.keys(vs).forEach((id) => { if (!w.includes(id)) closeV(id, true); });
  w.forEach((id) => { if (!vs[id]) openV(id); });
  if (!w.includes(aud)) aud = w[0] || '';
  paint();
}
/* ───── پیام‌های سرور ───── */
SEN.on('ws:init', (m) => {
  myId = (m.you && m.you.id) || '';
  Object.keys(vs).forEach((id) => closeV(id));
  Object.keys(pcs).forEach(closeP);
  list = [];
  if (stream) SEN.send({ t: 'scr-start' });
  sync();
});
SEN.on('ws:scr', (m) => {
  const prev = others().length, wasMine = list.some((x) => x.id === myId);
  list = Array.isArray(m.list) ? m.list : [];
  const o = others();
  if (o.length > prev || !o.length) hidden = false;
  if (stream && !wasMine && list.some((x) => x.id === myId)) SEN.toast(T('sc.you'), 4000);
  if (prev && !o.length) SEN.toast(T('sc.ended'));
  else if (o.length > prev) SEN.toast(T('sc.by', { name: o[o.length - 1].name }));
  sync();
});
SEN.on('ws:scr-no', () => { stopLocal(); SEN.toast(T('sc.full')); });
SEN.on('ws:prem', () => { if (stream) stopLocal(); });
SEN.on('user', sync);
SEN.on('view', upd);
SEN.on('ws:ssig', (m) => {
  const d = m.d || {};
  if (d.r === 'v') {
    if (!stream) return;
    if (d.k === 'want') serve(m.from).catch(() => {});
    else if (d.k === 'answer') { const pc = pcs[m.from]; if (pc) pc.setRemoteDescription(d.sdp).then(() => { flush(pc); tune(); }).catch(() => {}); }
    else if (d.k === 'ice') addIce(pcs[m.from], d.c);
    else if (d.k === 'bye') { closeP(m.from); tune(); }
  } else if (d.r === 's') {
    const e = vs[m.from]; if (!e) return;
    if (d.k === 'offer') onOffer(m.from, d.sdp).catch(() => {});
    else if (d.k === 'ice') { if (e.pc && e.pc.remoteDescription) e.pc.addIceCandidate(d.c).catch(() => {}); else e.q.push(d.c); }
  }
});
SEN.on('ws:log', (m) => {
  if (!stream || !m.members) return;
  const ids = new Set(m.members.map((x) => x.id));
  Object.keys(pcs).forEach((id) => { if (!ids.has(id)) closeP(id); });
  tune();
});
SEN.on('room:leave', () => { stopLocal(); Object.keys(vs).forEach((id) => closeV(id)); list = []; sel = ''; aud = ''; hidden = false; removeView(); upd(); });
SEN.on('room:enter', upd);
SEN.on('lang', upd);
mount(); upd();
setTimeout(upd, 1500);
})();
