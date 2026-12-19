(() => {
'use strict';
const SEN = window.SEN; if (!SEN) return;
const { $, $$, st } = SEN;
SEN.addCss = (css) => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); };
/* آدرس سایت فقط به خودمان فرستاده شود؛ بعضی سایت‌های فایل، بدون آن بازتر می‌شوند */
if (!document.querySelector('meta[name=referrer]')) {
  const mr = document.createElement('meta'); mr.name = 'referrer'; mr.content = 'same-origin'; document.head.appendChild(mr);
}
/* ───────── متن‌ها ───────── */
SEN.addI18n({
  fa: {
    src_title: 'انتخاب منبع پخش',
    src_file: 'فایل از دستگاه من', src_file_d: 'همه همین فایل را از دستگاه خودشان انتخاب می‌کنند و همزمان پخش می‌شود',
    src_url: 'لینک', src_url_d: 'لینک یوتیوب، آپارات یا آدرس مستقیم فایل فیلم و آهنگ (https)',
    url_go: 'پخش برای همه', bad_url: 'لینک معتبر نیست؛ باید با http یا https شروع شود',
    need_desc: '{name} این را انتخاب کرده. فایل را از دستگاه خودت انتخاب کن؛ می‌توانی چند فایل را با هم انتخاب کنی تا از این به بعد خودکار پخش شوند',
    need_btn: 'انتخاب فایل (یک یا چند تا)', need_none: 'بین فایل‌های انتخاب‌شده «{name}» پیدا نشد',
    file_diff: 'این فایل با فایل انتخاب‌شده فرق دارد و ممکن است هماهنگ نباشد',
    tap_play: 'برای پخش ضربه بزن', change_src: 'تغییر منبع', sync_now: 'همگام‌سازی', synced: 'همگام شد ✅',
    bad_format: 'این فرمت روی دستگاه تو پخش نمی‌شود',
    link_fail: 'لینک باز نشد. لینک یوتیوب، آپارات یا آدرس خودِ فایل (آخرش .mp4 یا .mp3 و مانند آن) بده؛ صفحهٔ بقیهٔ سایت‌ها پخش نمی‌شود',
    link_http: 'این لینک با http شروع می‌شود و در حالت آنلاین مسدود می‌شود. لینکی بده که با https شروع شود',
    pick_again: 'انتخاب دوباره فایل',
    yt_err: 'این ویدیوی یوتیوب اجازهٔ پخش در برنامه‌های دیگر را نمی‌دهد یا حذف شده است',
    yt_load: 'یوتیوب بارگذاری نشد. اینترنت یا فیلترشکن را بررسی کن',
    frame_note: 'این سایت اجازهٔ هماهنگی نمی‌دهد؛ هر کس باید خودش دکمهٔ پخش را بزند',
  },
  en: {
    src_title: 'Choose what to play',
    src_file: 'File from my device', src_file_d: 'Everyone picks the same file on their own device and it plays in sync',
    src_url: 'Link', src_url_d: 'A YouTube or Aparat link, or the direct address of a movie or song file (https)',
    url_go: 'Play for everyone', bad_url: 'Invalid link; it must start with http or https',
    need_desc: '{name} picked this. Choose the file from your device; you can pick several files at once so they play automatically from now on',
    need_btn: 'Choose file(s)', need_none: '"{name}" was not found among the chosen files',
    file_diff: 'This file differs from the selected one and may go out of sync',
    tap_play: 'Tap to play', change_src: 'Change source', sync_now: 'Sync now', synced: 'Synced ✅',
    bad_format: 'This format cannot be played on your device',
    link_fail: 'The link did not open. Use a YouTube or Aparat link, or the address of the file itself (ending in .mp4, .mp3 and so on); other web pages cannot be played',
    link_http: 'This link starts with http and is blocked in online mode. Use a link that starts with https',
    pick_again: 'Choose the file again',
    yt_err: 'This YouTube video does not allow playback in other apps, or it was removed',
    yt_load: 'YouTube did not load. Check your internet or VPN',
    frame_note: 'This site does not allow syncing; everyone must press play themselves',
  },
  ar: {
    src_title: 'اختر ما تريد تشغيله',
    src_file: 'ملف من جهازي', src_file_d: 'يختار الجميع نفس الملف من أجهزتهم ويُشغَّل بتزامن',
    src_url: 'رابط', src_url_d: 'رابط يوتيوب أو آپارات أو عنوان مباشر لملف فيلم أو أغنية (https)',
    url_go: 'تشغيل للجميع', bad_url: 'الرابط غير صالح؛ يجب أن يبدأ بـ http أو https',
    need_desc: '{name} اختار هذا. اختر الملف من جهازك؛ يمكنك اختيار عدة ملفات معاً لتعمل تلقائياً من الآن',
    need_btn: 'اختيار ملف أو أكثر', need_none: 'لم يتم العثور على «{name}» بين الملفات المختارة',
    file_diff: 'هذا الملف يختلف عن الملف المختار وقد لا يتزامن',
    tap_play: 'اضغط للتشغيل', change_src: 'تغيير المصدر', sync_now: 'مزامنة', synced: 'تمت المزامنة ✅',
    bad_format: 'هذه الصيغة لا تعمل على جهازك',
    link_fail: 'تعذّر فتح الرابط. استخدم رابط يوتيوب أو آپارات أو عنوان الملف نفسه (ينتهي بـ .mp4 أو .mp3 ونحوها)؛ لا يمكن تشغيل صفحات المواقع الأخرى',
    link_http: 'يبدأ هذا الرابط بـ http وهو محظور في وضع الأونلاين. استخدم رابطاً يبدأ بـ https',
    pick_again: 'اختيار الملف مرة أخرى',
    yt_err: 'فيديو يوتيوب هذا لا يسمح بالتشغيل في تطبيقات أخرى أو تم حذفه',
    yt_load: 'تعذّر تحميل يوتيوب. تحقق من الإنترنت أو الـ VPN',
    frame_note: 'هذا الموقع لا يسمح بالمزامنة؛ على كل شخص الضغط على التشغيل بنفسه',
  },
});
/* ───────── ظاهر ───────── */
SEN.addCss(`
#stage video{display:none}
#stage.hasv video{display:block}
#stage.hasv #emptyState{display:none}
#stage video.aud{position:absolute;inset-inline:0;bottom:0;height:56px;z-index:3;background:#000c}
#ytBox{position:absolute;inset:0;z-index:6;background:#000;display:none}
#ytBox iframe{width:100%;height:100%;border:0}
#stage.yt #ytBox{display:block}
#stage.yt video{display:none!important}
#stage.yt #tapOv{z-index:7}
.ov{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;text-align:center;background:#000c;color:#fff;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.ov h3{margin:0;font-size:16px;max-width:92%;overflow-wrap:anywhere}
.ov p{margin:0;font-size:13px;opacity:.85;max-width:420px}
#audioCard{position:absolute;inset:0 0 56px 0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(circle at 50% 35%,#3b82f630,transparent 65%),#040c1b;color:#eaf3ff;padding:10px}
#audioCard .disc{width:min(38%,170px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#050e21 0 13%,transparent 14%),conic-gradient(#9bd9ff,#134a9e,#9bd9ff,#134a9e,#9bd9ff);box-shadow:0 10px 40px #3b82f644;animation:sen-spin 6s linear infinite;animation-play-state:paused}
#audioCard.on .disc{animation-play-state:running}
#audioCard .at{font-weight:700;font-size:15px;max-width:90%;text-align:center;overflow-wrap:anywhere}
@keyframes sen-spin{to{transform:rotate(360deg)}}
.srcBtn{display:flex;gap:14px;align-items:center;width:100%;text-align:start;padding:14px;border-radius:16px;border:1px solid var(--line);background:var(--card2);cursor:pointer}
.srcBtn:hover{border-color:var(--gold)}
.srcBtn .ic{font-size:28px}
.srcBtn b{display:block;margin-bottom:2px}
.srcBtn small{color:var(--muted);line-height:1.6}
.nowbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.nowbar .t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nowbar .chip{height:30px;font-size:12px;padding:0 10px}
`);
/* ───────── ساخت اجزا ───────── */
const ACC = {
  all: 'video/*,audio/*,.mkv,.mp3,.m4a,.flac,.opus,.wav,.ogg,.aac,.mp4,.webm',
  audio: 'audio/*,.mp3,.m4a,.flac,.opus,.wav,.ogg,.aac,.wma',
  video: 'video/*,.mkv,.mp4,.webm,.mov,.avi,.m4v',
};
const MS = navigator.mediaSession || null; // کنترل و نام آهنگ در صفحهٔ قفل
const stage = $('#stage');
const video = document.createElement('video');
video.id = 'vid';
video.setAttribute('playsinline', ''); video.setAttribute('webkit-playsinline', '');
video.playsInline = true; video.preload = 'auto'; video.controls = true;
stage.insertBefore(video, stage.firstChild);
const ytBox = document.createElement('div');
ytBox.id = 'ytBox';
stage.appendChild(ytBox);
const audioCard = document.createElement('div');
audioCard.id = 'audioCard'; audioCard.hidden = true;
audioCard.innerHTML = '<div class="disc"></div><div class="at" id="acT"></div>';
stage.appendChild(audioCard);
const needOv = document.createElement('div');
needOv.className = 'ov'; needOv.id = 'needOv'; needOv.hidden = true;
needOv.innerHTML = '<h3 id="needT"></h3><p id="needD"></p><button class="btn" id="needBtn"></button>';
stage.appendChild(needOv);
const tapOv = document.createElement('div');
tapOv.className = 'ov'; tapOv.id = 'tapOv'; tapOv.hidden = true;
tapOv.innerHTML = '<button class="bigPlay" id="tapBtn" aria-label="play"><svg><use href="#i-play"/></svg></button><p id="tapT"></p>';
stage.appendChild(tapOv);
const fileIn = document.createElement('input');
fileIn.type = 'file'; fileIn.hidden = true;
fileIn.accept = ACC.all;
document.body.appendChild(fileIn);
const mSrc = document.createElement('div');
mSrc.className = 'modal'; mSrc.id = 'mSrc'; mSrc.hidden = true;
mSrc.innerHTML = '<div class="sheet glass"><div class="shead"><h3 id="srcT"></h3><button class="ib" data-close aria-label="close"><svg class="s"><use href="#i-x"/></svg></button></div>'
  + '<div id="srcList" style="display:flex;flex-direction:column;gap:10px"></div>'
  + '<div id="urlBox" hidden style="display:flex;flex-direction:column;gap:10px"><input id="urlIn" class="ltr" placeholder="https://youtu.be/... | https://www.aparat.com/v/..." autocomplete="off" autocapitalize="off" spellcheck="false"><div class="err" id="urlErr"></div><button class="btn wide" id="urlGo"></button></div></div>';
document.body.appendChild(mSrc);
/* ───────── وضعیت ───────── */
const S = { playing: false, pos: 0, at: 0 }; // وضعیت پخش اتاق (زمان به ساعت سرور)
let cur = null;          // رسانه‌ی فعلی اتاق
let loadedKey = '';      // چیزی که الان در پلیر لود شده
let curType = 'video';
let mode = 'empty';      // empty | need | play | live
let ready = false, tapOn = false, progSeekUntil = 0, onMeta = null, purpose = 'new', needMedia = null, forceNext = false;
let ytP = null, ytReady = false, ytKind = '', ytGuard = 0, ytPlayed = false, lastT = 0, lastAt = 0; // ytKind: 'yt' هماهنگ | 'frame' بدون هماهنگی
const files = new Map(); // key → { url, name }
const AUD = /\.(mp3|m4a|aac|wav|flac|ogg|oga|opus|wma|weba)$/i;
const target = () => (S.playing ? S.pos + (SEN.srvNow() - S.at) / 1000 : S.pos);
const setPlay = (p) => { if (!p) return; S.playing = !!p.playing; S.pos = Number(p.pos) || 0; S.at = Number(p.at) || SEN.srvNow(); };
const fmtSize = (b) => {
  if (!b) return '';
  const mb = b / 1048576;
  return SEN.num(mb >= 1024 ? (mb / 1024).toFixed(1) + ' GB' : Math.round(mb) + ' MB');
};
const fkey = (f) => (f.size + ':' + f.name).slice(0, 200);
/* فایل را به خاطر می‌سپارد؛ هر بار همین فایل از اتاق خواسته شد، خودکار پخش می‌شود */
const store = (f) => {
  const k = fkey(f); let e = files.get(k);
  if (!e) { e = { url: URL.createObjectURL(f), name: f.name }; files.set(k, e); }
  return e;
};
/* اول با اندازه و نام، بعد فقط با نام */
const findFile = (m) => {
  const e = files.get(m.key); if (e) return e;
  for (const v of files.values()) if (v.name === m.name) return v;
  return null;
};
/* want: نوع انتخاب‌شده در پلیر بالا ('video' | 'audio' | '') ؛ app4d آن را تنظیم می‌کند */
SEN.player = {
  video, S, want: '',
  get media() { return cur; },
  get mode() { return mode; },
  openSources: () => openSources(),
  isLeader() {
    const me = st.me && st.me.id; if (!me) return false;
    const ids = (st.members || []).map((x) => x.id).concat(me).sort();
    return ids[0] === me;
  },
};
const pickFile = (p) => {
  purpose = p;
  fileIn.multiple = p === 'match';
  fileIn.accept = p === 'new' ? (ACC[SEN.player.want] || ACC.all) : ACC.all;
  fileIn.click();
};
SEN.pickFile = pickFile;
SEN.sources = [
  { id: 'file', icon: '📁', t: 'src_file', d: 'src_file_d', run: () => pickFile('new') },
  { id: 'url', icon: '🔗', t: 'src_url', d: 'src_url_d', run: () => { $('#urlBox').hidden = false; $('#urlErr').textContent = ''; setTimeout(() => $('#urlIn').focus(), 50); }, keepOpen: true },
];
/* ───────── صفحهٔ قفل: فقط برای آهنگ نام نشان داده می‌شود ───────── */
function session() {
  if (!MS) return;
  try {
    if (cur && curType === 'audio' && mode === 'play' && window.MediaMetadata) MS.metadata = new MediaMetadata({ title: cur.name || '', artist: cur.by || '', album: 'SENParty' });
    else MS.metadata = null;
  } catch {}
}
function sessState(s) { if (MS) { try { MS.playbackState = s; } catch {} } }
if (MS) {
  const h = (a, f) => { try { MS.setActionHandler(a, f); } catch {} };
  h('play', () => {
    if (mode !== 'play') return;
    if (!S.playing) localAct('play');
    const p = video.play(); if (p && p.catch) p.catch(() => {});
  });
  h('pause', () => {
    if (mode !== 'play') return;
    if (S.playing) localAct('pause');
    video.pause();
  });
  h('seekto', (d) => { if (mode === 'play' && d && isFinite(d.seekTime)) { try { video.currentTime = d.seekTime; } catch {} } });
}
/* ───────── شناخت لینک یوتیوب و آپارات ───────── */
function ytId(u) {
  try {
    const x = new URL(u); const h = x.hostname.replace(/^(www|m|music)\./, ''); let id = '';
    if (h === 'youtu.be') id = x.pathname.slice(1).split('/')[0];
    else if (h === 'youtube.com' || h === 'youtube-nocookie.com') {
      if (x.pathname === '/watch') id = x.searchParams.get('v') || '';
      else { const m = x.pathname.match(/^\/(embed|shorts|live|v)\/([^/?]+)/); if (m) id = m[2]; }
    }
    return /^[\w-]{11}$/.test(id) ? id : '';
  } catch { return ''; }
}
function apId(u) {
  try {
    const x = new URL(u); if (!/(^|\.)aparat\.com$/.test(x.hostname)) return '';
    let m = x.pathname.match(/^\/v\/(\w+)/); if (m) return m[1];
    m = x.pathname.match(/videohash\/(\w+)/); return m ? m[1] : '';
  } catch { return ''; }
}
let ytQ = [], ytLoading = false;
function ytApi(cb) {
  if (window.YT && window.YT.Player) { cb(); return; }
  ytQ.push(cb); if (ytLoading) return; ytLoading = true;
  const prev = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => { if (prev) try { prev(); } catch {} const q = ytQ; ytQ = []; q.forEach((f) => f()); };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
  s.onerror = () => { ytLoading = false; ytQ = []; SEN.toast(SEN.t('yt_load'), 7000); };
  document.head.appendChild(s);
}
/* ───────── نمایش ───────── */
function setMode(m) {
  mode = m;
  stage.classList.toggle('hasv', m === 'play' || m === 'live');
  needOv.hidden = m !== 'need';
  const aud = m === 'play' && curType === 'audio';
  audioCard.hidden = !aud;
  video.classList.toggle('aud', aud);
}
function showTap(on) {
  const was = tapOn;
  tapOn = on; tapOv.hidden = !on;
  if (on) {
    $('#tapT').textContent = SEN.t('tap_play');
    /* اعلان بالای صفحه: دکمهٔ ضربه ممکن است پشت صفحهٔ جلوه‌های موزیک پنهان بماند */
    if (!was) SEN.toast(SEN.t('tap_play'), 4000);
  }
}
function renderNow() {
  const bar = $('#nowBar'); bar.textContent = '';
  const m = cur;
  $('#acT').textContent = m ? m.name : '';
  session();
  if (!m) return;
  const t = document.createElement('span'); t.className = 't';
  const b = document.createElement('b'); b.textContent = (m.type === 'audio' ? '🎵 ' : m.mode === 'live' ? '📡 ' : '🎬 ') + m.name;
  t.appendChild(b);
  if (m.by) t.appendChild(document.createTextNode(' · ' + m.by));
  bar.appendChild(t);
  const add = (label, fn) => { const c = document.createElement('button'); c.className = 'chip'; c.textContent = label; c.onclick = fn; bar.appendChild(c); };
  add('🔄 ' + SEN.t('change_src'), openSources);
  if (m.mode !== 'live') add('⏱ ' + SEN.t('sync_now'), () => { forceNext = true; SEN.send({ t: 'get-state' }); });
  if (m.mode === 'file') add('📁 ' + SEN.t('pick_again'), () => {
    const old = files.get(m.key); if (old) { try { URL.revokeObjectURL(old.url); } catch {} files.delete(m.key); }
    needMedia = m; pickFile('match');
  });
}
function showNeedText() {
  const m = needMedia; if (!m) return;
  $('#needT').textContent = '«' + m.name + '»' + (m.size ? ' · ' + fmtSize(m.size) : '');
  $('#needD').textContent = SEN.t('need_desc', { name: m.by || '' });
  $('#needBtn').textContent = SEN.t('need_btn');
}
/* ───────── بارگذاری ───────── */
function unload() {
  ready = false; loadedKey = ''; onMeta = null; showTap(false);
  if (ytP) { try { ytP.destroy(); } catch {} }
  ytP = null; ytReady = false; ytKind = ''; ytPlayed = false; lastAt = 0;
  ytBox.textContent = ''; stage.classList.remove('yt');
  try { video.pause(); } catch {}
  try { video.srcObject = null; } catch {}
  video.removeAttribute('src'); video.load();
  video.playbackRate = 1;
}
function loadSrc(key, src, type, meta) {
  unload();
  loadedKey = key; curType = type; onMeta = meta || null;
  video.src = src; video.load();
  setMode('play'); renderNow();
}
/* یوتیوب (هماهنگ) و آپارات (قاب ساده) */
function loadEmbed(key, kind, id) {
  unload();
  loadedKey = key; curType = 'video'; ytKind = kind;
  stage.classList.add('yt');
  const f = document.createElement('iframe');
  f.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
  f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
  if (kind === 'frame') {
    f.src = 'https://www.aparat.com/video/video/embed/videohash/' + id + '/vt/frame';
    ytBox.appendChild(f); setMode('play'); renderNow();
    SEN.toast(SEN.t('frame_note'), 7000); return;
  }
  f.src = 'https://www.youtube.com/embed/' + id + '?enablejsapi=1&playsinline=1&rel=0' + (/^https?:/.test(location.origin) ? '&origin=' + encodeURIComponent(location.origin) : '');
  ytBox.appendChild(f); setMode('play'); renderNow();
  ytApi(() => {
    if (loadedKey !== key) return;
    ytP = new window.YT.Player(f, { events: {
      onReady: () => { if (loadedKey !== key) return; ytReady = true; applyYT(true); },
      onStateChange: (e) => ytState(e.data),
      onError: () => SEN.toast(SEN.t('yt_err'), 8000),
    } });
  });
}
function clearAll() {
  cur = null; needMedia = null; unload();
  S.playing = false; S.pos = 0; S.at = SEN.srvNow();
  setMode('empty'); renderNow();
}
function showNeed(m) {
  needMedia = m; unload(); setMode('need'); showNeedText();
}
/* ───────── اعمال وضعیت اتاق روی پلیر ───────── */
function seekTo(t) { try { progSeekUntil = Date.now() + 4000; video.currentTime = Math.max(0, t); } catch {} }
function tryPlay() {
  if (tapOn) return;
  const p = video.play();
  if (p && p.catch) p.catch((e) => { if (e && e.name === 'NotAllowedError') showTap(true); });
}
function apply(hard) {
  if (ytKind) { if (ytKind === 'yt') applyYT(hard); return; }
  if (!loadedKey || !ready || mode !== 'play' || video.readyState < 1) return;
  const dur = video.duration;
  let t = target();
  if (isFinite(dur)) t = Math.min(t, dur);
  const thr = hard ? 0.4 : 1.5;
  if (S.playing) {
    if (Math.abs(video.currentTime - t) > thr) seekTo(t);
    if (video.paused) tryPlay();
  } else {
    video.playbackRate = 1;
    if (!video.paused) video.pause();
    if (!video.ended && Math.abs(video.currentTime - t) > 0.3) seekTo(t);
  }
}
/* یوتیوب: هر تغییری که خودمان بدهیم ۲ ثانیه «نگهبان» می‌گذارد تا به‌عنوان کار کاربر به اتاق برنگردد */
function applyYT(hard) {
  if (!ytReady || !ytP || !ytP.getPlayerState) return;
  const g = () => { ytGuard = Date.now() + 2000; };
  let t = target();
  const d = ytP.getDuration ? ytP.getDuration() : 0;
  if (d > 0) t = Math.min(t, d);
  const c = ytP.getCurrentTime(), s = ytP.getPlayerState(), thr = hard ? 0.6 : 2;
  if (S.playing) {
    if (Math.abs(c - t) > thr) { g(); ytP.seekTo(t, true); }
    if (s !== 1 && s !== 3) {
      g(); ytP.playVideo();
      setTimeout(() => { if (ytKind === 'yt' && S.playing && ytP && ytP.getPlayerState && [1, 3].indexOf(ytP.getPlayerState()) < 0) showTap(true); }, 2500);
    }
  } else {
    if (s === 1 || s === 3) { g(); ytP.pauseVideo(); }
    if (Math.abs(c - t) > 0.6) {
      g(); ytP.seekTo(t, true);
      setTimeout(() => { if (ytP && !S.playing && ytP.getPlayerState && ytP.getPlayerState() === 1) { g(); ytP.pauseVideo(); } }, 400);
    }
  }
}
function ytState(s) {
  if (ytKind !== 'yt' || !ytP) return;
  const now = Date.now(), pos = ytP.getCurrentTime ? ytP.getCurrentTime() : 0;
  if (s === 1) { ytPlayed = true; showTap(false); if (now > ytGuard && !S.playing) localAct('play', pos); }
  else if (s === 2) { if (ytPlayed && now > ytGuard && S.playing) localAct('pause', pos); }
  else if (s === 0 && cur) {
    S.playing = false; S.pos = ytP.getDuration ? ytP.getDuration() : S.pos; S.at = SEN.srvNow();
    if (SEN.player.isLeader()) SEN.send({ t: 'ended', mid: cur.id });
    SEN.emit('player:ended', cur);
  }
}
/* fresh = پیام «رسانهٔ تازه» (نه ورود به اتاق): موقعیت قدیمی نباید روی فیلم جدید بیفتد */
function onMedia(m, play, fresh) {
  if (play) setPlay(play);
  if (!m) { clearAll(); return; }
  const isNew = !cur || cur.id !== m.id;
  if (isNew && fresh && m.mode !== 'live') { S.playing = false; S.pos = 0; S.at = SEN.srvNow(); }
  cur = m; curType = m.type;
  if (isNew) SEN.emit('player:media', m);
  if (m.mode === 'live') {
    if (isNew) { needMedia = null; unload(); setMode('live'); SEN.emit('player:live', m); }
    renderNow(); return;
  }
  const key = m.mode === 'url' ? 'u:' + m.url : 'f:' + m.key;
  if (loadedKey === key) { setMode('play'); renderNow(); apply(true); return; }
  if (m.mode === 'url') {
    needMedia = null;
    const y = ytId(m.url), a = y ? '' : apId(m.url);
    if (y) loadEmbed(key, 'yt', y); else if (a) loadEmbed(key, 'frame', a); else loadSrc(key, m.url, m.type);
  } else {
    const f = findFile(m);
    if (f) { needMedia = null; loadSrc(key, f.url, m.type); } else showNeed(m);
  }
  renderNow();
}
/* ───────── رویدادهای خود ویدیو (کار کاربر) ───────── */
function localAct(type, p) {
  const pos = p !== undefined ? p : video.currentTime;
  if (!SEN.send({ t: type, pos })) { SEN.toast(SEN.t('offline')); return; }
  if (type === 'play') S.playing = true; else if (type === 'pause') S.playing = false;
  S.pos = pos; S.at = SEN.srvNow();
}
video.addEventListener('loadedmetadata', () => {
  if (!loadedKey || ytKind) return;
  ready = true;
  const f = onMeta; onMeta = null;
  if (f) f();
  apply(true);
});
video.addEventListener('canplay', () => { if (ready && S.playing && video.paused) apply(true); });
video.addEventListener('playing', () => showTap(false));
video.addEventListener('play', () => {
  audioCard.classList.add('on');
  sessState('playing');
  if (ready && mode === 'play' && !S.playing) localAct('play');
});
video.addEventListener('pause', () => {
  audioCard.classList.remove('on');
  sessState('paused');
  if (!ready || mode !== 'play' || !S.playing || video.ended) return;
  if (document.hidden) {
    /* قفل شدن صفحه یا رفتن به برنامهٔ دیگر: به اتاق «توقف» نفرست؛ برای آهنگ یک بار دوباره ادامه بده */
    if (curType === 'audio') setTimeout(() => {
      if (S.playing && video.paused && !video.ended && mode === 'play') { const p = video.play(); if (p && p.catch) p.catch(() => {}); }
    }, 300);
    return;
  }
  localAct('pause');
});
video.addEventListener('seeked', () => {
  if (!ready || mode !== 'play') return;
  if (Date.now() < progSeekUntil) { progSeekUntil = 0; return; }
  if (Math.abs(video.currentTime - target()) < 0.8) return;
  localAct('seek');
});
video.addEventListener('ended', () => {
  if (!ready || mode !== 'play' || !cur) return;
  S.playing = false; S.pos = video.duration || S.pos; S.at = SEN.srvNow();
  if (SEN.player.isLeader()) SEN.send({ t: 'ended', mid: cur.id });
  SEN.emit('player:ended', cur);
});
video.addEventListener('error', () => {
  if (!loadedKey || ytKind) return;
  const k = loadedKey; ready = false;
  const e = video.error, c = e ? e.code : 0;
  let key = k[0] === 'u' ? 'link_fail' : 'bad_format';
  if (k[0] === 'u' && /^http:/i.test(k.slice(2)) && location.protocol === 'https:') key = 'link_http';
  SEN.toast(SEN.t(key) + (c ? ' (' + c + ')' : ''), 8000);
});
/* برگشت به برنامه بعد از قفل صفحه: وضعیت اتاق را دوباره بگیر و ادامه بده */
document.addEventListener('visibilitychange', () => {
  if (document.hidden || mode !== 'play') return;
  if (st.connected && st.room) SEN.send({ t: 'get-state' });
  apply(false);
});
$('#tapBtn').onclick = () => {
  showTap(false);
  if (ytKind === 'yt') { applyYT(true); if (ytP && ytP.playVideo) { ytGuard = Date.now() + 1500; ytP.playVideo(); } return; }
  apply(true); if (S.playing && video.paused) tryPlay();
};
/* وقتی پخش خودکار بسته شده، لمس یا کلیک هر جای صفحه پخش را ادامه می‌دهد */
document.addEventListener('pointerdown', () => { if (tapOn) $('#tapBtn').click(); }, true);
/* حلقه‌ی اصلاح تاخیر */
setInterval(() => {
  if (mode !== 'play' || !ready || !S.playing || video.paused || video.seeking || video.readyState < 3) return;
  const d = video.currentTime - target();
  if (Math.abs(d) > 1.5) { seekTo(target()); video.playbackRate = 1; }
  else if (Math.abs(d) > 0.25) video.playbackRate = d > 0 ? 0.94 : 1.06;
  else if (video.playbackRate !== 1) video.playbackRate = 1;
}, 1000);
/* یوتیوب: تشخیص جلو/عقب‌کردن کاربر و اصلاح اختلاف زیاد */
setInterval(() => {
  if (ytKind !== 'yt' || !ytReady || !ytP || !ytP.getCurrentTime) return;
  const now = Date.now(), c = ytP.getCurrentTime(), s = ytP.getPlayerState();
  if (s === 3) { lastT = c; lastAt = now; return; }
  if (lastAt && now > ytGuard && (s === 1 || s === 2)) {
    const exp = lastT + (s === 1 ? (now - lastAt) / 1000 : 0);
    if (Math.abs(c - exp) > (s === 1 ? 1.5 : 0.8)) { localAct('seek', c); lastT = c; lastAt = now; return; }
  }
  if (S.playing && s === 1 && now > ytGuard && Math.abs(c - target()) > 2.5) { ytGuard = now + 2000; ytP.seekTo(target(), true); }
  lastT = c; lastAt = now;
}, 500);
setInterval(() => { if (st.connected && st.room && mode === 'play') SEN.send({ t: 'get-state' }); }, 12000);
/* ───────── انتخاب منبع ───────── */
function openSources() {
  $('#srcT').textContent = SEN.t('src_title');
  $('#urlBox').hidden = true;
  $('#urlGo').textContent = SEN.t('url_go');
  const list = $('#srcList'); list.textContent = '';
  SEN.sources.forEach((s) => {
    const b = document.createElement('button'); b.className = 'srcBtn';
    const ic = document.createElement('span'); ic.className = 'ic'; ic.textContent = s.icon;
    const tx = document.createElement('span');
    const bb = document.createElement('b'); bb.textContent = SEN.t(s.t);
    const sm = document.createElement('small'); sm.textContent = SEN.t(s.d);
    tx.append(bb, sm); b.append(ic, tx);
    b.onclick = () => { if (!s.keepOpen) SEN.closeModal('mSrc'); s.run(); };
    list.appendChild(b);
  });
  SEN.openModal('mSrc');
}
$('#emptyPlay').onclick = openSources;
const isAudioFile = (f) => (f.type && f.type.startsWith('audio')) || AUD.test(f.name);
/* مدت فایل را بدون دست‌زدن به پلیر اصلی می‌خواند (null = فایل پخش‌شدنی نیست) */
function probeDur(url, cb) {
  const pv = document.createElement('video');
  pv.preload = 'metadata';
  let done = false, tm = 0;
  const fin = (d) => {
    if (done) return; done = true; clearTimeout(tm);
    pv.onloadedmetadata = null; pv.onerror = null;
    try { pv.removeAttribute('src'); pv.load(); } catch {}
    cb(d);
  };
  tm = setTimeout(() => fin(0), 6000);
  pv.onloadedmetadata = () => fin(isFinite(pv.duration) && pv.duration > 0 ? pv.duration : 0);
  pv.onerror = () => fin(null);
  pv.src = url;
}
/* فایل تازه: فقط درخواست به اتاق می‌رود؛ پلیر خودمان تا تأیید مدیر دست نمی‌خورد.
   وقتی اتاق «رسانهٔ تازه» را پخش کرد، همین فایل از files خوانده می‌شود و دوباره پرسیده نمی‌شود. */
function useNew(f) {
  const type = isAudioFile(f) ? 'audio' : 'video';
  const key = fkey(f);
  const ent = store(f);
  probeDur(ent.url, (d) => {
    if (d === null) {
      try { URL.revokeObjectURL(ent.url); } catch {}
      files.delete(key);
      SEN.toast(SEN.t('bad_format'), 5000);
      return;
    }
    if (!SEN.send({ t: 'media', media: { mode: 'file', type, name: f.name.slice(0, 160), size: f.size, dur: d, key } })) SEN.toast(SEN.t('offline'));
  });
}
function useMatch(f) {
  const m = needMedia; if (!m) return;
  if (f.name !== m.name) SEN.toast(SEN.t('file_diff'), 5000);
  const ent = store(f);
  files.set(m.key, ent);
  needMedia = null;
  loadSrc('f:' + m.key, ent.url, m.type, () => {
    if (m.dur && isFinite(video.duration) && Math.abs(video.duration - m.dur) > 2) SEN.toast(SEN.t('file_diff'), 5000);
  });
}
fileIn.onchange = () => {
  const fl = Array.from(fileIn.files || []); fileIn.value = '';
  if (!fl.length) return;
  if (purpose === 'match' && needMedia) {
    const m = needMedia;
    fl.forEach(store);
    const f = fl.find((x) => fkey(x) === m.key) || fl.find((x) => x.name === m.name) || (fl.length === 1 ? fl[0] : null);
    if (f) useMatch(f); else SEN.toast(SEN.t('need_none', { name: m.name }), 6000);
  } else useNew(fl[0]);
};
$('#needBtn').onclick = () => pickFile('match');
function nameFromUrl(u) {
  try { const x = new URL(u); const p = x.pathname.split('/').filter(Boolean).pop() || x.hostname; return decodeURIComponent(p).slice(0, 120); }
  catch { return u.slice(0, 60); }
}
/* عنوان ویدیوی یوتیوب (اگر در ۲٫۵ ثانیه نیامد، فقط «YouTube») */
function ytTitle(u) {
  const get = fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(u)).then((r) => r.json()).then((j) => String(j.title || '').slice(0, 120)).catch(() => '');
  return Promise.race([get, new Promise((r) => setTimeout(() => r(''), 2500))]);
}
function sendUrl(u, type, name) {
  if (!SEN.send({ t: 'media', media: { mode: 'url', type, name, url: u } })) { SEN.toast(SEN.t('offline')); return; }
  $('#urlIn').value = '';
  SEN.closeModal('mSrc');
}
function goUrl() {
  let u = $('#urlIn').value.trim().replace(/\s+/g, '');
  if (u && !/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u;
  if (!/^https?:\/\/\S+$/i.test(u) || u.length > 1500) { $('#urlErr').textContent = SEN.t('bad_url'); return; }
  if (ytId(u)) { ytTitle(u).then((n) => sendUrl(u, 'video', n || 'YouTube')); return; }
  if (apId(u)) { sendUrl(u, 'video', 'Aparat'); return; }
  sendUrl(u, AUD.test(u.split('?')[0].split('#')[0]) ? 'audio' : 'video', nameFromUrl(u));
}
$('#urlGo').onclick = goUrl;
$('#urlIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') goUrl(); });
/* ───────── پیام‌های سرور ───────── */
SEN.on('room:enter', () => { clearAll(); });
SEN.on('room:leave', () => {
  clearAll();
  files.forEach((e) => { try { URL.revokeObjectURL(e.url); } catch {} });
  files.clear();
});
SEN.on('ws:init', (m) => {
  if (SEN.clock.rtt >= 1e9 && m.now) SEN.clock.off = m.now - Date.now();
  onMedia(m.media || null, m.play, false);
});
SEN.on('ws:media', (m) => onMedia(m.media, m.play, true));
SEN.on('ws:state', (m) => {
  const f = forceNext; forceNext = false;
  if (m.media && (!cur || cur.id !== m.media.id)) { onMedia(m.media, m.play, false); return; }
  setPlay(m.play); apply(f);
  if (f) SEN.toast(SEN.t('synced'));
});
['play', 'pause', 'seek'].forEach((t) => SEN.on('ws:' + t, (m) => {
  setPlay({ playing: m.playing, pos: m.pos, at: m.at });
  apply(true);
}));
SEN.on('lang', () => {
  renderNow(); showNeedText();
  if (tapOn) $('#tapT').textContent = SEN.t('tap_play');
  if (!mSrc.hidden) openSources();
});
})();
