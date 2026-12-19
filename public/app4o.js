(function () {
  'use strict';
  var h = location.hostname;
  if (h !== '127.0.0.1' && h !== 'localhost') return;
  if (window.__senPhone) return;
  window.__senPhone = 1;
  var L = 'fa';
  try { L = localStorage.getItem('sen-lang') || 'fa'; } catch (e) {}
  var TX = {
    fa: {
      pill: '📶 شبکهٔ گوشی', title: 'شبکهٔ محلیِ این گوشی روشن است',
      tell: 'به دوستانت بگو در مرورگرشان یکی از این آدرس‌ها را باز کنند (باید به همان وای‌فای یا هات‌اسپات وصل باشند):',
      copy: 'کپی', copied: 'کپی شد ✓',
      none: 'آدرس خودکار پیدا نشد. از تنظیمات وای‌فای گوشی، «آدرس IP» را بخوان و بنویس: http://آدرس:',
      keep: 'تا وقتی دوستان تماشا می‌کنند، این برنامه باز بماند. صفحه هم خودکار روشن نگه داشته می‌شود.',
      close: 'بستن', err: 'سرور گوشی راه نیفتاد: '
    },
    en: {
      pill: '📶 Phone network', title: 'This phone\'s local network is ON',
      tell: 'Ask friends to open one of these addresses in their browser (same WiFi or hotspot):',
      copy: 'Copy', copied: 'Copied ✓',
      none: 'No address found automatically. Read the IP address from WiFi settings and type: http://ADDRESS:',
      keep: 'Keep this app open while friends watch. The screen is kept awake automatically.',
      close: 'Close', err: 'Phone server did not start: '
    },
    ar: {
      pill: '📶 شبكة الهاتف', title: 'الشبكة المحلية لهذا الهاتف تعمل',
      tell: 'اطلب من أصدقائك فتح أحد هذه العناوين في المتصفح (نفس الواي فاي أو الهوتسبوت):',
      copy: 'نسخ', copied: 'تم النسخ ✓',
      none: 'لم يتم العثور على عنوان تلقائيًا. اقرأ عنوان IP من إعدادات الواي فاي واكتب: http://العنوان:',
      keep: 'أبقِ التطبيق مفتوحًا أثناء المشاهدة. الشاشة تبقى مضاءة تلقائيًا.',
      close: 'إغلاق', err: 'لم يعمل خادم الهاتف: '
    }
  };
  var T = TX[L] || TX.fa;
  var rtl = L !== 'en';
  var info = null, open = false;

  var pill = document.createElement('button');
  pill.type = 'button';
  pill.style.cssText = 'position:fixed;bottom:10px;' + (rtl ? 'right' : 'left') + ':10px;z-index:9000;' +
    'padding:6px 12px;border-radius:999px;border:1px solid rgba(59,130,246,.55);background:rgba(12,14,22,.9);' +
    'color:#d8ecff;font:600 12px Vazirmatn,sans-serif;cursor:pointer;white-space:nowrap;opacity:.9;direction:ltr';
  var card = document.createElement('div');
  card.style.cssText = 'position:fixed;bottom:48px;' + (rtl ? 'right' : 'left') + ':10px;z-index:9001;display:none;' +
    'width:min(92vw,340px);padding:14px;border-radius:16px;border:1px solid rgba(59,130,246,.45);' +
    'background:rgba(12,14,22,.96);color:#fff;font:13px/1.8 Vazirmatn,sans-serif;direction:' + (rtl ? 'rtl' : 'ltr') +
    ';box-shadow:0 10px 40px rgba(0,0,0,.5)';
  document.body.appendChild(card);
  document.body.appendChild(pill);

  function cp(t, b) {
    function ok() { b.textContent = T.copied; setTimeout(function () { b.textContent = T.copy; }, 1500); }
    function fb() {
      var x = document.createElement('textarea');
      x.value = t; document.body.appendChild(x); x.select();
      try { document.execCommand('copy'); } catch (e) {}
      x.remove(); ok();
    }
    try { navigator.clipboard.writeText(t).then(ok, fb); } catch (e) { fb(); }
  }

  function draw() {
    var a = (info && info.addrs) || [];
    pill.textContent = a.length ? '📶 ' + a[0].replace('http://', '') : T.pill;
    if (!open) { card.style.display = 'none'; return; }
    card.style.display = 'block';
    card.innerHTML = '';
    var t = document.createElement('div');
    t.style.cssText = 'font-weight:700;color:#d8ecff;margin-bottom:6px';
    t.textContent = T.title;
    card.appendChild(t);
    if (info && info.ok === 0) {
      var e = document.createElement('div');
      e.textContent = T.err + (info.err || '');
      card.appendChild(e);
    } else if (a.length) {
      var p = document.createElement('div');
      p.textContent = T.tell;
      card.appendChild(p);
      a.forEach(function (ad) {
        var r = document.createElement('div');
        r.style.cssText = 'display:flex;gap:8px;align-items:center;justify-content:space-between;margin:6px 0;' +
          'padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.07);direction:ltr';
        var s = document.createElement('span');
        s.style.cssText = 'font-weight:700;word-break:break-all';
        s.textContent = ad;
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = T.copy;
        b.style.cssText = 'border:0;border-radius:8px;padding:4px 10px;background:#3b82f6;color:#111;font:600 12px Vazirmatn,sans-serif;cursor:pointer';
        b.onclick = function () { cp(ad, b); };
        r.appendChild(s); r.appendChild(b);
        card.appendChild(r);
      });
    } else {
      var n = document.createElement('div');
      n.textContent = T.none + ((info && info.port) || 8787);
      card.appendChild(n);
    }
    var k = document.createElement('div');
    k.style.cssText = 'margin-top:8px;opacity:.75;font-size:12px';
    k.textContent = T.keep;
    card.appendChild(k);
    var c = document.createElement('button');
    c.type = 'button'; c.textContent = T.close;
    c.style.cssText = 'margin-top:8px;border:1px solid rgba(255,255,255,.25);border-radius:8px;padding:4px 14px;background:transparent;color:#fff;font:12px Vazirmatn,sans-serif;cursor:pointer';
    c.onclick = function () { open = false; draw(); };
    card.appendChild(c);
  }

  pill.onclick = function () { open = !open; draw(); };

  function load() {
    fetch('/_info.json?_=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) { info = j; draw(); })
      .catch(function () {});
  }
  load();
  setInterval(load, 10000);

  /* صفحه خاموش نشود تا سرور زنده بماند */
  var wl = null;
  function wake() {
    try { navigator.wakeLock.request('screen').then(function (x) { wl = x; }, function () {}); } catch (e) {}
  }
  if (navigator.wakeLock) {
    wake();
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') wake(); });
  }
})();
