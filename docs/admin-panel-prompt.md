# 🎯 پرامپت کلون «مو به مو» پنل ادمین ESMAIRO Hub (نسخهٔ نهایی، مطابق پیاده‌سازی)

> **مصرف:** این کل فایل را به هوش مصنوعی برنامهٔ دیگرت بده (بدون دیدن هیچ تصویر یا کدی).
> خروجی مورد انتظار: پنلی که **ظاهرش مو به مو** مثل پنل ادمین ESMAIRO Hub است — همان رنگ‌ها، همان فاصله‌ها،
> همان کلاس‌ها، همان چیدمان، همان ریسپانسیو و همان RTL.

---

## 🔵 بخش ۱ — مأموریت و قواعد طلایی

تو یک مهندس Front-end هستی. مأموریت: **بازسازی دقیق (کلون بصری) یک پنل ادمین** با مشخصات کامل زیر،
برای استفاده در پروژهٔ دیگر. **هیچ تصویر یا فایلی نمی‌بینی — فقط همین متن.**

۱. **CSS بخش ۸ این سند را عیناً و بدون یک کاراکتر تغییر کپی کن.** تمام مقادیر رنگ، فاصله، گردی و سایه از
   همان‌جا می‌آید؛ حتی `1px` جابه‌جایی ممنوع است.
۲. **نام کلاس‌ها باید دقیقاً همین‌هایی باشند** که در این سند می‌بینی (`app-shell`, `kpi-card`, `nav-item`,
   `login-card`, `table`, `badge`, `drawer`, `toast`…) — تا کد تمیز و قابل‌مقایسه بماند.
۳. هرگز از فریمورک (Bootstrap/Tailwind/…) یا کتابخانهٔ کامپوننت استفاده نکن. HTML/CSS/JS خام.
۴. آیکون‌ها: SVG خطی داخلی (بخش ۶) — بدون هیچ کتابخانهٔ آیکون، بدون ایموجی، بدون فونت آیکون.
۵. فونت: **Estedad** (خودمیزبان، وزن‌های 400/500/600/700، دو بستهٔ `latin` و `arabic`) — نام خانواده و
   وزن‌ها باید همین باشد و `font-display:swap` داشته باشد.
۶. چیدمان با **CSS Logical Properties** باشد تا با `dir="rtl"` عیناً آینه‌ای شود.
۷. تم تیره پیش‌فرض (`data-theme="dark"` روی `<html>`) + تم روشن با همان توکن‌ها + ذخیره در
   `localStorage` با کلید `esmairo_hub_admin_theme`.
۸. زبان‌ها: EN/FA/AR با ساختار آرایهٔ ۳تایی (`['en','fa','ar']`) و `<select>` در توبار و صفحهٔ ورود؛
   متن‌های فارسی/عربی عین همان‌هایی باشند که در بخش ۷ آمده.
۹. خروجی: فایل‌های `index.html` + `styles.css` + `js/*.js` با همان ساختار پوشه (بخش ۲). بدون build step،
   بدون باندلر — ES Modules خام با `<script type="module">`.
۱۰. **چک‌لیست پایان سند (بخش ۱۰) را ردّه‌ردّه اجرا کن و جواب هر مورد را `✅` بگذار.**

---

## 🔵 بخش ۲ — ساختار فایل‌ها

```
admin/
├── index.html            ← فقط: <html dir="ltr" data-theme="dark"> + #root + #modal-root
│                            + #toast-root + <script type="module" src="js/app.js">
│                            + متاها: charset, viewport, theme-color, color-scheme,
│                              esmairo-api-base, CSP, manifest, favicon, stylesheet
├── styles.css            ← بخش ۸ همین سند (عیناً)
├── manifest.webmanifest  ← name/short_name/start_url/scope/theme_color #0b2a7a
├── assets/
│   ├── logo.png, favicon.png, icon-192.png, icon-512.png
│   └── fonts/estedad-{latin,arabic}-{400,500,600,700}-normal.woff2
└── js/
    ├── app.js      ← شِل: ورود↔پنل، مسیر hash، تم، زبان، رفرش خودکار 60s، میان‌برها
    ├── ui.js       ← toast / openModal / confirmDialog / openDrawer / stateBox / skeletonRows
    ├── i18n.js     ← دیکشنری ۳زبانه + t(key, vars) + actionLabel()
    ├── icons.js    ← SVGهای خطی (بخش ۶)
    ├── api.js      ← لایهٔ شبکه (endpointهای خودت)
    ├── utils.js    ← h(tag, props, ...children)، fmtTime/fmtDateTime، ltr()، outcomeBadge()
    └── views/      ← login.js, overview.js, licenses.js, audit.js, settings.js
```

### هلپر ساخت DOM (بدون innerHTML، امن در برابر XSS)

```js
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function')
      el.addEventListener(k.slice(2).toLowerCase(), v);   // onClick → click
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}
```
> ⚠️ نکتهٔ کلیدی: نام رویدادها `onClick`/`onInput`/`onSubmit`/`onChange` نوشته می‌شود (بزرگ) و هلپر با
> `toLowerCase()` آن را به `click`/`input`/`submit`/`change` تبدیل می‌کند. اگر این کار را نکنی، هیچ
> کلیکی کار نمی‌کند.

---

## 🔵 بخش ۳ — استخوان‌بندی HTML (DOM دقیق)

### ۳.۱ صفحهٔ ورود (`login`)

```html
<div class="login-shell">
  <div class="login-topbar">
    <select class="select lang-select"><!-- English / فارسی / العربية --></select>
    <button class="btn btn-ghost btn-icon btn-sm"><!-- آیکون خورشید/ماه --></button>
  </div>
  <div class="login-center">
    <main class="login-card">
      <div class="login-brand">
        <img src="assets/logo.png" class="brand-logo" alt="APP">
        <div><h1>نام محصول</h1><p>پنل مدیریت</p></div>
      </div>
      <div class="login-status">
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <span class="dot"></span><span>در حال بررسی سرور…</span>
        </div>
        <button class="btn btn-ghost btn-icon btn-sm"><!-- refresh --></button>
      </div>
      <div>
        <h2 style="margin:0;font-size:16px;font-weight:700">ورود به پنل</h2>
        <p style="margin:4px 0 0;font-size:13px;color:var(--muted)">توضیح کوتاه</p>
      </div>
      <div class="alert alert-danger" role="alert" style="display:none"></div>
      <form class="login-form" novalidate>
        <div class="field">
          <label for="admin-key-input">کلید مدیریت</label>
          <div class="input-group">
            <input id="admin-key-input" type="password" class="input mono"
                   placeholder="کلید مدیریت را وارد کنید" autocomplete="current-password">
            <button type="button" class="input-action"><!-- چشم --></button>
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-block"><!-- قفل + ورود --></button>
      </form>
      <div class="login-footer-note"><!-- آیکون سپر + یادداشت امنیتی --></div>
    </main>
  </div>
</div>
```

**رفتار:** فوکوس خودکار روی input پس از 40ms؛ Enter هم submit می‌کند؛ خطای 401 → `alert-danger` با متن
«کلید مدیریت درست نیست»؛ خطای 429 → دکمه غیرفعال + شمارش معکوس ثانیه در همان alert؛
dot وضعیت سرور: خاکستری=در حال بررسی، `.dot.ok`=آنلاین، `.dot.warn`=تعمیرات، `.dot.bad`=آفلاین؛
دکمهٔ چشم بین `eye`/`eyeOff` و `type=password/text` جابه‌جا می‌شود؛ نام برند از `/api/config` گرفته می‌شود
و در `h1` و `document.title` می‌نشیند.

### ۳.۲ شِل پس از ورود

```html
<div class="app-shell">
  <aside class="sidebar" aria-label="APP">
    <div class="sidebar-brand">
      <img src="assets/logo.png" class="brand-logo-sm" alt="APP">
      <div class="sidebar-brand-text">
        <div class="sidebar-brand-title">نام محصول</div>
        <div class="sidebar-brand-sub">پنل مدیریت</div>
      </div>
      <button class="btn btn-ghost btn-icon btn-sm sidebar-close"><!-- ✕ --></button>
    </div>
    <nav class="sidebar-nav">
      <button class="nav-item active"><svg class="icon icon-sm"></svg><span>نمای کلی</span></button>
      <button class="nav-item"><svg class="icon icon-sm"></svg><span>لایسنس‌ها</span></button>
      <button class="nav-item"><svg class="icon icon-sm"></svg><span>گزارش رویدادها</span></button>
      <button class="nav-item"><svg class="icon icon-sm"></svg><span>تنظیمات</span></button>
    </nav>
    <div class="sidebar-footer">
      <div class="session-pill"><strong>نشست</strong><span class="tabular">HH:MM</span></div>
      <button class="btn btn-danger btn-sm btn-block"><!-- خروج + آیکون --></button>
    </div>
  </aside>
  <div class="sidebar-backdrop"></div>
  <div class="main-col">
    <header class="topbar">
      <div class="topbar-start">
        <button class="btn btn-ghost btn-icon btn-sm menu-btn"><!-- همبرگر --></button>
        <div class="page-heading">
          <h1>نمای کلی — نام محصول</h1>
          <div class="subtitle">
            <span>زیرعنوان</span><span aria-hidden="true">·</span>
            <span class="tabular">آخرین به‌روزرسانی: HH:MM</span>
          </div>
        </div>
      </div>
      <div class="topbar-end">
        <button class="btn btn-sm hide-sm btn-ghost" aria-pressed="false"><!-- clock + 60s --></button>
        <button class="btn btn-ghost btn-sm"><!-- refresh + متن --></button>
        <select class="select lang-select"></select>
        <button class="btn btn-ghost btn-icon btn-sm"><!-- sun/moon --></button>
      </div>
    </header>
    <main class="workspace"><!-- محتوای صفحهٔ فعال --></main>
    <footer class="app-footer"><span>یادداشت فوتر</span><bdi class="mono" dir="ltr">APP</bdi></footer>
  </div>
</div>
```

- مسیرها با `location.hash`: `#overview #licenses #audit #settings` (پیش‌فرض overview)؛ `hashchange`
  شنیده می‌شود و `history.replaceState` هم مسیر را ست می‌کند.
- `nav-item` فعال با `classList.toggle('active', b.dataset.page === page)`؛ دکمهٔ auto-refresh بین
  `btn-ghost` و `btn-primary` جابه‌جا می‌شود و `aria-pressed` هم ست می‌شود.
- زیر 900px: همبرگر ظاهر می‌شود، کلیک → `app-shell.nav-open` (سایدبار می‌آید + backdrop)،
  بستن با ✕ / backdrop / کلید Esc.
- میان‌بر: کلید `/` روی input جست‌وجوی صفحهٔ فعال فوکوس می‌گذارد (اگر در حال تایپ نباشی).
- رفرش خودکار: هر 60 ثانیه و فقط وقتی `document.hidden === false` است.

### ۳.۳ صفحهٔ «نمای کلی» — ترتیب دقیق در `.workspace`

```html
<div style="display:flex;flex-direction:column;gap:16px">
  <div class="kpi-grid"><!-- ۸ کارت --></div>

  <div class="grid-asymmetric">
    <section class="card">            <!-- توزیع پلن‌ها -->
      <div class="card-header">
        <div><h2 class="card-title">توزیع پلن‌ها</h2><p class="card-sub">توضیح</p></div>
        <button class="btn btn-primary btn-sm">＋ ایجاد لایسنس</button>
      </div>
      <div class="bar-list">
        <div style="cursor:pointer"><!-- کلیک = فیلتر همان پلن -->
          <div class="bar-item-head"><span class="plan-chip">PRO</span><strong class="tabular">42</strong></div>
          <div class="bar-track"><div class="bar-fill" style="width:76%"></div></div>
        </div>
      </div>
    </section>
    <section class="card">            <!-- بررسی سریع -->
      <div><h2 class="card-title">بررسی سریع</h2><p class="card-sub">توضیح</p></div>
      <form class="inline-row">
        <input class="input mono" placeholder="کلید لایسنس…">
        <button class="btn btn-ghost" type="submit">بررسی</button>
      </form>
      <p class="field-help">راهنما</p>
      <div><!-- خروجی: .alert-ok یا .alert-danger یا .alert-info --></div>
    </section>
  </div>

  <div class="grid-2">
    <section class="card">            <!-- لیست هشدار انقضا -->
      <div class="card-header">
        <div><h2 class="card-title"><svg class="icon-sm"/> لیست هشدار انقضا</h2>
             <p class="card-sub">تا ۷ روز آینده</p></div>
        <button class="btn btn-ghost btn-sm">مشاهدهٔ همه</button>
      </div>
      <div class="item-list">
        <div class="item-row" style="cursor:pointer">
          <div class="item-row-main">
            <div class="item-row-title"><span class="key-text">KEY</span></div>
            <div class="item-row-sub">نام · <bdi class="tabular">تاریخ</bdi></div>
          </div>
          <span class="badge badge-warn"><svg class="icon icon-xs"/>۳ روز مانده</span>
        </div>
      </div>
    </section>
    <section class="card">            <!-- فعالیت اخیر -->
      <div class="card-header">
        <div><h2 class="card-title"><svg class="icon-sm"/> فعالیت‌های اخیر</h2><p class="card-sub">توضیح</p></div>
        <button class="btn btn-ghost btn-sm">مشاهدهٔ همه</button>
      </div>
      <div class="item-list">
        <div class="item-row">
          <div class="item-row-main">
            <div class="item-row-title">عنوان عمل</div>
            <div class="item-row-sub"><bdi class="mono" dir="ltr">target</bdi> · زمان</div>
          </div>
          <span class="badge badge-ok"><svg class="icon icon-xs"/>موفق</span>
        </div>
      </div>
    </section>
  </div>
</div>
```

**کارت KPI (تکرار ۸ بار):**

```html
<button class="kpi-card" data-kpi="active">
  <div class="kpi-top">
    <span class="kpi-label">فعال</span>
    <span class="kpi-icon ok"><svg class="icon icon-sm"></svg></span>
  </div>
  <div class="kpi-value tabular">1,234</div>
  <div class="kpi-foot">۴۲٪ از کل</div>
</button>
```

ترتیب ۸ کارت و رنگ آیکون: کل(info/dashboard) · فعال(ok/checkCircle) · نامحدود(violet/infinity) ·
رو به انقضا(warn/clock) · تعلیق(warn/pause) · منقضی(danger/xCircle) · سفارش ۲۴ ساعته(info/activity) ·
کد آزاد(ok/key). هر کارت به صفحهٔ لایسنس‌ها با فیلتر خودش لینک است (دو کارت آخر به گزارش رویدادها و تب کدها).

### ۳.۴ صفحهٔ «لایسنس‌ها» — ترتیب دقیق

```html
<div style="display:flex;flex-direction:column;gap:14px">
  <section class="card">
    <div class="toolbar">
      <div class="input-icon-wrap search-box">
        <span class="leading-icon"><svg class="icon icon-sm"/></span>
        <input type="search" class="input" dir="auto" placeholder="جست‌وجوی کلید، نام، پلن یا یادداشت…">
      </div>
      <select class="select"><!-- همه/فعال/نامحدود/رو به انقضا/تعلیق/منقضی --></select>
      <select class="select"><!-- پلن --></select>
      <select class="select"><!-- مرتب‌سازی: آخرین فعالیت / مانده روز / کلید A→Z --></select>
      <div class="menu-wrap">
        <button class="btn btn-ghost">⬇ خروجی</button>
        <div class="dropdown" style="display:none">
          <button>CSV · ماسک‌دار</button><button>CSV · کامل</button><button>JSON</button>
        </div>
      </div>
      <div class="toolbar-spacer"></div>
      <div class="segmented"><!-- لایسنس‌ها | کدها --></div>
      <button class="btn btn-primary">＋ ایجاد لایسنس</button>
    </div>
  </section>

  <div class="card" style="display:none;padding:12px 16px"><!-- فقط وقتی ردیفی تیک خورده -->
    <span style="font-size:13px;font-weight:600">N انتخاب شده</span>
    <div class="toolbar-spacer"></div>
    <button class="btn btn-danger btn-sm">🗑 حذف انتخاب‌شده‌ها</button>
    <button class="btn btn-ghost btn-sm">انصراف</button>
  </div>

  <section class="card">
    <div class="table-wrap responsive-table">
      <table class="table">
        <thead><tr>
          <th><input type="checkbox" aria-label="انتخاب همه"></th>
          <th>کلید لایسنس</th><th>دارنده</th><th>پلن</th>
          <th>وضعیت</th><th>انقضا</th><th>روز</th>
        </tr></thead>
        <tbody><!-- tr.clickable --></tbody>
      </table>
    </div>
    <div class="mobile-cards">
      <div class="lic-card">
        <div class="lic-card-top">
          <span class="key-text">KEY</span>
          <button class="btn btn-ghost btn-icon btn-sm" style="min-width:32px;width:32px;min-height:32px">⧉</button>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="badge badge-ok">فعال</span><span class="plan-chip">PRO</span>
        </div>
        <dl class="lic-card-meta">
          <dt>دارنده</dt><dd>…</dd><dt>انقضا</dt><dd class="tabular">…</dd>
          <dt>روز</dt><dd class="tabular">…</dd>
        </dl>
      </div>
    </div>
    <div class="pagination">
      <span>N–M از T</span>
      <div class="pagination-controls">
        <select class="select" style="min-height:34px;width:auto;min-width:74px"><!-- 25/50/100 --></select>
        <button class="btn btn-ghost btn-sm">قبلی</button>
        <button class="btn btn-ghost btn-sm">بعدی</button>
      </div>
    </div>
  </section>
</div>
```

**قواعد ردیف:** `td` اول چک‌باکس (کلیک روی سلول هم toggle می‌کند ولی روی خود input دوباره toggle نشود)،
ستون کلید = `.key-text` مونو LTR + دکمهٔ کپی ۲۸×۲۸، دارنده = نام + `.cell-sub`، پلن = `.plan-chip`،
وضعیت = `.badge`، انقضا و روز = `.tabular`. کل ردیف `.clickable` است و دراور باز می‌کند.

**مودال ایجاد لایسنس** (`openModal`): هد `h2` 16.5px + دکمهٔ ghost ✕، بدنه با `.segmented` دو تب
(کاربر جدید / کد جدید) و `.field-row` دوستونه، پا با «لغو» (ghost) و «ایجاد» (primary).

**کشوی جزئیات** (`openDrawer`، سمت `inline-end`، `min(500px,100vw)`): هد = عنوان مونو + badge وضعیت + ✕
— بدنه: ۱) `.detail-kv` اطلاعات پایه ۲) `.action-section` «عملیات» (inline-row های تمدید/تنظیم دقیق/تغییر رمز)
۳) `.action-section` «وضعیت» (نامحدود/تعلیق/فعال‌سازی) ۴) `.action-section.danger-zone` حذف + `confirmDialog`
با `btn-danger-solid`.

### ۳.۵ صفحهٔ «گزارش رویدادها»

```html
<div style="display:flex;flex-direction:column;gap:14px">
  <section class="card"><div class="toolbar">
    <div class="input-icon-wrap search-box">
      <span class="leading-icon"><svg class="icon icon-sm"/></span>
      <input type="search" class="input" dir="auto" placeholder="جست‌وجو در رویدادها…">
    </div>
    <select class="select"><!-- نوع عمل --></select>
    <select class="select"><!-- نتیجه: همه/موفق/ناموفق --></select>
    <div class="toolbar-spacer"></div>
    <button class="btn btn-ghost btn-sm">تازه‌سازی</button>
  </div></section>

  <section class="card"><!-- .item-list از ردیف‌ها + .pagination (۲۵ در صفحه) -->
    <div class="item-row">
      <div class="item-row-main">
        <div class="item-row-title">پرداخت تأیید شد</div>
        <div class="item-row-sub"><bdi class="mono" dir="ltr">target</bdi> · تاریخ · چند دقیقه پیش</div>
      </div>
      <span class="badge badge-ok"><svg class="icon icon-xs"/>موفق</span>
    </div>
  </section>
</div>
```

### ۳.۶ صفحهٔ «تنظیمات» — ترتیب ۶ کارت

1. **عمومی** — سه `.switch-row`: حالت تیره، به‌روزرسانی خودکار، زبان (`<select>` ساده).
2. **برندینگ** — `.field-row` (نام فارسی / انگلیسی) + `.field-row` (نام عربی / پیش‌نمایش ۱۸px روی
   `surface-2` با `radius-sm`).
3. **متن‌ها** — `field-row` (قدرت‌گرفته FA/EN)، `field-row` (AR / آدرس سایت مونو)، فیلد متن تماس،
   `.field-help` راهنمای سایت، و دکمهٔ `btn-primary` «ذخیره» راست‌چین با آیکون ✓.
4. **نصب برنامه** — دکمهٔ `btn-primary` (تا وقتی `beforeinstallprompt` نیامده `disabled`) + راهنما.
5. **امنیت** — `.detail-kv` (کلید نشست ماسک‌شده + آخرین هم‌گام‌سازی) + `btn-danger` «خروج از نشست».
6. **اطلاعات سرویس** — `.detail-kv` نسخه (مونو `v…`)، دامنه، وضعیت کلیدها با `.badge-ok/.badge-danger`،
   آخرین به‌روزرسانی.

```html
<section class="card" style="display:flex;flex-direction:column;gap:4px">
  <h2 class="card-title">اطلاعات عمومی</h2>
  <div class="switch-row">
    <div class="switch-info">
      <div class="switch-title">حالت تیره</div>
      <div class="switch-desc">بین تم تیره و روشن جابه‌جا شو.</div>
    </div>
    <label class="switch"><input type="checkbox" checked><span class="switch-slider"></span></label>
  </div>
</section>
```

---

## 🔵 بخش ۴ — حالات (States) اجباری

| حالت | پیاده‌سازی |
|---|---|
| بارگذاری | داخل کارت: `skeletonRows(n)` — `div.skeleton` با `height:16px;border-radius:6px` و شیمر 1.3s (در RTL `animation-direction:reverse`) |
| خالی | `stateBox({iconName,title,description?,actionLabel?,onAction?})` → `div.state-box` با `.state-icon` مربع 48px |
| خطا | همان `stateBox` با `alertTriangle` + دکمهٔ «تلاش دوباره» |
| Toast | `#toast-root.toast-stack` پایین-انتها (`inset-inline-end:20px`)؛ `toast toast-{ok\|bad\|warn\|info}`؛ ورود `toast-in .18s`؛ مدت 4200ms؛ دکمهٔ ✕؛ هاور = توقف تایمر |
| Modal | `.overlay` (مشکی .58 + blur 4px) > `.modal` (520px، radius 18) با head/body/foot؛ Esc + کلیک بیرون می‌بندد؛ فوکوس روی اولین input پس از 40ms |
| Confirm | همان modal با متن + ghost «لغو» + `btn-primary` یا `btn-danger-solid` |
| Drawer | `.drawer-overlay` > `.drawer` (min(500px,100vw)) — head + body اسکرول‌دار |
| Dropdown | `.menu-wrap > .dropdown` زیر دکمه، `min-width:220px`، کلیک بیرون می‌بندد (`{once:true}`) |
| 429 ورود | دکمه غیرفعال + `alert-danger` با شمارش معکوس ثانیه؛ پس از پایان دوباره فعال |

---

## 🔵 بخش ۵ — لایهٔ شبکه (`api.js`)

```js
const BASE = document.querySelector('meta[name="esmairo-api-base"]').content.replace(/\/$/, '');
const KEY_STORE = 'sen-ak';                       // sessionStorage (نه localStorage)

export async function api(op, body) {             // POST /api/admin/<op>
  const r = await fetch(BASE + '/api/admin/' + op, {
    method: 'POST', cache: 'no-store',
    headers: { 'content-type': 'application/json', 'x-admin-key': getKey() },
    body: JSON.stringify(body || {}),
  });
  if (r.status === 429) throw new RateError(60);
  if (r.status === 401) return { err: 'unauthorized' };
  return r.json();
}
```

- `snapshot()` = `Promise.all([api('users'), api('codes'), api('orders')])` → `{users, codes, orders}`.
- `getConfig()` = `GET /api/config` (برند/متن‌ها)، `getDebug()` = `GET /api/debug` (نسخه/وضعیت کلیدها).
- کلید در **sessionStorage** می‌ماند؛ خروج = پاک کردن کلید + بازگشت به صفحهٔ ورود.
- خطاها با یک نقشه به پیام ترجمه می‌شوند: `unauthorized→invalidKey`, `taken→takenUser`,
  `short_pass→shortPass`, `net/server→netErr`, `nf→noResults`.

---

## 🔵 بخش ۶ — آیکون‌ها

- SVG `viewBox="0 0 24 24"`، `fill="none"`، `stroke="currentColor"`، **`stroke-width="1.9"`**،
  `stroke-linecap="round"`، `stroke-linejoin="round"` — ابعاد با کلاس: `.icon`(18px) `.icon-sm`(15px) `.icon-xs`(13px).
- گلیف‌های اجباری: `dashboard` (چهار مستطیل)، `key`، `history`، `settings` (چرخ‌دنده)، `logout`، `refresh`،
  `plus`، `search`، `close`، `check`، `checkCircle`، `xCircle`، `alertTriangle`، `info`، `clock`، `sun`،
  `moon`، `menu`، `eye`، `eyeOff`، `lock`، `shield`، `trash`، `copy`، `download`، `activity`، `pause`،
  `infinity`، `sparkles`، `creditCard`، `server`، `chevronLeft`، `chevronRight`، `externalLink`.
- آیکون‌های جهت‌دار (`chevronLeft/Right`) کلاس `icon-flip-rtl` می‌گیرند و در RTL با `scaleX(-1)` برمی‌گردند.
- ساخت با `document.createElementNS` و آرایه‌ای از `[tag, attrs]`؛ **هیچ `innerHTML`ی در کار نیست** و
  هیچ ایموجی/فونت آیکون/کتابخانه‌ای مجاز نیست.

---

## 🔵 بخش ۷ — متن‌های رسمی (i18n کلیدی)

| کلید | EN | FA | AR |
|---|---|---|---|
| brandSubtitle | Admin Panel | پنل مدیریت | لوحة الإدارة |
| navOverview | Overview | نمای کلی | نظرة عامة |
| navLicenses | Licenses | لایسنس‌ها | التراخيص |
| navAudit | Audit Log | گزارش رویدادها | سجل التدقيق |
| navSettings | Settings | تنظیمات | الإعدادات |
| loginTitle | Sign in to ESMAIRO Hub | ورود به ESMAIRO Hub | تسجيل الدخول إلى ESMAIRO Hub |
| loginButton | Sign in | ورود | تسجيل الدخول |
| workerOnline | Server online | سرور آنلاین است | الخادم متصل |
| workerOffline | Server offline | سرور آفلاین است | الخادم غير متصل |
| workerMaintenance | Maintenance | حالت تعمیرات | وضع الصيانة |
| searchPh | Search key, holder, plan, or note… | جست‌وجوی کلید، نام، پلن یا یادداشت… | ابحث عن مفتاح أو مالك أو خطة أو ملاحظة… |
| colKey | License key | کلید لایسنس | مفتاح الترخيص |
| colHolder | Holder | دارنده | المالك |
| statusActive | Active | فعال | نشط |
| kpiTotal | Total licenses | کل لایسنس‌ها | إجمالي التراخيص |
| footerNote | Secure admin console backed by Cloudflare Worker | پنل مدیریت امن متصل به Cloudflare Worker | لوحة إدارة آمنة متصلة بـ Cloudflare Worker |

ساختار دیکشنری: `const D = { key: [en, fa, ar], … }` و
`t(key, vars)` = ردیف زبان فعال + جای‌گذاری `{name}`؛ زبان فعال از `localStorage['esmairo_hub_admin_lang']`
(پیش‌فرض `fa`) و `dir` فقط از زبان (`en→ltr`, `fa/ar→rtl`) — هیچ‌جا `dir` دستی ست نمی‌شود.
باقی برچسب‌ها را برای حوزهٔ برنامهٔ خودت بنویس، ولی **طول و لحن کوتاه همین‌ها** را رعایت کن.

---

## 🔵 بخش ۸ — CSS کامل و عیناً ⬇️ (این را بدون تغییر کپی کن)

```css
/* ESMAIRO Hub — Admin Panel Design System (v2.2 Sapphire Edition)
 * Self-hosted Estedad (Persian/Arabic + Latin) fonts, CSP-safe & offline-ready.
 * Uses CSS logical properties for seamless LTR (EN) and RTL (FA/AR) layouts.
 */

@font-face {
  font-family: 'Estedad';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('assets/fonts/estedad-latin-400-normal.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Estedad';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url('assets/fonts/estedad-latin-500-normal.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Estedad';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url('assets/fonts/estedad-latin-600-normal.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Estedad';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url('assets/fonts/estedad-latin-700-normal.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Estedad';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('assets/fonts/estedad-arabic-400-normal.woff2') format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC;
}
@font-face {
  font-family: 'Estedad';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url('assets/fonts/estedad-arabic-500-normal.woff2') format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC;
}
@font-face {
  font-family: 'Estedad';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url('assets/fonts/estedad-arabic-600-normal.woff2') format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC;
}
@font-face {
  font-family: 'Estedad';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url('assets/fonts/estedad-arabic-700-normal.woff2') format('woff2');
  unicode-range: U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC;
}

:root {
  --bg: #070d19;
  --surface: #0e1628;
  --surface-2: #0a1222;
  --surface-3: #142038;
  --surface-glass: rgba(14, 22, 40, 0.78);
  --border: rgba(148, 163, 184, 0.16);
  --border-strong: rgba(96, 165, 250, 0.36);
  --highlight: rgba(255, 255, 255, 0.06);
  --text: #eff4ff;
  --text-soft: #c9d6ef;
  --muted: #8ea0c0;
  --accent: #2563eb;
  --accent-hover: #3b82f6;
  --accent-2: #38bdf8;
  --accent-soft: rgba(37, 99, 235, 0.16);
  --accent-text: #ffffff;
  --teal: #0ea5e9;
  --ok: #34d399;
  --ok-bg: rgba(52, 211, 153, 0.13);
  --ok-bd: rgba(52, 211, 153, 0.34);
  --warn: #fbbf24;
  --warn-bg: rgba(251, 191, 36, 0.13);
  --warn-bd: rgba(251, 191, 36, 0.34);
  --danger: #f87171;
  --danger-bg: rgba(248, 113, 113, 0.13);
  --danger-bd: rgba(248, 113, 113, 0.36);
  --info: #60a5fa;
  --info-bg: rgba(96, 165, 250, 0.14);
  --info-bd: rgba(96, 165, 250, 0.34);
  --violet: #7dd3fc;
  --violet-bg: rgba(56, 189, 248, 0.13);
  --violet-bd: rgba(56, 189, 248, 0.34);
  --radius: 16px;
  --radius-sm: 11px;
  --radius-xs: 8px;
  --shadow: 0 18px 46px rgba(2, 6, 23, 0.48), inset 0 1px 0 var(--highlight);
  --shadow-sm: 0 4px 18px rgba(2, 6, 23, 0.24), inset 0 1px 0 var(--highlight);
  --sidebar-w: 254px;
  --header-h: 66px;
  --font: 'Estedad', system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif;
  --mono: ui-monospace, 'Cascadia Mono', SFMono-Regular, Menlo, Consolas, monospace;
}

[dir="rtl"] {
  --font: 'Estedad', system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif;
}

.mono, code, pre, kbd, [dir="ltr"], input {
  font-feature-settings: "locl" 0;
}

[data-theme="light"] {
  --bg: #f1f5fb;
  --surface: #ffffff;
  --surface-2: #f7faff;
  --surface-3: #eaf0fa;
  --surface-glass: rgba(255, 255, 255, 0.86);
  --border: #d6e0ef;
  --border-strong: #b4c7e4;
  --highlight: rgba(255, 255, 255, 0.9);
  --text: #0f172a;
  --text-soft: #27344d;
  --muted: #556581;
  --accent: #1d4ed8;
  --accent-hover: #2563eb;
  --accent-2: #0284c7;
  --accent-soft: rgba(29, 78, 216, 0.09);
  --accent-text: #ffffff;
  --ok: #047857;
  --ok-bg: rgba(5, 150, 105, 0.1);
  --ok-bd: rgba(5, 150, 105, 0.28);
  --warn: #b45309;
  --warn-bg: rgba(217, 119, 6, 0.1);
  --warn-bd: rgba(217, 119, 6, 0.28);
  --danger: #b91c1c;
  --danger-bg: rgba(220, 38, 38, 0.09);
  --danger-bd: rgba(220, 38, 38, 0.28);
  --info: #1d4ed8;
  --info-bg: rgba(37, 99, 235, 0.09);
  --info-bd: rgba(37, 99, 235, 0.26);
  --violet: #0369a1;
  --violet-bg: rgba(2, 132, 199, 0.09);
  --violet-bd: rgba(2, 132, 199, 0.26);
  --shadow: 0 18px 40px rgba(15, 23, 42, 0.11), inset 0 1px 0 var(--highlight);
  --shadow-sm: 0 3px 14px rgba(15, 23, 42, 0.055), inset 0 1px 0 var(--highlight);
}

*, *::before, *::after {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  min-height: 100%;
}

body {
  font-family: var(--font);
  font-size: 14px;
  line-height: 1.55;
  color: var(--text);
  background:
    radial-gradient(980px 540px at 8% -8%, rgba(37, 99, 235, 0.24), transparent 62%),
    radial-gradient(780px 500px at 94% 6%, rgba(56, 189, 248, 0.14), transparent 60%),
    radial-gradient(840px 480px at 50% 108%, rgba(29, 78, 216, 0.12), transparent 60%),
    var(--bg);
  background-attachment: fixed;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

[dir="rtl"] body {
  line-height: 1.65;
}

[data-theme="light"] body {
  background:
    radial-gradient(980px 540px at 8% -8%, rgba(37, 99, 235, 0.12), transparent 62%),
    radial-gradient(780px 500px at 94% 8%, rgba(14, 165, 233, 0.1), transparent 60%),
    var(--bg);
  background-attachment: fixed;
}

a {
  color: var(--accent);
  text-decoration: none;
}

button, input, select, textarea {
  font: inherit;
  color: inherit;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Scrollbars matching ESMAIRO Hub */
*::-webkit-scrollbar {
  width: 7px;
  height: 7px;
}
*::-webkit-scrollbar-track {
  background: transparent;
}
*::-webkit-scrollbar-thumb {
  background: rgba(152, 160, 181, 0.28);
  border-radius: 99px;
}
*::-webkit-scrollbar-thumb:hover {
  background: var(--accent);
}

.mono {
  font-family: var(--mono);
  direction: ltr;
  unicode-bidi: isolate;
}

bdi.mono {
  direction: ltr;
  unicode-bidi: isolate;
}

/* Keep table/definition/block containers aligned to the active page direction (RTL/LTR) */
[dir="rtl"] td.mono,
[dir="rtl"] th.mono,
[dir="rtl"] dd.mono,
[dir="rtl"] div.mono {
  direction: rtl;
  text-align: right;
}

.icon-flip-rtl {
  transition: transform 0.14s;
}
[dir="rtl"] .icon-flip-rtl {
  transform: scaleX(-1);
}

.tabular {
  font-variant-numeric: tabular-nums;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}

/* ---------- Icons ---------- */
.icon {
  width: 18px;
  height: 18px;
  flex: none;
  display: inline-block;
  vertical-align: middle;
}
.icon-sm {
  width: 15px;
  height: 15px;
}
.icon-xs {
  width: 13px;
  height: 13px;
}

/* ---------- Buttons ---------- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 40px;
  padding: 0 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface-3);
  color: var(--text);
  font-weight: 600;
  font-size: 13.5px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.14s, border-color 0.14s, transform 0.1s, color 0.14s, opacity 0.14s;
}
.btn:hover:not(:disabled) {
  border-color: var(--border-strong);
  background: var(--surface-2);
}
.btn:active:not(:disabled) {
  transform: translateY(1px);
}
.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.btn-primary {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 55%, #1d4ed8 100%);
  border-color: rgba(147, 197, 253, 0.34);
  color: var(--accent-text);
  box-shadow: 0 6px 20px rgba(37, 99, 235, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.24);
}
.btn-primary:hover:not(:disabled) {
  background: linear-gradient(135deg, #60a5fa 0%, #2563eb 60%, #1e40af 100%);
  border-color: rgba(191, 219, 254, 0.48);
  box-shadow: 0 8px 26px rgba(37, 99, 235, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.32);
  transform: translateY(-1px);
}
.btn-ghost {
  background: transparent;
  border-color: var(--border);
  color: var(--text-soft);
}
.btn-ghost:hover:not(:disabled) {
  background: var(--accent-soft);
  border-color: var(--accent);
  color: var(--text);
}
.btn-danger {
  background: var(--danger-bg);
  border-color: var(--danger-bd);
  color: var(--danger);
}
.btn-danger:hover:not(:disabled) {
  background: rgba(248, 113, 113, 0.24);
  border-color: var(--danger);
}
.btn-danger-solid {
  background: #dc2626;
  border-color: #ef4444;
  color: #ffffff;
}
.btn-danger-solid:hover:not(:disabled) {
  background: #b91c1c;
}
.btn-warn {
  background: var(--warn-bg);
  border-color: var(--warn-bd);
  color: var(--warn);
}
.btn-warn:hover:not(:disabled) {
  border-color: var(--warn);
}
.btn-ok {
  background: var(--ok-bg);
  border-color: var(--ok-bd);
  color: var(--ok);
}
.btn-ok:hover:not(:disabled) {
  border-color: var(--ok);
}
.btn-sm {
  min-height: 34px;
  padding: 0 11px;
  font-size: 12.5px;
  border-radius: var(--radius-xs);
}
.btn-icon {
  min-width: 38px;
  width: 38px;
  min-height: 38px;
  padding: 0;
}
.btn-block {
  width: 100%;
}

/* ---------- Forms ---------- */
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.field label,
.field-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-soft);
}
.field-help {
  font-size: 12px;
  color: var(--muted);
  margin: 0;
  line-height: 1.45;
}
.input,
.select,
.textarea {
  width: 100%;
  min-height: 40px;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-size: 13.5px;
  text-align: start;
  transition: border-color 0.14s, box-shadow 0.14s;
}
.select option {
  direction: inherit;
  text-align: start;
}
.input.mono {
  direction: ltr;
  text-align: left;
  unicode-bidi: isolate;
}
[dir="rtl"] .input.mono:placeholder-shown {
  direction: rtl;
  text-align: right;
  font-family: var(--font);
}
.input:focus,
.select:focus,
.textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}
.textarea {
  min-height: 82px;
  resize: vertical;
  line-height: 1.5;
}
.input-group {
  position: relative;
  display: flex;
  align-items: center;
}
/* Use physical directional padding so child input.mono (direction:ltr) never puts text under the eye button in RTL */
.input-group .input {
  padding-left: 12px;
  padding-right: 44px;
}
[dir="rtl"] .input-group .input {
  padding-left: 44px;
  padding-right: 12px;
}
.input-group .input-action {
  position: absolute;
  right: 4px;
  left: auto;
  width: 34px;
  height: 34px;
  min-height: 34px;
  min-width: 34px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--muted);
  border-radius: 7px;
  cursor: pointer;
  display: grid;
  place-items: center;
}
[dir="rtl"] .input-group .input-action {
  left: 4px;
  right: auto;
}
.input-group .input-action:hover {
  color: var(--text);
  background: var(--surface-3);
}
.input-icon-wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.input-icon-wrap .leading-icon {
  position: absolute;
  left: 12px;
  right: auto;
  color: var(--muted);
  pointer-events: none;
}
[dir="rtl"] .input-icon-wrap .leading-icon {
  right: 12px;
  left: auto;
}
.input-icon-wrap .input {
  padding-left: 38px;
  padding-right: 12px;
}
[dir="rtl"] .input-icon-wrap .input {
  padding-right: 38px;
  padding-left: 12px;
}

.segmented {
  display: inline-flex;
  padding: 3px;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  border: 1px solid var(--border);
  gap: 2px;
}
.segmented button {
  border: 0;
  background: transparent;
  color: var(--muted);
  padding: 6px 11px;
  min-height: 32px;
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.12s, color 0.12s;
}
.segmented button:hover {
  color: var(--text);
}
.segmented button.active {
  background: var(--accent);
  color: var(--accent-text);
}

.checkbox-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
  font-size: 13px;
  color: var(--text-soft);
}
.checkbox-row input[type="checkbox"] {
  width: 18px;
  height: 18px;
  margin-top: 1px;
  accent-color: var(--accent);
  flex: none;
  cursor: pointer;
}

/* Switch toggle */
.switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px solid var(--border);
}
.switch-row:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}
.switch-info {
  min-width: 0;
}
.switch-title {
  font-weight: 600;
  font-size: 13.5px;
  color: var(--text);
}
.switch-desc {
  font-size: 12px;
  color: var(--muted);
  margin-top: 2px;
}
.switch {
  position: relative;
  width: 44px;
  height: 24px;
  flex: none;
}
.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}
.switch-slider {
  position: absolute;
  inset: 0;
  background: var(--surface-3);
  border: 1px solid var(--border-strong);
  border-radius: 99px;
  cursor: pointer;
  transition: background 0.16s, border-color 0.16s;
}
.switch-slider::before {
  content: '';
  position: absolute;
  top: 2px;
  inset-inline-start: 2px;
  width: 18px;
  height: 18px;
  background: #fff;
  border-radius: 50%;
  transition: transform 0.16s;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
}
.switch input:checked + .switch-slider {
  background: var(--accent);
  border-color: var(--accent);
}
.switch input:checked + .switch-slider::before {
  transform: translateX(20px);
}
[dir="rtl"] .switch input:checked + .switch-slider::before {
  transform: translateX(-20px);
}

/* ---------- Login Screen ---------- */
.login-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 18px;
}
.login-topbar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}
.login-center {
  flex: 1;
  display: grid;
  place-items: center;
  padding: 20px 0 36px;
}
.login-card {
  width: 100%;
  max-width: 440px;
  background: var(--surface-glass);
  backdrop-filter: blur(22px) saturate(1.4);
  -webkit-backdrop-filter: blur(22px) saturate(1.4);
  border: 1px solid var(--border-strong);
  border-radius: 22px;
  padding: 32px 30px;
  box-shadow: 0 24px 64px rgba(2, 6, 23, 0.5), 0 0 0 1px rgba(56, 189, 248, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 18px;
}
[data-theme="light"] .login-card {
  box-shadow: 0 24px 56px rgba(15, 23, 42, 0.12), inset 0 1px 0 #fff;
}
.login-brand {
  display: flex;
  align-items: center;
  gap: 14px;
}
.brand-logo {
  width: 50px;
  height: 50px;
  border-radius: 0;
  flex: none;
  object-fit: contain;
  filter: drop-shadow(0 8px 18px rgba(29, 78, 216, 0.35));
}
.brand-logo-sm {
  width: 38px;
  height: 38px;
  border-radius: 0;
  flex: none;
  object-fit: contain;
  filter: drop-shadow(0 4px 12px rgba(29, 78, 216, 0.3));
}
.login-brand h1 {
  margin: 0;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
[dir="rtl"] .login-brand h1 {
  letter-spacing: 0;
}
.login-brand p {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--muted);
}
.login-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 12.5px;
}
.login-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.alert {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 11px 13px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  font-size: 13px;
  line-height: 1.45;
  text-align: start;
}
.alert-danger {
  background: var(--danger-bg);
  border-color: var(--danger-bd);
  color: var(--danger);
}
.alert-warn {
  background: var(--warn-bg);
  border-color: var(--warn-bd);
  color: var(--warn);
}
.alert-info {
  background: var(--info-bg);
  border-color: var(--info-bd);
  color: var(--info);
}
.alert-ok {
  background: var(--ok-bg);
  border-color: var(--ok-bd);
  color: var(--ok);
}
.login-footer-note {
  font-size: 12px;
  color: var(--muted);
  display: flex;
  align-items: flex-start;
  gap: 8px;
  line-height: 1.5;
  padding-top: 4px;
  border-top: 1px solid var(--border);
}

/* ---------- App Shell ---------- */
.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: var(--sidebar-w) minmax(0, 1fr);
}
.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  background: var(--surface-glass);
  backdrop-filter: blur(16px) saturate(1.2);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  border-inline-end: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 14px 12px;
  gap: 14px;
  z-index: 40;
}
.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  border-radius: var(--radius-sm);
}
.sidebar-brand-text {
  min-width: 0;
}
.sidebar-brand-title {
  font-weight: 700;
  font-size: 15px;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sidebar-brand-sub {
  font-size: 11.5px;
  color: var(--muted);
}
.sidebar-close {
  display: none;
  margin-inline-start: auto;
}
.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  min-height: 42px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-soft);
  font-weight: 500;
  font-size: 13.5px;
  cursor: pointer;
  text-align: start;
  transition: background 0.14s, color 0.14s, border-color 0.14s;
}
.nav-item:hover {
  background: var(--accent-soft);
  color: var(--text);
}
.nav-item.active {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.96), #1d4ed8);
  border-color: rgba(147, 197, 253, 0.28);
  color: var(--accent-text);
  font-weight: 600;
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.22);
}
.nav-badge {
  margin-inline-start: auto;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 99px;
  background: var(--surface-3);
  color: var(--muted);
}
.nav-item.active .nav-badge {
  background: rgba(255, 255, 255, 0.22);
  color: #fff;
}
.sidebar-footer {
  border-top: 1px solid var(--border);
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.session-pill {
  padding: 9px 11px;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 12px;
  color: var(--muted);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.session-pill strong {
  color: var(--text-soft);
  font-size: 12px;
}
.sidebar-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.52);
  z-index: 35;
}

/* Main column */
.main-col {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 100vh;
}
.topbar {
  position: sticky;
  top: 0;
  min-height: var(--header-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 22px;
  background: var(--surface-glass);
  backdrop-filter: blur(16px) saturate(1.2);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  border-bottom: 1px solid var(--border);
  z-index: 25;
}
.topbar-start {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.menu-btn {
  display: none;
}
.page-heading {
  min-width: 0;
  text-align: start;
}
.page-heading h1 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.015em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
[dir="rtl"] .page-heading h1 {
  letter-spacing: 0;
}
.page-heading .subtitle {
  font-size: 12px;
  color: var(--muted);
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.topbar-end {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
}
.lang-select {
  min-height: 36px;
  padding: 0 8px;
  width: auto;
  font-size: 12.5px;
  font-weight: 600;
}
.workspace {
  flex: 1;
  padding: 20px 22px 28px;
  max-width: 1340px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.app-footer {
  padding: 12px 22px 18px;
  font-size: 12px;
  color: var(--muted);
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

/* ---------- Cards & Layout Grids ---------- */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  box-shadow: var(--shadow-sm);
  contain: layout style;
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}
.card-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}
.card-sub {
  margin: 2px 0 0;
  font-size: 12.5px;
  color: var(--muted);
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 12px;
}
.kpi-card {
  background: linear-gradient(180deg, var(--surface) 0%, var(--surface-2) 100%);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px 17px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  text-align: start;
  contain: layout style;
  transition: border-color 0.16s, transform 0.14s, box-shadow 0.16s;
}
.kpi-card:hover {
  border-color: var(--border-strong);
  box-shadow: 0 10px 28px rgba(37, 99, 235, 0.18), inset 0 1px 0 var(--highlight);
  transform: translateY(-2px);
}
.kpi-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.kpi-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--muted);
}
.kpi-icon {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  background: var(--accent-soft);
  color: var(--accent);
}
.kpi-icon.ok { background: var(--ok-bg); color: var(--ok); }
.kpi-icon.warn { background: var(--warn-bg); color: var(--warn); }
.kpi-icon.danger { background: var(--danger-bg); color: var(--danger); }
.kpi-icon.info { background: var(--info-bg); color: var(--info); }
.kpi-icon.violet { background: var(--violet-bg); color: var(--violet); }
.kpi-value {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
[dir="rtl"] .kpi-value {
  letter-spacing: 0;
}
.kpi-foot {
  font-size: 12px;
  color: var(--muted);
}

.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.grid-asymmetric {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: 16px;
}

/* ---------- Badges (icon + text, never color alone) ---------- */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 99px;
  font-size: 11.5px;
  font-weight: 700;
  border: 1px solid var(--border);
  background: var(--surface-3);
  color: var(--text-soft);
  white-space: nowrap;
}
.badge-ok { background: var(--ok-bg); border-color: var(--ok-bd); color: var(--ok); }
.badge-warn { background: var(--warn-bg); border-color: var(--warn-bd); color: var(--warn); }
.badge-danger { background: var(--danger-bg); border-color: var(--danger-bd); color: var(--danger); }
.badge-info { background: var(--info-bg); border-color: var(--info-bd); color: var(--info); }
.badge-violet { background: var(--violet-bg); border-color: var(--violet-bd); color: var(--violet); }

.plan-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 7px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.45px;
  direction: ltr;
  unicode-bidi: isolate;
  background: var(--accent-soft);
  border: 1px solid rgba(59, 130, 246, 0.25);
  color: var(--accent-2);
}
[data-theme="light"] .plan-chip {
  color: var(--accent);
}

/* ---------- Status dot ---------- */
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--muted);
  display: inline-block;
  flex: none;
}
.dot.ok { background: var(--ok); box-shadow: 0 0 0 3px var(--ok-bg); }
.dot.warn { background: var(--warn); box-shadow: 0 0 0 3px var(--warn-bg); }
.dot.bad { background: var(--danger); box-shadow: 0 0 0 3px var(--danger-bg); }

/* ---------- Plan Bars Chart ---------- */
.bar-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.bar-item-head {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 5px;
}
.bar-track {
  height: 9px;
  border-radius: 99px;
  background: var(--surface-3);
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--accent), var(--teal));
  transition: width 0.3s ease;
}
[dir="rtl"] .bar-fill {
  background: linear-gradient(270deg, var(--accent), var(--teal));
}

/* ---------- Toolbar ---------- */
.toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.toolbar .search-box {
  flex: 1 1 240px;
  min-width: 190px;
}
.toolbar .select {
  width: auto;
  min-width: 140px;
}
.toolbar-spacer {
  flex: 1;
}

/* ---------- Data Table & Mobile Cards ---------- */
.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-2);
}
.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.table th {
  text-align: start;
  padding: 11px 14px;
  font-size: 12px;
  font-weight: 700;
  color: var(--muted);
  border-bottom: 1px solid var(--border);
  background: var(--surface-3);
  white-space: nowrap;
}
.table td {
  padding: 12px 14px;
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
  text-align: start;
}
.table tbody tr:last-child td {
  border-bottom: 0;
}
.table tbody tr.clickable {
  cursor: pointer;
  transition: background 0.1s;
}
.table tbody tr.clickable:hover {
  background: var(--accent-soft);
}
.key-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}
.key-text {
  font-family: var(--mono);
  font-size: 12.5px;
  font-weight: 600;
  direction: ltr;
  unicode-bidi: isolate;
}
.cell-sub {
  font-size: 11.5px;
  color: var(--muted);
  margin-top: 2px;
  text-align: start;
}
.mobile-cards {
  display: none;
  flex-direction: column;
  gap: 10px;
}
.lic-card {
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
  text-align: start;
}
.lic-card:hover {
  border-color: var(--accent);
}
.lic-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.lic-card-meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 12px;
  font-size: 12px;
}
.lic-card-meta dt {
  color: var(--muted);
}
.lic-card-meta dd {
  margin: 0;
  color: var(--text-soft);
  font-weight: 500;
}

/* ---------- Pagination ---------- */
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
  flex-wrap: wrap;
  font-size: 13px;
  color: var(--muted);
}
.pagination-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

/* ---------- Lists (Watchlist / Audit feed) ---------- */
.item-list {
  display: flex;
  flex-direction: column;
}
.item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 0;
  border-bottom: 1px solid var(--border);
}
.item-row:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}
.item-row:first-child {
  padding-top: 0;
}
.item-row-main {
  min-width: 0;
  flex: 1;
  text-align: start;
}
.item-row-title {
  font-weight: 600;
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.item-row-sub {
  font-size: 12px;
  color: var(--muted);
  margin-top: 2px;
}

/* ---------- Tags editor (Allowed plans) ---------- */
.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 8px;
}
.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 99px;
  background: var(--accent-soft);
  border: 1px solid rgba(59, 130, 246, 0.34);
  color: var(--accent);
  font-size: 12.5px;
  font-weight: 600;
}
.tag button {
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 0;
  width: 18px;
  height: 18px;
  display: grid;
  place-items: center;
  border-radius: 50%;
}
.tag button:hover {
  background: rgba(91, 108, 255, 0.2);
}

/* ---------- States (Loading / Empty / Error) ---------- */
.skeleton {
  height: 16px;
  border-radius: 6px;
  background: linear-gradient(90deg, var(--surface-3) 25%, var(--border) 50%, var(--surface-3) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.3s ease-in-out infinite;
}
[dir="rtl"] .skeleton {
  animation-direction: reverse;
}
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
.state-box {
  padding: 34px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: var(--muted);
}
.state-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: var(--surface-3);
  color: var(--muted);
}
.state-box h3 {
  margin: 0;
  font-size: 15px;
  color: var(--text);
}
.state-box p {
  margin: 0;
  max-width: 420px;
  font-size: 13px;
}

/* ---------- Modal & Slide-over Drawer ---------- */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.58);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 80;
}
.modal {
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--shadow);
  overflow: hidden;
}
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
}
.modal-head h2 {
  margin: 0;
  font-size: 16.5px;
  font-weight: 700;
}
.modal-body {
  padding: 18px 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.modal-foot {
  padding: 14px 20px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  flex-wrap: wrap;
}

.drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.52);
  backdrop-filter: blur(3px);
  display: flex;
  justify-content: flex-end;
  z-index: 75;
}
.drawer {
  width: min(500px, 100vw);
  height: 100%;
  background: var(--surface);
  border-inline-start: 1px solid var(--border);
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
}
.drawer-head {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.detail-kv {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 14px;
  margin: 0;
  font-size: 13px;
  align-items: baseline;
}
.detail-kv dt {
  color: var(--muted);
  text-align: start;
}
.detail-kv dd {
  margin: 0;
  color: var(--text);
  word-break: break-word;
  overflow-wrap: anywhere;
  text-align: start;
}
.action-section {
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.action-section h3 {
  margin: 0;
  font-size: 13.5px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 7px;
}
.action-section.danger-zone {
  border-color: var(--danger-bd);
  background: var(--danger-bg);
}
.inline-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.inline-row > .input,
.inline-row > .select {
  flex: 1 1 120px;
  width: auto;
}

/* ---------- Toasts ---------- */
.toast-stack {
  position: fixed;
  bottom: 20px;
  inset-inline-end: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 100;
  max-width: min(380px, calc(100vw - 32px));
}
.toast {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  box-shadow: var(--shadow);
  font-size: 13px;
  line-height: 1.45;
  text-align: start;
  animation: toast-in 0.18s ease-out;
}
.toast-ok { border-color: var(--ok-bd); }
.toast-ok .toast-icon { color: var(--ok); }
.toast-bad { border-color: var(--danger-bd); }
.toast-bad .toast-icon { color: var(--danger); }
.toast-warn { border-color: var(--warn-bd); }
.toast-warn .toast-icon { color: var(--warn); }
.toast-info .toast-icon { color: var(--info); }
.toast-close {
  margin-inline-start: auto;
  border: 0;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  padding: 2px;
  display: grid;
  place-items: center;
}
@keyframes toast-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ---------- Dropdown menu ---------- */
.menu-wrap {
  position: relative;
  display: inline-block;
}
.dropdown {
  position: absolute;
  top: calc(100% + 6px);
  inset-inline-end: 0;
  min-width: 220px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow);
  padding: 6px;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.dropdown button {
  border: 0;
  background: transparent;
  color: var(--text);
  padding: 9px 11px;
  border-radius: 7px;
  text-align: start;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
}
.dropdown button:hover {
  background: var(--accent-soft);
}

/* ---------- Responsive Breakpoints ---------- */
@media (max-width: 1024px) {
  .grid-asymmetric {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 900px) {
  body,
  [data-theme="light"] body {
    background-attachment: scroll;
  }
  .app-shell {
    grid-template-columns: 1fr;
  }
  .sidebar {
    position: fixed;
    top: 0;
    bottom: 0;
    inset-inline-start: 0;
    width: min(275px, 84vw);
    transform: translateX(-105%);
    transition: transform 0.22s ease;
    box-shadow: var(--shadow);
  }
  [dir="rtl"] .sidebar {
    transform: translateX(105%);
  }
  .app-shell.nav-open .sidebar {
    transform: translateX(0);
  }
  .app-shell.nav-open .sidebar-backdrop {
    display: block;
  }
  .sidebar-close {
    display: inline-flex;
  }
  .menu-btn {
    display: inline-flex;
  }
  .topbar {
    padding: 10px 14px;
  }
  .workspace {
    padding: 14px 14px 24px;
  }
  .grid-2 {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 760px) {
  .table-wrap.responsive-table {
    display: none;
  }
  .mobile-cards {
    display: flex;
  }
  .field-row {
    grid-template-columns: 1fr;
  }
  .topbar-end .hide-sm {
    display: none;
  }
  .page-heading h1 {
    font-size: 16px;
  }
  .card {
    padding: 14px;
  }
  .login-card {
    padding: 24px 20px;
  }
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 420px) {
  .kpi-grid {
    grid-template-columns: 1fr;
  }
  .lic-card-meta {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 🔵 بخش ۹ — نکات رفتاری/فنی که ظاهر را می‌سازند

1. **RTL/LTR:** همه‌چیز با logical properties — فقط `dir="rtl"` روی `<html>` کافی است تا سایدبار، drawer،
   toast، paddingها و گرادیان‌ها آینه‌ای شوند. متن‌های `.mono` و `.key-text` همیشه LTR با `unicode-bidi:isolate`.
2. **ریسپانسیو:** دقیقاً ۴ media query (1024/900/760/420) — جدول در 760 به کارت موبایل تبدیل می‌شود،
   سایدبار در 900 off-canvas می‌شود.
3. **اسکرول‌بار سفارشی** 7px با thumb خاکستری `rgba(152,160,181,.28)` و هاور آبی.
4. **پس‌زمینهٔ body** سه `radial-gradient` با `background-attachment:fixed` (در ≤900 به `scroll`).
5. **`.nav-item.active`** گرادیان آبی + `inset 0 1px 0 rgba(255,255,255,.22)`.
6. **KPIهای کلیک‌پذیر** (`button.kpi-card`) با هاور `translateY(-2px)`.
7. **فوتر، توبار، hash-route، کلید `/` برای جست‌وجو، Esc برای بستن** — بخش ۳.۲.
8. **ذخیرهٔ تم** در `localStorage['esmairo_hub_admin_theme']` و بازیابی در بوت؛ دیفالت `dark`؛
   هم‌زمان `meta[name=theme-color]` بین `#070d19` و `#f1f5fb` عوض می‌شود.
9. **auto-refresh 60s** فقط با دکمهٔ فعال و وقتی تب پنهان نیست.
10. **`prefers-reduced-motion`** → انیمیشن‌ها 0.01ms.
11. **کش‌باست:** در `index.html` آدرس CSS/JS را با `?v=N` بده و با هر تغییر N را بالا ببر.
12. **CSP:** `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;
    font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'` — پس هیچ CDN/اینلاین‌اسکریپتی نداریم.

---

## 🔵 بخش ۱۰ — چک‌لیست «مو به مو» (قبل از تحویل، همه را ✅ کن)

- [ ] ✅ `data-theme="dark"` پیش‌فرض + سوییچ به light با توکن‌های `[data-theme="light"]` + ذخیره در
      `localStorage['esmairo_hub_admin_theme']`
- [ ] ✅ فونت Estedad با ۴ وزن و دو بستهٔ latin/arabic و `font-display:swap`
- [ ] ✅ پس‌زمینهٔ body دقیقاً ۳ لایه radial-gradient با همان ابعاد/رنگ‌ها
- [ ] ✅ سایدبار 254px شیشه‌ای با blur(16px) + کارت فعال گرادیان آبی
- [ ] ✅ توبار 66px شیشه‌ای با h1=18px و زیرعنوان + «آخرین به‌روزرسانی»
- [ ] ✅ `.workspace` حداکثر 1340px وسط‌چین با gap=18
- [ ] ✅ ۸ کارت KPI با آیکون 32px و عدد 30px tabular و هاور translateY(-2px)
- [ ] ✅ ردیف `.grid-asymmetric` (1.35fr/1fr) و `.grid-2`
- [ ] ✅ گرادیان نوار پلن‌ها 90deg (و 270deg در RTL) + track ارتفاع 9
- [ ] ✅ جدول با هدر surface-3 و ردیف‌های clickable با هاور accent-soft + کارت‌های موبایل زیر 760px
- [ ] ✅ badge گرد با حاشیهٔ رنگی + plan-chip بزرگ‌نویس LTR
- [ ] ✅ سوییچ 44×24 با کلید 18px و تغییر جهت در RTL
- [ ] ✅ مودال 520px radius 18 + کشو min(500px,100vw) + overlayهای blur دار
- [ ] ✅ toast پایین-انتها با انیمیشن 0.18s و مدت 4200ms
- [ ] ✅ skeleton شیمر 1.3s و stateBox با آیکون 48px
- [ ] ✅ ۴ breakpoint ریسپانسیو و off-canvas شدن سایدبار در 900px
- [ ] ✅ اسکرول‌بار 7px و `prefers-reduced-motion`
- [ ] ✅ صفحهٔ ورود با کارت 440px شیشه‌ای، نوار وضعیت سرور با dot، ورود با کلید + چشم + قفل
- [ ] ✅ ۴ صفحهٔ ناوبری با همان ترتیب کارت‌ها و همان متن‌های FA/AR از بخش ۷
- [ ] ✅ SVG آیکون‌ها با stroke-width 1.9 و اندازه‌های 18/15/13

**اگر هر مورد ✅ نشد، ظاهر «مو» کم یا زیاد آمده — اصلاح کن تا همه سبز شوند.**
