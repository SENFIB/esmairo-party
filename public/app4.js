(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
const SEN = window.SEN = {
  $, $$, LS, ev: {}, dict: { fa: {}, en: {}, ar: {} },
  st: { lang: 'fa', theme: 'dark', token: '', user: null, room: '', me: null, members: [], ws: null, connected: false, view: '', opts: null, pend: null },
  clock: { off: 0, rtt: 1e9 },
};
const st = SEN.st;
SEN.on = (t, f) => { (SEN.ev[t] = SEN.ev[t] || []).push(f); };
SEN.emit = (t, ...a) => { (SEN.ev[t] || []).forEach((f) => { try { f(...a); } catch (e) { console.error(t, e); } }); };
SEN.addI18n = (o) => { for (const l in o) Object.assign(SEN.dict[l] = SEN.dict[l] || {}, o[l]); };
SEN.t = (k, p) => {
  let s = (SEN.dict[st.lang] || {})[k];
  if (s === undefined) s = (SEN.dict.en || {})[k];
  if (s === undefined) s = (SEN.dict.fa || {})[k];
  if (s === undefined) return k;
  if (p) s = s.replace(/\{(\w+)\}/g, (m, x) => (p[x] === undefined ? '' : p[x]));
  return s;
};
SEN.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
SEN.srvNow = () => Date.now() + SEN.clock.off;
SEN.toast = (msg, ms = 2600) => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; $('#toasts').appendChild(d); setTimeout(() => d.remove(), ms); };
SEN.openModal = (id) => { const m = $('#' + id); if (m) m.hidden = false; };
SEN.closeModal = (id) => { const m = $('#' + id); if (m) m.hidden = true; };
SEN.closeAll = () => $$('.modal').forEach((m) => (m.hidden = true));
SEN.send = (o) => { const w = st.ws; if (w && w.readyState === 1) { w.send(JSON.stringify(o)); return true; } return false; };
/* ───────── متن‌ها ───────── */
SEN.addI18n({
  fa: {
    tagline: 'با دوستانت همزمان فیلم ببین و موزیک گوش بده', login: 'ورود', register: 'ثبت‌نام', username: 'نام کاربری', password: 'رمز عبور', enter: 'ورود', createAcc: 'ساخت حساب',
    subTitle: 'اشتراک فعال نیست', subDesc: 'برای ورود به اتاق‌ها اشتراک یا کد فعال‌سازی لازم داری.', redeem: 'فعال‌سازی', logout: 'خروج از حساب', redeemed: 'اشتراک فعال شد ✅',
    roomLabel: 'کد اتاق', join: 'ورود به اتاق', recent: 'اتاق‌های اخیر', clearRecent: 'پاک کردن همه', removeRecent: 'حذف از فهرست', pickSomething: 'یک فیلم یا آهنگ انتخاب کن',
    tChat: 'گفتگو', tMovie: 'فیلم', tMusic: 'موزیک', tLyric: 'متن آهنگ', tVote: 'رأی‌گیری', msgPh: 'پیام بنویس...', soonVote: 'رأی‌گیری به‌زودی اضافه می‌شود',
    members: 'اعضای اتاق', changeRoom: 'تغییر کد اتاق', changeRoomBtn: 'رفتن به این اتاق', settings: 'تنظیمات', language: 'زبان', theme: 'تم', themeDark: 'تیره', themeLight: 'روشن',
    stickyTop: 'پلیر بالا بماند', stickyDesc: 'در گوشی، هنگام اسکرول چت، ویدیو بالای صفحه می‌ماند', account: 'حساب', power: 'قدرت گرفته از اسماعیل',
    hello: 'سلام {name} 👋', subLeft: 'Premium: {n} روز مانده', freePlan: 'نسخهٔ رایگان (Free)', localAll: 'حالت محلی: همهٔ امکانات باز است',
    connLost: 'اتصال قطع شد، در حال اتصال مجدد...', connBack: 'دوباره وصل شدی', cTitle: 'اتاق وجود ندارد',
    noRoomAsk: 'اتاق «{room}» وجود ندارد (یا حذف شده است). می‌خواهید آن را ایجاد کنید؟ شما مدیر آن می‌شوید.',
    cPassLbl: 'رمز اتاق (اختیاری و ویژهٔ ⭐ Premium). اگر خالی بماند، هر کس کد اتاق را بداند وارد می‌شود.', 'pm.pwNeed': 'رمز اتاق ویژهٔ Premium است. آن را خالی بگذار یا Premium بگیر.',
    cBtn: 'ایجاد اتاق', cancel: 'انصراف', pTitle: 'اتاق رمز دارد', passAsk: 'اتاق «{room}» رمز دارد. رمز را وارد کن یا از لینک دعوت استفاده کن.', passPh: 'رمز اتاق', passBtn: 'ورود',
    e_bad_username: 'نام کاربری باید ۳ تا ۲۰ حرف باشد (حروف، عدد و _ . -)', e_short_pass: 'رمز عبور حداقل ۶ کاراکتر باشد', e_taken: 'این نام کاربری قبلاً گرفته شده',
    e_bad_login: 'نام کاربری یا رمز اشتباه است. حساب نداری؟ ثبت‌نام کن', e_relogin: 'دوباره وارد شو', e_unauthorized: 'اجازه دسترسی نداری',
    e_kicked: 'این حساب روی دستگاه دیگری وارد شد؛ از اینجا خارج شدی. هر لایسنس فقط روی یک دستگاه کار می‌کند.', e_bad_code: 'کد اشتباه است', e_used_code: 'این کد قبلاً استفاده شده',
    e_sub: 'اشتراکت فعال نیست', e_bad_room: 'کد اتاق باید ۲ تا ۳۲ حرف یا عدد باشد (بدون فاصله)', e_full: 'اتاق پر است (حداکثر ۱۰ نفر)', e_net: 'اتصال به اینترنت یا سرور برقرار نیست',
    e_server: 'خطای سرور، دوباره تلاش کن', e_empty: 'لطفاً پر کن', e_no_room: 'این اتاق وجود ندارد', e_need_pw: 'این اتاق رمز دارد', e_bad_pw: 'رمز اتاق اشتباه است',
    e_short_rpass: 'رمز اتاق حداقل ۴ کاراکتر باشد', e_rate: 'تعداد تلاش‌ها زیاد بود؛ چند دقیقه صبر کن و دوباره امتحان کن',
    'ln.title': 'اسمت چیست؟', 'ln.desc': 'حالت محلی (بدون اینترنت) حساب و رمز لازم ندارد. فقط یک نام بنویس.', 'ln.go': 'ورود', 'ln.bad': 'نام باید ۳ تا ۲۰ حرف باشد (حروف، عدد و _ . -)',
    'ln.rej': 'سرور محلی ورود شما را نپذیرفت. برنامه یا سرور محلی را ببند و دوباره باز کن.', trialTag: '🎁 آزمایشی', trialWelcome: '🎁 {n} روز Premium رایگان برای تو فعال شد',
  },
  en: {
    tagline: 'Watch movies and listen to music with friends, in sync', login: 'Log in', register: 'Sign up', username: 'Username', password: 'Password', enter: 'Log in', createAcc: 'Create account',
    subTitle: 'No active subscription', subDesc: 'You need a subscription or an activation code to enter rooms.', redeem: 'Activate', logout: 'Log out', redeemed: 'Subscription activated ✅',
    roomLabel: 'Room code', join: 'Join room', recent: 'Recent rooms', clearRecent: 'Clear all', removeRecent: 'Remove from list', pickSomething: 'Pick a movie or a song',
    tChat: 'Chat', tMovie: 'Movies', tMusic: 'Music', tLyric: 'Lyrics', tVote: 'Polls', msgPh: 'Type a message...', soonVote: 'Polls are coming soon',
    members: 'Room members', changeRoom: 'Change room code', changeRoomBtn: 'Go to this room', settings: 'Settings', language: 'Language', theme: 'Theme', themeDark: 'Dark', themeLight: 'Light',
    stickyTop: 'Keep player on top', stickyDesc: 'On phones, the video stays at the top while you scroll the chat', account: 'Account', power: 'Powered by Ismail',
    hello: 'Hi {name} 👋', subLeft: 'Premium: {n} days left', freePlan: 'Free plan', localAll: 'Local mode: all features are open',
    connLost: 'Connection lost, reconnecting...', connBack: 'Reconnected', cTitle: 'Room does not exist',
    noRoomAsk: 'Room "{room}" does not exist (or was deleted). Do you want to create it? You will be its admin.',
    cPassLbl: 'Room password (optional, ⭐ Premium). If empty, anyone who knows the room code can enter.', 'pm.pwNeed': 'A room password is a Premium feature. Leave it empty or get Premium.',
    cBtn: 'Create room', cancel: 'Cancel', pTitle: 'This room has a password', passAsk: 'Room "{room}" has a password. Enter it or use an invite link.', passPh: 'Room password', passBtn: 'Join',
    e_bad_username: 'Username must be 3–20 characters (letters, numbers, _ . -)', e_short_pass: 'Password must be at least 6 characters', e_taken: 'This username is already taken',
    e_bad_login: 'Wrong username or password. No account? Sign up', e_relogin: 'Please log in again', e_unauthorized: 'Not allowed',
    e_kicked: 'This account was signed in on another device, so you were logged out here. Each license works on one device only.', e_bad_code: 'Invalid code', e_used_code: 'This code was already used',
    e_sub: 'Your subscription is not active', e_bad_room: 'Room code must be 2–32 letters or numbers (no spaces)', e_full: 'Room is full (max 10 people)', e_net: 'Cannot reach the internet or the server',
    e_server: 'Server error, try again', e_empty: 'Please fill this in', e_no_room: 'This room does not exist', e_need_pw: 'This room has a password', e_bad_pw: 'Wrong room password',
    e_short_rpass: 'Room password must be at least 4 characters', e_rate: 'Too many attempts. Wait a few minutes and try again',
    'ln.title': 'What is your name?', 'ln.desc': 'Local mode (no internet) needs no account or password. Just type a name.', 'ln.go': 'Enter', 'ln.bad': 'Name must be 3–20 characters (letters, numbers, _ . -)',
    'ln.rej': 'The local server did not accept your sign-in. Close and reopen the app or local server.', trialTag: '🎁 Trial', trialWelcome: '🎁 Your {n} free Premium days are active',
  },
  ar: {
    tagline: 'شاهد الأفلام واستمع إلى الموسيقى مع أصدقائك في نفس الوقت', login: 'دخول', register: 'حساب جديد', username: 'اسم المستخدم', password: 'كلمة المرور', enter: 'دخول', createAcc: 'إنشاء حساب',
    subTitle: 'الاشتراك غير مفعّل', subDesc: 'تحتاج إلى اشتراك أو رمز تفعيل لدخول الغرف.', redeem: 'تفعيل', logout: 'تسجيل الخروج', redeemed: 'تم تفعيل الاشتراك ✅',
    roomLabel: 'رمز الغرفة', join: 'دخول الغرفة', recent: 'الغرف الأخيرة', clearRecent: 'مسح الكل', removeRecent: 'إزالة من القائمة', pickSomething: 'اختر فيلماً أو أغنية',
    tChat: 'الدردشة', tMovie: 'الأفلام', tMusic: 'الموسيقى', tLyric: 'الكلمات', tVote: 'التصويت', msgPh: 'اكتب رسالة...', soonVote: 'التصويت قادم قريباً',
    members: 'أعضاء الغرفة', changeRoom: 'تغيير رمز الغرفة', changeRoomBtn: 'الانتقال إلى هذه الغرفة', settings: 'الإعدادات', language: 'اللغة', theme: 'المظهر', themeDark: 'داكن', themeLight: 'فاتح',
    stickyTop: 'تثبيت المشغّل في الأعلى', stickyDesc: 'في الهاتف يبقى الفيديو في أعلى الصفحة أثناء تمرير الدردشة', account: 'الحساب', power: 'مدعوم من إسماعيل',
    hello: 'مرحباً {name} 👋', subLeft: 'Premium: بقي {n} يوم', freePlan: 'النسخة المجانية (Free)', localAll: 'الوضع المحلي: كل الميزات مفتوحة',
    connLost: 'انقطع الاتصال، جارٍ إعادة الاتصال...', connBack: 'تمت إعادة الاتصال', cTitle: 'الغرفة غير موجودة',
    noRoomAsk: 'الغرفة «{room}» غير موجودة (أو تم حذفها). هل تريد إنشاءها؟ ستكون مشرفها.',
    cPassLbl: 'كلمة مرور الغرفة (اختيارية، ميزة ⭐ Premium). إذا تُركت فارغة يدخل كل من يعرف رمز الغرفة.', 'pm.pwNeed': 'كلمة مرور الغرفة ميزة Premium. اتركها فارغة أو احصل على Premium.',
    cBtn: 'إنشاء الغرفة', cancel: 'إلغاء', pTitle: 'الغرفة لها كلمة مرور', passAsk: 'الغرفة «{room}» لها كلمة مرور. أدخلها أو استخدم رابط الدعوة.', passPh: 'كلمة مرور الغرفة', passBtn: 'دخول',
    e_bad_username: 'اسم المستخدم من ٣ إلى ٢٠ حرفاً (حروف وأرقام و _ . -)', e_short_pass: 'كلمة المرور ٦ أحرف على الأقل', e_taken: 'اسم المستخدم مأخوذ',
    e_bad_login: 'اسم المستخدم أو كلمة المرور خطأ. ليس لديك حساب؟ أنشئ حساباً', e_relogin: 'سجّل الدخول مرة أخرى', e_unauthorized: 'غير مسموح',
    e_kicked: 'تم تسجيل الدخول بهذا الحساب على جهاز آخر، لذلك خرجت من هنا. كل ترخيص يعمل على جهاز واحد فقط.', e_bad_code: 'الرمز غير صحيح', e_used_code: 'تم استخدام هذا الرمز من قبل',
    e_sub: 'اشتراكك غير مفعّل', e_bad_room: 'رمز الغرفة من ٢ إلى ٣٢ حرفاً أو رقماً (بدون مسافات)', e_full: 'الغرفة ممتلئة (١٠ أشخاص كحد أقصى)', e_net: 'لا يوجد اتصال بالإنترنت أو الخادم',
    e_server: 'خطأ في الخادم، حاول مرة أخرى', e_empty: 'يرجى التعبئة', e_no_room: 'هذه الغرفة غير موجودة', e_need_pw: 'هذه الغرفة لها كلمة مرور', e_bad_pw: 'كلمة مرور الغرفة خطأ',
    e_short_rpass: 'كلمة مرور الغرفة ٤ أحرف على الأقل', e_rate: 'محاولات كثيرة. انتظر بضع دقائق ثم حاول مجدداً',
    'ln.title': 'ما اسمك؟', 'ln.desc': 'الوضع المحلي (بدون إنترنت) لا يحتاج إلى حساب أو كلمة مرور. اكتب اسماً فقط.', 'ln.go': 'دخول', 'ln.bad': 'الاسم من ٣ إلى ٢٠ حرفاً (حروف وأرقام و _ . -)',
    'ln.rej': 'لم يقبل الخادم المحلي تسجيل دخولك. أغلق التطبيق أو الخادم المحلي وافتحه من جديد.', trialTag: '🎁 تجريبي', trialWelcome: '🎁 تم تفعيل {n} أيام Premium مجانية لك',
  },
});
/* نام پایین صفحه («قدرت گرفته از …») از config.js */
(() => {
  const g = (k, d) => { const v = window[k]; return typeof v === 'string' && v.trim() ? v.trim() : d; };
  const has = typeof window.SEN_BRAND === 'string' && window.SEN_BRAND.trim() !== '';
  const fa = g('SEN_BRAND', 'اسماعیل'), en = g('SEN_BRAND_EN', has ? fa : 'Ismail'), ar = g('SEN_BRAND_AR', has ? fa : 'إسماعيل');
  SEN.addI18n({ fa: { power: 'قدرت گرفته از ' + fa }, en: { power: 'Powered by ' + en }, ar: { power: 'مدعوم من ' + ar } });
})();
/* ظاهر فهرست اتاق‌های اخیر */
document.head.appendChild(Object.assign(document.createElement('style'), { textContent:
  '#recent .chip{white-space:nowrap;display:inline-flex;align-items:center;gap:8px}#recent .rx{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;font-size:11px;line-height:1;opacity:.65;background:rgba(127,127,127,.18)}' +
  '#recent .rx:hover,#recent .rx:active{opacity:1;background:rgba(255,80,80,.3)}#recent .rc-clear{opacity:.75;font-size:12px;border-style:dashed}' }));
/* ───────── زبان و تم ───────── */
function applyI18n() {
  $$('[data-i18n]').forEach((e) => { e.textContent = SEN.t(e.dataset.i18n); });
  $$('[data-i18n-ph]').forEach((e) => { e.placeholder = SEN.t(e.dataset.i18nPh); });
  const sel = $('#langSel'); if (sel) sel.value = st.lang;
  setAuthMode(authMode); fillLocalName();
}
function setLang(l) {
  if (!['fa', 'en', 'ar'].includes(l)) l = 'fa';
  st.lang = l; LS.set('sen-lang', l);
  const h = document.documentElement; h.lang = l; h.dir = l === 'en' ? 'ltr' : 'rtl';
  applyI18n(); if (st.view === 'vJoin') fillJoin(); SEN.emit('lang', l);
}
function setTheme(t) {
  if (t !== 'light') t = 'dark';
  st.theme = t; LS.set('sen-theme', t); document.documentElement.dataset.theme = t;
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#050e21' : '#eef5ff';
  $('#themeUse').setAttribute('href', t === 'dark' ? '#i-sun' : '#i-moon');
  $$('#themeSeg button').forEach((b) => b.classList.toggle('on', b.dataset.th === t));
  SEN.emit('theme', t);
}
function setSticky(on) { LS.set('sen-sticky', on ? '1' : '0'); document.body.classList.toggle('sticky', on); $('#stickyChk').checked = on; }
SEN.setLang = setLang; SEN.setTheme = setTheme;
/* ───────── شناسهٔ ثابت دستگاه (فقط برنامهٔ ویندوز و اندروید) ───────── */
let DEV = '';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((x) => x.toString(16).padStart(2, '0')).join('');
const devReady = (async () => {
  try {
    if (window.senApp && window.senApp.devId) { const d = await window.senApp.devId(); if (/^[a-f0-9]{64}$/.test(d)) DEV = d; return; }
    if (!/; wv\)/.test(navigator.userAgent)) return;
    for (let i = 0; i < 25 && !window.Capacitor; i++) await sleep(100);
    const C = window.Capacitor; if (!C) return;
    const P = (C.Plugins && C.Plugins.Device) || (C.registerPlugin ? C.registerPlugin('Device') : null);
    if (!P || !P.getId) return;
    const r = await Promise.race([P.getId(), sleep(4000).then(() => null)]);
    const id = r && (r.identifier || r.uuid);
    if (id && window.crypto && crypto.subtle) DEV = await sha('sen-and|' + id);
  } catch {}
})();
SEN.dev = () => DEV;
/* ───────── ارتباط با سرور ───────── */
async function api(path, body, again) {
  await devReady;
  const h = { 'content-type': 'application/json' };
  if (st.token) h.authorization = 'Bearer ' + st.token;
  if (DEV) h['x-sen-dev'] = DEV;
  try {
    const r = await fetch('/api/' + path, { method: body ? 'POST' : 'GET', headers: h, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json();
    if (LOCAL && j && j.err === 'relogin' && !again && path !== 'login' && path !== 'register' && await healLocal()) return api(path, body, true);
    if (j && j.why === 'other') SEN.toast(SEN.t('e_kicked'), 7000);
    return j;
  } catch { return { err: 'net' }; }
}
SEN.api = api;
const errText = (code) => { if (LOCAL && code === 'relogin') return SEN.t('ln.rej'); const k = 'e_' + code, s = SEN.t(k); return s === k ? SEN.t('e_server') : s; };
SEN.errText = errText;
/* ───────── حالت محلی: ورود فقط با نام ───────── */
const LOCALHOST = /^(\d{1,3}\.){3}\d{1,3}$|^localhost$|\.local$/i.test(location.hostname);
let LOCAL = false;
SEN.isLocal = () => LOCAL;
const okNm = (n) => /^[\p{L}\p{N}_.-]{3,20}$/u.test(String(n || '').trim());
const lTok = (n) => 'L.' + btoa(unescape(encodeURIComponent(n))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
function localLogin(name, exp) {
  const n = String(name).trim();
  st.token = lTok(n); LS.set('sen-token', st.token);
  setUser({ name: n, exp: exp || Date.now() + 3650 * 864e5, active: true, created: Date.now() });
  if (exp) LS.set('sen-lexp', String(exp)); else LS.del('sen-lexp');
}
let healing = null;
function healLocal() {
  if (healing) return healing;
  const p = (async () => {
    try {
      const nm = st.user && st.user.name; if (!nm) return false;
      for (const path of ['login', 'register']) {
        const r = await fetch('/api/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username: nm, password: 'local' }) });
        const j = await r.json();
        if (j && j.token) { st.token = j.token; LS.set('sen-token', j.token); return true; }
      }
    } catch {}
    return false;
  })();
  healing = p; p.then(() => { healing = null; });
  return p;
}
function fillLocalName() {
  if (!$('#localName')) return;
  $('#lnT').textContent = SEN.t('ln.title'); $('#lnD').textContent = SEN.t('ln.desc'); $('#lnB').textContent = SEN.t('ln.go');
}
function askLocalName() {
  show('vAuth');
  let o = $('#localName');
  if (!o) {
    o = document.createElement('div'); o.id = 'localName';
    o.style.cssText = 'position:fixed;inset:0;z-index:300;display:flex;align-items:center;justify-content:center;background:var(--bg);padding:20px';
    o.innerHTML = '<form style="width:min(360px,100%);display:flex;flex-direction:column;gap:12px;text-align:center"><div style="font-size:44px">📶</div><h2 id="lnT" style="margin:0"></h2>' +
      '<p id="lnD" style="margin:0;opacity:.75;font-size:13.5px;line-height:1.9"></p>' +
      '<input id="lnI" maxlength="20" autocomplete="off" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit;text-align:center;font-size:16px">' +
      '<button id="lnB" type="submit" style="padding:12px;border-radius:12px;border:0;cursor:pointer;font:inherit;font-weight:700;color:#04162f;background:linear-gradient(135deg,var(--gold),var(--gold2))"></button>' +
      '<div id="lnE" style="color:#ff6b6b;min-height:18px;font-size:13px"></div></form>';
    document.body.appendChild(o);
    o.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const n = $('#lnI').value.trim();
      if (!okNm(n)) { $('#lnE').textContent = SEN.t('ln.bad'); return; }
      $('#lnE').textContent = ''; localLogin(n); route();
    });
  }
  fillLocalName(); o.style.display = 'flex';
  setTimeout(() => { try { $('#lnI').focus(); } catch {} }, 80);
}
const okLang = (x) => x === 'fa' || x === 'en' || x === 'ar';
async function localInit() {
  if (!LOCALHOST) return;
  const dbg = await api('debug');
  if (!dbg || !dbg.local) return;
  LOCAL = true;
  let h = ''; try { h = location.hash || ''; } catch {}
  if (h.indexOf('#sen=') === 0) {
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
    try {
      const d = JSON.parse(decodeURIComponent(h.slice(5)));
      if (d && okLang(d.l)) LS.set('sen-lang', d.l);
      if (d && okNm(d.n) && d.e > Date.now()) localLogin(d.n, d.e);
    } catch {}
  }
}
/* ───────── پرسیدن زبان در اولین باز شدن ───────── */
function askLang() {
  return new Promise((res) => {
    const o = document.createElement('div'); o.id = 'langFirst';
    o.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:var(--bg,#050e21);color:var(--text,#fff);padding:20px;font-family:inherit';
    const bs = 'padding:14px;border-radius:14px;border:1px solid var(--line,#444);cursor:pointer;font:inherit;font-size:17px;font-weight:700;color:var(--text,#fff);background:var(--card,#16161c)';
    o.innerHTML = '<div style="width:min(340px,100%);display:flex;flex-direction:column;gap:12px;text-align:center"><svg style="width:76px;height:76px;margin:0 auto"><use href="#i-logo"/></svg><h2 style="margin:0">SENParty</h2>' +
      '<p style="margin:0 0 6px;opacity:.8;line-height:2">زبان خود را انتخاب کن<br>Choose your language<br>اختر لغتك</p>' +
      '<button type="button" data-l="fa" style="' + bs + '">فارسی</button><button type="button" data-l="en" style="' + bs + '">English</button><button type="button" data-l="ar" style="' + bs + '">العربية</button></div>';
    o.addEventListener('click', (e) => { const b = e.target.closest('button[data-l]'); if (!b) return; o.remove(); res(b.dataset.l); });
    document.body.appendChild(o);
  });
}
/* ───────── صفحه‌ها ───────── */
const VIEWS = ['vAuth', 'vSub', 'vJoin', 'vRoom'];
function show(v) {
  VIEWS.forEach((x) => { $('#' + x).hidden = x !== v; });
  st.view = v; document.body.dataset.view = v;
  const inRoom = v === 'vRoom';
  $('#roomChip').hidden = !inRoom; $('#membersBtn').hidden = !inRoom; $('#conn').hidden = !inRoom;
  const s = $('#splash'); if (s && !s.classList.contains('out')) { s.classList.add('out'); setTimeout(() => s.remove(), 500); }
  SEN.emit('view', v);
}
const isActive = (u) => !!(u && u.exp > Date.now() && !u.locked);
SEN.premium = () => LOCAL || isActive(st.user);
SEN.needPrem = (f) => { SEN.emit('prem', f); return false; };
function setUser(u) { st.user = u; LS.set('sen-user', JSON.stringify(u)); SEN.emit('user', u); if (st.view === 'vJoin') fillJoin(); }
SEN.setUser = setUser;
function clearSession() { st.token = ''; st.user = null; LS.del('sen-token'); LS.del('sen-user'); LS.del('sen-lexp'); }
SEN.localHash = () => {
  try {
    if (!st.token || !st.user) return '';
    const e = isActive(st.user) ? st.user.exp : Date.now() + 3650 * 864e5;
    return '#sen=' + encodeURIComponent(JSON.stringify({ n: st.user.name, e, l: st.lang }));
  } catch { return ''; }
};
SEN.loggedOnline = () => !!(st.token && st.user);
function route() {
  if (!st.token) { if (LOCAL) return askLocalName(); return show('vAuth'); }
  const ln = $('#localName'); if (ln) ln.style.display = 'none';
  fillJoin(); show('vJoin'); checkRecent();
  if (st.pend) {
    const p = st.pend; st.pend = null;
    try { history.replaceState(null, '', location.pathname); } catch {}
    tryJoin(p.room, '#jerr', { inv: p.inv });
  }
}
SEN.route = route;
/* ورود / ثبت‌نام */
let authMode = 'login';
function setAuthMode(m) {
  authMode = m;
  $$('#authTabs button').forEach((b) => b.classList.toggle('on', b.dataset.m === m));
  $('#aGo').textContent = SEN.t(m === 'login' ? 'enter' : 'createAcc');
  $('#ap').autocomplete = m === 'login' ? 'current-password' : 'new-password';
  $('#aerr').textContent = '';
}
$('#authTabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setAuthMode(b.dataset.m); });
$('#authForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const u = $('#au').value.trim(), p = $('#ap').value;
  if (!u || !p) { $('#aerr').textContent = SEN.t('e_empty'); return; }
  const btn = $('#aGo'); btn.disabled = true; $('#aerr').textContent = '';
  const r = await api(authMode, { username: u, password: p });
  btn.disabled = false;
  if (r.token) {
    st.token = r.token; LS.set('sen-token', r.token);
    const usr = r.user || {}, tn = !!usr.trialNew; delete usr.trialNew;
    setUser(usr); $('#ap').value = '';
    if (tn) SEN.toast(SEN.t('trialWelcome', { n: daysLeft(usr) }), 6000);
    route();
  } else $('#aerr').textContent = errText(r.err);
});
/* اشتراک */
let contactLoaded = false;
async function loadContact() {
  if (contactLoaded) return;
  const r = await api('config');
  if (r && r.contact !== undefined) { contactLoaded = true; $('#contactTxt').textContent = r.contact; $('#contactTxt').hidden = !r.contact; }
}
async function redeem() {
  const code = $('#codeIn').value.trim();
  if (!code) { $('#serr').textContent = SEN.t('e_empty'); return; }
  const btn = $('#redeemBtn'); btn.disabled = true; $('#serr').textContent = '';
  const r = await api('redeem', { code });
  btn.disabled = false;
  if (r.user) { setUser(r.user); $('#codeIn').value = ''; SEN.toast(SEN.t('redeemed')); route(); }
  else if (r.err === 'relogin' && !LOCAL) doLogout();
  else $('#serr').textContent = errText(r.err);
}
$('#redeemBtn').onclick = redeem;
$('#codeIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') redeem(); });
function doLogout() { if (st.room) leaveRoom(); clearSession(); SEN.closeAll(); route(); }
SEN.logout = doLogout;
$('#logout1').onclick = doLogout; $('#logout2').onclick = doLogout;
/* ورود به اتاق */
const daysLeft = (u) => Math.max(0, Math.ceil((u.exp - Date.now()) / 864e5));
const planText = () => {
  const u = st.user; if (!u) return '';
  if (LOCAL) return SEN.t('localAll');
  if (!isActive(u)) return SEN.t('freePlan');
  return SEN.t('subLeft', { n: daysLeft(u) }) + (u.trial ? ' · ' + SEN.t('trialTag') : '');
};
const getRecent = () => { try { const a = JSON.parse(LS.get('sen-recent', '[]')); return Array.isArray(a) ? a : []; } catch { return []; } };
const setRecent = (a) => LS.set('sen-recent', JSON.stringify(a.slice(0, 6)));
function addRecent(room) { if (!room) return; const rec = getRecent().filter((x) => x !== room); rec.unshift(room); setRecent(rec); }
function removeRecent(room) {
  if (!room) return;
  const rec = getRecent(); if (!rec.includes(room)) return;
  setRecent(rec.filter((x) => x !== room)); if (st.view === 'vJoin') fillJoin();
}
SEN.removeRecent = removeRecent;
function fillJoin() {
  if (!st.user) return;
  $('#hello').textContent = SEN.t('hello', { name: st.user.name });
  $('#subInfo').textContent = planText();
  const rec = getRecent(), box = $('#recent'); box.textContent = '';
  rec.forEach((r) => {
    const b = document.createElement('button'), nm = document.createElement('span'), x = document.createElement('span');
    b.className = 'chip'; b.type = 'button'; nm.textContent = r; nm.dir = 'auto';
    x.className = 'rx'; x.textContent = '✕'; x.title = SEN.t('removeRecent'); b.append(nm, x);
    b.onclick = (e) => { if (e.target.closest('.rx')) { e.stopPropagation(); removeRecent(r); return; } tryJoin(r); };
    box.appendChild(b);
  });
  if (rec.length > 1) {
    const c = document.createElement('button');
    c.className = 'chip rc-clear'; c.type = 'button'; c.textContent = SEN.t('clearRecent');
    c.onclick = () => { setRecent([]); fillJoin(); };
    box.appendChild(c);
  }
  $('#recentWrap').hidden = !rec.length;
}
/* اتاق‌های اخیر حذف‌شده خودکار پاک می‌شوند */
let chkBusy = false;
async function checkRecent() {
  const list = getRecent();
  if (chkBusy || !list.length || !st.token) return;
  chkBusy = true;
  try {
    const res = await Promise.all(list.map((r) => api('room-info', { room: r }).then((x) => ({ r, x }))));
    let cur = getRecent(), changed = false;
    res.forEach(({ r, x }) => { if (x && !x.err && x.exists === false) { cur = cur.filter((y) => y !== r); changed = true; } });
    if (changed) { setRecent(cur); if (st.view === 'vJoin') fillJoin(); }
  } finally { chkBusy = false; }
}
const normRoom = (x) => { const r = String(x || '').trim().toLowerCase(); return /^[\p{L}\p{N}_-]{2,32}$/u.test(r) ? r : null; };
function askCreate(room) {
  st.askRoom = room; removeRecent(room);
  $('#cAsk').textContent = SEN.t('noRoomAsk', { room }); $('#cPass').value = ''; $('#cerr').textContent = '';
  SEN.openModal('mCreate'); setTimeout(() => { try { $('#cPass').focus(); } catch {} }, 80);
}
function doCreate() {
  const room = st.askRoom; if (!room) return;
  const rp = $('#cPass').value.trim();
  if (rp && rp.length < 4) { $('#cerr').textContent = SEN.t('e_short_rpass'); return; }
  if (rp && !SEN.premium()) { $('#cerr').textContent = SEN.t('pm.pwNeed'); return; }
  SEN.closeModal('mCreate');
  if (st.room) leaveRoom();
  joinRoom(room, { create: 1, rp });
}
$('#cGo').onclick = doCreate;
$('#cPass').addEventListener('keydown', (e) => { if (e.key === 'Enter') doCreate(); });
function askPass(room, bad) {
  st.askRoomP = room;
  $('#pAsk').textContent = SEN.t('passAsk', { room }); $('#perr').textContent = bad ? errText('bad_pw') : ''; $('#pIn').value = '';
  SEN.openModal('mPass'); setTimeout(() => { try { $('#pIn').focus(); } catch {} }, 80);
}
function doPass() {
  const room = st.askRoomP, rp = $('#pIn').value.trim();
  if (!room) return;
  if (!rp) { $('#perr').textContent = SEN.t('e_empty'); return; }
  SEN.closeModal('mPass');
  if (st.room) leaveRoom();
  joinRoom(room, { rp });
}
$('#pGo').onclick = doPass;
$('#pIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') doPass(); });
async function tryJoin(raw, errEl = '#jerr', opts) {
  const room = normRoom(raw);
  if (!room) { $(errEl).textContent = SEN.t('e_bad_room'); return false; }
  $(errEl).textContent = '';
  const r = await api('room-info', { room });
  if (r.err === 'relogin' && !LOCAL) { doLogout(); return false; }
  if (r.err) { $(errEl).textContent = errText(r.err); return false; }
  if (!r.exists) { askCreate(room); return false; }
  joinRoom(room, opts); return true;
}
SEN.tryJoin = tryJoin;
$('#joinBtn').onclick = () => tryJoin($('#roomIn').value);
$('#roomIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') tryJoin($('#roomIn').value); });
$('#roomChip').onclick = () => { $('#roomIn2').value = st.room; $('#rerr').textContent = ''; SEN.openModal('mRoom'); setTimeout(() => $('#roomIn2').select(), 50); };
async function changeRoom() {
  const room = normRoom($('#roomIn2').value);
  if (!room) { $('#rerr').textContent = SEN.t('e_bad_room'); return; }
  if (room === st.room) { SEN.closeModal('mRoom'); return; }
  const r = await api('room-info', { room });
  if (r.err === 'relogin' && !LOCAL) { SEN.closeModal('mRoom'); doLogout(); return; }
  if (r.err) { $('#rerr').textContent = errText(r.err); return; }
  SEN.closeModal('mRoom');
  if (!r.exists) { askCreate(room); return; }
  leaveRoom(); joinRoom(room);
}
$('#roomGo').onclick = changeRoom;
$('#roomIn2').addEventListener('keydown', (e) => { if (e.key === 'Enter') changeRoom(); });
/* ───────── اتصال به اتاق ───────── */
const CID = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36)).slice(0, 36);
let pingT = 0, dogT = 0, reT = 0, lastRx = 0;
const setDot = () => { $('#conn').classList.toggle('on', st.connected); SEN.emit('conn', st.connected); };
const setCount = () => { $('#mcount').textContent = st.members.length; };
const dropWS = (w) => { if (w) { w.onopen = w.onmessage = w.onclose = w.onerror = null; try { w.close(); } catch {} } };
function joinRoom(room, opts) {
  st.room = room; st.fatal = false; st.leaving = false; st.hadInit = false; st.retry = 0; st.healed = false; st.opts = opts || null;
  $('#roomName').textContent = room; st.members = []; setCount();
  show('vRoom'); SEN.emit('room:enter', room); connect();
}
function stopWS() { clearInterval(pingT); clearInterval(dogT); clearTimeout(reT); dropWS(st.ws); st.ws = null; st.connected = false; setDot(); }
function leaveRoom() { st.leaving = true; stopWS(); st.room = ''; st.members = []; st.me = null; SEN.emit('room:leave'); }
SEN.joinRoom = joinRoom; SEN.leaveRoom = leaveRoom;
function connect() {
  if (!st.room || st.leaving) return;
  dropWS(st.ws);
  const enc = encodeURIComponent, o = st.opts || {}, rk = LS.get('sen-rk:' + st.room, '');
  let url = `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws?room=${enc(st.room)}&token=${enc(st.token)}&cid=${CID}`;
  if (rk) url += '&rk=' + enc(rk);
  if (o.rp) url += '&rp=' + enc(o.rp);
  if (o.inv) url += '&inv=' + enc(o.inv);
  if (o.create) url += '&create=1';
  let ws;
  try { ws = new WebSocket(url); } catch { st.ws = null; return lost(); }
  st.ws = ws; lastRx = Date.now();
  ws.onopen = () => {
    lastRx = Date.now(); clearInterval(pingT); clearInterval(dogT);
    pingT = setInterval(() => { if (ws.readyState === 1) ws.send('ping'); }, 15000);
    dogT = setInterval(() => { if (Date.now() - lastRx > 45000) lost(); }, 5000);
  };
  ws.onmessage = (e) => {
    lastRx = Date.now();
    if (e.data === 'pong') return;
    let m; try { m = JSON.parse(e.data); } catch { return; }
    onMsg(m);
  };
  ws.onclose = () => lost();
  ws.onerror = () => {};
}
function lost() {
  if (st.fatal || st.leaving || !st.room) return;
  const was = st.connected;
  st.connected = false; setDot(); dropWS(st.ws); st.ws = null;
  clearInterval(pingT); clearInterval(dogT); clearTimeout(reT);
  if (was) SEN.toast(SEN.t('connLost'));
  reT = setTimeout(connect, Math.min(8000, 700 * 2 ** Math.min(st.retry++, 5)));
}
function fatal(code) {
  st.fatal = true;
  const room = st.room;
  if (code === 'relogin' && LOCAL) {
    const fail = () => { leaveRoom(); route(); const e = $('#jerr'); if (e) e.textContent = errText('relogin'); };
    if (!st.healed) {
      st.healed = true;
      healLocal().then((ok) => { if (ok && st.room === room) { st.fatal = false; st.leaving = false; connect(); } else fail(); });
    } else fail();
    return;
  }
  if (code === 'relogin') { doLogout(); SEN.toast(errText('relogin')); return; }
  if (code === 'kicked') { doLogout(); SEN.toast(errText('kicked'), 7000); return; }
  leaveRoom();
  if (code === 'no_room' || code === 'bad_room') removeRecent(room);
  if (code === 'sub') { if (st.user) st.user.exp = 0; route(); SEN.toast(errText('sub')); return; }
  route();
  if (code === 'no_room') { askCreate(room); return; }
  if (code === 'need_pw' || code === 'bad_pw') { askPass(room, code === 'bad_pw'); return; }
  $('#jerr').textContent = errText(code);
}
function syncClock() {
  SEN.clock.rtt = 1e9;
  let n = 0;
  const go = () => { if (!SEN.send({ t: 'time', c: Date.now() }) || ++n >= 5) return; setTimeout(go, 400); };
  go();
}
function onMsg(m) {
  switch (m.t) {
    case 'err': fatal(m.code); return;
    case 'init': {
      st.me = m.you; st.members = m.members || []; setCount();
      st.connected = true; st.retry = 0; setDot(); st.opts = null; st.healed = false;
      if (m.rk) LS.set('sen-rk:' + st.room, m.rk);
      addRecent(st.room);
      const re = st.hadInit; st.hadInit = true;
      if (re) SEN.toast(SEN.t('connBack'));
      syncClock(); SEN.emit('ws:init', m, re);
      return;
    }
    case 'rk': if (m.rk && st.room) LS.set('sen-rk:' + st.room, m.rk); return;
    case 'log': if (m.members) { st.members = m.members; setCount(); } break;
    case 'room-deleted': removeRecent(st.room); break;
    case 'time': {
      const now = Date.now(), rtt = now - m.c;
      if (rtt >= 0 && rtt < SEN.clock.rtt) { SEN.clock.rtt = rtt; SEN.clock.off = m.s + rtt / 2 - now; }
      return;
    }
  }
  SEN.emit('ws:' + m.t, m);
}
/* بررسی نشست (لایسنس روی دستگاه دیگر): هر ۱۰ دقیقه و هنگام برگشتن به صفحه */
let sessBusy = false, sessAt = 0;
async function chkSess() {
  if (LOCAL || sessBusy || !st.token || document.hidden || Date.now() - sessAt < 120000) return;
  sessAt = Date.now(); sessBusy = true;
  try {
    const r = await api('me');
    if (r && (r.err === 'relogin' || r.err === 'unauthorized')) { if (r.why !== 'other') SEN.toast(errText('relogin')); doLogout(); }
    else if (r && r.user) setUser(r.user);
  } finally { sessBusy = false; }
}
setInterval(chkSess, 600000);
const kick = () => {
  if (!st.room || st.fatal || st.leaving) return;
  if (!st.ws || st.ws.readyState > 1) { clearTimeout(reT); st.retry = 0; connect(); }
  else if (st.ws.readyState === 1) SEN.send({ t: 'get-state' });
};
document.addEventListener('visibilitychange', () => { if (!document.hidden) { kick(); chkSess(); } });
window.addEventListener('online', () => { kick(); chkSess(); });
/* ───────── تنظیمات و پنجره‌ها ───────── */
$('#setBtn').onclick = () => {
  $('#langSel').value = st.lang;
  $$('#themeSeg button').forEach((b) => b.classList.toggle('on', b.dataset.th === st.theme));
  $('#stickyChk').checked = document.body.classList.contains('sticky');
  $('#accInfo').textContent = st.user ? st.user.name + ' · ' + planText() : '';
  SEN.openModal('mSet');
};
$('#langSel').onchange = (e) => setLang(e.target.value);
$('#themeSeg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setTheme(b.dataset.th); });
$('#themeBtn').onclick = () => setTheme(st.theme === 'dark' ? 'light' : 'dark');
$('#stickyChk').onchange = (e) => setSticky(e.target.checked);
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) { const m = e.target.closest('.modal'); if (m) m.hidden = true; return; }
  if (e.target.classList && e.target.classList.contains('modal')) e.target.hidden = true;
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') SEN.closeAll(); });
/* ───────── راه‌اندازی ───────── */
async function boot() {
  st.theme = LS.get('sen-theme', 'dark');
  setTheme(st.theme); setSticky(LS.get('sen-sticky', '1') === '1');
  const saved0 = LS.get('sen-lang', '');
  if (okLang(saved0)) setLang(saved0);
  st.token = LS.get('sen-token', '');
  try { st.user = JSON.parse(LS.get('sen-user', 'null')); } catch { st.user = null; }
  await localInit();
  let sl = LS.get('sen-lang', '');
  if (!okLang(sl)) sl = await askLang();
  if (sl !== st.lang || !okLang(saved0)) setLang(sl);
  const lx = +LS.get('sen-lexp', '0');
  if (lx && Date.now() > lx) clearSession();
  try { const q = new URLSearchParams(location.search), r = q.get('r'); if (r) st.pend = { room: r, inv: q.get('i') || '' }; } catch {}
  if (!st.token) { route(); return; }
  if (st.user) route();
  const r = await api('me');
  if (r.err === 'relogin' || r.err === 'unauthorized') {
    if (LOCAL) { if (st.view !== 'vRoom') route(); return; }
    clearSession(); if (st.view !== 'vRoom') route(); return;
  }
  if (r.err) { if (!st.user) show('vAuth'); return; }
  if (r.user) { setUser(r.user); if (st.view !== 'vRoom') route(); }
}
/* فایل‌های بعدی خودکار لود می‌شن (اگه وجود نداشته باشن مشکلی نیست) */
const MODS = ['/app4b.js', '/app4c.js', '/app4d.js', '/app4e.js', '/app4f.js', '/app4g.js', '/app4m.js', '/app4p.js', '/app4s.js'];
const loadMods = () => Promise.all(MODS.map((src) => new Promise((res) => {
  const s = document.createElement('script'); s.src = src + '?v=14'; s.async = false; s.onload = s.onerror = () => res(); document.head.appendChild(s);
})));
Promise.race([loadMods(), new Promise((r) => setTimeout(r, 3000))]).then(boot);
setTimeout(() => { const s = $('#splash'); if (s) s.classList.add('out'); }, 5000);
})();
