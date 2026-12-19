(function () {
  'use strict';
  var SEN = window.SEN;
  if (!SEN) return;
  var I = {
    fa: {
      t_pv: '🎬 امشب چی ببینیم؟', t_pa: '🎵 امشب چی گوش بدیم؟',
      add_pv: '➕ معرفی فیلم', add_pa: '➕ معرفی آهنگ',
      add_closed: 'معرفی بسته شده است؛ فقط می‌توانی رأی بدهی',
      ph_add: '📝 مرحلهٔ معرفی', ph_vote: '⭐ مرحلهٔ رأی',
      ph_addh: 'هرکس می‌تواند یک یا چند مورد معرفی کند. رأی‌دادن هم از همین حالا ممکن است.',
      rs_title: 'ادامه از جایی که بودیم؟', rs_start: 'از ابتدا', rs_resume: 'ادامه از {0}',
      ph_pv: 'نام فیلم', ph_pa: 'نام آهنگ', ph_desc: 'توضیح کوتاه (اختیاری)',
      tz: '🎞 تیزر', tz_link: '🔗 لینک', tz_img: '🖼 تصویر', tz_aud: '🎧 صدا', tz_rec: '🎙 ضبط', tz_vid: '🎞 ویدیو',
      tz_rm: 'حذف تیزر', tz_has: 'تیزر آماده است', tz_busy: '⏳ در حال ساخت تیزر…', tz_ph: 'https://…',
      tz_big: 'حجم تیزر زیاد شد؛ فایل کوتاه‌تر انتخاب کن', tz_fail: 'ساخت تیزر ممکن نشد',
      tz_max: 'در هر رأی‌گیری حداکثر ۶ تیزر فایلی ممکن است', tz_wait: 'تیزر هنوز نرسیده است', tz_badlink: 'نشانی لینک درست نیست',
      rec_on: '● در حال ضبط…', rec_stop: '⏹ توقف و ذخیره',
      f_add: '➕ یک مورد دیگر', f_go: '✔ شروع رأی‌گیری', f_go2: '✔ ثبت معرفی', f_cancel: 'انصراف',
      f_min: 'دست‌کم یک نام لازم است', f_busy: 'تیزر هنوز آماده نشده است',
      p_end: 'پایان رأی‌گیری', p_endask: 'رأی‌گیری بسته شود و نتیجه ثبت شود؟ بعد از آن هیچ‌کس نمی‌تواند رأی بدهد.',
      p_lock: '🔒 بستن معرفی', p_lockask: 'معرفی بسته شود؟ بعد از آن کسی نمی‌تواند مورد تازه اضافه کند.',
      p_del: '🗑 حذف رأی‌گیری', p_delask: 'این رأی‌گیری بدون ثبت نتیجه حذف شود؟',
      o_by: 'معرفی: {0}', o_rmask: 'این مورد حذف شود؟', no_votes: 'بدون رأی',
      p_by: 'از طرف {0}', p_votes: 'رأی', p_more: 'جزئیات',
      st_low: 'کم', st_mid: 'متوسط', st_hi: 'زیاد',
      p_done: '{0} نفر به همهٔ موارد ستاره داده‌اند', p_left: '{0} مورد را هنوز ستاره نداده‌ای', p_all: '✔ به همه ستاره دادی؛ تا پایان رأی‌گیری می‌توانی تغییرش بدهی',
      newp: '🗳 رأی‌گیری تازه از {0}؛ زبانهٔ «رأی‌گیری» را باز کن', tie: 'آرا برابر شد؛ دوباره رأی بدهید', won: '🏆 انتخاب شد: {0}',
      done: '🏆 رأی‌گیری بسته شد؛ رتبه‌بندی آماده است', closed: '🔒 معرفی بسته شد؛ حالا فقط رأی بدهید',
      lt_v: '🏁 نتیجهٔ آخرین رأی‌گیری فیلم', lt_a: '🏁 نتیجهٔ آخرین رأی‌گیری آهنگ',
      rk_v: '🏆 رتبهٔ کلی فیلم‌ها', rk_a: '🏆 رتبهٔ کلی آهنگ‌ها', rk_empty: 'هنوز چیزی ثبت نشده',
      rk_clear: '🗑 پاک‌کردن', rk_ask: 'این فهرست‌ها برای همیشه پاک شوند؟', tab_hint: 'از زبانهٔ «رأی‌گیری» ببین'
    },
    en: {
      t_pv: '🎬 What to watch tonight?', t_pa: '🎵 What to listen to tonight?',
      add_pv: '➕ Suggest a movie', add_pa: '➕ Suggest a song',
      add_closed: 'Suggestions are closed; you can only vote',
      ph_add: '📝 Suggestion stage', ph_vote: '⭐ Voting stage',
      ph_addh: 'Anyone can suggest one or more items. You can also rate from now on.',
      rs_title: 'Continue where we left off?', rs_start: 'From the start', rs_resume: 'Resume from {0}',
      ph_pv: 'Movie name', ph_pa: 'Song name', ph_desc: 'Short description (optional)',
      tz: '🎞 Teaser', tz_link: '🔗 Link', tz_img: '🖼 Image', tz_aud: '🎧 Audio', tz_rec: '🎙 Record', tz_vid: '🎞 Video',
      tz_rm: 'Remove teaser', tz_has: 'Teaser ready', tz_busy: '⏳ Preparing teaser…', tz_ph: 'https://…',
      tz_big: 'Teaser too large; pick a shorter file', tz_fail: 'Could not build the teaser',
      tz_max: 'At most 6 file teasers per poll', tz_wait: 'Teaser has not arrived yet', tz_badlink: 'Invalid link',
      rec_on: '● Recording…', rec_stop: '⏹ Stop and save',
      f_add: '➕ Another one', f_go: '✔ Start poll', f_go2: '✔ Submit', f_cancel: 'Cancel',
      f_min: 'At least one name is needed', f_busy: 'A teaser is still being prepared',
      p_end: 'End poll', p_endask: 'Close the poll and save the result? Nobody can vote afterwards.',
      p_lock: '🔒 Close suggestions', p_lockask: 'Close suggestions? Nobody can add new items afterwards.',
      p_del: '🗑 Delete poll', p_delask: 'Delete this poll without saving a result?',
      o_by: 'Suggested by {0}', o_rmask: 'Remove this item?', no_votes: 'No votes',
      p_by: 'by {0}', p_votes: 'votes', p_more: 'Details',
      st_low: 'Low', st_mid: 'Medium', st_hi: 'High',
      p_done: '{0} people rated everything', p_left: 'You have not rated {0} item(s) yet', p_all: '✔ You rated everything; you can change it until the poll ends',
      newp: '🗳 New poll from {0}; open the Vote tab', tie: 'Tie; please vote again', won: '🏆 Chosen: {0}',
      done: '🏆 Poll closed; ranking is ready', closed: '🔒 Suggestions closed; now just vote',
      lt_v: '🏁 Result of the last movie poll', lt_a: '🏁 Result of the last song poll',
      rk_v: '🏆 Overall movie ranking', rk_a: '🏆 Overall song ranking', rk_empty: 'Nothing recorded yet',
      rk_clear: '🗑 Clear', rk_ask: 'Clear these lists forever?', tab_hint: 'See the Vote tab'
    },
    ar: {
      t_pv: '🎬 ماذا نشاهد الليلة؟', t_pa: '🎵 ماذا نستمع الليلة؟',
      add_pv: '➕ اقتراح فيلم', add_pa: '➕ اقتراح أغنية',
      add_closed: 'تم إغلاق الاقتراحات؛ يمكنك التصويت فقط',
      ph_add: '📝 مرحلة الاقتراح', ph_vote: '⭐ مرحلة التصويت',
      ph_addh: 'يمكن لأي شخص اقتراح عنصر أو أكثر. ويمكنك التقييم من الآن.',
      rs_title: 'نتابع من حيث توقفنا؟', rs_start: 'من البداية', rs_resume: 'المتابعة من {0}',
      ph_pv: 'اسم الفيلم', ph_pa: 'اسم الأغنية', ph_desc: 'وصف قصير (اختياري)',
      tz: '🎞 مقطع تشويقي', tz_link: '🔗 رابط', tz_img: '🖼 صورة', tz_aud: '🎧 صوت', tz_rec: '🎙 تسجيل', tz_vid: '🎞 فيديو',
      tz_rm: 'حذف المقطع', tz_has: 'المقطع جاهز', tz_busy: '⏳ جارٍ تجهيز المقطع…', tz_ph: 'https://…',
      tz_big: 'حجم المقطع كبير؛ اختر ملفًا أقصر', tz_fail: 'تعذّر إنشاء المقطع',
      tz_max: 'الحد الأقصى ٦ مقاطع ملفات لكل تصويت', tz_wait: 'لم يصل المقطع بعد', tz_badlink: 'الرابط غير صحيح',
      rec_on: '● جارٍ التسجيل…', rec_stop: '⏹ إيقاف وحفظ',
      f_add: '➕ عنصر آخر', f_go: '✔ بدء التصويت', f_go2: '✔ تسجيل الاقتراح', f_cancel: 'إلغاء',
      f_min: 'يلزم اسم واحد على الأقل', f_busy: 'المقطع لم يجهز بعد',
      p_end: 'إنهاء التصويت', p_endask: 'إغلاق التصويت وحفظ النتيجة؟ لن يستطيع أحد التصويت بعد ذلك.',
      p_lock: '🔒 إغلاق الاقتراحات', p_lockask: 'إغلاق الاقتراحات؟ لن يستطيع أحد إضافة عناصر جديدة بعد ذلك.',
      p_del: '🗑 حذف التصويت', p_delask: 'حذف هذا التصويت دون حفظ النتيجة؟',
      o_by: 'اقتراح: {0}', o_rmask: 'حذف هذا العنصر؟', no_votes: 'بدون أصوات',
      p_by: 'من {0}', p_votes: 'صوت', p_more: 'التفاصيل',
      st_low: 'قليل', st_mid: 'متوسط', st_hi: 'كثير',
      p_done: '{0} أشخاص قيّموا كل العناصر', p_left: 'لم تقيّم {0} عنصرًا بعد', p_all: '✔ قيّمت كل شيء؛ يمكنك التغيير حتى نهاية التصويت',
      newp: '🗳 تصويت جديد من {0}؛ افتح تبويب التصويت', tie: 'تعادل؛ صوّتوا مرة أخرى', won: '🏆 تم اختيار: {0}',
      done: '🏆 أُغلق التصويت؛ الترتيب جاهز', closed: '🔒 أُغلقت الاقتراحات؛ صوّتوا الآن فقط',
      lt_v: '🏁 نتيجة آخر تصويت للأفلام', lt_a: '🏁 نتيجة آخر تصويت للأغاني',
      rk_v: '🏆 الترتيب العام للأفلام', rk_a: '🏆 الترتيب العام للأغاني', rk_empty: 'لم يُسجَّل شيء بعد',
      rk_clear: '🗑 مسح', rk_ask: 'هل تريد مسح هذه القوائم نهائيًا؟', tab_hint: 'انظر تبويب التصويت'
    }
  };
  function lang() {
    var l = '';
    try { l = localStorage.getItem('sen-lang') || ''; } catch (e) {}
    l = String(l).replace(/"/g, '');
    if (!l) l = document.documentElement.lang || 'fa';
    return (l === 'en' || l === 'ar') ? l : 'fa';
  }
  var CL = lang();
  function T(k) {
    var d = I[CL] || I.fa, s = d[k];
    if (s == null) s = I.fa[k];
    if (s == null) return k;
    for (var i = 1; i < arguments.length; i++) s = s.replace('{' + (i - 1) + '}', arguments[i]);
    return s;
  }
  function nm(x) {
    var s = String(x);
    if (CL === 'en') return s;
    var b = CL === 'ar' ? 0x660 : 0x6F0;
    return s.replace(/\d/g, function (d) { return String.fromCharCode(b + (+d)); });
  }
  function dn(x) { var s = nm(x); return CL === 'en' ? s : s.replace('.', '٫'); }
  function E(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(s) { return document.querySelector(s); }
  function toast(m) { try { SEN.toast(m); } catch (e) {} }
  function rnd(n) {
    var s = '', c = 'abcdefghijklmnopqrstuvwxyz0123456789';
    for (var i = 0; i < n; i++) s += c.charAt(Math.floor(Math.random() * c.length));
    return s;
  }
  function mmss(s) {
    s = Math.max(0, Math.floor(s));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return nm((h ? h + ':' + p(m) : m) + ':' + p(x));
  }
  /* ───── وضعیت ───── */
  var P = {}, TZ = {}, RK = { v: [], a: [], lv: [], la: [] }, ME = '', OWN = '', DIS = {}, F = null, CUR = null, CURT = 0;
  function myLow() { return (ME || '').toLowerCase(); }
  function isAdmin() { return !!ME && !!OWN && ME.toLowerCase() === OWN.toLowerCase(); }
  function isRate(p) { return !!p && (p.kind === 'pv' || p.kind === 'pa'); }
  function canEnd(p) { return isAdmin() || (!isRate(p) && p.by === ME); }
  function findRate(kind) {
    var r = null;
    Object.keys(P).forEach(function (id) { if (!r && P[id].kind === kind) r = P[id]; });
    return r;
  }
  function pTitle(p) {
    return p.kind === 'pv' ? T('t_pv') : p.kind === 'pa' ? T('t_pa') : p.kind === 'resume' ? T('rs_title') : (p.title || '');
  }
  function tzIcon(z) { return z.t === 'link' ? '🔗' : z.t === 'img' ? '🖼' : z.t === 'aud' ? '🎧' : '🎞'; }
  function avg(p, k) {
    var r = (p.rates && p.rates[k]) || {}, v = Object.keys(r).map(function (n) { return r[n]; });
    if (!v.length) return null;
    var s = 0; v.forEach(function (x) { s += x; });
    return { a: s / v.length, n: v.length };
  }
  function doneCount(p) {
    var rs = p.rates || {}, names = {}, c = 0;
    Object.keys(rs).forEach(function (k) { Object.keys(rs[k]).forEach(function (n) { names[n] = 1; }); });
    Object.keys(names).forEach(function (n) {
      if (p.options.every(function (o) { return rs[o.k] && rs[o.k][n]; })) c++;
    });
    return c;
  }
  function leftFor(p, n) {
    var rs = p.rates || {}, c = 0;
    p.options.forEach(function (o) { if (!(rs[o.k] && rs[o.k][n])) c++; });
    return c;
  }
  /* ───── استایل ───── */
  function css() {
    if (document.getElementById('pvCss')) return;
    var st = document.createElement('style');
    st.id = 'pvCss';
    st.textContent = [
      '#pVote{padding:10px}',
      '.pvBar{display:flex;gap:6px;margin-bottom:10px}',
      '.pvTop{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:10px 6px;border-radius:12px;border:1px solid rgba(59,130,246,.5);background:rgba(59,130,246,.12);color:inherit;font:inherit;font-size:13px;cursor:pointer}',
      '.pvTop:hover{background:rgba(59,130,246,.24)}',
      '.pvBox{border:1px solid rgba(127,127,127,.28);background:rgba(127,127,127,.09);border-radius:14px;padding:10px;margin-bottom:10px}',
      '.pvT{font-weight:700;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:8px}',
      '.pvPh{font-size:11.5px;font-weight:600;padding:3px 9px;border-radius:99px;background:rgba(59,130,246,.2);border:1px solid rgba(59,130,246,.5);white-space:nowrap}',
      '.pvPh.v{background:rgba(80,200,120,.18);border-color:rgba(80,200,120,.5)}',
      '.pvIn{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid rgba(127,127,127,.35);background:rgba(127,127,127,.12);color:inherit;font:inherit;font-size:13px;margin-bottom:5px}',
      '.pvB{padding:7px 12px;border-radius:10px;border:1px solid rgba(127,127,127,.4);background:rgba(127,127,127,.15);color:inherit;font:inherit;font-size:12.5px;cursor:pointer;white-space:nowrap}',
      '.pvB:hover{background:rgba(127,127,127,.28)}',
      '.pvB.g{background:linear-gradient(135deg,#3b82f6,#9bd9ff);color:#04162f;border-color:transparent;font-weight:700}',
      '.pvRow{border-bottom:1px dashed rgba(127,127,127,.3);padding-bottom:8px;margin-bottom:8px}',
      '.pvTr{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
      '.pvTr .pvIn{flex:1;min-width:120px;margin:0}',
      '.pvW{font-size:12px;opacity:.85}',
      '.pvAct{display:flex;gap:8px;margin-top:8px}',
      '.pvO{position:relative;border:1px solid rgba(127,127,127,.28);border-radius:12px;margin-bottom:7px;overflow:hidden;background:rgba(127,127,127,.07)}',
      '.pvO.on{border-color:#3b82f6}',
      '.pvBF{position:absolute;top:0;bottom:0;inset-inline-start:0;background:rgba(59,130,246,.16);pointer-events:none;transition:width .3s}',
      '.pvV{position:relative;display:block;width:100%;text-align:start;background:none;border:0;color:inherit;font:inherit;padding:9px 11px 6px;box-sizing:border-box}',
      'button.pvV{cursor:pointer}',
      '.pvV b{display:block;font-size:14px;padding-inline-end:34px}',
      '.pvV small{display:block;opacity:.7;font-size:12px;margin-top:2px}',
      '.pvV small.pvBy{opacity:.55;font-size:11.5px}',
      '.pvN{position:absolute;top:8px;inset-inline-end:11px;font-size:12px;opacity:.85}',
      '.pvR{position:relative;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:2px 11px 9px;font-size:12px}',
      '.pvR .pvRm{margin-inline-start:auto;padding:4px 9px}',
      '.pvSt{display:inline-block}',
      '.pvSs{display:flex;gap:2px}',
      '.pvSs i{cursor:pointer;font-style:normal;font-size:23px;width:26px;text-align:center;line-height:1.1;opacity:.35}',
      '.pvSs i.on{opacity:1;color:#3b82f6}',
      '.pvSl{display:flex;justify-content:space-between;font-size:10.5px;opacity:.7;margin-top:1px;padding:0 2px}',
      '.pvAv{font-weight:600}',
      '.pvF{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:12px;opacity:.95;margin-top:6px}',
      '.pvF .pvBt{display:flex;gap:6px;flex-wrap:wrap}',
      '.pvMsg{font-size:12px;margin-top:6px;opacity:.9}',
      '.pvE{opacity:.6;font-size:12.5px;padding:4px 0}',
      '.pvK{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(127,127,127,.18)}',
      '.pvRk{min-width:26px;height:26px;line-height:26px;border-radius:50%;text-align:center;font-size:13px;background:rgba(127,127,127,.22);flex:none}',
      '.pvRk.r1{background:linear-gradient(135deg,#3b82f6,#9bd9ff);color:#04162f;font-weight:700}',
      '.pvRk.r2{background:linear-gradient(135deg,#aeb4bd,#e3e6ea);color:#14161a;font-weight:700}',
      '.pvRk.r3{background:linear-gradient(135deg,#b87333,#e0a672);color:#1a1005;font-weight:700}',
      '.pvKm{flex:1;min-width:0}',
      '.pvKm div{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.pvKm small{opacity:.65;font-size:11.5px}',
      '.pvKs{font-size:12px;white-space:nowrap;opacity:.95}',
      '#pollCard{position:fixed;z-index:2147483000;left:50%;bottom:14%;transform:translateX(-50%);width:min(380px,92vw);max-height:70vh;overflow:auto;box-sizing:border-box;background:rgba(18,19,28,.95);color:#f3f3f6;border:1px solid rgba(59,130,246,.55);border-radius:16px;padding:12px;box-shadow:0 12px 40px rgba(0,0,0,.55);backdrop-filter:blur(12px)}',
      '#pollCard .pcH{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;margin-bottom:8px}',
      '#pollCard .pcR{display:flex;gap:6px;margin-bottom:6px}',
      '#pollCard .pcO{flex:1;min-width:0;text-align:start;padding:9px 11px;border-radius:11px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:13.5px;cursor:pointer}',
      '#pollCard .pcO:hover{background:rgba(59,130,246,.25)}',
      '#pollCard .pcO small{display:block;opacity:.7;font-size:11.5px}',
      '#pollCard .pcT{padding:0 10px;border-radius:11px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:inherit;font-size:16px;cursor:pointer}',
      '#pollCard .pcX{background:none;border:0;color:inherit;font-size:16px;cursor:pointer;opacity:.8}',
      '.pvOv{position:fixed;inset:0;z-index:2147483100;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:16px}',
      '.pvOc{position:relative;max-width:min(560px,94vw);max-height:88vh;background:rgba(18,19,28,.97);color:#f3f3f6;border:1px solid rgba(59,130,246,.5);border-radius:16px;padding:34px 14px 14px;text-align:center}',
      '.pvX{position:absolute;top:6px;inset-inline-end:8px;background:none;border:0;color:#fff;font-size:18px;cursor:pointer}',
      '.pvM{max-width:100%;max-height:70vh;border-radius:10px}'
    ].join('');
    document.head.appendChild(st);
  }
  /* ───── جاگذاری (حالت تمام‌صفحه) ───── */
  function host() {
    var h = document.fullscreenElement || document.webkitFullscreenElement;
    return (h && h.tagName !== 'VIDEO' && h.appendChild) ? h : document.body;
  }
  function place(el) { var h = host(); if (el && el.parentNode !== h) h.appendChild(el); }
  var OV = null;
  function closeOv() {
    if (!OV) return;
    try { OV.querySelectorAll('audio,video').forEach(function (x) { x.pause(); }); } catch (e) {}
    try { OV.remove(); } catch (e) {}
    OV = null;
  }
  function openOv(inner) {
    closeOv();
    var d = document.createElement('div');
    d.className = 'pvOv';
    d.innerHTML = '<div class="pvOc"><button class="pvX" data-ov="x">✕</button><div class="pvBody">' + (inner || '') + '</div></div>';
    d.addEventListener('click', function (e) {
      var t = e.target;
      if (t === d || (t.getAttribute && t.getAttribute('data-ov') === 'x')) closeOv();
    });
    host().appendChild(d);
    OV = d;
    return d;
  }
  function onFs() {
    var c = document.getElementById('pollCard'); if (c) place(c);
    if (OV) place(OV);
  }
  document.addEventListener('fullscreenchange', onFs);
  document.addEventListener('webkitfullscreenchange', onFs);
  /* ───── نمایش تیزر ───── */
  function showTz(z) {
    if (!z) return;
    if (z.t === 'link') { window.open(z.url, '_blank', 'noopener'); return; }
    var v = TZ[z.key];
    if (!v || typeof v.d !== 'string' || v.d.indexOf('data:') !== 0) { toast(T('tz_wait')); return; }
    var o = openOv(''), body = o.querySelector('.pvBody'), el;
    if (v.t === 'img') el = document.createElement('img');
    else if (v.t === 'aud') { el = document.createElement('audio'); el.controls = true; el.autoplay = true; }
    else { el = document.createElement('video'); el.controls = true; el.autoplay = true; el.playsInline = true; }
    el.className = 'pvM';
    el.src = v.d;
    body.appendChild(el);
  }
  function tzOf(id, k) {
    var p = P[id]; if (!p) return null;
    for (var i = 0; i < p.options.length; i++) if (p.options[i].k === k) return p.options[i].tz || null;
    return null;
  }
  /* ───── ساخت تیزر در مرورگر (کمتر از ۶۰۰ کیلوبایت) ───── */
  function rd(blob) {
    return new Promise(function (ok, no) {
      var r = new FileReader();
      r.onload = function () { ok(r.result); };
      r.onerror = no;
      r.readAsDataURL(blob);
    });
  }
  function pick(accept) {
    return new Promise(function (ok) {
      var i = document.createElement('input');
      i.type = 'file'; i.accept = accept;
      i.onchange = function () { ok((i.files && i.files[0]) || null); };
      i.click();
    });
  }
  function mime(list) {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return '';
    for (var i = 0; i < list.length; i++) if (MediaRecorder.isTypeSupported(list[i])) return list[i];
    return '';
  }
  var AUDM = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4'];
  var VIDM = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  function chk(t) {
    return function (d) {
      if (typeof d !== 'string' || d.length > 570000) throw 'big';
      return { t: t, d: d };
    };
  }
  function mkImg(f) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(f), im = new Image();
      im.onload = function () {
        URL.revokeObjectURL(u);
        var w = im.naturalWidth, h = im.naturalHeight, out = null, mx = [600, 440, 320, 220];
        for (var i = 0; i < mx.length && !out; i++) {
          var s = Math.min(1, mx[i] / Math.max(w, h));
          var c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          for (var q = 0.8; q >= 0.35; q -= 0.15) {
            var d = c.toDataURL('image/jpeg', q);
            if (d.length <= 520000) { out = d; break; }
          }
        }
        if (out) ok({ t: 'img', d: out }); else no('big');
      };
      im.onerror = function () { no('x'); };
      im.src = u;
    });
  }
  function recBuf(buf, st, len, mt) {
    return new Promise(function (ok, no) {
      var AC = window.AudioContext || window.webkitAudioContext, ctx = new AC();
      try { if (ctx.resume) ctx.resume(); } catch (e) {}
      var dest = ctx.createMediaStreamDestination(), src = ctx.createBufferSource();
      src.buffer = buf; src.connect(dest);
      var rec, ch = [];
      try { rec = new MediaRecorder(dest.stream, { mimeType: mt, audioBitsPerSecond: 28000 }); } catch (e) { no('x'); return; }
      rec.ondataavailable = function (e) { if (e.data && e.data.size) ch.push(e.data); };
      rec.onstop = function () {
        try { ctx.close(); } catch (e) {}
        rd(new Blob(ch, { type: rec.mimeType || 'audio/webm' })).then(ok, no);
      };
      rec.start();
      src.start(0, st, len);
      setTimeout(function () { try { rec.stop(); } catch (e) {} try { src.stop(); } catch (e) {} }, len * 1000 + 250);
    });
  }
  function wavR(buf, st, len) {
    return new Promise(function (ok, no) {
      var OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      var oc = new OC(1, Math.floor(11025 * len), 11025), s = oc.createBufferSource();
      s.buffer = buf; s.connect(oc.destination); s.start(0, st, len);
      oc.oncomplete = function (e) { ok(e.renderedBuffer); };
      var pr = oc.startRendering();
      if (pr && pr.then) pr.then(ok, no);
    });
  }
  function toWav(ab) {
    var d = ab.getChannelData(0), n = d.length, o = new DataView(new ArrayBuffer(44 + n * 2));
    function w(p, s) { for (var i = 0; i < s.length; i++) o.setUint8(p + i, s.charCodeAt(i)); }
    w(0, 'RIFF'); o.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); o.setUint32(16, 16, true);
    o.setUint16(20, 1, true); o.setUint16(22, 1, true); o.setUint32(24, 11025, true); o.setUint32(28, 22050, true);
    o.setUint16(32, 2, true); o.setUint16(34, 16, true); w(36, 'data'); o.setUint32(40, n * 2, true);
    for (var i = 0; i < n; i++) { var x = Math.max(-1, Math.min(1, d[i])); o.setInt16(44 + i * 2, x < 0 ? x * 32768 : x * 32767, true); }
    return new Blob([o], { type: 'audio/wav' });
  }
  function encAudio(buf) {
    var du = buf.duration, st = du > 60 ? Math.min(45, du * 0.3) : 0, len = Math.min(20, du - st);
    if (!(len > 0)) return Promise.reject('x');
    var mt = mime(AUDM);
    if (!mt) {
      len = Math.min(len, 14);
      return wavR(buf, st, len).then(function (ab) { return rd(toWav(ab)); }).then(chk('aud'));
    }
    return recBuf(buf, st, len, mt).then(chk('aud'));
  }
  function mkAud(f) {
    return f.arrayBuffer().then(function (ab) {
      var AC = window.AudioContext || window.webkitAudioContext, ctx = new AC();
      return new Promise(function (ok, no) { ctx.decodeAudioData(ab, ok, no); }).then(function (buf) {
        try { ctx.close(); } catch (e) {}
        return encAudio(buf);
      });
    });
  }
  function mkMic() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) return Promise.reject('x');
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      return new Promise(function (ok, no) {
        var mt = mime(AUDM), rec, ch = [], done = false, tm = 0;
        try { rec = new MediaRecorder(stream, mt ? { mimeType: mt, audioBitsPerSecond: 28000 } : { audioBitsPerSecond: 28000 }); } catch (e) { stream.getTracks().forEach(function (t) { t.stop(); }); no('x'); return; }
        var ov = openOv('<div style="margin:6px 0 12px">' + E(T('rec_on')) + '</div><button class="pvB g" data-ov="stop">' + E(T('rec_stop')) + '</button>');
        function stop() { if (done) return; done = true; clearTimeout(tm); try { rec.stop(); } catch (e) {} }
        ov.addEventListener('click', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-ov') === 'stop') stop(); });
        rec.ondataavailable = function (e) { if (e.data && e.data.size) ch.push(e.data); };
        rec.onstop = function () {
          stream.getTracks().forEach(function (t) { t.stop(); });
          closeOv();
          rd(new Blob(ch, { type: rec.mimeType || 'audio/webm' })).then(chk('aud')).then(ok, no);
        };
        rec.start();
        tm = setTimeout(stop, 20000);
      });
    });
  }
  function mkVid(f) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(f), v = document.createElement('video');
      v.src = u; v.playsInline = true; v.preload = 'auto'; v.volume = 0.05;
      v.onerror = function () { URL.revokeObjectURL(u); no('x'); };
      v.onloadedmetadata = function () {
        var w = v.videoWidth, h = v.videoHeight;
        if (!w || !h || !window.MediaRecorder) { URL.revokeObjectURL(u); no('x'); return; }
        var s = Math.min(1, 320 / w), c = document.createElement('canvas');
        c.width = Math.max(2, Math.round(w * s) & ~1); c.height = Math.max(2, Math.round(h * s) & ~1);
        var g = c.getContext('2d'), cs = c.captureStream ? c.captureStream(12) : null;
        if (!cs) { URL.revokeObjectURL(u); no('x'); return; }
        try {
          var ms = v.captureStream ? v.captureStream() : (v.mozCaptureStream ? v.mozCaptureStream() : null);
          var at = ms && ms.getAudioTracks()[0];
          if (at) cs.addTrack(at);
        } catch (e) {}
        var mt = mime(VIDM), rec, ch = [];
        try { rec = new MediaRecorder(cs, mt ? { mimeType: mt, videoBitsPerSecond: 140000, audioBitsPerSecond: 24000 } : { videoBitsPerSecond: 140000 }); } catch (e) { URL.revokeObjectURL(u); no('x'); return; }
        rec.ondataavailable = function (e) { if (e.data && e.data.size) ch.push(e.data); };
        var du = v.duration || 0, st = du > 40 ? Math.min(60, du * 0.2) : 0, len = Math.min(10, du ? du - st : 10), iv = 0;
        rec.onstop = function () {
          clearInterval(iv);
          try { v.pause(); } catch (e) {}
          URL.revokeObjectURL(u);
          rd(new Blob(ch, { type: rec.mimeType || 'video/webm' })).then(chk('vid')).then(ok, no);
        };
        v.onseeked = function () {
          v.onseeked = null;
          rec.start();
          var pl = v.play();
          if (pl && pl.catch) pl.catch(function () {});
          iv = setInterval(function () { try { g.drawImage(v, 0, 0, c.width, c.height); } catch (e) {} }, 80);
          setTimeout(function () { try { rec.stop(); } catch (e) {} }, len * 1000 + 200);
        };
        if (st > 0) v.currentTime = st; else v.onseeked && v.onseeked();
      };
    });
  }
  /* ───── فرم: شروع رأی‌گیری یا معرفی مورد تازه ───── */
  function nr() { return { name: '', desc: '', lnk: '', tz: null, menu: 0, lk: 0, busy: 0 }; }
  function openForm(kind) {
    kind = kind === 'pa' ? 'pa' : 'pv';
    var p = findRate(kind);
    if (p && p.phase !== 'add') { toast(T('add_closed')); return; }
    F = { kind: kind, pid: p ? p.id : '', rows: [nr()] };
    renderForm();
    var x = $('#pvForm .pvIn'); if (x) x.focus();
  }
  function renderForm() {
    var b = $('#pvForm'); if (!b) return;
    if (!F) { b.innerHTML = ''; return; }
    var pa = F.kind === 'pa';
    var ttl = F.pid ? (pa ? 'add_pa' : 'add_pv') : (pa ? 't_pa' : 't_pv');
    var h = ['<div class="pvBox"><div class="pvT"><span>', E(T(ttl)), '</span></div>'];
    F.rows.forEach(function (r, i) {
      h.push('<div class="pvRow"><input class="pvIn" data-f="name" data-i="', i, '" maxlength="100" placeholder="', E(T(pa ? 'ph_pa' : 'ph_pv')), '" value="', E(r.name), '">');
      h.push('<input class="pvIn" data-f="desc" data-i="', i, '" maxlength="200" placeholder="', E(T('ph_desc')), '" value="', E(r.desc), '">');
      h.push('<div class="pvTr">');
      if (r.busy) h.push('<span class="pvW">', E(T('tz_busy')), '</span>');
      else if (r.lk) h.push('<input class="pvIn" data-f="lnk" data-i="', i, '" placeholder="', E(T('tz_ph')), '" value="', E(r.lnk), '"><button class="pvB" data-a="tzl" data-i="', i, '">✓</button>');
      else if (r.tz) h.push('<span class="pvW">', tzIcon(r.tz), ' ', E(T('tz_has')), '</span><button class="pvB" data-a="tzr" data-i="', i, '">', E(T('tz_rm')), '</button>');
      else if (r.menu) {
        ['link', 'img', 'aud', 'rec', 'vid'].forEach(function (t) {
          h.push('<button class="pvB" data-a="tzs" data-i="', i, '" data-t="', t, '">', E(T('tz_' + t)), '</button>');
        });
      } else h.push('<button class="pvB" data-a="tzm" data-i="', i, '">', E(T('tz')), '</button>');
      if (F.rows.length > 1) h.push('<button class="pvB" data-a="del" data-i="', i, '">✕</button>');
      h.push('</div></div>');
    });
    if (F.rows.length < 10) h.push('<button class="pvB" data-a="add">', E(T('f_add')), '</button>');
    h.push('<div class="pvAct"><button class="pvB g" data-a="go">', E(T(F.pid ? 'f_go2' : 'f_go')), '</button><button class="pvB" data-a="cancel">', E(T('f_cancel')), '</button></div></div>');
    b.innerHTML = h.join('');
  }
  function makeTz(i, t) {
    var r = F && F.rows[i]; if (!r) return;
    r.menu = 0;
    if (t === 'link') { r.lk = 1; renderForm(); return; }
    var job;
    if (t === 'rec') job = Promise.resolve().then(mkMic).then(function (z) { return z; });
    else {
      job = pick(t === 'img' ? 'image/*' : t === 'aud' ? 'audio/*' : 'video/*').then(function (f) {
        if (!f) return null;
        r.busy = 1; renderForm();
        return t === 'img' ? mkImg(f) : t === 'aud' ? mkAud(f) : mkVid(f);
      });
    }
    job.then(function (z) { r.busy = 0; if (z) r.tz = z; renderForm(); })
      .catch(function (er) { r.busy = 0; toast(er === 'big' ? T('tz_big') : T('tz_fail')); renderForm(); });
  }
  function startForm() {
    if (!F) return;
    var rows = F.rows.filter(function (r) { return r.name.trim().length > 0; });
    if (rows.length < 1) { toast(T('f_min')); return; }
    if (rows.some(function (r) { return r.busy; })) { toast(T('f_busy')); return; }
    var nf = rows.filter(function (r) { return r.tz && r.tz.t !== 'link'; }).length;
    if (nf > 6) { toast(T('tz_max')); return; }
    var opts = rows.map(function (r, i) {
      var o = { k: 'o' + rnd(8) + i, label: r.name.trim().slice(0, 100), desc: r.desc.trim().slice(0, 200) };
      if (r.tz) {
        if (r.tz.t === 'link') o.tz = { t: 'link', url: r.tz.url };
        else {
          var key = 'tz_' + rnd(10);
          SEN.send({ t: 'set', key: key, value: { t: r.tz.t, d: r.tz.d } });
          o.tz = { t: r.tz.t, key: key };
        }
      }
      return o;
    });
    if (F.pid) SEN.send({ t: 'poll-add', id: F.pid, options: opts });
    else SEN.send({ t: 'poll-start', poll: { kind: F.kind, title: T(F.kind === 'pa' ? 't_pa' : 't_pv'), options: opts } });
    F = null; renderForm();
  }
  /* ───── نمایش رأی‌گیری‌ها ───── */
  function rateHtml(p) {
    var me = myLow(), add = p.phase === 'add', pa = p.kind === 'pa';
    var h = ['<div class="pvBox"><div class="pvT"><span>', E(pTitle(p)), '</span><span class="pvPh', add ? '' : ' v', '">', E(T(add ? 'ph_add' : 'ph_vote')), '</span></div>'];
    if (add) h.push('<div class="pvMsg" style="margin:0 0 8px">', E(T('ph_addh')), '</div>');
    p.options.forEach(function (o) {
      var av = avg(p, o.k), my = ((p.rates && p.rates[o.k]) || {})[me] || 0;
      var at = ' data-id="' + p.id + '" data-k="' + E(o.k) + '"';
      var canRm = isAdmin() || (add && o.by && o.by === ME);
      h.push('<div class="pvO"><div class="pvV"><b>', E(o.label), '</b>', o.desc ? '<small>' + E(o.desc) + '</small>' : '', o.by ? '<small class="pvBy">' + E(T('o_by', o.by)) + '</small>' : '', '</div>');
      h.push('<div class="pvR"><div class="pvSt"><div class="pvSs">');
      for (var s = 1; s <= 5; s++) h.push('<i data-a="star"', at, ' data-s="', s, '" class="', s <= my ? 'on' : '', '">★</i>');
      h.push('</div><div class="pvSl"><span>', E(T('st_low')), '</span><span>', E(T('st_mid')), '</span><span>', E(T('st_hi')), '</span></div></div>');
      if (av) h.push('<span class="pvAv">★ ', dn(av.a.toFixed(1)), ' (', nm(av.n), ')</span>');
      if (o.tz) h.push('<button class="pvB" data-a="tz"', at, '>', tzIcon(o.tz), '</button>');
      if (canRm) h.push('<button class="pvB pvRm" data-a="orm"', at, '>✕</button>');
      h.push('</div></div>');
    });
    var left = leftFor(p, me);
    h.push('<div class="pvMsg">', left ? E(T('p_left', nm(left))) : E(T('p_all')), '</div>');
    h.push('<div class="pvF"><span>', E(T('p_by', p.by)), ' · ', E(T('p_done', nm(doneCount(p)))), '</span><span class="pvBt">');
    if (add) h.push('<button class="pvB" data-a="addto" data-kind="', p.kind, '">', E(T(pa ? 'add_pa' : 'add_pv')), '</button>');
    if (isAdmin()) {
      if (add) h.push('<button class="pvB" data-a="lock" data-id="', p.id, '">', E(T('p_lock')), '</button>');
      h.push('<button class="pvB g" data-a="end" data-id="', p.id, '">', E(T('p_end')), '</button>');
      h.push('<button class="pvB" data-a="pdel" data-id="', p.id, '">', E(T('p_del')), '</button>');
    }
    h.push('</span></div></div>');
    return h.join('');
  }
  function voteHtml(p) {
    var votes = p.votes || {}, tot = Object.keys(votes).length, mine = votes[myLow()];
    var h = ['<div class="pvBox"><div class="pvT"><span>', E(pTitle(p)), '</span></div>'];
    p.options.forEach(function (o) {
      var c = 0; for (var n in votes) if (votes[n] === o.k) c++;
      var pc = tot ? Math.round(c * 100 / tot) : 0;
      var at = ' data-id="' + p.id + '" data-k="' + E(o.k) + '"';
      h.push('<div class="pvO', mine === o.k ? ' on' : '', '"><i class="pvBF" style="width:', pc, '%"></i>');
      h.push('<button class="pvV" data-a="vote"', at, '><b>', E(o.label), '</b>', o.desc ? '<small>' + E(o.desc) + '</small>' : '', '<span class="pvN">', nm(c), '</span></button>');
      if (o.tz) h.push('<div class="pvR"><button class="pvB" data-a="tz"', at, '>', tzIcon(o.tz), '</button></div>');
      h.push('</div>');
    });
    h.push('<div class="pvF"><span>', E(T('p_by', p.by)), ' · ', nm(tot), ' ', E(T('p_votes')), '</span>');
    if (canEnd(p)) h.push('<span class="pvBt"><button class="pvB" data-a="end" data-id="', p.id, '">', E(T('p_end')), '</button></span>');
    h.push('</div></div>');
    return h.join('');
  }
  function renderPolls() {
    var b = $('#pvPolls'); if (!b) return;
    b.innerHTML = Object.keys(P).map(function (id) { return isRate(P[id]) ? rateHtml(P[id]) : voteHtml(P[id]); }).join('');
  }
  function cmp(a, b) {
    var av = function (x) { return x.c ? x.s / x.c : 0; };
    return av(b) - av(a) || (b.c || 0) - (a.c || 0) || (b.ts || 0) - (a.ts || 0);
  }
  function rkCls(i) { return i < 3 ? ' r' + (i + 1) : ''; }
  function lastHtml(w) {
    var l = RK[w === 'v' ? 'lv' : 'la'];
    if (!l.length) return '';
    var h = ['<div class="pvBox"><div class="pvT"><span>', E(T(w === 'v' ? 'lt_v' : 'lt_a')), '</span></div>'];
    l.forEach(function (e, i) {
      var meta = [];
      if (e.d) meta.push(e.d);
      if (e.u) meta.push(T('o_by', e.u));
      h.push('<div class="pvK"><b class="pvRk', rkCls(i), '">', nm(i + 1), '</b><div class="pvKm"><div>', E(e.n), '</div>', meta.length ? '<small>' + E(meta.join(' · ')) + '</small>' : '', '</div>');
      if (e.c) h.push('<span class="pvKs">★ ', dn(Number(e.a || 0).toFixed(1)), ' (', nm(e.c || 0), ')</span>');
      else h.push('<span class="pvKs" style="opacity:.6">', E(T('no_votes')), '</span>');
      if (e.z) h.push('<button class="pvB" data-a="rz" data-u="', E(e.z), '">🔗</button>');
      h.push('</div>');
    });
    h.push('</div>');
    return h.join('');
  }
  function rankHtml(w) {
    var all = RK[w], l = all.slice().sort(cmp).slice(0, 30);
    var h = ['<div class="pvBox"><div class="pvT"><span>', E(T(w === 'v' ? 'rk_v' : 'rk_a')), '</span>'];
    if (isAdmin() && (all.length || RK[w === 'v' ? 'lv' : 'la'].length)) h.push('<button class="pvB" data-a="rclr" data-w="', w, '">', E(T('rk_clear')), '</button>');
    h.push('</div>');
    if (!l.length) h.push('<div class="pvE">', E(T('rk_empty')), '</div>');
    l.forEach(function (e, i) {
      h.push('<div class="pvK"><b class="pvRk', rkCls(i), '">', nm(i + 1), '</b><div class="pvKm"><div>', E(e.n), '</div>', e.d ? '<small>' + E(e.d) + '</small>' : '', '</div>');
      h.push('<span class="pvKs">', e.c ? '★ ' + dn((e.s / e.c).toFixed(1)) + ' (' + nm(e.c) + ')' : '', '</span>');
      if (e.z) h.push('<button class="pvB" data-a="rz" data-u="', E(e.z), '">🔗</button>');
      if (isAdmin()) h.push('<button class="pvB" data-a="rdel" data-w="', w, '" data-n="', E(e.n), '">✕</button>');
      h.push('</div>');
    });
    h.push('</div>');
    return h.join('');
  }
  function renderRanks() {
    var b = $('#pvRanks'); if (!b) return;
    b.innerHTML = lastHtml('v') + rankHtml('v') + lastHtml('a') + rankHtml('a');
  }
  /* ───── کارت شناور (فقط رأی‌گیری‌های بله/خیر؛ نه ستاره‌ای) ───── */
  function cardHtml(p) {
    var h = ['<div class="pcH"><span>', E(pTitle(p)), '</span><button class="pcX" data-a="dis" data-id="', p.id, '">✕</button></div>'];
    p.options.forEach(function (o) {
      var at = ' data-id="' + p.id + '" data-k="' + E(o.k) + '"';
      h.push('<div class="pcR"><button class="pcO" data-a="vote"', at, '>', E(o.label), o.desc ? '<small>' + E(o.desc) + '</small>' : '', '</button>');
      if (o.tz) h.push('<button class="pcT" data-a="tz"', at, '>', tzIcon(o.tz), '</button>');
      h.push('</div>');
    });
    return h.join('');
  }
  function renderCard() {
    var pk = null;
    Object.keys(P).forEach(function (id) {
      var p = P[id];
      if (!pk && !isRate(p) && !DIS[id] && !(p.votes && p.votes[myLow()])) pk = p;
    });
    var el = document.getElementById('pollCard');
    if (!pk) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'pollCard'; el.addEventListener('click', act); }
    el.innerHTML = cardHtml(pk);
    place(el);
  }
  function topLabel(kind) {
    var p = findRate(kind);
    if (p && p.phase === 'add') return T(kind === 'pa' ? 'add_pa' : 'add_pv');
    return T(kind === 'pa' ? 't_pa' : 't_pv');
  }
  function updTop() {
    var a = $('#pvB1'), b = $('#pvB2');
    if (a) a.textContent = topLabel('pv');
    if (b) b.textContent = topLabel('pa');
  }
  function renderLive() {
    if (F && F.pid && (!P[F.pid] || P[F.pid].phase !== 'add')) { F = null; renderForm(); }
    updTop(); renderPolls(); renderRanks(); renderCard();
  }
  function renderAll() {
    renderForm(); renderLive();
  }
  /* ───── رویدادها ───── */
  function act(e) {
    var t = e.target.closest ? e.target.closest('[data-a]') : null;
    if (!t) return;
    var a = t.getAttribute('data-a'), id = t.getAttribute('data-id'), k = t.getAttribute('data-k'), i = +t.getAttribute('data-i');
    switch (a) {
      case 'new': openForm(t.getAttribute('data-kind')); break;
      case 'addto': openForm(t.getAttribute('data-kind')); break;
      case 'add': if (F && F.rows.length < 10) { F.rows.push(nr()); renderForm(); } break;
      case 'del': if (F && F.rows.length > 1) { F.rows.splice(i, 1); renderForm(); } break;
      case 'tzm': if (F && F.rows[i]) { F.rows[i].menu = 1; renderForm(); } break;
      case 'tzs': makeTz(i, t.getAttribute('data-t')); break;
      case 'tzr': if (F && F.rows[i]) { F.rows[i].tz = null; renderForm(); } break;
      case 'tzl': {
        var r = F && F.rows[i]; if (!r) break;
        var u = String(r.lnk || '').trim();
        if (!/^https?:\/\//i.test(u) || u.length > 500) { toast(T('tz_badlink')); break; }
        r.tz = { t: 'link', url: u }; r.lk = 0; renderForm();
        break;
      }
      case 'go': startForm(); break;
      case 'cancel': F = null; renderForm(); break;
      case 'vote': SEN.send({ t: 'vote', id: id, k: k }); break;
      case 'star': {
        var s = +t.getAttribute('data-s'), p = P[id];
        var my = p && p.rates && p.rates[k] ? p.rates[k][myLow()] : 0;
        SEN.send({ t: 'rate', id: id, k: k, v: my === s ? 0 : s });
        break;
      }
      case 'tz': showTz(tzOf(id, k)); break;
      case 'lock': if (isAdmin() && window.confirm(T('p_lockask'))) SEN.send({ t: 'poll-lock', id: id }); break;
      case 'orm': if (window.confirm(T('o_rmask'))) SEN.send({ t: 'poll-rm', id: id, k: k }); break;
      case 'end': {
        if (isRate(P[id]) && !window.confirm(T('p_endask'))) break;
        SEN.send({ t: 'poll-end', id: id });
        break;
      }
      case 'pdel': if (isAdmin() && window.confirm(T('p_delask'))) SEN.send({ t: 'poll-del', id: id }); break;
      case 'dis': DIS[id] = 1; renderCard(); break;
      case 'rz': window.open(t.getAttribute('data-u'), '_blank', 'noopener'); break;
      case 'rclr': {
        if (!isAdmin()) break;
        if (window.confirm(T('rk_ask'))) {
          var wv = t.getAttribute('data-w') === 'a';
          SEN.send({ t: 'set', key: wv ? 'rank_a' : 'rank_v', value: null });
          SEN.send({ t: 'set', key: wv ? 'rank_la' : 'rank_lv', value: null });
        }
        break;
      }
      case 'rdel': {
        if (!isAdmin()) break;
        var w = t.getAttribute('data-w'), n = t.getAttribute('data-n');
        var l = RK[w].filter(function (x) { return x.n !== n; });
        SEN.send({ t: 'set', key: w === 'a' ? 'rank_a' : 'rank_v', value: l.length ? { l: l } : null });
        break;
      }
    }
  }
  function onIn(e) {
    var t = e.target, f = t.getAttribute && t.getAttribute('data-f');
    if (!f || !F) return;
    var r = F.rows[+t.getAttribute('data-i')];
    if (r) r[f] = t.value;
  }
  function build() {
    var p = document.getElementById('pVote');
    if (!p) return false;
    if (p.getAttribute('data-pv')) return true;
    css();
    p.setAttribute('data-pv', '1');
    p.innerHTML = '<div class="pvBar"><button class="pvTop" id="pvB1" data-a="new" data-kind="pv"></button><button class="pvTop" id="pvB2" data-a="new" data-kind="pa"></button></div><div id="pvForm"></div><div id="pvPolls"></div><div id="pvRanks"></div>';
    p.addEventListener('click', act);
    p.addEventListener('input', onIn);
    renderAll();
    return true;
  }
  SEN.on('ws:init', function (m) {
    if (m.you) ME = m.you.name || '';
    if (m.room) OWN = m.room.owner || '';
    P = {}; TZ = {}; RK = { v: [], a: [], lv: [], la: [] }; DIS = {}; F = null;
    (m.polls || []).forEach(function (p) { P[p.id] = p; });
    CUR = m.media || null; CURT = Date.now();
    build(); renderAll();
  });
  SEN.on('ws:room', function (m) { OWN = m.owner || ''; renderLive(); });
  SEN.on('ws:poll', function (m) {
    if (!m || !m.poll) return;
    var old = P[m.poll.id];
    P[m.poll.id] = m.poll;
    if (m.isNew) {
      delete DIS[m.poll.id];
      if (m.poll.by !== ME && m.poll.kind !== 'resume') toast(T('newp', m.poll.by));
    } else if (old && old.phase === 'add' && m.poll.phase === 'vote') {
      toast(T('closed'));
    }
    renderLive();
  });
  SEN.on('ws:poll-tie', function (m) {
    if (m && m.poll) { P[m.poll.id] = m.poll; delete DIS[m.poll.id]; }
    toast(T('tie'));
    renderLive();
  });
  SEN.on('ws:poll-end', function (m) {
    delete P[m.id];
    if (m.k === 'rank') toast(T('done'));
    else if (m.k != null && m.label) toast(T('won', m.label));
    renderLive();
  });
  SEN.on('ws:set', function (m) {
    var key = String(m.key || '');
    if (key.indexOf('tz_') === 0) {
      if (m.value && typeof m.value === 'object') TZ[key] = m.value; else delete TZ[key];
    } else if (key === 'rank_v' || key === 'rank_a' || key === 'rank_lv' || key === 'rank_la') {
      var w = key.slice(5);
      RK[w] = m.value && Array.isArray(m.value.l) ? m.value.l : [];
      renderRanks();
    }
  });
  /* ───── ادامهٔ فیلم از جای قبلی ───── */
  var RS = {};
  try { RS = JSON.parse(localStorage.getItem('sen-resume') || '{}') || {}; } catch (e) { RS = {}; }
  function rkey(m) { return m.mode === 'url' ? String(m.url || '') : (m.name || '') + '|' + (m.size || 0); }
  function saveRS() {
    var ks = Object.keys(RS);
    if (ks.length > 150) {
      ks.sort(function (a, b) { return ((RS[a] && RS[a].t) || 0) - ((RS[b] && RS[b].t) || 0); });
      for (var i = 0; i < ks.length - 150; i++) delete RS[ks[i]];
    }
    try { localStorage.setItem('sen-resume', JSON.stringify(RS)); } catch (e) {}
  }
  function tick() {
    var pl = SEN.player, m = CUR;
    if (!pl || !pl.video || !m || m.mode === 'live' || m.type === 'audio') return;
    if (Date.now() - CURT < 6000) return;
    var v = pl.video;
    if (v.paused || !(v.currentTime > 0)) return;
    var cur = v.currentTime, du = isFinite(v.duration) ? v.duration : (m.dur || 0), k = rkey(m);
    if (!k) return;
    if (du && cur > du - 20) delete RS[k];
    else RS[k] = { p: Math.floor(cur), d: Math.floor(du || 0), t: Date.now() };
    saveRS();
  }
  setInterval(tick, 5000);
  SEN.on('ws:media', function (m) {
    var md = m && m.media;
    CUR = md || null; CURT = Date.now();
    if (!md || md.mode === 'live' || md.type === 'audio') return;
    var by = md.by || m.by;
    if (!ME || by !== ME) return;
    var r = RS[rkey(md)];
    if (!r || typeof r.p !== 'number' || r.p <= 20) return;
    var d = r.d || md.dur || 0;
    if (d && r.p > d - 20) return;
    SEN.send({
      t: 'poll-start',
      poll: {
        kind: 'resume', title: T('rs_title'), options: [
          { k: 'start', label: T('rs_start'), desc: '', act: { type: 'seek', pos: 0 } },
          { k: 'resume', label: T('rs_resume', mmss(r.p)), desc: '', act: { type: 'seek', pos: r.p } }
        ]
      }
    });
  });
  /* برای بخش‌های دیگر (مثل «پلی‌لیست امشب») */
  SEN.startPoll = function (kind, title, options) {
    SEN.send({ t: 'poll-start', poll: { kind: kind, title: title, options: options } });
  };
  /* تغییر زبان و ساخت پنل */
  setInterval(function () {
    var l = lang();
    if (l !== CL) { CL = l; renderAll(); }
    if (!document.getElementById('pVote') || !document.getElementById('pVote').getAttribute('data-pv')) build();
  }, 1500);
  build();
})();
