(() => {
'use strict';
const SEN = window.SEN; if (!SEN) return;
const $ = SEN.$, t = (k, p) => SEN.t(k, p), lang = () => SEN.st.lang;
const MAIL = (typeof window.SEN_MAIL === 'string' && window.SEN_MAIL.trim()) || 'efmfib.1373@gmail.com';
const ORD = 3 * 3600e3;
/* نسخهٔ مایکت (SENFREE): بدون خرید */
const ED = /SENFREE/.test(navigator.userAgent) ? 'free' : '';
if (ED) document.body.classList.add('edFree');
SEN.addI18n({
  fa: {
    'pm.noEd': 'این امکان در این نسخه فعال نیست',
    'bu.title': 'خرید اشتراک', 'bu.btn': '💳 تمدید اشتراک',
    'bu.locked': 'هفتهٔ رایگان Premium فقط در برنامهٔ ویندوز و اندروید است. در مرورگر برای Premium باید اشتراک بخری.',
    'bu.fIntro': 'برای تهیهٔ Premium، مدت اشتراک را انتخاب کن، ایمیل خودت را بنویس و دکمهٔ ارسال را بزن. بعد از بررسی، کد فعال‌سازی را به ایمیلت می‌فرستیم.',
    'bu.pick': 'مدت اشتراک', 'bu.save': '{p}٪ تخفیف', 'bu.perIrt': '{x} تومان / ماه',
    'bu.email': 'ایمیل تو', 'bu.badEmail': 'ایمیل درست نیست', 'bu.textLbl': 'متنی که ارسال می‌شود',
    'bu.send': '📧 ارسال', 'bu.load': 'در حال بارگذاری…', 'bu.retry': 'تلاش دوباره',
    'bu.mailSub': 'خرید اشتراک برنامه',
    'bu.mailBody': 'سلام\nمی‌خواهم اشتراک Premium نرم‌افزار SENParty را تهیه کنم.\n\nنام کاربری: {u}\nایمیل من: {e}\nمدت اشتراک: {m}\n\nلطفاً روش پرداخت و فعال‌سازی را برایم ارسال کنید.\nسپاس',
    'fb.title': 'بازخورد', 'fb.btn': '✉️ ارسال بازخورد', 'fb.intro': 'نظر، پیشنهاد یا مشکلت را بنویس. ایمیل، موضوع و متن را پر کن و ارسال را بزن.',
    'fb.subj': 'موضوع', 'fb.text': 'متن پیام', 'fb.send': '📧 ارسال', 'fb.need': 'ایمیل، موضوع و متن را کامل بنویس',
    'pm.title': 'پلن‌ها', 'pm.upgrade': '⭐ ارتقا به Premium', 'pm.buy': '💳 خرید Premium',
    'pm.free': 'SENParty Free', 'pm.freeTag': 'رایگان', 'pm.prem': 'SENParty Premium', 'pm.premTag': 'پولی',
    'pm.freeList': 'ورود به اتاق‌ها|تماشای گروهی|پخش محلی و آنلاین پایه|چت|شبکه محلی بدون اینترنت|انتخاب دوبله و زیرنویس|معرفی فیلم و رأی‌گیری',
    'pm.premList': 'تمام امکانات نسخه رایگان|امکانات پیشرفته مدیریت اتاق|امکانات شخصی‌سازی|امکانات اختصاصی موسیقی|ابزارهای پیشرفته میزبان|پشتیبانی اولویت‌دار|قابلیت‌های جدید Premium در آینده',
    'pm.perMonth': '{x} USDT / ماه', 'pm.perIrt': '{x} هزار تومان / ماه',
    'pm.need': '🔒 «{f}» ویژهٔ Premium است',
    'pm.f_room': 'مدیریت اتاق (معاون، اخراج، رمز و لینک دعوت)', 'pm.f_look': 'شخصی‌سازی ظاهر',
    'pm.f_music': 'افکت‌ها و متن آهنگ', 'pm.f_host': 'ابزارهای میزبان (پخش از دستگاه من و اشتراک کتابخانه)',
    'pm.active': '✅ Premium تو فعال است', 'pm.codeLbl': 'کد فعال‌سازی داری؟',
    e_pay_off: 'خرید آنلاین هنوز فعال نشده', e_bad_plan: 'این پلن معتبر نیست', e_busy: 'سفارش‌های باز زیاد است، کمی بعد دوباره تلاش کن',
    e_chain: 'اتصال به شبکهٔ پرداخت برقرار نشد، دوباره تلاش کن', e_nf: 'سفارش پیدا نشد',
  },
  en: {
    'pm.noEd': 'This feature is not available in this version',
    'bu.title': 'Buy a subscription', 'bu.btn': '💳 Renew',
    'bu.locked': 'The free Premium week is only in the Windows and Android apps. In a browser you need a subscription for Premium.',
    'bu.pick': 'Choose a plan', 'bu.save': 'Save {p}%', 'bu.perMonth': '{x} USDT / month',
    'bu.pay': 'Pay with USDT (TRC20)', 'bu.load': 'Loading…', 'bu.off': 'Online purchase is not enabled yet.',
    'bu.amtLbl': 'Send exactly this amount', 'bu.addrLbl': 'To this address (TRON network, TRC20)',
    'bu.warn': 'Send only USDT on the TRC20 (TRON) network and the exact amount including the decimals. Other networks or amounts cannot be matched and the money will be lost.',
    'bu.until': 'Order valid for {t}', 'bu.waiting': 'Waiting for your payment… it is checked automatically.',
    'bu.checkNow': 'I have paid — check now', 'bu.notYet': 'Payment not found yet. It can take 1–3 minutes after sending.',
    'bu.chain': 'The payment network is busy, trying again…',
    'bu.expired': 'This order has expired. If you already paid, contact us with your transaction ID.',
    'bu.newOrder': 'Create a new order', 'bu.paid': 'Payment received ✅ Premium activated',
    'bu.back': '← Change plan', 'bu.copy': 'Copy', 'bu.copied': 'Copied ✅', 'bu.retry': 'Try again', 'bu.badEmail': 'Invalid email',
    'fb.title': 'Feedback', 'fb.btn': '✉️ Send feedback', 'fb.intro': 'Write your comment, suggestion or problem. Fill in your email, subject and message, then press Send.',
    'fb.subj': 'Subject', 'fb.text': 'Message', 'fb.send': '📧 Send', 'fb.need': 'Please fill in email, subject and message',
    'pm.title': 'Plans', 'pm.upgrade': '⭐ Upgrade to Premium', 'pm.buy': '💳 Get Premium',
    'pm.free': 'SENParty Free', 'pm.freeTag': 'Free', 'pm.prem': 'SENParty Premium', 'pm.premTag': 'Paid',
    'pm.freeList': 'Join rooms|Watch together|Basic local and online playback|Chat|Local network without internet|Choose dubs and subtitles|Suggest movies and vote',
    'pm.premList': 'Everything in Free|Advanced room management|Personalization|Exclusive music features|Advanced host tools|Priority support|New Premium features in the future',
    'pm.perMonth': '{x} USDT / month',
    'pm.need': '🔒 “{f}” is a Premium feature',
    'pm.f_room': 'Room management (deputy, kick, password, invite link)', 'pm.f_look': 'Appearance customization',
    'pm.f_music': 'Music effects and lyrics', 'pm.f_host': 'Host tools (stream from my device, library sharing)',
    'pm.active': '✅ Your Premium is active', 'pm.codeLbl': 'Have an activation code?',
    e_pay_off: 'Online purchase is not enabled yet', e_bad_plan: 'This plan is not valid', e_busy: 'Too many open orders, try again in a moment',
    e_chain: 'Could not reach the payment network, try again', e_nf: 'Order not found',
  },
  ar: {
    'pm.noEd': 'هذه الميزة غير متاحة في هذه النسخة',
    'bu.title': 'شراء اشتراك', 'bu.btn': '💳 تجديد',
    'bu.locked': 'أسبوع Premium المجاني متاح فقط في تطبيقي ويندوز وأندرويد. في المتصفح تحتاج إلى اشتراك للحصول على Premium.',
    'bu.pick': 'اختر الباقة', 'bu.save': 'وفّر {p}٪', 'bu.perMonth': '{x} USDT / شهر',
    'bu.pay': 'الدفع بعملة USDT (TRC20)', 'bu.load': 'جارٍ التحميل…', 'bu.off': 'الشراء عبر الإنترنت غير مفعّل بعد.',
    'bu.amtLbl': 'أرسل هذا المبلغ بالضبط', 'bu.addrLbl': 'إلى هذا العنوان (شبكة TRON ‏TRC20)',
    'bu.warn': 'أرسل USDT فقط على شبكة TRC20 (TRON) وبالمبلغ الدقيق مع الكسور. لا يمكن مطابقة الشبكات أو المبالغ الأخرى وسيضيع المبلغ.',
    'bu.until': 'الطلب صالح لمدة {t}', 'bu.waiting': 'بانتظار دفعتك… يتم الفحص تلقائياً.',
    'bu.checkNow': 'لقد دفعت — افحص الآن', 'bu.notYet': 'لم يتم العثور على الدفعة بعد. قد يستغرق ذلك من ١ إلى ٣ دقائق بعد الإرسال.',
    'bu.chain': 'شبكة الدفع مشغولة، تتم إعادة المحاولة…',
    'bu.expired': 'انتهى هذا الطلب. إذا كنت قد دفعت بالفعل فتواصل معنا مع رقم المعاملة.',
    'bu.newOrder': 'إنشاء طلب جديد', 'bu.paid': 'تم استلام الدفع ✅ تم تفعيل Premium',
    'bu.back': '← تغيير الباقة', 'bu.copy': 'نسخ', 'bu.copied': 'تم النسخ ✅', 'bu.retry': 'حاول مرة أخرى', 'bu.badEmail': 'البريد غير صحيح',
    'fb.title': 'ملاحظات', 'fb.btn': '✉️ إرسال ملاحظات', 'fb.intro': 'اكتب رأيك أو اقتراحك أو مشكلتك. املأ البريد والموضوع والرسالة ثم اضغط إرسال.',
    'fb.subj': 'الموضوع', 'fb.text': 'الرسالة', 'fb.send': '📧 إرسال', 'fb.need': 'املأ البريد والموضوع والرسالة',
    'pm.title': 'الباقات', 'pm.upgrade': '⭐ الترقية إلى Premium', 'pm.buy': '💳 احصل على Premium',
    'pm.free': 'SENParty Free', 'pm.freeTag': 'مجاني', 'pm.prem': 'SENParty Premium', 'pm.premTag': 'مدفوع',
    'pm.freeList': 'دخول الغرف|المشاهدة الجماعية|تشغيل محلي وأونلاين أساسي|الدردشة|شبكة محلية بدون إنترنت|اختيار الدبلجة والترجمة|اقتراح الأفلام والتصويت',
    'pm.premList': 'كل ميزات النسخة المجانية|إدارة متقدمة للغرفة|التخصيص|ميزات موسيقى حصرية|أدوات متقدمة للمضيف|دعم ذو أولوية|ميزات Premium جديدة في المستقبل',
    'pm.perMonth': '{x} USDT / شهر',
    'pm.need': '🔒 «{f}» ميزة Premium',
    'pm.f_room': 'إدارة الغرفة (النائب، الطرد، كلمة المرور، رابط الدعوة)', 'pm.f_look': 'تخصيص المظهر',
    'pm.f_music': 'مؤثرات الموسيقى والكلمات', 'pm.f_host': 'أدوات المضيف (البث من جهازي، مشاركة المكتبة)',
    'pm.active': '✅ Premium الخاص بك مفعّل', 'pm.codeLbl': 'لديك رمز تفعيل؟',
    e_pay_off: 'الشراء عبر الإنترنت غير مفعّل بعد', e_bad_plan: 'هذه الباقة غير صالحة', e_busy: 'طلبات مفتوحة كثيرة، حاول بعد قليل',
    e_chain: 'تعذّر الاتصال بشبكة الدفع، حاول مرة أخرى', e_nf: 'الطلب غير موجود',
  },
});
const h = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
const num = (n) => Number(n).toLocaleString('fa-IR');
const mLabel = (m) => {
  const l = lang();
  if (l === 'en') return m === 1 ? '1 month' : m + ' months';
  if (l === 'ar') return m === 1 ? 'شهر واحد' : m === 2 ? 'شهران' : m <= 10 ? m + ' أشهر' : m + ' شهراً';
  return m + ' ماهه';
};
const live = (b, g) => b._gen === g && b.isConnected && !b.closest('[hidden]');
const mail = (sub, body) => { location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(body); };
const okEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const uname = () => (SEN.st.user && SEN.st.user.name) || '';
function cp(text) {
  const ok = () => SEN.toast(t('bu.copied'));
  const fb = () => {
    try { const a = h('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); ok(); }
    catch { try { if (window.senApp && window.senApp.copy) { window.senApp.copy(text); ok(); } } catch {} }
  };
  try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(ok, fb); return; } } catch {}
  fb();
}
const css = h('style');
css.textContent =
  'body.edFree #buyJoin,body.edFree #buyRow,body.edFree #subInfo{display:none!important}' +
  '#mBuy .sheet,#mPrem .sheet,#mFb .sheet{max-height:92vh;overflow-y:auto}' +
  '.bx{display:flex;flex-direction:column;gap:10px;text-align:start;margin:8px 0}' +
  '.bx select,.bx input,.bx textarea{width:100%;box-sizing:border-box;padding:11px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit}' +
  '.bx textarea{min-height:110px;resize:vertical}' +
  '.bx .pl{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);cursor:pointer}' +
  '.bx .pl.on{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold) inset}.bx .pl small{opacity:.7}' +
  '.bx .tag{font-size:11px;padding:2px 8px;border-radius:99px;background:linear-gradient(135deg,var(--gold),var(--gold2));color:#1a1200;font-weight:700;white-space:nowrap}' +
  '.bx .mono{font-family:monospace;direction:ltr;text-align:left;word-break:break-all;padding:9px 10px;border-radius:10px;border:1px dashed var(--line);background:rgba(127,127,127,.1);user-select:all;font-size:13px}' +
  '.bx .amt{font-size:28px;font-weight:800;direction:ltr;text-align:center;color:var(--gold);cursor:pointer}' +
  '.bx .pv{white-space:pre-wrap;font-size:13px;line-height:1.9;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:rgba(127,127,127,.08)}' +
  '.bx .warn{font-size:12.5px;line-height:1.9;padding:9px 11px;border-radius:10px;background:rgba(255,170,0,.12);border:1px solid rgba(255,170,0,.35)}' +
  '.bx .row{display:flex;gap:8px;align-items:stretch}.bx .row .mono{flex:1}' +
  '.pc{border:1px solid var(--line);border-radius:16px;padding:14px;background:var(--card)}' +
  '.pc.gold{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold) inset}' +
  '.pc .ph{display:flex;align-items:center;justify-content:space-between;gap:8px}.pc h4{margin:0;font-size:17px}' +
  '.pc ul{margin:10px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;font-size:13.5px;line-height:1.7}' +
  '.pc li::before{content:"✓ ";color:var(--gold);font-weight:700}' +
  '.pc .pr{margin-top:10px;font-size:19px;font-weight:800;color:var(--gold)}';
document.head.appendChild(css);
/* ───── فارسی: انتخاب مدت (تومان) + ایمیل ───── */
function fa(body, g) {
  body.append(h('p', 'muted small', t('bu.load')));
  SEN.api('plans').then((r) => {
    if (!live(body, g)) return;
    body.textContent = '';
    if (r && r.err === 'relogin') { SEN.logout(); return; }
    if (!r || r.on === false) { body.append(h('p', 'err', 'خرید اشتراک در حال حاضر غیرفعال است.')); return; }
    faView(body, (r && r.irt) || {});
  });
}
function faView(body, irt) {
  const u = uname(), ms = [1, 3, 6, 9, 12];
  let sel = 3;
  const lab = (m) => mLabel(m) + (irt[m] ? ' — ' + num(irt[m]) + ' تومان' : '');
  const w = h('div', 'bx'), list = h('div', 'bx'), pv = h('div', 'pv'), err = h('div', 'err');
  list.style.margin = '0';
  const em = h('input'); em.type = 'email'; em.placeholder = 'you@example.com'; em.autocomplete = 'email'; em.dir = 'ltr';
  const text = () => t('bu.mailBody', { u, e: em.value.trim() || '…', m: lab(sel) });
  const upd = () => { pv.textContent = text(); };
  const draw = () => {
    list.textContent = '';
    ms.forEach((m) => {
      const row = h('div', 'pl' + (m === sel ? ' on' : '')), l = h('div'), rt = h('div');
      rt.style.cssText = 'display:flex;align-items:center;gap:8px';
      l.append(h('b', null, mLabel(m)));
      if (irt[m]) {
        l.append(h('br'), h('small', null, t('bu.perIrt', { x: num(Math.round(irt[m] / m)) })));
        const sv = irt[1] && m > 1 ? Math.round((1 - irt[m] / (m * irt[1])) * 100) : 0;
        if (sv > 0) rt.append(h('span', 'tag', t('bu.save', { p: num(sv) })));
        rt.append(h('b', null, num(irt[m]) + ' تومان'));
      }
      row.append(l, rt);
      row.onclick = () => { sel = m; draw(); upd(); };
      list.append(row);
    });
  };
  draw(); em.oninput = upd; upd();
  const bs = h('button', 'btn wide', t('bu.send')); bs.type = 'button';
  bs.onclick = () => {
    const e = em.value.trim();
    if (!okEmail(e)) { err.textContent = t('bu.badEmail'); return; }
    err.textContent = '';
    bs.disabled = true;
    SEN.api('purchase-email', { email: e }).then((r) => {
      bs.disabled = false;
      if (!r || r.err) { err.textContent = r && r.err === 'rate' ? 'هر ۲۴ ساعت فقط یک درخواست خرید مجاز است.' : SEN.errText((r && r.err) || 'net'); return; }
      mail(t('bu.mailSub'), text());
    }).catch(() => { bs.disabled = false; err.textContent = SEN.errText('net'); });
  };
  w.append(h('p', 'muted small', t('bu.fIntro')), h('div', 'lbl', t('bu.pick')), list, h('label', 'lbl', t('bu.email')), em, h('label', 'lbl', t('bu.textLbl')), pv, err, bs);
  body.append(w);
}
/* ───── انگلیسی و عربی: تتر ───── */
function fail(body, code) {
  body.textContent = '';
  const w = h('div', 'bx'), b = h('button', 'btn ghost wide', t('bu.retry'));
  b.type = 'button'; b.onclick = body._again;
  w.append(h('p', 'err', SEN.errText(code || 'net')), b); body.append(w);
}
function usdt(body, g) {
  body.append(h('p', 'muted small', t('bu.load')));
  SEN.api('plans').then((r) => {
    if (!live(body, g)) return;
    body.textContent = '';
    if (r && r.err === 'relogin') { SEN.logout(); return; }
    if (!r || r.err) { fail(body, r && r.err); return; }
    if (!r.on) { body.append(h('p', 'err', t('bu.off'))); return; }
    plansView(body, g, r);
  });
}
function plansView(body, g, r) {
  body.textContent = '';
  const plans = r.plans || [], p1 = plans.find((x) => x.m === 1);
  let sel = (plans.find((x) => x.m === 3) || plans[0] || {}).m;
  const w = h('div', 'bx'), list = h('div', 'bx'), err = h('div', 'err'), btn = h('button', 'btn wide', t('bu.pay'));
  list.style.margin = '0'; btn.type = 'button';
  const draw = () => {
    list.textContent = '';
    plans.forEach((p) => {
      const row = h('div', 'pl' + (p.m === sel ? ' on' : '')), l = h('div'), rt = h('div');
      rt.style.cssText = 'display:flex;align-items:center;gap:8px';
      l.append(h('b', null, mLabel(p.m)), h('br'), h('small', null, t('bu.perMonth', { x: (p.usdt / p.m).toFixed(2) })));
      if (p1 && p.m > 1) { const sv = Math.round((1 - p.usdt / (p.m * p1.usdt)) * 100); if (sv > 0) rt.append(h('span', 'tag', t('bu.save', { p: sv }))); }
      rt.append(h('b', null, p.usdt + ' USDT'));
      row.append(l, rt); row.onclick = () => { sel = p.m; draw(); }; list.append(row);
    });
  };
  draw();
  btn.onclick = async () => {
    btn.disabled = true; err.textContent = '';
    const o = await SEN.api('order', { months: sel });
    btn.disabled = false;
    if (!live(body, g)) return;
    if (o.err === 'relogin') { SEN.logout(); return; }
    if (o.err) { err.textContent = SEN.errText(o.err); return; }
    orderView(body, g, r, o.order, o.addr || r.addr);
  };
  w.append(h('div', 'lbl', t('bu.pick')), list, err, btn); body.append(w);
}
function orderView(body, g, r, o, addr) {
  body.textContent = '';
  const amt = (o.amount / 1e6).toFixed(3);
  const cb = (v) => { const b = h('button', 'btn ghost sm', t('bu.copy')); b.type = 'button'; b.onclick = () => cp(v); return b; };
  const w = h('div', 'bx'), a = h('div', 'amt', amt + ' USDT'), r1 = h('div', 'row');
  a.onclick = () => cp(amt); r1.append(h('div', 'mono', addr), cb(addr));
  const left = h('p', 'muted small'), stt = h('p', 'muted small', t('bu.waiting'));
  const bCheck = h('button', 'btn wide', t('bu.checkNow')), bBack = h('button', 'btn ghost wide', t('bu.back'));
  bCheck.type = bBack.type = 'button';
  w.append(h('div', 'lbl', t('bu.amtLbl')), a, cb(amt), h('div', 'lbl', t('bu.addrLbl')), r1, h('div', 'warn', t('bu.warn')), left, stt, bCheck, bBack);
  body.append(w);
  const end = (Math.abs(Date.now() - o.created) < 36e5 ? o.created : Date.now()) + ORD;
  let n = 0, busy = false, iv = 0;
  const fmt = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const check = async (manual) => {
    if (busy) return;
    busy = true; if (manual) bCheck.disabled = true;
    const c = await SEN.api('order-check', { id: o.id });
    busy = false; bCheck.disabled = false;
    if (!live(body, g)) { clearInterval(iv); return; }
    if (c && c.paid && c.user) { clearInterval(iv); SEN.setUser(c.user); SEN.toast(t('bu.paid'), 5000); SEN.closeModal('mBuy'); SEN.closeModal('mPrem'); return; }
    if (c && c.err) {
      if (c.err === 'relogin') { clearInterval(iv); SEN.logout(); return; }
      stt.textContent = c.err === 'chain' ? t('bu.chain') : SEN.errText(c.err);
      if (c.err === 'nf') clearInterval(iv);
      return;
    }
    stt.textContent = manual ? t('bu.notYet') : t('bu.waiting');
  };
  const expired = () => {
    clearInterval(iv); body.textContent = '';
    const e = h('div', 'bx'), nb = h('button', 'btn wide', t('bu.newOrder'));
    nb.type = 'button'; nb.onclick = () => plansView(body, g, r);
    e.append(h('p', 'err', t('bu.expired')), nb); body.append(e);
  };
  iv = setInterval(() => {
    if (!live(body, g)) { clearInterval(iv); return; }
    n++;
    const rem = end - Date.now();
    if (rem <= 0) { expired(); return; }
    left.textContent = t('bu.until', { t: fmt(rem) });
    if (n % 10 === 0) check(false);
  }, 1000);
  left.textContent = t('bu.until', { t: fmt(end - Date.now()) });
  bCheck.onclick = () => check(true);
  bBack.onclick = () => { clearInterval(iv); plansView(body, g, r); };
}
function mount(box) {
  box.textContent = '';
  const body = h('div'); body._gen = 1; body._again = () => mount(box);
  box.append(body);
  if (lang() === 'fa') fa(body, 1); else usdt(body, 1);
}
/* ───── پنجرهٔ Free / Premium ───── */
function premView(note) {
  const box = $('#premBody'); if (!box) return;
  box.textContent = '';
  const u = SEN.st.user, isP = SEN.premium(), w = h('div', 'bx');
  if (note) w.append(h('div', 'warn', note));
  if (u && u.locked) w.append(h('p', 'muted small', t('bu.locked')));
  if (isP && u && !SEN.isLocal()) w.append(h('p', 'muted small', t('pm.active') + ' · ' + t('subLeft', { n: Math.max(0, Math.ceil((u.exp - Date.now()) / 864e5)) })));
  const card = (cls, title, tag, list) => {
    const c = h('div', 'pc' + cls), hd = h('div', 'ph'), ul = h('ul');
    hd.append(h('h4', null, title), h('span', 'tag', tag));
    t(list).split('|').forEach((x) => ul.append(h('li', null, x)));
    c.append(hd, ul); return c;
  };
  const pc = card(' gold', '⭐ ' + t('pm.prem'), t('pm.premTag'), 'pm.premList'), pr = h('div', 'pr');
  pr.dir = 'auto'; pc.append(pr);
  w.append(card('', t('pm.free'), t('pm.freeTag'), 'pm.freeList'), pc);
  SEN.api('plans').then((r) => {
    if (!r || r.err || !pr.isConnected) return;
    if (lang() === 'fa') { if (r.irt && r.irt[1]) pr.textContent = t('pm.perIrt', { x: num(Math.round(r.irt[1] / 1000)) }); return; }
    const p1 = (r.plans || []).find((x) => x.m === 1);
    if (p1) pr.textContent = t('pm.perMonth', { x: String(p1.usdt) });
  });
  const buy = h('button', 'btn wide', isP ? t('bu.btn') : t('pm.buy')); buy.type = 'button';
  buy.onclick = () => { SEN.closeModal('mPrem'); SEN.buy.open(); };
  w.append(buy, h('label', 'lbl', t('pm.codeLbl')));
  const row = h('div', 'row'), ci = h('input'), cb = h('button', 'btn ghost sm', t('redeem')), err = h('div', 'err');
  ci.placeholder = 'SEN-XXXX-XXXX-XXXX'; ci.dir = 'ltr'; ci.autocomplete = 'off'; cb.type = 'button';
  row.append(ci, cb);
  const go = async () => {
    const code = ci.value.trim();
    if (!code) { err.textContent = t('e_empty'); return; }
    cb.disabled = true; err.textContent = '';
    const r = await SEN.api('redeem', { code });
    cb.disabled = false;
    if (r && r.user) { SEN.setUser(r.user); SEN.toast(t('redeemed')); SEN.closeModal('mPrem'); }
    else if (r && r.err === 'relogin' && !SEN.isLocal()) { SEN.closeModal('mPrem'); SEN.logout(); }
    else err.textContent = SEN.errText((r && r.err) || 'net');
  };
  cb.onclick = go; ci.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  w.append(row, err); box.append(w);
}
/* ───── بازخورد (ایمیل مقصد نمایش داده نمی‌شود) ───── */
function fbView() {
  const box = $('#fbBody'); if (!box) return;
  box.textContent = '';
  const w = h('div', 'bx'), em = h('input'), sj = h('input'), tx = h('textarea'), err = h('div', 'err'), bs = h('button', 'btn wide', t('fb.send'));
  em.type = 'email'; em.dir = 'ltr'; em.placeholder = 'you@example.com'; em.autocomplete = 'email';
  sj.maxLength = 80; tx.maxLength = 3000; bs.type = 'button';
  bs.onclick = () => {
    const e = em.value.trim(), s = sj.value.trim(), x = tx.value.trim();
    if (!okEmail(e)) { err.textContent = t('bu.badEmail'); return; }
    if (!s || !x) { err.textContent = t('fb.need'); return; }
    err.textContent = '';
    mail('[SENParty] ' + s, x + '\n\n— ' + (uname() || '-') + ' · ' + e);
  };
  w.append(h('p', 'muted small', t('fb.intro')), h('label', 'lbl', t('bu.email')), em, h('label', 'lbl', t('fb.subj')), sj, h('label', 'lbl', t('fb.text')), tx, err, bs);
  box.append(w);
}
(() => {
  const mk = (id, tid, bid) => {
    const m = h('div', 'modal'); m.id = id; m.hidden = true;
    m.innerHTML = '<div class="sheet glass"><div class="shead"><h3 id="' + tid + '"></h3><button class="ib" data-close aria-label="close"><svg class="s"><use href="#i-x"/></svg></button></div><div id="' + bid + '"></div></div>';
    document.body.appendChild(m);
  };
  mk('mBuy', 'buyT', 'buyBody'); mk('mPrem', 'premT', 'premBody'); mk('mFb', 'fbT', 'fbBody');
  const jb = h('button', 'btn ghost sm'); jb.type = 'button'; jb.id = 'buyJoin';
  jb.onclick = () => SEN.prem.open();
  const si = $('#subInfo'); if (si) si.after(jb);
  const pw = $('#mSet .power');
  if (pw) {
    const row = (id, fn) => {
      const r = h('div', 'srow'), b = h('button', 'btn ghost sm'); r.id = id; b.type = 'button';
      b.onclick = () => { SEN.closeModal('mSet'); fn(); };
      r.append(h('span'), b); pw.before(r);
    };
    row('buyRow', () => SEN.prem.open()); row('fbRow', () => SEN.fb.open());
  }
})();
function labels() {
  const loc = SEN.isLocal(), P = SEN.premium() ? t('bu.btn') : t('pm.upgrade');
  const s = (id, v) => { const e = $(id); if (e) e.textContent = v; };
  s('#buyT', t('bu.title')); s('#premT', t('pm.title')); s('#fbT', t('fb.title'));
  const jb = $('#buyJoin'); if (jb) { jb.textContent = P; jb.style.display = loc ? 'none' : ''; }
  const row = (id, a, b, hide) => { const r = $(id); if (r) { r.firstChild.textContent = a; r.lastChild.textContent = b; r.style.display = hide ? 'none' : ''; } };
  row('#buyRow', t('pm.title'), P, loc); row('#fbRow', t('fb.title'), t('fb.btn'));
}
SEN.buy = { open() { if (ED) { SEN.toast(t('pm.noEd')); return; } labels(); mount($('#buyBody')); SEN.openModal('mBuy'); } };
SEN.prem = { open(note) { if (ED) { SEN.toast(t('pm.noEd')); return; } labels(); premView(note); SEN.openModal('mPrem'); } };
SEN.fb = { open() { labels(); fbView(); SEN.openModal('mFb'); } };
/* Multi-calendar utility, exposed alongside the other Tools sources. */
const calText={fa:{t:'تقویم',d:'نمایش هم‌زمان تاریخ میلادی، شمسی و قمری'},en:{t:'Calendar',d:'View Gregorian, Persian and Islamic dates'},ar:{t:'التقويم',d:'عرض التواريخ الميلادية والفارسية والهجرية'}};
const calendarEntry={id:'calendar',icon:'🗓️',get t(){return(calText[lang()]||calText.en).t},get d(){return(calText[lang()]||calText.en).d},run(){
 const m=h('div','modal');m.style.zIndex='1000';const sheet=h('div','sheet glass'),head=h('div','shead'),title=h('h3',null,this.t),close=h('button','ib','×');close.type='button';head.append(title,close);const dates=h('div','bx');
 const kinds=[['gregory','میلادی','Gregorian','ميلادي'],['persian','شمسی','Persian','فارسي'],['islamic','قمری','Hijri','هجري'],['hebrew','عبری','Hebrew','عبري']];
 const draw=()=>{dates.textContent='';const now=new Date();kinds.forEach(([cal,faName,enName,arName])=>{try{const loc=lang()==='fa'?'fa-IR':lang()==='ar'?'ar-SA':'en-US';const dt=new Intl.DateTimeFormat(loc+'-u-ca-'+cal,{dateStyle:'full'}).format(now);const label=lang()==='fa'?faName:lang()==='ar'?arName:enName;dates.append(h('div','pl',label+' — '+dt))}catch{}})};draw();close.onclick=()=>m.remove();m.onclick=e=>{if(e.target===m)m.remove()};sheet.append(head,dates);m.append(sheet);document.body.append(m);
}};
if(Array.isArray(SEN.sources)&&!SEN.sources.some(x=>x&&x.id==='calendar'))SEN.sources.push(calendarEntry);
const need = (f) => {
  if (SEN.premium()) return;
  const k = 'pm.f_' + f, name = t(k);
  SEN.prem.open(name === k ? null : t('pm.need', { f: name }));
};
SEN.on('prem', need);
SEN.on('ws:prem', (m) => need(m && m.f));
SEN.on('view', labels);
SEN.on('user', () => { labels(); const m = $('#mPrem'); if (m && !m.hidden) premView(); });
SEN.on('lang', () => {
  labels();
  const b = $('#mBuy'); if (b && !b.hidden) mount($('#buyBody'));
  const p = $('#mPrem'); if (p && !p.hidden) premView();
  const f = $('#mFb'); if (f && !f.hidden) fbView();
});
labels();
})();
