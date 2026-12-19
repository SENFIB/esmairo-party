/* Three-language dictionary: EN / FA / AR. Rows are arrays in LANGS order. */
export const LANGS = ['en', 'fa', 'ar'];
export const LANG_LABEL = { en: 'English', fa: 'فارسی', ar: 'العربية' };
const LSK = 'esmairo_hub_admin_lang';

const D = {
  /* shell */
  brandSubtitle: ['Admin Panel', 'پنل مدیریت', 'لوحة الإدارة'],
  navOverview: ['Overview', 'نمای کلی', 'نظرة عامة'],
  navLicenses: ['Licenses', 'لایسنس‌ها', 'التراخيص'],
  navAudit: ['Audit Log', 'گزارش رویدادها', 'سجل التدقيق'],
  navSettings: ['Settings', 'تنظیمات', 'الإعدادات'],
  pageOverview: ['Overview', 'نمای کلی', 'نظرة عامة'],
  pageLicenses: ['Licenses', 'لایسنس‌ها', 'التراخيص'],
  pageAudit: ['Audit Log', 'گزارش رویدادها', 'سجل التدقيق'],
  pageSettings: ['Settings', 'تنظیمات', 'الإعدادات'],
  subOverview: ['Licenses, plans and live activity at a glance', 'لایسنس‌ها، پلن‌ها و فعالیت زنده در یک نگاه', 'التراخيص والخطط والنشاط في لمحة'],
  subLicenses: ['Issue, extend and revoke license keys', 'صدور، تمدید و لغو کلیدهای لایسنس', 'إصدار وتمديد وإلغاء مفاتيح الترخيص'],
  subAudit: ['Every license and payment event', 'همهٔ رویدادهای لایسنس و پرداخت', 'كل أحداث الترخيص والدفع'],
  subSettings: ['Branding, texts, security and install', 'برندینگ، متن‌ها، امنیت و نصب', 'العلامة والنصوص والأمان والتثبيت'],
  lastUpdate: ['Last updated', 'آخرین به‌روزرسانی', 'آخر تحديث'],
  lastSync: ['Last sync', 'آخرین همگام‌سازی', 'آخر مزامنة'],
  sessionPill: ['Session', 'نشست', 'الجلسة'],
  logout: ['Log out', 'خروج', 'خروج'],
  footerNote: ['Secure admin console backed by Cloudflare Worker', 'پنل مدیریت امن متصل به Cloudflare Worker', 'لوحة إدارة آمنة متصلة بـ Cloudflare Worker'],
  theme: ['Theme', 'تم', 'المظهر'],
  autoRefresh: ['Auto refresh 60s', 'به‌روزرسانی خودکار ۶۰ ثانیه', 'تحديث تلقائي ٦٠ ثانية'],

  /* login */
  loginTitle: ['Sign in to ESMAIRO Hub', 'ورود به ESMAIRO Hub', 'تسجيل الدخول إلى ESMAIRO Hub'],
  loginSub: ['Admin panel', 'پنل مدیریت', 'لوحة الإدارة'],
  loginHeading: ['Sign in', 'ورود به پنل', 'تسجيل الدخول'],
  loginHeadingSub: ['Enter the admin key to continue', 'برای ادامه کلید مدیریت را وارد کنید', 'أدخل مفتاح الإدارة للمتابعة'],
  keyLabel: ['Admin key', 'کلید مدیریت', 'مفتاح الإدارة'],
  keyPh: ['Enter the admin key', 'کلید مدیریت را وارد کنید', 'أدخل مفتاح الإدارة'],
  loginButton: ['Sign in', 'ورود', 'تسجيل الدخول'],
  serverChecking: ['Checking server…', 'در حال بررسی سرور…', 'جارٍ فحص الخادم…'],
  workerOnline: ['Server online', 'سرور آنلاین است', 'الخادم متصل'],
  workerOffline: ['Server offline', 'سرور آفلاین است', 'الخادم غير متصل'],
  workerMaintenance: ['Maintenance', 'حالت تعمیرات', 'وضع الصيانة'],
  loginNote: ['The key stays in this browser tab only (sessionStorage).', 'کلید فقط در همین تب مرورگر می‌ماند (sessionStorage).', 'يبقى المفتاح في هذا التبويب فقط (sessionStorage).'],
  invalidKey: ['Wrong admin key. Try again.', 'کلید مدیریت درست نیست. دوباره تلاش کنید.', 'مفتاح الإدارة غير صحيح. أعد المحاولة.'],
  rateLimited: ['Too many attempts. Wait a moment.', 'تلاش‌های زیاد. کمی صبر کنید.', 'محاولات كثيرة. انتظر قليلاً.'],
  retryIn: ['Retry in {s}s', 'تلاش دوباره تا {s} ثانیه', 'أعد المحاولة بعد {s} ث'],
  netErr: ['No connection to the server.', 'اتصال به سرور برقرار نیست.', 'لا اتصال بالخادم.'],

  /* shared */
  refresh: ['Refresh', 'تازه‌سازی', 'تحديث'],
  cancel: ['Cancel', 'لغو', 'إلغاء'],
  confirm: ['Confirm', 'تأیید', 'تأكيد'],
  save: ['Save', 'ذخیره', 'حفظ'],
  saving: ['Saving…', 'در حال ذخیره…', 'جارٍ الحفظ…'],
  saved: ['Saved', 'ذخیره شد', 'تم الحفظ'],
  saveFail: ['Could not save', 'ذخیره نشد', 'فشل الحفظ'],
  close: ['Close', 'بستن', 'إغلاق'],
  copy: ['Copy', 'کپی', 'نسخ'],
  copied: ['Copied', 'کپی شد', 'تم النسخ'],
  copyFail: ['Copy failed', 'کپی نشد', 'فشل النسخ'],
  loading: ['Loading…', 'در حال بارگذاری…', 'جارٍ التحميل…'],
  loadFail: ['Could not load data', 'داده‌ها بارگذاری نشد', 'تعذر تحميل البيانات'],
  retry: ['Try again', 'تلاش دوباره', 'إعادة المحاولة'],
  none: ['Nothing to show', 'چیزی برای نمایش نیست', 'لا شيء للعرض'],
  search: ['Search', 'جست‌وجو', 'بحث'],
  export: ['Export', 'خروجی', 'تصدير'],
  actions: ['Actions', 'عملیات', 'الإجراءات'],
  yes: ['Yes', 'بله', 'نعم'],
  no: ['No', 'خیر', 'لا'],
  prev: ['Prev', 'قبلی', 'السابق'],
  next: ['Next', 'بعدی', 'التالي'],
  all: ['All', 'همه', 'الكل'],
  total: ['Total', 'کل', 'الإجمالي'],
  of: ['of', 'از', 'من'],
  rowsPerPage: ['Rows', 'تعداد', 'الصفوف'],
  justNow: ['just now', 'همین حالا', 'الآن'],
  minutesAgo: ['{n} min ago', '{n} دقیقه پیش', 'قبل {n} دقيقة'],
  hoursAgo: ['{n} h ago', '{n} ساعت پیش', 'قبل {n} ساعة'],
  daysAgo: ['{n} d ago', '{n} روز پیش', 'قبل {n} يوم'],
  day: ['day', 'روز', 'يوم'],
  days: ['days', 'روز', 'يوم'],
  resOk: ['Success', 'موفق', 'ناجح'],
  resFail: ['Failed', 'ناموفق', 'فاشل'],

  /* statuses */
  status_active: ['Active', 'فعال', 'نشط'],
  status_unlimited: ['Unlimited', 'نامحدود', 'غير محدود'],
  status_soon: ['Expiring soon', 'رو به انقضا', 'ينتهي قريبًا'],
  status_expired: ['Expired', 'منقضی', 'منتهي'],
  status_trial: ['Suspended', 'تعلیق', 'معلق'],
  status_free: ['Free', 'آزاد', 'حر'],
  status_used: ['Used', 'استفاده‌شده', 'مستخدم'],

  /* dashboard */
  kpiTotal: ['Total licenses', 'کل لایسنس‌ها', 'إجمالي التراخيص'],
  kpiActive: ['Active', 'فعال', 'نشط'],
  kpiUnlimited: ['Unlimited', 'نامحدود', 'غير محدود'],
  kpiSoon: ['Expiring soon', 'رو به انقضا', 'ينتهي قريبًا'],
  kpiSuspended: ['Suspended', 'تعلیق', 'معلق'],
  kpiExpired: ['Expired', 'منقضی', 'منتهي'],
  kpiOrders24: ['Orders · 24h', 'سفارش ۲۴ ساعته', 'طلبات ٢٤ ساعة'],
  kpiFreeCodes: ['Free codes', 'کد آزاد', 'أكواد حرة'],
  footUsers: ['{n} users', '{n} کاربر', '{n} مستخدم'],
  footPercent: ['{n}% of all', '{n}٪ از کل', '{n}٪ من الكل'],
  footOrders: ['{n} paid', '{n} پرداخت‌شده', '{n} مدفوع'],
  footCodesTotal: ['{n} in total', 'از {n} کد', 'من {n} إجمالاً'],
  planDistTitle: ['Plan distribution', 'توزیع پلن‌ها', 'توزيع الخطط'],
  planDistSub: ['Licenses grouped by plan length', 'لایسنس‌ها بر اساس طول پلن', 'التراخيص حسب مدة الخطة'],
  emptyPlan: ['No plans yet', 'هنوز پلنی نیست', 'لا خطط بعد'],
  quickCheckTitle: ['Quick check', 'بررسی سریع', 'فحص سريع'],
  quickCheckSub: ['Look up a license key', 'کلید لایسنس را بررسی کنید', 'ابحث عن مفتاح ترخيص'],
  quickCheckPh: ['License key…', 'کلید لایسنس…', 'مفتاح الترخيص…'],
  quickCheckBtn: ['Check', 'بررسی', 'فحص'],
  quickCheckHelp: ['Paste a full key (SEN-…) to see its holder and state.', 'کلید کامل (SEN-…) را بچسبانید تا دارنده و وضعیتش را ببینید.', 'الصق مفتاحًا كاملاً (SEN-…) لعرض مالكه وحالته.'],
  quickCheckOk: ['Key found', 'کلید پیدا شد', 'تم العثور على المفتاح'],
  quickCheckBad: ['Key not found', 'کلید پیدا نشد', 'المفتاح غير موجود'],
  quickCheckFree: ['Free (not redeemed)', 'آزاد (استفاده‌نشده)', 'حر (غير مستخدم)'],
  watchTitle: ['Expiry watchlist', 'لیست هشدار انقضا', 'قائمة تحذير الانتهاء'],
  watchSub: ['Within {n} days', 'تا {n} روز آینده', 'خلال {n} يومًا'],
  watchAll: ['View all', 'مشاهدهٔ همه', 'عرض الكل'],
  daysLeftN: ['{n} days left', '{n} روز مانده', '{n} يوم متبقٍ'],
  emptyWatch: ['Nothing expiring soon', 'چیزی رو به انقضا نیست', 'لا شيء ينتهي قريبًا'],
  activityTitle: ['Recent activity', 'فعالیت‌های اخیر', 'النشاط الأخير'],
  activitySub: ['Last license and payment events', 'آخرین رویدادهای لایسنس و پرداخت', 'آخر أحداث الترخيص والدفع'],
  activityAll: ['View all', 'مشاهدهٔ همه', 'عرض الكل'],
  emptyActivity: ['No activity yet', 'هنوز فعالیتی نیست', 'لا نشاط بعد'],
  createLicense: ['Create license', 'ایجاد لایسنس', 'إنشاء ترخيص'],

  /* licenses */
  searchPh: ['Search key, holder, plan, or note…', 'جست‌وجوی کلید، نام، پلن یا یادداشت…', 'ابحث عن مفتاح أو مالك أو خطة أو ملاحظة…'],
  filterStatus: ['Status', 'وضعیت', 'الحالة'],
  filterPlan: ['Plan', 'پلن', 'الخطة'],
  sortBy: ['Sort', 'مرتب‌سازی', 'الترتيب'],
  sortActivity: ['Last activity', 'آخرین فعالیت', 'آخر نشاط'],
  sortDays: ['Days left', 'مانده روز', 'الأيام المتبقية'],
  sortKey: ['Key A→Z', 'کلید A→Z', 'المفتاح A→Z'],
  colKey: ['License key', 'کلید لایسنس', 'مفتاح الترخيص'],
  colHolder: ['Holder', 'دارنده', 'المالك'],
  colPlan: ['Plan', 'پلن', 'الخطة'],
  colStatus: ['Status', 'وضعیت', 'الحالة'],
  colExpiry: ['Expiry', 'انقضا', 'الانتهاء'],
  colDays: ['Days', 'روز', 'الأيام'],
  selectedN: ['{n} selected', '{n} انتخاب شده', '{n} محدد'],
  deleteSelected: ['Delete selected', 'حذف انتخاب‌شده‌ها', 'حذف المحدد'],
  confirmDeleteN: ['Delete {n} license(s)? This cannot be undone.', '{n} لایسنس حذف شود؟ بازگشتی ندارد.', 'حذف {n} ترخيص؟ لا يمكن التراجع.'],
  emptyLicenses: ['No licenses yet', 'هنوز لایسنسی نیست', 'لا تراخيص بعد'],
  emptyLicensesSub: ['Create the first license to get started.', 'برای شروع اولین لایسنس را بسازید.', 'أنشئ أول ترخيص للبدء.'],
  noResults: ['No results', 'نتیجه‌ای نیست', 'لا نتائج'],
  noResultsSub: ['Try a different search or filter.', 'جست‌وجو یا فیلتر دیگری را امتحان کنید.', 'جرّب بحثًا أو تصفية أخرى.'],
  freeKey: ['Unassigned key', 'کلید آزاد', 'مفتاح حر'],
  noKey: ['No key', 'بدون کلید', 'بدون مفتاح'],

  /* create modal */
  createTitle: ['Create license', 'ایجاد لایسنس', 'إنشاء ترخيص'],
  tabUser: ['New user', 'کاربر جدید', 'مستخدم جديد'],
  tabCode: ['New code', 'کد جدید', 'كود جديد'],
  holderName: ['Username', 'نام کاربری', 'اسم المستخدم'],
  holderPass: ['Password', 'رمز عبور', 'كلمة المرور'],
  holderDays: ['Days', 'روز', 'الأيام'],
  planLabel: ['Plan', 'پلن', 'الخطة'],
  monthsLabel: ['Months', 'ماه', 'الأشهر'],
  noteLabel: ['Note', 'یادداشت', 'ملاحظة'],
  create: ['Create', 'ایجاد', 'إنشاء'],
  created: ['Created', 'ساخته شد', 'تم الإنشاء'],
  codesGenerated: ['{n} code(s) created', '{n} کد ساخته شد', 'تم إنشاء {n} كود'],
  countLabel: ['Count', 'تعداد', 'العدد'],
  copyAll: ['Copy all', 'کپی همه', 'نسخ الكل'],
  unlimitedOpt: ['Unlimited', 'نامحدود', 'غير محدود'],

  /* drawer */
  drawerTitle: ['License details', 'جزئیات لایسنس', 'تفاصيل الترخيص'],
  basicInfo: ['Details', 'اطلاعات پایه', 'البيانات'],
  holder: ['Holder', 'دارنده', 'المالك'],
  createdAt: ['Created', 'تاریخ ساخت', 'تاريخ الإنشاء'],
  lastActivity: ['Last activity', 'آخرین فعالیت', 'آخر نشاط'],
  codesOwned: ['License codes', 'کدهای لایسنس', 'مفاتيح الترخيص'],
  opsTitle: ['Operations', 'عملیات', 'العمليات'],
  extendMonths: ['Extend (days)', 'تمدید (روز)', 'تمديد (أيام)'],
  setExact: ['Set exact days', 'تنظیم دقیق روز', 'ضبط الأيام بدقة'],
  changePass: ['Change password', 'تغییر رمز', 'تغيير كلمة المرور'],
  statusTitle: ['Status', 'وضعیت', 'الحالة'],
  makeUnlimited: ['Make unlimited', 'نامحدود کن', 'اجعله غير محدود'],
  suspend: ['Suspend', 'تعلیق', 'تعليق'],
  activate: ['Activate', 'فعال‌سازی', 'تفعيل'],
  deleteTitle: ['Delete', 'حذف', 'حذف'],
  deleteWarn: ['Deleting a user removes the account and its access for good.', 'حذف کاربر، حساب و دسترسی‌اش را برای همیشه پاک می‌کند.', 'حذف المستخدم يزيل الحساب ووصوله نهائيًا.'],
  deleteUser: ['Delete user', 'حذف کاربر', 'حذف المستخدم'],
  confirmDelete: ['Delete “{n}” for good?', '«{n}» برای همیشه حذف شود؟', 'حذف «{n}» نهائيًا؟'],
  done: ['Done', 'انجام شد', 'تم'],
  badNumber: ['Enter a valid number', 'عدد درست وارد کنید', 'أدخل رقمًا صحيحًا'],
  shortPass: ['Password needs 6+ characters', 'رمز حداقل ۶ کاراکتر', 'كلمة المرور ٦ أحرف على الأقل'],
  takenUser: ['Username already exists', 'این نام کاربری هست', 'اسم المستخدم موجود'],

  /* audit */
  auditSearch: ['Search events…', 'جست‌وجو در رویدادها…', 'ابحث في الأحداث…'],
  actionType: ['Action', 'نوع عمل', 'النوع'],
  result: ['Result', 'نتیجه', 'النتيجة'],
  resAll: ['All', 'همه', 'الكل'],
  resOkOnly: ['Success', 'موفق', 'ناجح'],
  resFailOnly: ['Failed', 'ناموفق', 'فاشل'],
  act_order_created: ['Order created', 'سفارش ایجاد شد', 'تم إنشاء طلب'],
  act_order_paid: ['Payment confirmed', 'پرداخت تأیید شد', 'تم تأیید الدفع'],
  act_code_created: ['Code generated', 'کد ساخته شد', 'تم إنشاء كود'],
  act_code_redeemed: ['Code redeemed', 'کد مصرف شد', 'تم استخدام الكود'],
  act_license_extended: ['License extended', 'لایسنس تمدید شد', 'تم تمديد الترخيص'],
  act_license_revoked: ['License revoked', 'لایسنس لغو شد', 'تم إلغاء الترخيص'],
  act_license_created: ['License created', 'لایسنس ساخته شد', 'تم إنشاء ترخيص'],
  act_license_deleted: ['License deleted', 'لایسنس حذف شد', 'تم حذف الترخيص'],
  eventTarget: ['target', 'هدف', 'الهدف'],
  emptyAudit: ['No events', 'رویدادی نیست', 'لا أحداث'],
  emptyAuditSub: ['Events appear here as soon as they happen.', 'رویدادها همین‌جا ثبت می‌شوند.', 'تظهر الأحداث هنا فور حدوثها.'],

  /* settings */
  generalTitle: ['General', 'اطلاعات عمومی', 'عام'],
  generalSub: ['Theme, language and refresh behaviour', 'تم، زبان و رفتار به‌روزرسانی', 'المظهر واللغة والتحديث'],
  darkSwitch: ['Dark mode', 'حالت تیره', 'الوضع الداكن'],
  darkSwitchDesc: ['Switch between dark and light tokens.', 'بین توکن‌های تیره و روشن جابه‌جا شو.', 'بدّل بين الوضع الداكن والفاتح.'],
  autoSwitch: ['Auto refresh', 'به‌روزرسانی خودکار', 'التحديث التلقائي'],
  autoSwitchDesc: ['Re-fetch data every 60 seconds while the tab is visible.', 'هر ۶۰ ثانیه داده‌ها را تازه می‌کند (وقتی تب باز است).', 'يعيد جلب البيانات كل ٦٠ ثانية أثناء ظهور التبويب.'],
  langSwitch: ['Language', 'زبان', 'اللغة'],
  langSwitchDesc: ['Applies to the whole panel and sets the text direction.', 'برای کل پنل و جهت متن اعمال می‌شود.', 'يُطبق على اللوحة كلها ويضبط اتجاه النص.'],
  brandingTitle: ['Branding', 'برندینگ', 'العلامة'],
  brandingSub: ['App name shown inside the product', 'نام برنامه که داخل محصول دیده می‌شود', 'اسم التطبيق داخل المنتج'],
  brandFa: ['Persian name', 'نام فارسی', 'الاسم الفارسي'],
  brandEn: ['English name', 'نام انگلیسی', 'الاسم الإنجليزي'],
  brandAr: ['Arabic name', 'نام عربی', 'الاسم العربي'],
  preview: ['Preview', 'پیش‌نمایش', 'معاينة'],
  textsTitle: ['Texts', 'متن‌ها', 'النصوص'],
  textsSub: ['Powered-by, contact and website', 'متن قدرت‌گرفته، تماس و سایت', 'نص الدعم والتواصل والموقع'],
  powerFa: ['Powered by · FA', 'قدرت گرفته از · فارسی', 'مدعوم من · فارسي'],
  powerEn: ['Powered by · EN', 'قدرت گرفته از · انگلیسی', 'مدعوم من · إنجليزي'],
  powerAr: ['Powered by · AR', 'قدرت گرفته از · عربی', 'مدعوم من · عربي'],
  contactLabel: ['Contact text', 'متن تماس', 'نص التواصل'],
  siteLabel: ['Website URL', 'آدرس سایت', 'رابط الموقع'],
  siteHelp: ['Must start with https://', 'باید با https:// شروع شود', 'يجب أن يبدأ بـ https://'],
  badSite: ['URL must start with https://', 'آدرس باید با https:// شروع شود', 'يجب أن يبدأ الرابط بـ https://'],
  installTitle: ['Install as app', 'نصب مثل برنامه', 'التثبيت كتطبيق'],
  installSub: ['Install the panel with its own window and icon', 'پنل را با پنجره و آیکن مستقل نصب کن', 'ثبّت اللوحة بنافذة وأيقونة خاصة'],
  installBtn: ['Install panel', 'نصب پنل', 'تثبيت اللوحة'],
  installHelp: ['If the button is missing: browser menu → Install app.', 'اگر دکمه نیامد: منوی مرورگر ← Install app.', 'إن لم يظهر الزر: قائمة المتصفح ← Install app.'],
  securityTitle: ['Security', 'امنیت', 'الأمان'],
  securitySub: ['This browser session only', 'فقط همین نشست مرورگر', 'جلسة هذا المتصفح فقط'],
  sessionKey: ['Session key', 'کلید نشست', 'مفتاح الجلسة'],
  revokeSession: ['Sign out', 'خروج از نشست', 'تسجيل الخروج'],
  serviceTitle: ['Service info', 'اطلاعات سرویس', 'معلومات الخدمة'],
  version: ['Version', 'نسخه', 'الإصدار'],
  domain: ['Allowed domain', 'دامنهٔ مجاز', 'النطاق المسموح'],
  apiKeySet: ['Admin key configured', 'کلید مدیریت تنظیم شده', 'مفتاح الإدارة مضبوط'],
  tokenSecretSet: ['Token secret configured', 'کلید توکن تنظیم شده', 'سر التوكن مضبوط'],
  turnSet: ['TURN (calls) configured', 'TURN (تماس) تنظیم شده', 'TURN (المكالمات) مضبوط'],
  publicInfo: ['Environment', 'محیط', 'البيئة'],
  codesTab: ['Codes', 'کدها', 'الأكواد'],
  masked: ['masked', 'ماسک‌دار', 'مقنّع'],
  full: ['full', 'کامل', 'كامل'],
};

let lang = 'fa';
try {
  const saved = localStorage.getItem(LSK);
  if (LANGS.includes(saved)) lang = saved;
} catch {}

export function getLang() {
  return lang;
}

export function setLang(next) {
  lang = LANGS.includes(next) ? next : 'fa';
  try { localStorage.setItem(LSK, lang); } catch {}
  document.documentElement.lang = lang;
  return lang;
}

export const dirOf = (l = lang) => (l === 'en' ? 'ltr' : 'rtl');

export function t(key, vars) {
  const row = D[key];
  let s = row ? (row[LANGS.indexOf(lang)] || row[0]) : key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) s = s.split('{' + k + '}').join(String(v));
  }
  return s;
}

export function actionLabel(action) {
  const key = 'act_' + String(action || '');
  return D[key] ? t(key) : String(action || '');
}

export const hasKey = (key) => Object.prototype.hasOwnProperty.call(D, key);
