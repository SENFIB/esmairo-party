(function(){'use strict';
var SEN=window.SEN;if(!SEN)return;
SEN.mods=SEN.mods||[];SEN.mods.push('4d');
var UA=navigator.userAgent||'',ISAPP=/Electron/i.test(UA),SA=(ISAPP&&window.senApp)?window.senApp:null;
function q(s,r){return (r||document).querySelector(s)}
function LSg(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function T(k,o){return SEN.t?SEN.t(k,o):k}
function TN(k){return T(ISAPP?k+'App':k)}
function esc(s){return SEN.esc?SEN.esc(s):String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
if(SEN.addI18n)SEN.addI18n({
fa:{'pl.subs':'زیرنویس','pl.audio':'صدا و دوبله','pl.off':'خاموش','pl.addSub':'افزودن فایل زیرنویس (srt / vtt / ass)','pl.addDub':'افزودن فایل صدای دوبله','pl.orig':'صدای اصلی فیلم','pl.delay':'تأخیر','pl.size':'اندازهٔ متن','pl.unlock':'برای باز کردن به راست بکشید','pl.embSub':'داخل فایل','pl.rm':'حذف','pl.nonav':'برای رفتن به مورد بعد، ابتدا از تب کتابخانه فهرست «امشب» را بسازید.','pl.badSub':'این فایل زیرنویس قابل‌خواندن نبود.',
'pl.codec':'این فایل تصویر قابل‌نمایش ندارد؛ مرورگر کدک تصویر آن (معمولاً H.265 / HEVC) را پشتیبانی نمی‌کند و فقط صدا پخش می‌شود. راه‌حل: فایل را با برنامهٔ رایگان HandBrake به MP4 (H.264) تبدیل کنید.',
'pl.subHint':'زیرنویس فقط روی دستگاه شما بارگذاری می‌شود و برای دیگران فرستاده نمی‌شود؛ هر دوست می‌تواند زیرنویس خودش را بگذارد.','pl.dubHint':'هر دوست می‌تواند دوبلهٔ دلخواه خودش را بگذارد؛ این صدا فقط روی دستگاه خودش پخش می‌شود.',
'pl.noTracks':'اگر فیلم چند صدا دارد و اینجا فقط یک گزینه می‌بینی: مرورگر نمی‌تواند دوبلهٔ داخل فیلم (AC3 یا DTS) را پخش کند. از برنامهٔ ویندوز استفاده کن، یا از دوستی که برنامهٔ ویندوز دارد بخواه فیلم را با «پخش فیلم از دستگاه من» پخش کند تا دوبله‌ها برای تو هم بیاید. یا دوبله را به‌صورت فایل جدا اضافه کن.',
'pl.noTracksApp':'این فایل صدای قابل‌تعویض دیگری ندارد. اگر فیلم چند صدا دارد، صدای دوبله را می‌توانی به‌صورت فایل جدا اضافه کنی.',
'pl.mkSub':'زیرنویس‌های داخل فایل فیلم','pl.mkBusy':'در حال خواندن زیرنویس از داخل فایل','pl.mkImg':'تصویری؛ قابل‌نمایش نیست','pl.mkErr':'خواندن این زیرنویس ممکن نشد','pl.mkAud':'صداهای داخل این فایل',
'pl.mkAudNote':'این فایل چند صدا دارد، ولی مرورگر نمی‌تواند آن‌ها را پخش کند (دوبله‌ها معمولاً AC3 یا DTS هستند). از برنامهٔ ویندوز استفاده کن، یا از دوستی که برنامهٔ ویندوز دارد بخواه فیلم را با «پخش فیلم از دستگاه من» پخش کند.',
'pl.mkAudNoteApp':'این فایل چند صدا دارد، ولی برنامه فقط یکی از آن‌ها را می‌تواند پخش کند. معمولاً دوبله‌ها با کدک AC3 یا DTS هستند که پخش نمی‌شوند. فایل را یک‌بار با برنامهٔ رایگان HandBrake به MP4 با صدای AAC تبدیل کن؛ بعد از آن همهٔ صداها قابل‌انتخاب می‌شوند.',
'pl.mkAudLost':'بعضی صداهای این فایل (معمولاً AC3 یا DTS) قابل‌پخش نیستند و در فهرست بالا نیامده‌اند. برای داشتن آن‌ها از برنامهٔ ویندوز استفاده کن یا فایل را با HandBrake به صدای AAC تبدیل کن.',
'pl.mkAudLostApp':'بعضی صداهای این فایل (معمولاً AC3 یا DTS) قابل‌پخش نیستند و در فهرست بالا نیامده‌اند. برای داشتن آن‌ها فایل را با برنامهٔ رایگان HandBrake به صدای AAC تبدیل کن.',
'dx.look':'در حال خواندن صداهای فیلم…','dx.open':'در حال باز کردن صدا…','dx.hint':'دوبله از داخل فیلم و بی‌درنگ پخش می‌شود؛ منتظر آماده‌سازی نمی‌مانی و چیزی ذخیره نمی‌شود.',
'dx.lvhint':'این صداها از دستگاه پخش‌کننده می‌رسند؛ فقط صدای انتخابی تو اینترنت مصرف می‌کند.',
'dx.lvnone':'فرستنده دوبله‌ای اعلام نکرده است. دوبله‌ها فقط وقتی می‌آیند که فرستنده برنامهٔ ویندوز داشته باشد و فیلم چند صدا داشته باشد.',
'dx.err':'باز کردن این صدا از فیلم ممکن نشد','dx.nopath':'برنامه مسیر فایل این فیلم را نمی‌شناسد؛ فیلم را دوباره با «انتخاب فایل» باز کن.','dx.none':'در این فیلم صدای قابل‌جداکردنی پیدا نشد.','dx.busy':'صدا در حال باز شدن است؛ لحظه‌ای صبر کن.',
'nm.title':'شبکهٔ برنامه','nm.cur':'حالت فعلی','nm.online':'🌐 آنلاین (با اینترنت)','nm.local':'📶 شبکهٔ محلی (بدون اینترنت)','nm.toLocal':'شبکهٔ محلی (بدون اینترنت)','nm.toLocalD':'فیلم را از همین دستگاه برای دوستانِ هم‌وای‌فای پخش کن؛ اینترنت لازم نیست.','nm.toOnline':'آنلاین (با اینترنت)','nm.toOnlineD':'برگشت به حالت معمولی با اینترنت.',
'nm.cfmLocal':'برنامه به حالت «شبکهٔ محلی» می‌رود. حساب و اتاق‌های این حالت جدا از حالت آنلاین است و هر نام و رمزی پذیرفته می‌شود. ادامه می‌دهی؟',
'nm.cfmOnline':'به حالت آنلاین برمی‌گردی و دوستانی که به این دستگاه وصل‌اند قطع می‌شوند. ادامه می‌دهی؟','nm.go':'ادامه','nm.no':'انصراف',
'nm.addr':'آدرس برای دوستان (با ضربه کپی می‌شود)','nm.noaddr':'به هیچ شبکه‌ای وصل نیستی. وای‌فای را وصل کن یا هات‌اسپات ویندوز را روشن کن.',
'nm.help':'دوستان باید به همین وای‌فای یا هات‌اسپات وصل باشند و آدرس را در مرورگر باز کنند. اگر ویندوز دربارهٔ فایروال پرسید، «اجازه بده» را برای Private و Public بزن.','nm.copied':'آدرس کپی شد','nm.fail':'تغییر حالت ناموفق بود',
'dx.ownnone':'از داخل این فیلم صدای دیگری خوانده نشد. دوبله‌های داخل فیلم فقط با برنامهٔ ویندوز خوانده می‌شود؛ می‌توانی دوبله را به‌صورت فایل جدا هم اضافه کنی.',
'dr.title':'دوبله از دستگاه دوستان','dr.hint':'این دوبله‌ها از دستگاه دوستی می‌رسد که برنامهٔ ویندوز و همین فیلم را دارد و روی فیلم خودت پخش می‌شود. اگر صدا کمی جلو یا عقب بود از «تأخیر» استفاده کن.',
'dr.none':'دوبلهٔ داخل فیلم وقتی در دسترس می‌شود که حداقل یک نفر در اتاق برنامهٔ ویندوز و همین فیلم را باز کرده باشد؛ فعلاً کسی نیست.','dr.fail':'ارتباط دوبله با دستگاه دوست قطع شد',
'an.addr':'آدرس کامپیوتر (همان که در برنامهٔ ویندوز نوشته شده)','an.go':'اتصال به شبکهٔ محلی','an.back':'برگشت به آنلاین','an.cur':'آدرس فعلی','an.bad':'آدرس درست نیست. مثال: 192.168.1.5:8787',
'an.cfm':'به کامپیوتر در شبکهٔ محلی وصل می‌شوی. حساب و اتاق‌های آنجا جدا از حالت آنلاین است. گوشی و کامپیوتر باید به یک وای‌فای باشند و برنامهٔ ویندوز باز و در حالت «شبکهٔ محلی» باشد. ادامه می‌دهی؟','an.cfmBack':'به حالت آنلاین برمی‌گردی. ادامه می‌دهی؟',
'an.help':'در برنامهٔ ویندوز به ⚙️ تنظیمات برو و آدرسِ بخش «شبکهٔ برنامه» را اینجا بنویس. اگر باز نشد، دکمهٔ برگشت گوشی را بزن تا به حالت آنلاین برگردی.','an.toLocalD':'آدرس کامپیوتر را در تنظیمات وارد کن و بدون اینترنت وصل شو.','an.chipL':'📶 محلی','an.chipO':'🌐 آنلاین',
'ph.go':'📱 ساخت شبکه روی همین گوشی','ph.cfm':'شبکهٔ محلی روی همین گوشی ساخته می‌شود و دوستانت با آدرسی که پایین صفحه نشان داده می‌شود (در مرورگرشان) وارد می‌شوند. تا وقتی دوستان تماشا می‌کنند برنامه باید باز و صفحه روشن بماند. اگر صفحه باز نشد، دکمهٔ برگشت گوشی را بزن. ادامه می‌دهی؟',
'ph.help':'این گزینه فقط وقتی کار می‌کند که برنامه با نسخهٔ «سرور گوشی» ساخته شده باشد. هات‌اسپات گوشی را روشن کن یا به وای‌فای وصل باش تا دوستان بتوانند وصل شوند.',
'an.cfmWeb':'به شبکهٔ محلی وصل می‌شوی (آدرسی که صاحب شبکه نشان می‌دهد). حساب و اتاق‌های آنجا جدا از حالت آنلاین است. دستگاه تو و دستگاه صاحب شبکه باید به یک وای‌فای باشند و برنامه روی آن دستگاه در حالت شبکهٔ محلی باز باشد. ادامه می‌دهی؟',
'an.helpWeb':'آدرسی را که صاحب شبکه (برنامهٔ ویندوز یا گوشی) در تنظیمات نشان می‌دهد اینجا بنویس. اگر لایسنس فعال داری با همان حساب وارد می‌شوی؛ اگر نه، فقط یک نام می‌نویسی. برای برگشت، «برگشت به آنلاین» را بزن.',
'vt.video':'فیلم','vt.audio':'موزیک','pv.noA':'پخش‌کنندهٔ موزیک خالی است. اکنون «{name}» در پخش‌کنندهٔ فیلم پخش می‌شود.','pv.noV':'پخش‌کنندهٔ فیلم خالی است. اکنون «{name}» در پخش‌کنندهٔ موزیک پخش می‌شود.','pv.goV':'رفتن به فیلم','pv.goA':'رفتن به موزیک','pv.pickA':'انتخاب آهنگ','pv.pickV':'انتخاب فیلم'},
en:{'pl.subs':'Subtitles','pl.audio':'Audio & dubbing','pl.off':'Off','pl.addSub':'Add subtitle file (srt / vtt / ass)','pl.addDub':'Add dubbing audio file','pl.orig':'Original audio','pl.delay':'Delay','pl.size':'Text size','pl.unlock':'Swipe right to unlock','pl.embSub':'embedded','pl.rm':'Remove','pl.nonav':'Build the "Tonight" list in the Library tab first.','pl.badSub':'Could not read this subtitle file.',
'pl.codec':'No picture can be shown: the browser does not support this video codec (usually H.265 / HEVC), so only sound plays. Fix: convert to MP4 (H.264) with the free HandBrake.',
'pl.subHint':'Subtitles are loaded only on your device and are not sent to others; each friend can use their own.','pl.dubHint':'Each friend can add their own dubbing; the audio plays only on their device.',
'pl.noTracks':'If the movie has several audio tracks but you see only one option: browsers cannot play dubs inside the movie (AC3 or DTS). Use the Windows app, or ask a friend with the Windows app to share the movie with "Play a movie from my device" so the dubs reach you too. Or add the dub as a separate audio file.',
'pl.noTracksApp':'This file has no other switchable audio. If the movie has several audio tracks, you can add the dub as a separate audio file.',
'pl.mkSub':'Subtitles inside the movie file','pl.mkBusy':'Reading subtitles from the file','pl.mkImg':'image-based; cannot be shown','pl.mkErr':'Could not read this subtitle','pl.mkAud':'Audio tracks in this file',
'pl.mkAudNote':'This file has several audio tracks, but the browser cannot play them (dubs are usually AC3 or DTS). Use the Windows app, or ask a friend with the Windows app to share the movie with "Play a movie from my device".',
'pl.mkAudNoteApp':'This file has several audio tracks, but the app can play only one of them. Dubs are usually AC3 or DTS, which cannot be played. Convert the file once with the free HandBrake to MP4 with AAC audio, then all tracks become selectable.',
'pl.mkAudLost':'Some audio tracks in this file (usually AC3 or DTS) cannot be played and are not in the list above. To get them use the Windows app or convert the file to AAC audio with HandBrake.',
'pl.mkAudLostApp':'Some audio tracks in this file (usually AC3 or DTS) cannot be played and are not in the list above. Convert the file to AAC audio with the free HandBrake to get them.',
'dx.look':'Reading the movie audio tracks…','dx.open':'Opening the audio…','dx.hint':'The dub plays instantly from inside the movie; no waiting and nothing is saved.',
'dx.lvhint':'These tracks come from the sender device; only the one you choose uses internet.',
'dx.lvnone':'The sender has not offered any dub. Dubs appear only when the sender uses the Windows app and the movie has several audio tracks.',
'dx.err':'Could not open this audio from the movie','dx.nopath':'The app does not know this movie file path; open the movie again with "Pick file".','dx.none':'No extractable audio was found in this movie.','dx.busy':'The audio is opening; wait a moment.',
'nm.title':'App network','nm.cur':'Current mode','nm.online':'🌐 Online (internet)','nm.local':'📶 Local network (no internet)','nm.toLocal':'Local network (no internet)','nm.toLocalD':'Play the movie from this device for friends on the same WiFi; no internet needed.','nm.toOnline':'Online (internet)','nm.toOnlineD':'Go back to the normal mode with internet.',
'nm.cfmLocal':'The app will switch to Local network mode. Accounts and rooms here are separate from Online mode and any name and password are accepted. Continue?',
'nm.cfmOnline':'You will go back to Online mode and friends connected to this device will be disconnected. Continue?','nm.go':'Continue','nm.no':'Cancel',
'nm.addr':'Address for friends (tap to copy)','nm.noaddr':'You are not connected to any network. Connect to WiFi or turn on the Windows hotspot.',
'nm.help':'Friends must be on the same WiFi or hotspot and open the address in a browser. If Windows asks about the firewall, choose Allow for both Private and Public.','nm.copied':'Address copied','nm.fail':'Could not switch mode',
'dx.ownnone':'No other audio was read from this movie. Dubs inside a movie are read only by the Windows app; you can also add a dub as a separate file.',
'dr.title':'Dubs from friends\' devices','dr.hint':'These dubs come from a friend who has the Windows app and the same movie, and play over your own copy. If the sound is slightly early or late, use "Delay".',
'dr.none':'Dubs inside the movie become available when at least one person in the room has the Windows app with the same movie open; nobody does right now.','dr.fail':'The dub connection to the friend\'s device was lost',
'an.addr':'Computer address (as shown in the Windows app)','an.go':'Connect to local network','an.back':'Back to online','an.cur':'Current address','an.bad':'The address is not valid. Example: 192.168.1.5:8787',
'an.cfm':'You will connect to the computer on the local network. Accounts and rooms there are separate from Online mode. The phone and the computer must be on the same WiFi and the Windows app must be open in Local network mode. Continue?','an.cfmBack':'You will go back to Online mode. Continue?',
'an.help':'In the Windows app open ⚙️ Settings and type the address from "App network" here. If it does not open, press the phone\'s back button to return to Online.','an.toLocalD':'Enter the computer address in Settings and connect without internet.','an.chipL':'📶 Local','an.chipO':'🌐 Online',
'ph.go':'📱 Create network on this phone','ph.cfm':'A local network will be created on this phone. Friends open the address shown at the bottom of the page in their browser. While friends watch, the app must stay open and the screen on. If the page does not open, press the phone\'s back button. Continue?',
'ph.help':'This works only if the app was built with the "phone server" version. Turn on the phone hotspot or connect to WiFi so friends can join.',
'an.cfmWeb':'You will connect to the local network (the address the network owner shows). Accounts and rooms there are separate from Online mode. Your device and the owner\'s device must be on the same WiFi and the app on that device must be in Local network mode. Continue?',
'an.helpWeb':'Type the address that the network owner (Windows app or phone) shows in Settings. If you have an active license you enter with the same account; if not, just type a name. Press "Back to online" to return.',
'vt.video':'Movie','vt.audio':'Music','pv.noA':'The music player is empty. "{name}" is playing in the movie player.','pv.noV':'The movie player is empty. "{name}" is playing in the music player.','pv.goV':'Go to movie','pv.goA':'Go to music','pv.pickA':'Pick a song','pv.pickV':'Pick a movie'},
ar:{'pl.subs':'الترجمة','pl.audio':'الصوت والدبلجة','pl.off':'إيقاف','pl.addSub':'إضافة ملف ترجمة (srt / vtt / ass)','pl.addDub':'إضافة ملف صوت الدبلجة','pl.orig':'الصوت الأصلي','pl.delay':'التأخير','pl.size':'حجم النص','pl.unlock':'اسحب لليمين لفتح القفل','pl.embSub':'داخل الملف','pl.rm':'حذف','pl.nonav':'أنشئ قائمة «الليلة» من تبويب المكتبة أولاً.','pl.badSub':'تعذرت قراءة ملف الترجمة.',
'pl.codec':'لا يمكن عرض الصورة: المتصفح لا يدعم ترميز الفيديو (غالباً H.265 / HEVC) فيُشغَّل الصوت فقط. الحل: حوّل الملف إلى MP4 (H.264) ببرنامج HandBrake المجاني.',
'pl.subHint':'تُحمَّل الترجمة على جهازك فقط ولا تُرسل للآخرين؛ لكل صديق ترجمته.','pl.dubHint':'يمكن لكل صديق إضافة دبلجته؛ يُشغَّل الصوت على جهازه فقط.',
'pl.noTracks':'إذا كان للفيلم عدة مسارات صوتية وترى خياراً واحداً فقط: لا تستطيع المتصفحات تشغيل الدبلجة داخل الفيلم (AC3 أو DTS). استخدم تطبيق ويندوز، أو اطلب من صديق لديه تطبيق ويندوز بث الفيلم عبر «تشغيل فيلم من جهازي» لتصلك الدبلجات أيضاً. أو أضف الدبلجة كملف صوتي منفصل.',
'pl.noTracksApp':'لا يحتوي هذا الملف على صوت آخر قابل للتبديل. إذا كان للفيلم عدة مسارات صوتية يمكنك إضافة الدبلجة كملف صوتي منفصل.',
'pl.mkSub':'الترجمات داخل ملف الفيلم','pl.mkBusy':'جارٍ قراءة الترجمة من الملف','pl.mkImg':'صورية؛ لا يمكن عرضها','pl.mkErr':'تعذرت قراءة هذه الترجمة','pl.mkAud':'المسارات الصوتية في هذا الملف',
'pl.mkAudNote':'لهذا الملف عدة مسارات صوتية لكن المتصفح لا يستطيع تشغيلها (الدبلجات عادةً AC3 أو DTS). استخدم تطبيق ويندوز، أو اطلب من صديق لديه تطبيق ويندوز بث الفيلم عبر «تشغيل فيلم من جهازي».',
'pl.mkAudNoteApp':'لهذا الملف عدة مسارات صوتية لكن التطبيق يستطيع تشغيل واحد منها فقط. الدبلجات عادةً بترميز AC3 أو DTS ولا يمكن تشغيلها. حوّل الملف مرة واحدة ببرنامج HandBrake المجاني إلى MP4 بصوت AAC فتصبح كل المسارات قابلة للاختيار.',
'pl.mkAudLost':'بعض المسارات الصوتية في هذا الملف (غالباً AC3 أو DTS) لا يمكن تشغيلها ولم تظهر في القائمة أعلاه. للحصول عليها استخدم تطبيق ويندوز أو حوّل الملف إلى صوت AAC ببرنامج HandBrake.',
'pl.mkAudLostApp':'بعض المسارات الصوتية في هذا الملف (غالباً AC3 أو DTS) لا يمكن تشغيلها ولم تظهر في القائمة أعلاه. حوّل الملف إلى صوت AAC ببرنامج HandBrake المجاني للحصول عليها.',
'dx.look':'جارٍ قراءة المسارات الصوتية للفيلم…','dx.open':'جارٍ فتح الصوت…','dx.hint':'تُشغَّل الدبلجة فوراً من داخل الفيلم؛ لا انتظار ولا حفظ.',
'dx.lvhint':'تصل هذه الأصوات من جهاز المرسل؛ الصوت الذي تختاره فقط يستهلك الإنترنت.',
'dx.lvnone':'لم يعرض المرسل أي دبلجة. تظهر الدبلجات فقط إذا كان المرسل يستخدم تطبيق ويندوز وللفيلم عدة مسارات صوتية.',
'dx.err':'تعذر فتح هذا الصوت من الفيلم','dx.nopath':'التطبيق لا يعرف مسار ملف هذا الفيلم؛ افتح الفيلم من جديد بـ «اختيار ملف».','dx.none':'لم يتم العثور على صوت قابل للاستخراج في هذا الفيلم.','dx.busy':'يتم فتح الصوت؛ انتظر لحظة.',
'nm.title':'شبكة التطبيق','nm.cur':'الوضع الحالي','nm.online':'🌐 أونلاين (بالإنترنت)','nm.local':'📶 شبكة محلية (بدون إنترنت)','nm.toLocal':'شبكة محلية (بدون إنترنت)','nm.toLocalD':'شغّل الفيلم من هذا الجهاز لأصدقائك على نفس الواي فاي؛ لا حاجة للإنترنت.','nm.toOnline':'أونلاين (بالإنترنت)','nm.toOnlineD':'العودة إلى الوضع العادي مع الإنترنت.',
'nm.cfmLocal':'سينتقل التطبيق إلى وضع الشبكة المحلية. الحسابات والغرف هنا منفصلة عن وضع الأونلاين ويُقبل أي اسم وكلمة مرور. هل تتابع؟',
'nm.cfmOnline':'ستعود إلى وضع الأونلاين وسيُقطع اتصال الأصدقاء المتصلين بهذا الجهاز. هل تتابع؟','nm.go':'متابعة','nm.no':'إلغاء',
'nm.addr':'العنوان للأصدقاء (اضغط للنسخ)','nm.noaddr':'أنت غير متصل بأي شبكة. اتصل بالواي فاي أو شغّل نقطة اتصال ويندوز.',
'nm.help':'يجب أن يكون الأصدقاء على نفس الواي فاي أو نقطة الاتصال ويفتحوا العنوان في المتصفح. إذا سأل ويندوز عن الجدار الناري اختر السماح للشبكتين الخاصة والعامة.','nm.copied':'تم نسخ العنوان','nm.fail':'تعذر تغيير الوضع',
'dx.ownnone':'لم تتم قراءة صوت آخر من هذا الفيلم. تُقرأ الدبلجات داخل الفيلم بتطبيق ويندوز فقط؛ يمكنك أيضاً إضافة دبلجة كملف منفصل.',
'dr.title':'دبلجات من أجهزة الأصدقاء','dr.hint':'تصل هذه الدبلجات من صديق لديه تطبيق ويندوز ونفس الفيلم وتُشغَّل فوق نسختك. إذا كان الصوت متقدماً أو متأخراً قليلاً استخدم «التأخير».',
'dr.none':'تتوفر الدبلجات داخل الفيلم عندما يفتح شخص واحد على الأقل في الغرفة تطبيق ويندوز مع نفس الفيلم؛ لا أحد حالياً.','dr.fail':'انقطع اتصال الدبلجة بجهاز الصديق',
'an.addr':'عنوان الكمبيوتر (كما يظهر في تطبيق ويندوز)','an.go':'الاتصال بالشبكة المحلية','an.back':'العودة إلى الأونلاين','an.cur':'العنوان الحالي','an.bad':'العنوان غير صحيح. مثال: 192.168.1.5:8787',
'an.cfm':'ستتصل بالكمبيوتر على الشبكة المحلية. الحسابات والغرف هناك منفصلة عن وضع الأونلاين. يجب أن يكون الهاتف والكمبيوتر على نفس الواي فاي وأن يكون تطبيق ويندوز مفتوحاً في وضع الشبكة المحلية. هل تتابع؟','an.cfmBack':'ستعود إلى وضع الأونلاين. هل تتابع؟',
'an.help':'في تطبيق ويندوز افتح ⚙️ الإعدادات واكتب هنا العنوان من قسم «شبكة التطبيق». إذا لم يفتح، اضغط زر الرجوع في الهاتف للعودة إلى الأونلاين.','an.toLocalD':'أدخل عنوان الكمبيوتر في الإعدادات واتصل بدون إنترنت.','an.chipL':'📶 محلي','an.chipO':'🌐 أونلاين',
'ph.go':'📱 إنشاء شبكة على هذا الهاتف','ph.cfm':'سيتم إنشاء شبكة محلية على هذا الهاتف. يفتح أصدقاؤك العنوان الظاهر أسفل الصفحة في متصفحهم. يجب أن يبقى التطبيق مفتوحاً والشاشة مضاءة أثناء المشاهدة. إذا لم تفتح الصفحة اضغط زر الرجوع في الهاتف. هل تتابع؟',
'ph.help':'يعمل هذا فقط إذا بُني التطبيق بنسخة «خادم الهاتف». شغّل نقطة اتصال الهاتف أو اتصل بالواي فاي ليتمكن الأصدقاء من الانضمام.',
'an.cfmWeb':'ستتصل بالشبكة المحلية (العنوان الذي يعرضه صاحب الشبكة). الحسابات والغرف هناك منفصلة عن وضع الأونلاين. يجب أن يكون جهازك وجهاز صاحب الشبكة على نفس الواي فاي وأن يكون التطبيق على ذلك الجهاز في وضع الشبكة المحلية. هل تتابع؟',
'an.helpWeb':'اكتب هنا العنوان الذي يعرضه صاحب الشبكة (تطبيق ويندوز أو الهاتف) في الإعدادات. إذا كان لديك ترخيص فعّال تدخل بنفس الحساب؛ وإلا اكتب اسماً فقط. للعودة اضغط «العودة إلى الأونلاين».',
'vt.video':'فيلم','vt.audio':'موسيقى','pv.noA':'مشغّل الموسيقى فارغ. يُشغَّل «{name}» الآن في مشغّل الفيلم.','pv.noV':'مشغّل الفيلم فارغ. يُشغَّل «{name}» الآن في مشغّل الموسيقى.','pv.goV':'الذهاب إلى الفيلم','pv.goA':'الذهاب إلى الموسيقى','pv.pickA':'اختيار أغنية','pv.pickV':'اختيار فيلم'}
});
var VX={mp4:1,mkv:1,mov:1,avi:1,m4v:1,wmv:1,flv:1,'3gp':1,mpg:1,mpeg:1,ts:1},AX={mp3:1,m4a:1,aac:1,wav:1,flac:1,oga:1,opus:1,wma:1,amr:1,mka:1};
function extOf(s){var m=String(s||'').trim().split('?')[0].match(/\.([a-z0-9]{2,5})$/i);return m?m[1].toLowerCase():''}
function fmt(s){s=Math.max(0,Math.floor(s||0));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+('0'+m).slice(-2):m)+':'+('0'+x).slice(-2)}
function cleanName(n){return String(n||'').replace(/\.[a-z0-9]{2,5}$/i,'')}
function mk(m){return m?(m.key||m.url||((m.name||'')+':'+(m.size||''))):''}
var SW='stroke="currentColor" stroke-width="2" stroke-linecap="round"',SWJ=SW+' stroke-linejoin="round"';
var RW='<g fill="none" '+SWJ+'><path d="M5 12a7 7 0 1 0 2.2-5.1"/><path d="M5 4v4h4"/></g>',TX10='<text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',SPK='<path d="M3 9v6h4l5 4V5L7 9z"/>';
var P_={play:'<path d="M8 5v14l11-7z"/>',pause:'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>',prev:'<path d="M6 6h2.2v12H6zM19 6v12L9.5 12z"/>',next:'<path d="M15.8 6H18v12h-2.2zM5 6l9.5 6L5 18z"/>',
vol:SPK+'<path d="M15.5 8.5a5 5 0 0 1 0 7" fill="none" '+SW+'/>',mute:SPK+'<path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" '+SW+'/>',
fs:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" '+SWJ+'/>',xfs:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" '+SWJ+'/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/>',
gear:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9" fill="none" '+SW+'/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
b10:RW+TX10,f10:'<g transform="translate(24 0) scale(-1 1)" fill="none" '+SWJ+'><path d="M5 12a7 7 0 1 0 2.2-5.1"/><path d="M5 4v4h4"/></g>'+TX10};
function ic(n,c){return '<svg class="ic '+(c||'')+'" viewBox="0 0 24 24" fill="currentColor">'+P_[n]+'</svg>'}
var S={vol:Math.min(1,Math.max(0,+LSg('sen-vol',1))),muted:false,lock:false,menu:false,hideT:0,lkT:0,drag:false,df:0,cues:null,subName:'',subOff:0,subSize:+LSg('sen-subsz',22)||22,embIdx:-1,embText:'',shown:null,dub:null,dubOff:0,dubLat:.7,warnOff:'',curKey:null,kind:'',cssfs:false,lastMedia:0,mm:0,pt:'',title:'',mk:null,mkSel:null,mkScan:0,mkId:0,mkPct:0,ff:null,ffId:0,ffSrc:'',fx:null,fxId:0,lvn:0,drSig:null,view:'video',tabn:'chat',vsync:0,phk:''};
var ui=null,w=null,stg=null,v=null,fill,thumb,buf,t1,t2,bar,menu,sub,warn,knob,pill,titleEl,vol,mini,vt=null,ph=null;
function V(){var p=SEN.player;return p&&p.video||null}
/* پخش زندهٔ دریافتی از دستگاه دوست (تصویر #ftV): کنترل‌ها باید مثل حالت پخش عادی کار کنند */
function ftEl(){var f=document.getElementById('ftV');return (f&&f.isConnected&&!f.hidden&&f.style.display!=='none')?f:null}
function streaming(){var p=SEN.player;if(!p||p.mode!=='need')return false;var f=ftEl(),s=f&&f.srcObject;return !!(s&&s.active!==false)}
function tgt(){var p=SEN.player&&SEN.player.S;if(!p)return 0;return p.playing?p.pos+(SEN.srvNow()-p.at)/1000:p.pos}
function isLive(){return !!(SEN.player&&SEN.player.mode==='live'&&SEN.live)}
function dur(){var p=SEN.player;if(p&&p.mode==='live'&&SEN.live){var ls=SEN.live.state();if(ls&&ls.d)return ls.d}var d=v&&v.duration;return (d&&isFinite(d))?d:((p&&p.media&&p.media.dur)||0)}
function tnow(){if(isLive()){var l=SEN.live.state();return l?l.t:0}if(streaming())return tgt();return v?v.currentTime:0}
var LOGO='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><defs><linearGradient id="snlbg" x1=".08" y1="0" x2=".92" y2="1"><stop offset="0" stop-color="#0B4189"/><stop offset=".4" stop-color="#06254F"/><stop offset=".75" stop-color="#04173A"/><stop offset="1" stop-color="#01091B"/></linearGradient><radialGradient id="snlhalo" cx=".44" cy=".26" r=".68"><stop offset="0" stop-color="#63CCFF" stop-opacity=".42"/><stop offset=".55" stop-color="#2F7BFF" stop-opacity=".12"/><stop offset="1" stop-color="#2F7BFF" stop-opacity="0"/></radialGradient><linearGradient id="snlsweep" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".12"/><stop offset=".45" stop-color="#FFFFFF" stop-opacity=".02"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient><linearGradient id="snlbub" gradientUnits="userSpaceOnUse" x1="120" y1="110" x2="420" y2="380"><stop offset="0" stop-color="#7FDFFF"/><stop offset=".26" stop-color="#43A8FF"/><stop offset=".66" stop-color="#2569F4"/><stop offset="1" stop-color="#123CA8"/></linearGradient><linearGradient id="snlgloss" gradientUnits="userSpaceOnUse" x1="256" y1="112" x2="256" y2="250"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".46"/><stop offset=".55" stop-color="#FFFFFF" stop-opacity=".1"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient><linearGradient id="snlplay" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".72" stop-color="#F4FCFF"/><stop offset="1" stop-color="#CDECFF"/></linearGradient><filter id="snlshadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="16" stdDeviation="20" flood-color="#000B22" flood-opacity=".62"/></filter><filter id="snlpglow" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="512" height="512" rx="116" fill="url(#snlbg)"/><rect width="512" height="512" rx="116" fill="url(#snlhalo)"/><rect width="512" height="512" rx="116" fill="url(#snlsweep)"/><circle cx="256" cy="238" r="198" fill="none" stroke="#7AD4FF" stroke-opacity=".13" stroke-width="2"/><rect x="6.5" y="6.5" width="499" height="499" rx="110" fill="none" stroke="#A8ECFF" stroke-opacity=".26" stroke-width="3"/><!-- bubble + tail --><g filter="url(#snlshadow)"><path d="M168 336 L146 424 C142 440 154 449 168 440 L252 352 Z" fill="url(#snlbub)"/><rect x="84" y="112" width="344" height="244" rx="70" fill="url(#snlbub)"/></g><path d="M84 182 A70 70 0 0 1 154 112 H358 A70 70 0 0 1 428 182 V214 C332 178 180 178 84 216 Z" fill="url(#snlgloss)"/><path d="M84 182 A70 70 0 0 1 154 112 H358 A70 70 0 0 1 428 182" fill="none" stroke="#E2FAFF" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/><path d="M84 210 V286" fill="none" stroke="#BFEFFF" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/><path d="M428 210 V286" fill="none" stroke="#BFEFFF" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/><!-- play --><g filter="url(#snlpglow)"><path d="M212 168 L212 304 L334 236 Z" fill="url(#snlplay)" stroke="url(#snlplay)" stroke-width="22" stroke-linejoin="round"/></g><path d="M228 194 L228 278 L310 236 Z" fill="#2F86FF" opacity=".18"/></svg>';
function logoUI(){
var b=document.getElementById('logoBtn');if(b&&!b._ok){b._ok=1;b.innerHTML=LOGO;b.setAttribute('aria-label','SENParty')}
var l=document.querySelector('link[rel~=icon]');if(!l){l=document.createElement('link');l.rel='icon';document.head.appendChild(l)}
l.type='image/svg+xml';l.href='data:image/svg+xml,'+encodeURIComponent(LOGO);
}
var css=document.createElement('style');
css.textContent=`#senUI{position:absolute;inset:0;z-index:30;pointer-events:none;direction:ltr;color:#fff;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;font-family:inherit;--sz:22px}
#senUI:not(.m-play):not(.m-live):not(.m-need){display:none}#senUI.m-need>*:not(.sc-needbar){display:none!important}#senUI .ic{width:22px;height:22px;display:block;fill:currentColor}
#senUI .sc-b{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;border:0;background:transparent;color:#fff;cursor:pointer;padding:0;transition:background .2s,transform .15s}
#senUI .sc-b:hover{background:rgba(255,255,255,.14)}#senUI .sc-b:active{transform:scale(.9)}
#senUI .sc-top,#senUI .sc-bot{opacity:0;pointer-events:none;transition:opacity .35s,transform .35s}#senUI.on .sc-top,#senUI.on .sc-bot{opacity:1}#senUI.on .sc-top>*,#senUI.on .sc-bot>*{pointer-events:auto}
#senUI .sc-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:6px;padding:10px 12px 26px;background:linear-gradient(rgba(0,0,0,.6),transparent);transform:translateY(-8px)}#senUI.on .sc-top{transform:none}
#senUI .sc-title{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px;font-weight:600;text-shadow:0 1px 4px #000;unicode-bidi:plaintext;text-align:start}
#senUI .sc-exit,#senUI .sc-lockb{display:none}#senUI.fs .sc-exit,#senUI.fs .sc-lockb{display:flex}
#senUI .sc-bot{position:absolute;left:10px;right:10px;bottom:10px;padding:8px 14px 6px;border-radius:22px;background:rgba(8,18,34,.82);border:1px solid rgba(155,217,255,.28);box-shadow:0 12px 40px rgba(0,0,0,.5);transform:translateY(10px)}#senUI.on .sc-bot{transform:none}
#senUI .sc-act{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:0 0 6px}
#senUI .sc-act button,#senUI .sc-needbar button{pointer-events:auto;font:inherit;font-size:12.5px;font-weight:600;color:#fff;display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.1);cursor:pointer;white-space:nowrap;line-height:1.2;transition:background .15s,transform .15s}
#senUI .sc-act button:hover,#senUI .sc-needbar button:hover{background:rgba(155,217,255,.3)}#senUI .sc-act button:active,#senUI .sc-needbar button:active{transform:scale(.95)}
#senUI.m-live .sc-act [data-c=sync],#senUI.m-live .sc-act [data-c=again],#senUI.aud .sc-act [data-c=aud]{display:none}#senUI .sc-act [data-c=lsync],#senUI .sc-act [data-c=lstop],#senUI .sc-act [data-c=lq]{display:none}
#senUI.m-live:not(.l-own) .sc-act [data-c=lsync],#senUI.m-live.l-own .sc-act [data-c=lstop],#senUI.m-live.l-own .sc-act [data-c=lq]{display:inline-flex}
#senUI.aud .sc-top [data-c=menu],#senUI.aud .sc-sub,#senUI.aud:not(.m-live) .sc-menu{display:none!important}
#senUI .sc-needbar{position:absolute;left:0;right:0;bottom:18px;display:none;justify-content:center;pointer-events:none}#senUI.m-need .sc-needbar{display:flex}
#senUI .sc-seek{display:flex;align-items:center;gap:10px;font-size:12px;font-variant-numeric:tabular-nums}#senUI .sc-bar{position:relative;flex:1;height:24px;cursor:pointer;touch-action:none}
#senUI .sc-tr{position:absolute;left:0;right:0;top:9px;height:6px;border-radius:6px;background:rgba(255,255,255,.2);overflow:hidden}#senUI .sc-tr i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:6px}
#senUI .sc-buf{background:rgba(255,255,255,.3)}#senUI .sc-fill{background:linear-gradient(90deg,var(--gold,#3b82f6),var(--gold2,#9bd9ff))}
#senUI .sc-thumb{position:absolute;top:4px;left:0;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#e8f7ff,var(--gold2,#9bd9ff) 45%,var(--gold,#3b82f6));box-shadow:0 0 0 3px rgba(59,130,246,.28),0 2px 8px rgba(0,0,0,.6);transition:transform .15s}#senUI .sc-bar:hover .sc-thumb{transform:scale(1.25)}
#senUI .sc-row{display:flex;align-items:center;gap:2px;margin-top:2px}#senUI .sc-sp{flex:1}
#senUI .sc-pp{width:48px;height:48px;background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold,#3b82f6));color:#04162f;margin:0 4px;box-shadow:0 4px 18px rgba(59,130,246,.45)}
#senUI .sc-pp:hover{background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold,#3b82f6));filter:brightness(1.1)}#senUI .sc-pp .ic{width:26px;height:26px}
#senUI .i-pause,#senUI .i-mute{display:none}#senUI.playing .i-play{display:none}#senUI.playing .i-pause{display:block}#senUI.muted .i-vol{display:none}#senUI.muted .i-mute{display:block}
#senUI .i-xfs{display:none}#senUI.fs .i-fs{display:none}#senUI.fs .i-xfs{display:block}#senUI .sc-vol{pointer-events:auto;width:84px;accent-color:var(--gold,#3b82f6);height:4px}
#senUI.m-live [data-c=prev],#senUI.m-live [data-c=next],#senUI.m-live.l-own [data-c=menu]{display:none}
#senUI .sc-big{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;border:0;display:none;align-items:center;justify-content:center;color:#04162f;background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold,#3b82f6));box-shadow:0 0 0 10px rgba(59,130,246,.18),0 10px 40px rgba(0,0,0,.55);cursor:pointer;pointer-events:auto;animation:scBig 2.4s ease-in-out infinite}
#senUI .sc-big .ic{width:40px;height:40px;margin-left:4px}#senUI.m-play:not(.playing):not(.locked):not(.aud) .sc-big{display:flex}
#senUI.aud.m-play:not(.playing):not(.locked) .sc-big{display:flex;left:50%;top:50%;margin:0;transform:translate(-50%,-50%)}
@keyframes scBig{50%{box-shadow:0 0 0 18px rgba(59,130,246,.06),0 10px 40px rgba(0,0,0,.55)}}
#senUI.wait .sc-bar::after{content:"";position:absolute;right:-26px;top:3px;width:16px;height:16px;border:2px solid rgba(255,255,255,.3);border-top-color:var(--gold2,#9bd9ff);border-radius:50%;animation:scSpn .8s linear infinite}@keyframes scSpn{to{transform:rotate(360deg)}}
#senUI.locked .sc-top,#senUI.locked .sc-bot,#senUI.locked .sc-menu,#senUI.locked .sc-warn,#senUI.locked .sc-big,#senUI.locked .sc-needbar{display:none!important;transition:none!important}
#senUI .sc-shield{position:absolute;inset:0;display:none;pointer-events:auto;z-index:1;touch-action:none;background:transparent}#senUI.locked .sc-shield{display:block}
#stageWrap.lockW *{pointer-events:none!important}#stageWrap.lockW #senUI .sc-shield{pointer-events:auto!important}#stageWrap.lockW #senUI.lkOn .sc-lk,#stageWrap.lockW #senUI.lkOn .sc-lk *{pointer-events:auto!important}
#senUI .sc-mini{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.15);display:none;pointer-events:none}#senUI .sc-mini i{display:block;height:100%;width:0;background:var(--gold2,#9bd9ff)}#senUI.locked .sc-mini{display:block}
#senUI .sc-lk{position:absolute;left:50%;bottom:34px;width:230px;height:46px;transform:translateX(-50%);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .3s,visibility .3s;z-index:5}#senUI.lkOn .sc-lk{opacity:1;visibility:visible;pointer-events:auto}
#senUI,#senUI .sc-lk{background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important;outline:0!important}
#senUI .sc-pill{position:relative;width:230px;height:46px;border-radius:30px;background:rgba(8,18,34,.88);border:1px solid rgba(155,217,255,.4);display:flex;align-items:center;justify-content:center;font-size:12px;padding-left:44px;box-sizing:border-box}
#senUI .sc-knob{position:absolute;left:3px;top:3px;width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold,#3b82f6));color:#04162f;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:grab}#senUI .sc-knob .ic{width:18px;height:18px}
#senUI .sc-sub{position:absolute;left:8%;right:8%;bottom:26px;text-align:center;font-size:var(--sz);line-height:1.7;color:#fff;white-space:pre-line;text-shadow:0 0 4px #000,0 2px 8px #000,0 0 2px #000;pointer-events:none;transition:bottom .3s;unicode-bidi:plaintext}
#senUI.on .sc-sub{bottom:170px}#senUI.fs .sc-sub{font-size:calc(var(--sz)*1.35)}
#senUI .sc-warn{position:absolute;left:10px;right:10px;top:56px;display:flex;gap:10px;align-items:flex-start;background:rgba(4,16,34,.92);border:1px solid var(--gold,#3b82f6);border-radius:14px;padding:10px 12px;font-size:13px;line-height:1.8;pointer-events:auto;direction:rtl}#senUI .sc-warn button{background:none;border:0;color:#fff;font-size:16px;cursor:pointer}
#senUI .sc-menu{position:absolute;right:12px;top:58px;width:min(330px,calc(100% - 24px));max-height:calc(100% - 190px);overflow:auto;z-index:5;background:rgba(18,15,10,.96);border:1px solid rgba(155,217,255,.32);border-radius:18px;padding:12px;pointer-events:auto;scrollbar-width:thin;scrollbar-color:var(--gold,#3b82f6) transparent;font-size:13px}
#senUI .sc-menu h4{margin:6px 4px;color:var(--gold2,#9bd9ff);font-size:13px}#senUI .sc-menu button{font:inherit;color:#fff;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:7px 10px;cursor:pointer}
#senUI .sc-menu .mi{display:block;width:100%;text-align:start;margin:4px 0;unicode-bidi:plaintext}#senUI .sc-menu .mi.on{background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold,#3b82f6));color:#04162f;font-weight:700}
#senUI .sc-menu .mr{display:flex;align-items:center;gap:8px;margin:6px 0}#senUI .sc-menu .mr span{flex:1}#senUI .sc-menu .mr b{min-width:46px;text-align:center;direction:ltr}#senUI .sc-menu .mh{margin:6px 4px;opacity:.65;font-size:12px;line-height:1.8}
#tapOv{background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;pointer-events:none!important}#tapOv .bigPlay,#tapOv p{display:none!important}
#stageWrap.senMusic{aspect-ratio:auto!important;height:min(78vh,600px)!important;min-height:480px}
#stageWrap.senFs{aspect-ratio:auto!important;max-height:none!important;height:100%!important;width:100%!important;border-radius:0!important;background:#000}
#stageWrap.senFs #stage,#stageWrap.senFs video{width:100%!important;height:100%!important;object-fit:contain!important;max-height:none!important;aspect-ratio:auto!important;border-radius:0!important}
#stageWrap.senFsCss{position:fixed!important;inset:0!important;z-index:9999!important}#stageWrap.senFs #nowBar,#stageWrap.senFs .nowbar{display:none!important}
#stageWrap.senFs.senRot #stage{position:fixed!important;left:0!important;top:0!important;width:100vh!important;width:100dvh!important;height:100vw!important;max-height:none!important;transform-origin:0 0!important;transform:translateX(100vw) rotate(90deg)!important;z-index:1!important}
#stageWrap video::-webkit-media-controls{display:none!important}
@media (max-width:900px){#senUI:not(.fs) .sc-bot{left:6px;right:6px;bottom:6px;padding:4px 10px 2px;border-radius:18px}
#senUI:not(.fs) .sc-act{margin-bottom:2px;gap:4px}#senUI:not(.fs) .sc-act button{padding:4px 9px;font-size:11px}#senUI:not(.fs) .sc-b{width:34px;height:34px}#senUI:not(.fs) .sc-pp{width:40px;height:40px}
#senUI:not(.fs) .sc-seek .sc-bar{height:20px}#senUI:not(.fs) .sc-top{padding:6px 8px 18px}#senUI:not(.fs) .sc-menu{position:fixed;left:10px;right:10px;top:auto;bottom:10px;width:auto;max-height:70dvh}
#senUI:not(.fs) .sc-big{width:64px;height:64px;margin:-32px 0 0 -32px}#senUI:not(.fs).aud .sc-big{margin:0}#senUI:not(.fs) .sc-big .ic{width:30px;height:30px}#senUI:not(.fs).on .sc-sub{bottom:120px}}
@media (max-width:600px){#senUI .sc-vol{display:none}}
#logoBtn{display:flex;align-items:center;justify-content:center;padding:0;background:none;border:0;cursor:pointer}#logoBtn svg{width:38px;height:38px;display:block;filter:drop-shadow(0 2px 8px rgba(59,130,246,.45));transition:transform .2s}#logoBtn:hover svg{transform:scale(1.08) rotate(-3deg)}
#netBox{margin:14px 0;padding:12px;border-radius:14px;border:1px solid var(--line,rgba(255,255,255,.14));background:var(--card2,rgba(255,255,255,.04))}#netBox h4{margin:0 0 8px;color:var(--gold2,#9bd9ff);font-size:14px}#netBox .nmCur{margin:6px 0;font-size:13px}
#netBox button{display:block;width:100%;margin:6px 0;padding:9px 12px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.18));background:rgba(255,255,255,.07);color:inherit;font:inherit;font-size:13px;cursor:pointer}
#netBox .nmSw{background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold,#3b82f6));color:#04162f;font-weight:700;border:0}#netBox .nmAd{direction:ltr;text-align:center;font-family:monospace}
#netBox .nmIn{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:10px 12px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.22));background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:14px;direction:ltr;text-align:center;font-family:monospace}
#netBox div.nmAd{padding:9px 12px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.18));background:rgba(255,255,255,.05);font-size:13px;word-break:break-all}#netBox .nmHelp{margin:6px 0 0;opacity:.7;font-size:12px;line-height:1.8}
#modeChip{display:inline-flex;align-items:center;margin:0 6px;padding:2px 9px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap;line-height:1.6;border:1px solid rgba(155,217,255,.35);color:var(--gold2,#9bd9ff);background:rgba(155,217,255,.08)}
#modeChip.loc{color:#04162f;border:0;background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold,#3b82f6))}#msgs{scrollbar-width:thin}#senVT,#senPh{display:none}
@media (max-width:900px){#senVT{display:flex;justify-content:center;margin:6px auto 8px;padding:3px;gap:2px;width:max-content;max-width:100%;border-radius:999px;border:1px solid rgba(155,217,255,.35);background:rgba(8,18,34,.55);direction:ltr}
#senVT button{position:relative;font:inherit;font-size:13px;font-weight:700;color:inherit;background:transparent;border:0;border-radius:999px;padding:6px 18px;cursor:pointer;white-space:nowrap;line-height:1.3}
#senVT button.on{background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold,#3b82f6));color:#04162f}#senVT button.pl::after{content:"";position:absolute;top:4px;right:8px;width:6px;height:6px;border-radius:50%;background:#3ddc84;box-shadow:0 0 6px #3ddc84}}
#stageWrap.senHide{min-height:210px}#stageWrap.senHide #stage,#stageWrap.senHide #senMus,#stageWrap.senHide #senLy,#stageWrap.senHide #senUI,#stageWrap.senHide #audioCard{display:none!important}
#stageWrap.senHide #senPh{display:flex;position:absolute;inset:0;z-index:40;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;text-align:center;background:radial-gradient(circle at 50% 30%,rgba(59,130,246,.18),transparent 65%),#040c1b;color:#eaf3ff}
#senPh .phI{font-size:42px;line-height:1}#senPh p{margin:0;font-size:13px;line-height:1.8;max-width:320px;opacity:.9;overflow-wrap:anywhere;unicode-bidi:plaintext}
#senPh button{font:inherit;font-size:13px;font-weight:600;color:#fff;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.1);border-radius:999px;padding:8px 18px;cursor:pointer;white-space:nowrap}
#senPh button[data-ph=go]{background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold,#3b82f6));color:#04162f;border:0}
body.senStream #ftBox,body.senStream #needOv{display:none!important}`;
document.head.appendChild(css);
function build(){
if(ui)return true;
w=document.getElementById('stageWrap');if(!w)return false;
stg=document.getElementById('stage')||w;
if(getComputedStyle(w).position==='static')w.style.position='relative';
if(getComputedStyle(stg).position==='static')stg.style.position='relative';
ui=document.createElement('div');ui.id='senUI';ui.dir='ltr';
ui.innerHTML='<div class="sc-shield"></div><div class="sc-top"><button class="sc-b sc-exit" data-c="fs">'+ic('xfs')+'</button><div class="sc-title" dir="auto"></div><button class="sc-b sc-lockb" data-c="lock">'+ic('lock')+'</button><button class="sc-b" data-c="menu">'+ic('gear')+'</button></div>'+
'<button class="sc-big" data-c="play">'+ic('play')+'</button><div class="sc-warn" hidden><span>'+esc(T('pl.codec'))+'</span><button data-c="warnx">✕</button></div><div class="sc-sub" dir="auto" hidden></div><div class="sc-menu" hidden></div>'+
'<div class="sc-lk"><div class="sc-pill"><span>'+esc(T('pl.unlock'))+'</span><div class="sc-knob">'+ic('next')+'</div></div></div><div class="sc-mini"><i></i></div>'+
'<div class="sc-needbar"><button data-c="src">🔄 <span data-k="change_src"></span></button></div>'+
'<div class="sc-bot"><div class="sc-act"><button data-c="src">🔄 <span data-k="change_src"></span></button><button data-c="sync">⏱ <span data-k="sync_now"></span></button><button data-c="again">📁 <span data-k="pick_again"></span></button><button data-c="aud">🎧 <span data-k="pl.audio"></span></button><button data-c="lsync">⏱ <span data-k="sh_lsync"></span></button><button data-c="lq">📶 <span data-k="sh_lq"></span></button><button data-c="lstop">⏹ <span data-k="sh_lstop"></span></button></div>'+
'<div class="sc-seek"><span class="sc-t1">0:00</span><div class="sc-bar" data-c="seek"><div class="sc-tr"><i class="sc-buf"></i><i class="sc-fill"></i></div><b class="sc-thumb"></b></div><span class="sc-t2">0:00</span></div>'+
'<div class="sc-row"><button class="sc-b" data-c="prev">'+ic('prev')+'</button><button class="sc-b" data-c="b10">'+ic('b10')+'</button><button class="sc-b sc-pp" data-c="play">'+ic('play','i-play')+ic('pause','i-pause')+'</button><button class="sc-b" data-c="f10">'+ic('f10')+'</button><button class="sc-b" data-c="next">'+ic('next')+'</button><span class="sc-sp"></span><button class="sc-b" data-c="mute">'+ic('vol','i-vol')+ic('mute','i-mute')+'</button><input class="sc-vol" type="range" min="0" max="1" step="0.02"><button class="sc-b" data-c="fs">'+ic('fs','i-fs')+ic('xfs','i-xfs')+'</button></div></div>';
stg.appendChild(ui);
fill=q('.sc-fill',ui);thumb=q('.sc-thumb',ui);buf=q('.sc-buf',ui);t1=q('.sc-t1',ui);t2=q('.sc-t2',ui);bar=q('.sc-bar',ui);menu=q('.sc-menu',ui);sub=q('.sc-sub',ui);warn=q('.sc-warn',ui);knob=q('.sc-knob',ui);pill=q('.sc-pill',ui);titleEl=q('.sc-title',ui);vol=q('.sc-vol',ui);mini=q('.sc-mini i',ui);
vol.value=S.vol;ui.style.setProperty('--sz',S.subSize+'px');SEN.stage=w;
vt=document.createElement('div');vt.id='senVT';vt.dir='ltr';vt.innerHTML='<button type="button" data-v="video"></button><button type="button" data-v="audio"></button>';
if(w.parentNode)w.parentNode.insertBefore(vt,w);
vt.addEventListener('click',function(e){var b=e.target.closest('[data-v]');if(!b)return;var d=b.getAttribute('data-v');setView(d);if((S.tabn==='movie'||S.tabn==='music')&&SEN.showTab)SEN.showTab(d==='audio'?'music':'movie')});
ph=document.createElement('div');ph.id='senPh';ph.innerHTML='<div class="phI"></div><p></p><button type="button" data-ph="go"></button><button type="button" data-ph="pick"></button>';w.appendChild(ph);
ph.addEventListener('click',function(e){var b=e.target.closest('[data-ph]');if(!b)return;if(b.getAttribute('data-ph')==='go')setView(mkind());else{try{SEN.player.openSources()}catch(x){}}});
ui.addEventListener('click',function(e){
if(S.lock&&!e.target.closest('.sc-lk')){e.stopPropagation();show();return}
var b=e.target.closest('[data-c]');if(!b||b.getAttribute('data-c')==='seek')return;
var c=b.getAttribute('data-c');
if(c==='play'){var to=document.getElementById('tapOv'),tb=document.getElementById('tapBtn');if(to&&!to.hidden&&tb)tb.click();else toggle()}
else if(c==='b10')skip(-10);else if(c==='f10')skip(10);else if(c==='prev')nav(-1);else if(c==='next')nav(1);
else if(c==='mute'){S.muted=!S.muted;applyVol()}
else if(c==='fs')toggleFs();else if(c==='lock')lock();
else if(c==='menu'){if(S.kind==='audio')return;S.menu?closeMenu():openMenu()}
else if(c==='src'){try{SEN.player.openSources()}catch(x){}}
else if(c==='sync')proxy('⏱');else if(c==='again')proxy('📁');
else if(c==='lsync'){if(SEN.live)SEN.live.sync()}
else if(c==='lq'){S.menu?closeMenu():openMenu()}
else if(c==='lstop'){if(SEN.live){SEN.live.stop();try{SEN.player.openSources()}catch(x){}}}
else if(c==='aud'){if(S.kind==='audio')return;S.menu?closeMenu():openMenu('audio')}
else if(c==='warnx'){S.warnOff=mk(SEN.player.media);warn.hidden=true}
show();
});
vol.addEventListener('input',function(){if(S.lock)return;S.vol=+vol.value;S.muted=false;applyVol();try{localStorage.setItem('sen-vol',S.vol)}catch(e){}});
function frac(e){var r=bar.getBoundingClientRect();return rotd()?Math.min(1,Math.max(0,(e.clientY-r.top)/r.height)):Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))}
bar.addEventListener('pointerdown',function(e){if(S.lock||!dur())return;S.drag=true;try{bar.setPointerCapture(e.pointerId)}catch(x){}S.df=frac(e);paint(S.df);show()});
bar.addEventListener('pointermove',function(e){if(S.drag){S.df=frac(e);paint(S.df)}});
bar.addEventListener('pointerup',function(){if(!S.drag)return;S.drag=false;if(isLive())SEN.live.ctl('seek',S.df*dur());else SEN.send({t:'seek',pos:S.df*dur()});show()});
bar.addEventListener('pointercancel',function(){S.drag=false});
var kx=0,kd=false;
function kc(e){return rotd()?e.clientY:e.clientX}
function kmax(){return pill.clientWidth-knob.clientWidth-6}
knob.addEventListener('pointerdown',function(e){kd=true;kx=kc(e);try{knob.setPointerCapture(e.pointerId)}catch(x){}clearTimeout(S.lkT)});
knob.addEventListener('pointermove',function(e){if(!kd)return;var d=Math.min(kmax(),Math.max(0,kc(e)-kx));knob.style.transform='translateX('+d+'px)'});
function kend(e){if(!kd)return;kd=false;var d=Math.min(kmax(),Math.max(0,kc(e)-kx));if(d>=kmax()*.85)unlock();else{knob.style.transform='';show()}}
knob.addEventListener('pointerup',kend);knob.addEventListener('pointercancel',function(){kd=false;knob.style.transform=''});
menu.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('[data-m]');if(b)menuAct(b.getAttribute('data-m'))});
w.addEventListener('pointerdown',function(e){S.pt=e.pointerType},true);
w.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&Date.now()-S.mm>400){S.mm=Date.now();show()}});
w.addEventListener('click',function(e){
if(!SEN.player||SEN.player.mode==='empty')return;
if(S.lock){if(!e.target.closest('.sc-lk,.rxKeep'))show();return}
if(e.target.closest('button,input,a,label,.sc-menu,.sc-bot,.sc-top,.sc-lk,.sc-warn,.sc-needbar,.lbPoll,.rxKeep'))return;
if(S.menu){closeMenu();return}
if(S.pt==='mouse'){show();return}
ui.classList.contains('on')?hide():show();
});
return true;
}
function place(k){if(!ui||!w)return;var mp=SEN.player.mode,t=((k==='audio'&&(mp==='play'||mp==='need'||mp==='live'))||(streaming()&&!rotd()))?w:(stg||w);if(ui.parentNode!==t)t.appendChild(ui)}
function pos(){if(streaming())return tgt();return v?v.currentTime:0}
function toggle(){
if(S.lock)return;
if(isLive()){var ls=SEN.live.state();SEN.live.ctl(ls&&!ls.paused?'pause':'play');return}
if(!v)return;
var pl=streaming()?!SEN.player.S.playing:(v.paused||v.ended);
SEN.send({t:pl?'play':'pause',pos:pos()});
}
function skip(d){
if(S.lock)return;
if(isLive()){var ls=SEN.live.state();if(!ls)return;SEN.live.ctl('seek',Math.max(0,Math.min(ls.d||1e9,ls.t+d)));return}
if(!v)return;SEN.send({t:'seek',pos:Math.max(0,Math.min(dur()||1e9,pos()+d))});
}
function nav(d){if(S.lock)return;var b=document.querySelector('.lbNav button[data-n="'+d+'"]');if(b)b.click();else if(SEN.toast)SEN.toast(T('pl.nonav'))}
function proxy(em){if(S.lock)return;var l=[].slice.call(document.querySelectorAll('#nowBar button.chip')).filter(function(x){return x.textContent.indexOf(em)===0});if(l[0])l[0].click()}
function paint(f){f=Math.max(0,Math.min(1,f||0));fill.style.width=f*100+'%';thumb.style.left=f*100+'%';t1.textContent=fmt(f*dur());if(mini)mini.style.width=f*100+'%'}
function applyVol(){if(!v)return;if(S.dub){v.muted=true;S.dub.a.volume=S.vol;S.dub.a.muted=S.muted}else{v.muted=S.muted;v.volume=S.vol}ui.classList.toggle('muted',S.muted||S.vol===0)}
function show(){
if(!ui)return;
if(SEN.emit){try{SEN.emit('ctl:show')}catch(e){}}
if(S.lock){ui.classList.add('lkOn');clearTimeout(S.lkT);S.lkT=setTimeout(function(){ui.classList.remove('lkOn')},2500);return}
ui.classList.add('on');clearTimeout(S.hideT);
var pl=streaming()?!!SEN.player.S.playing:(v&&!v.paused);
if(pl&&!S.menu&&!S.drag&&S.kind!=='audio')S.hideT=setTimeout(hide,3500);
}
function hide(){if(S.menu||S.drag||S.kind==='audio')return;ui.classList.remove('on')}
function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement||null}
function isFs(){return fsEl()===w||S.cssfs}
function rotd(){return !!(w&&w.classList.contains('senRot'))}
function rotChk(){if(!w)return;var need=false;try{need=isFs()&&matchMedia('(pointer:coarse)').matches&&innerHeight>innerWidth&&!streaming()}catch(e){}if(w.classList.contains('senRot')!==need)w.classList.toggle('senRot',need)}
window.addEventListener('resize',function(){setTimeout(rotChk,200)});
window.addEventListener('orientationchange',function(){setTimeout(rotChk,300)});
function webOri(on){try{if(!matchMedia('(pointer:coarse)').matches)return;var o=screen.orientation;if(!o)return;if(on){if(o.lock)o.lock('landscape').catch(function(){})}else if(o.unlock)o.unlock()}catch(e){}}
var _oriP=null;
function natOri(on){
try{
var C=window.Capacitor;if(!C)return false;
var P=_oriP||(C.Plugins&&C.Plugins.ScreenOrientation)||null;
if(!P&&C.registerPlugin){try{P=C.registerPlugin('ScreenOrientation')}catch(e){P=null}}
if(!P)return false;
_oriP=P;var r=on?P.lock({orientation:'landscape'}):P.unlock();
if(r&&r.catch)r.catch(function(){webOri(on)});
return true;
}catch(e){return false}
}
function enterFs(){
if(!w)return;
var f=w.requestFullscreen||w.webkitRequestFullscreen;
if(f){try{Promise.resolve(f.call(w)).catch(function(){cssFs(true)});setTimeout(function(){if(!isFs())cssFs(true)},700)}catch(e){cssFs(true)}}else cssFs(true);
}
function exitFs(){if(S.cssfs)cssFs(false);if(fsEl()){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}}}
function toggleFs(){if(S.lock)return;isFs()?exitFs():enterFs()}
function cssFs(on){S.cssfs=on;w.classList.toggle('senFsCss',on);onFs()}
function onFs(){
var f=isFs(),tc=document.getElementById('toasts');
w.classList.toggle('senFs',f);ui.classList.toggle('fs',f);
if(tc){if(f)w.appendChild(tc);else if(tc.parentNode!==document.body)document.body.appendChild(tc)}
if(!natOri(f))webOri(f);
if(!f){rotChk();if(S.lock)unlock()}else{setTimeout(rotChk,500);setTimeout(rotChk,1500)}
show();
}
document.addEventListener('fullscreenchange',function(){if(ui)onFs()});
document.addEventListener('webkitfullscreenchange',function(){if(ui)onFs()});
function lock(){if(!isFs())return;S.lock=true;ui.classList.add('locked');w.classList.add('lockW');ui.classList.remove('on');S.menu=false;if(menu)menu.hidden=true;show()}
function unlock(){S.lock=false;ui.classList.remove('locked','lkOn');w.classList.remove('lockW');knob.style.transform='';show()}
var wl=null;
function wake(on){try{if(on&&navigator.wakeLock&&!wl){navigator.wakeLock.request('screen').then(function(l){wl=l;l.addEventListener('release',function(){wl=null})}).catch(function(){})}else if(!on&&wl){wl.release();wl=null}}catch(e){}}
['keydown','keyup','keypress'].forEach(function(n){window.addEventListener(n,function(e){if(S.lock){e.preventDefault();e.stopImmediatePropagation()}},true)});
['pointerdown','pointerup','pointermove','mousedown','mouseup','click','dblclick','auxclick','contextmenu','touchstart','touchmove','touchend','wheel','dragstart'].forEach(function(n){
window.addEventListener(n,function(e){
if(!S.lock)return;
var t=e.target;if(t&&t.closest&&t.closest('#senUI .sc-lk,.rxKeep'))return;
if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();
if((n==='pointerdown'||n==='touchstart')&&w&&t&&w.contains(t))show();
},{capture:true,passive:false});
});
/* اگر مرورگر پخش خودکار تصویر زندهٔ دوست را بسته باشد، اولین لمس آن را ادامه می‌دهد */
document.addEventListener('pointerdown',function(){var f=ftEl();if(f&&f.srcObject&&f.paused){try{var r=f.play();if(r&&r.catch)r.catch(function(){})}catch(e){}}},true);
document.addEventListener('keydown',function(e){
if(S.lock)return;
var t=e.target;if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName))return;
if(!v||!SEN.player||(SEN.player.mode!=='play'&&!isLive()&&!streaming()))return;
if(e.key===' '&&!(t&&t.tagName==='BUTTON')){e.preventDefault();toggle()}
else if(e.key==='ArrowRight')skip(10);else if(e.key==='ArrowLeft')skip(-10);
else if(e.key==='f'||e.key==='F')toggleFs();else if(e.key==='m'||e.key==='M'){S.muted=!S.muted;applyVol()}
else return;
show();
});
function kind(){
var p=SEN.player,m=p&&p.media;if(!m||p.mode==='empty')return '';
var e=extOf(m.name)||extOf(m.url),lv=p.mode==='live';
if(AX[e]||(lv&&m.type==='audio'))return 'audio';
if(lv)return '';
if(VX[e])return 'video';
if(v&&v.readyState>=1)return v.videoWidth>0?'video':'audio';
return m.type==='audio'?'audio':'video';
}
function mob(){try{return matchMedia('(max-width:900px)').matches}catch(e){return false}}
function mkind(){var p=SEN.player;if(!p||p.mode==='empty'||!p.media)return '';return S.kind||'video'}
function setView(x){S.view=x;S.vsync=0;if(ui)applyKind()}
function viewUI(hid,mkd){
if(!vt||!ph)return;
var bs=vt.children;
for(var i=0;i<bs.length;i++){var d=bs[i].getAttribute('data-v');bs[i].classList.toggle('on',d===S.view);bs[i].classList.toggle('pl',d===mkd)}
var lb0='🎬 '+T('vt.video'),lb1='🎵 '+T('vt.audio');
if(bs[0].textContent!==lb0)bs[0].textContent=lb0;if(bs[1].textContent!==lb1)bs[1].textContent=lb1;
if(!hid)return;
var nm=cleanName(SEN.player.media&&SEN.player.media.name),a=S.view==='audio',key=S.view+'|'+nm+'|'+((SEN.st&&SEN.st.lang)||'');
if(key===S.phk)return;S.phk=key;
ph.children[0].textContent=a?'🎵':'🎬';ph.children[1].textContent=T(a?'pv.noA':'pv.noV',{name:nm});
ph.children[2].textContent=(a?'🎬 ':'🎵 ')+T(a?'pv.goV':'pv.goA');ph.children[3].textContent=(a?'🎵 ':'🎬 ')+T(a?'pv.pickA':'pv.pickV');
}
function applyKind(){
var k=kind(),mp=SEN.player.mode,pl=mp==='play'||mp==='live';
if(k!==S.kind){S.kind=k;if(k)S.view=k;else if(mp==='live')S.view='video';if(SEN.emit)SEN.emit('kind',k)}
var mk0=(mp==='empty'||!SEN.player.media)?'':(k||'video');
if(S.vsync&&mk0){S.view=mk0;S.vsync=0}
SEN.player.want=mob()?S.view:'';
var hid=mob()&&!isFs()&&!!mk0&&mk0!==S.view;
w.classList.toggle('senHide',hid);w.classList.toggle('senMusic',k==='audio'&&(pl||mp==='need')&&!hid);w.classList.toggle('mplay',k==='audio'&&pl&&!hid);
ui.classList.toggle('aud',k==='audio');
if(k==='audio'&&S.menu&&mp!=='live'){S.menu=false;menu.hidden=true}
if(w.classList.contains('amode'))w.classList.remove('amode');
place(k);viewUI(hid,mk0);return k;
}
function tm(a){var m=String(a).trim().match(/(?:(\d+):)?(\d+):(\d+)[.,](\d+)/);if(!m)return NaN;return (+m[1]||0)*3600+(+m[2])*60+(+m[3])+parseFloat('0.'+m[4])}
function clean(t){return t.replace(/\{[^}]*\}/g,'').replace(/\\N/g,'\n').replace(/\\n/g,'\n').replace(/<[^>]+>/g,'').trim()}
function parseSub(tx){
tx=tx.replace(/^\uFEFF/,'').replace(/\r/g,'');var out=[];
if(/^Dialogue:/m.test(tx)){
tx.split('\n').forEach(function(l){if(l.indexOf('Dialogue:')!==0)return;var p=l.slice(9).trim().split(','),s=tm(p[1]),e=tm(p[2]),t=clean(p.slice(9).join(','));if(t&&!isNaN(s)&&!isNaN(e))out.push({s:s,e:e,t:t})});
}else{
tx.split(/\n\s*\n/).forEach(function(b){
var ls=b.split('\n'),i=0;while(i<ls.length&&ls[i].indexOf('-->')<0)i++;
if(i>=ls.length)return;
var a=ls[i].split('-->'),s=tm(a[0]),e=tm(a[1]),t=clean(ls.slice(i+1).join('\n'));
if(t&&!isNaN(s)&&!isNaN(e))out.push({s:s,e:e,t:t});
});
}
out.sort(function(a,b){return a.s-b.s});return out;
}
function readText(file){
return file.arrayBuffer().then(function(b){
var u=new Uint8Array(b);
if(u[0]===0xFF&&u[1]===0xFE)return new TextDecoder('utf-16le').decode(b);
if(u[0]===0xFE&&u[1]===0xFF)return new TextDecoder('utf-16be').decode(b);
try{return new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(e){try{return new TextDecoder('windows-1256').decode(b)}catch(e2){return new TextDecoder().decode(b)}}
});
}
function embOff(){var tt=v&&v.textTracks;if(tt)for(var i=0;i<tt.length;i++){try{tt[i].mode='disabled';tt[i].oncuechange=null}catch(e){}}S.embIdx=-1;S.embText=''}
function embOn(i){
embOff();var tr=v.textTracks[i];if(!tr)return;
S.cues=null;S.mkSel=null;S.mkScan=0;S.embIdx=i;tr.mode='hidden';
tr.oncuechange=function(){var a=this.activeCues,s=[];for(var j=0;a&&j<a.length;j++)s.push(a[j].text);S.embText=s.join('\n').replace(/<[^>]+>/g,'')};
}
function subTick(){
var t='';
if(S.cues&&v){var x=tnow()-S.subOff;for(var i=0;i<S.cues.length;i++){var c=S.cues[i];if(c.s>x)break;if(x<c.e)t+=(t?'\n':'')+c.t}}
else if(S.embIdx>=0)t=S.embText;
if(t!==S.shown){S.shown=t;sub.textContent=t;sub.hidden=!t}
}
var blobs={};
(function(){
var c=URL.createObjectURL,r=URL.revokeObjectURL;
URL.createObjectURL=function(o){var u=c.apply(URL,arguments);try{if(o&&typeof o.size==='number'&&o.slice)blobs[u]=o}catch(e){}return u};
URL.revokeObjectURL=function(u){try{delete blobs[u]}catch(e){}return r.apply(URL,arguments)};
})();
function rdr(b){
var bf=null,bs=0,CH=8*1048576;
return {size:b.size,get:async function(p,l){
if(p>=b.size)return new Uint8Array(0);
if(!bf||p<bs||(p+l>bs+bf.length&&bs+bf.length<b.size)){var e=Math.min(b.size,p+Math.max(l,CH));bf=new Uint8Array(await b.slice(p,e).arrayBuffer());bs=p}
return bf.subarray(p-bs,Math.min(bf.length,p-bs+l));
}};
}
function vlen(b){for(var i=0;i<8;i++)if(b&(0x80>>i))return i+1;return 0}
function vid(a,o){var l=vlen(a[o]);if(!l||l>4||o+l>a.length)return null;var id=0;for(var i=0;i<l;i++)id=id*256+a[o+i];return {id:id,l:l}}
function vsz(a,o){var l=vlen(a[o]);if(!l||o+l>a.length)return null;var m=0xFF>>l,v0=a[o]&m,unk=(v0===m);for(var i=1;i<l;i++){v0=v0*256+a[o+i];if(a[o+i]!==255)unk=false}return {v:unk?-1:v0,l:l}}
function uint(a,s,e){var x=0;for(var i=s;i<e;i++)x=x*256+a[i];return x}
function bstr(a,s,e){return new TextDecoder().decode(a.subarray(s,e))}
function walk(a,s,e,fn){var o=s;while(o<e){var i=vid(a,o);if(!i)break;var z=vsz(a,o+i.l);if(!z)break;var b=o+i.l+z.l,n=z.v<0?e-b:z.v;fn(i.id,b,Math.min(b+n,e));o=b+n}}
async function hdr(R,p){var a=await R.get(p,12);if(a.length<2)return null;var i=vid(a,0);if(!i)return null;var z=vsz(a,i.l);if(!z)return null;return {id:i.id,hl:i.l+z.l,size:z.v}}
async function mkvProbe(f){
var R=rdr(f),p=0,seg=null,scale=1000000,tracks=[],cl=0;
var head=await R.get(0,4);
if(!(head[0]===0x1A&&head[1]===0x45&&head[2]===0xDF&&head[3]===0xA3))return null;
while(p<R.size){var h=await hdr(R,p);if(!h)break;if(h.id===0x18538067){seg={s:p+h.hl,e:h.size<0?R.size:Math.min(R.size,p+h.hl+h.size)};break}if(h.size<0)break;p+=h.hl+h.size}
if(!seg)return null;
p=seg.s;
while(p<seg.e){
var h2=await hdr(R,p);if(!h2)break;
var bs=p+h2.hl;
if(h2.id===0x1F43B675){cl=p;break}
if(h2.size<0)break;
if((h2.id===0x1549A966||h2.id===0x1654AE6B)&&h2.size<4194304){
var a=await R.get(bs,h2.size);
if(h2.id===0x1549A966)walk(a,0,a.length,function(id,s,e){if(id===0x2AD7B1)scale=uint(a,s,e)});
else walk(a,0,a.length,function(id,s,e){
if(id!==0xAE)return;
var t={};
walk(a,s,e,function(i2,s2,e2){
if(i2===0xD7)t.n=uint(a,s2,e2);else if(i2===0x83)t.type=uint(a,s2,e2);else if(i2===0x86)t.codec=bstr(a,s2,e2);else if(i2===0x536E)t.name=bstr(a,s2,e2);
else if(i2===0x22B59C)t.lang=bstr(a,s2,e2);else if(i2===0x22B59D)t.lang2=bstr(a,s2,e2);else if(i2===0x55AA)t.forced=uint(a,s2,e2);
});
tracks.push(t);
});
}
p=bs+h2.size;
}
return {seg:seg,scale:scale,tracks:tracks,cl:cl};
}
async function mkvCues(f,inf,tr,prog,id){
var R=rdr(f),p=inf.cl,end=inf.seg.e,ct=0,cues=[],last=null,k=inf.scale/1e9,n=0;
var isAss=/ASS|SSA/.test(tr.codec||''),dec=new TextDecoder('utf-8');
if(!p)return [];
while(p<end){
if(S.mkScan!==id)return null;
var h=await hdr(R,p);if(!h)break;
var bs=p+h.hl;
if(h.id===0x1F43B675||h.id===0xA0){p=bs;continue}
if(h.size<0)break;
if(h.id===0xE7){var a=await R.get(bs,h.size);ct=uint(a,0,a.length);last=null}
else if(h.id===0xA3||h.id===0xA1){
var b=await R.get(bs,Math.min(h.size,16)),l=vlen(b[0]),tn=-1;
if(l&&l<=8){tn=b[0]&(0xFF>>l);for(var i=1;i<l;i++)tn=tn*256+b[i]}
last=null;
if(tn===tr.n&&h.size>l+3){
var rel=(b[l]<<8)|b[l+1];if(rel&0x8000)rel-=0x10000;
var d=await R.get(bs+l+3,h.size-l-3),t=dec.decode(d);
if(isAss)t=t.split(',').slice(8).join(',');
t=clean(t);var s=(ct+rel)*k;
if(t){last={s:s,e:s+3,t:t};cues.push(last)}
}
}
else if(h.id===0x9B&&last){var a2=await R.get(bs,h.size);last.e=last.s+uint(a2,0,a2.length)*k}
p=bs+h.size;
if(++n%400===0){prog(p/end);await new Promise(function(r){setTimeout(r,0)})}
}
cues.sort(function(x,y){return x.s-y.s});return cues;
}
var LN={per:'فارسی',fas:'فارسی',fa:'فارسی',eng:'English',en:'English',ara:'العربية',ar:'العربية',tur:'Türkçe',tr:'Türkçe',fre:'Français',fra:'Français',fr:'Français',ger:'Deutsch',deu:'Deutsch',de:'Deutsch',spa:'Español',es:'Español',rus:'Русский',ru:'Русский',ita:'Italiano',it:'Italiano',jpn:'日本語',ja:'日本語',kor:'한국어',ko:'한국어',chi:'中文',zho:'中文',zh:'中文',hin:'हिन्दी',hi:'हिन्दी',und:''};
function trLabel(t){
var l=String(t.lang2||t.lang||'').toLowerCase().split('-')[0],ln=LN[l]!==undefined?LN[l]:l,nm=t.name||'',s;
if(nm&&ln&&nm.toLowerCase().indexOf(ln.toLowerCase())<0)s=nm+' · '+ln;else s=nm||ln||('#'+t.n);
if(t.forced)s+=' ★';
return s;
}
function probe(){
S.mk=null;ffProbe();
var f=v&&blobs[v.currentSrc];if(!f)return;
mkvProbe(f).then(function(inf){
if(!inf||!v||blobs[v.currentSrc]!==f)return;
inf.file=f;inf.subs=inf.tracks.filter(function(t){return t.type===17});inf.auds=inf.tracks.filter(function(t){return t.type===2});
S.mk=inf;renderMenu();
}).catch(function(){});
}
function startMk(tn){
var inf=S.mk;if(!inf)return;
var tr=inf.subs.filter(function(t){return t.n===tn})[0];if(!tr)return;
if(!/^S_TEXT\//.test(tr.codec||'')){SEN.toast&&SEN.toast(T('pl.mkImg'));return}
var id=++S.mkId;S.mkScan=id;S.mkPct=0;S.mkSel=null;renderMenu();
mkvCues(inf.file,inf,tr,function(fr){var pc=Math.round(fr*100);if(pc!==S.mkPct){S.mkPct=pc;if(S.menu)renderMenu()}},id).then(function(c){
if(S.mkScan!==id)return;
S.mkScan=0;
if(!c||!c.length){SEN.toast&&SEN.toast(T('pl.mkErr'));renderMenu();return}
embOff();S.cues=c;S.subName=trLabel(tr);S.subOff=0;S.mkSel=tn;renderMenu();
}).catch(function(){if(S.mkScan===id){S.mkScan=0;SEN.toast&&SEN.toast(T('pl.mkErr'));renderMenu()}});
}
var _ffok=null;
function ffOk(){if(_ffok===null){try{_ffok=!!(SA&&SA.dubOk&&SA.dubOk())}catch(e){_ffok=false}}return _ffok}
function srcDesc(){
if(!v)return null;
var f=blobs[v.currentSrc];
if(f){var p='';try{p=f.path||''}catch(e){}if(!p&&SA&&SA.path){try{p=SA.path(f)}catch(e){}}return p?{path:p}:{err:'nopath'}}
if(/^https?:\/\//i.test(v.currentSrc||''))return {url:v.currentSrc};
return null;
}
function ffProbe(){
if(!ffOk()||!v)return;
S.ffSrc=v.currentSrc||'';
var d=srcDesc();
if(!d){S.ff=null;return}
if(d.err){S.ff={err:d.err};renderMenu();return}
var id=++S.ffId;
SA.dubProbe(d).then(function(r){if(id!==S.ffId)return;S.ff=(r&&r.ok)?{src:d,streams:r.streams||[]}:{err:(r&&r.err)||'x'};renderMenu()}).catch(function(){if(id===S.ffId){S.ff={err:'x'};renderMenu()}});
}
function ffName(st){
var lg=String(st.lang||'').toLowerCase().split('-')[0],ln=LN[lg]!==undefined?LN[lg]:lg,nm=st.title||'',s;
if(nm&&ln&&nm.toLowerCase().indexOf(ln.toLowerCase())<0)s=nm+' · '+ln;else s=nm||ln||('#'+(st.i+1));
return s;
}
function ffLabel(st){var inf=String(st.codec||'').toUpperCase()+(st.ch?' · '+st.ch:'');return ffName(st)+(inf?' ('+inf+')':'')}
function ownFF(){
if(!(isLive()&&SEN.live.own&&SEN.live.own()&&SEN.live.path))return null;
var p=SEN.live.path();if(!p)return null;
return {src:{path:p},streams:SEN.live.dubs()};
}
function ffMake(i){
var ff=ownFF()||S.ff;if(!ff||!ff.src||!SA)return;
if(S.fx){SEN.toast&&SEN.toast(T('dx.busy'));return}
var st=null;ff.streams.forEach(function(x){if(x.i===i)st=x});if(!st)return;
var tk=++S.fxId;S.fx={i:i};renderMenu();
SA.dubOpen(ff.src,i).then(function(r){
if(tk!==S.fxId)return;
S.fx=null;
if(r&&r.ok)useDubStream(r.url,ffName(st),i);else SEN.toast&&SEN.toast(T('dx.err')+(r&&r.err?' ('+r.err+')':''),8000);
renderMenu();
}).catch(function(){if(tk===S.fxId){S.fx=null;SEN.toast&&SEN.toast(T('dx.err'));renderMenu()}});
}
function clearDub(){
var d=S.dub;if(!d)return;
S.dub=null;
try{
if(d.relay){if(SEN.dr&&SEN.dr.stop)SEN.dr.stop()}
else if(d.live){if(SEN.live&&SEN.live.pickDub)SEN.live.pickDub(-1)}
else if(d.stream){d.a.pause();d.a.removeAttribute('src');d.a.load()}
else{d.a.pause();URL.revokeObjectURL(d.url)}
}catch(e){}
applyVol();
}
function useDubStream(base,name,ix){
clearDub();
var a=new Audio();a.preload='auto';
var d=S.dub={a:a,name:name,url:'',ix:ix,stream:true,base:base,t0:0,n:0,rs:0,run0:false,lm:0,lw:null};
a.addEventListener('playing',function(){
if(S.dub!==d||!d.run0||d.lm)return;
d.lm=1;var l=(Date.now()-d.rs)/1000;S.dubLat=Math.min(2.5,Math.max(.15,S.dubLat*.4+l*.6));
});
S.dubOff=0;applyVol();dubStart();renderMenu();
}
function dubStart(){
var d=S.dub;if(!d||!d.stream||!v)return;
var L=isLive()?SEN.live.state():null,run=L?!L.paused:(!v.paused&&!v.seeking&&!v.ended);
var t=Math.max(0,tnow()+S.dubOff+(run?S.dubLat:0));
d.t0=t;d.rs=Date.now();d.run0=run;d.lm=0;
d.a.src=d.base+'?t='+t.toFixed(2)+'&n='+(++d.n);
if(run)d.a.play().catch(function(){});
}
function dubRe(){if(S.dub&&S.dub.stream)dubStart()}
function useDubUrl(url,name,ix){
clearDub();var a=new Audio();a.preload='auto';a.src=url;
S.dub={a:a,name:name,url:url,ix:ix};S.dubOff=0;applyVol();
try{a.currentTime=Math.max(0,tnow())}catch(e){}
var L=isLive()?SEN.live.state():null;
if(L?!L.paused:(v&&!v.paused))a.play().catch(function(){});
renderMenu();
}
function useLiveDub(i){
var l=(SEN.live&&SEN.live.dubs)?SEN.live.dubs():[],st=null;
l.forEach(function(x){if(x.i===i)st=x});if(!st)return;
clearDub();var a=SEN.live.pickDub(i);if(!a)return;
S.dub={a:a,name:ffName(st),url:'',ix:'L'+i,live:true};S.dubOff=0;applyVol();renderMenu();
}
function useRelay(from,i){
if(!SEN.dr)return;
var x0=null;
SEN.dr.offers().forEach(function(o){if(o.from===from)(o.list||[]).forEach(function(x){if(x.i===i)x0=x})});
if(!x0)return;
clearDub();var a=SEN.dr.pick(from,i);if(!a)return;
S.dub={a:a,name:ffName(x0),url:'',ix:'R'+from+':'+i,live:true,relay:true};S.dubOff=0;applyVol();renderMenu();
}
function setDub(file){useDubUrl(URL.createObjectURL(file),file.name,null)}
function dubTick(){
var d=S.dub;if(!d||!v||d.live)return;
var a=d.a,L=isLive()?SEN.live.state():null,want=(L?L.t:v.currentTime)+S.dubOff,run=L?!L.paused:(!v.paused&&!v.seeking&&!v.ended),pr=L?1:(v.playbackRate||1);
if(d.stream){
if(!run){if(!a.paused)a.pause();return}
if(a.paused&&a.readyState>=2)a.play().catch(function(){});
if(L){if(d.lw!=null&&Math.abs(want-d.lw)>1.2){d.lw=want;dubStart();return}d.lw=want}
var since=Date.now()-d.rs,diff=want-(d.t0+a.currentTime);
if((a.currentTime>.3||since>6000)&&since>2500&&Math.abs(diff)>.4){dubStart();return}
a.playbackRate=pr*(1+((a.currentTime>.3&&Math.abs(diff)>.06)?Math.max(-.06,Math.min(.06,diff*.4)):0));
return;
}
a.playbackRate=pr;
if(run){if(a.paused)a.play().catch(function(){});if(Math.abs(a.currentTime-want)>.3)try{a.currentTime=want}catch(e){}}
else{if(!a.paused)a.pause();if(Math.abs(a.currentTime-want)>.3)try{a.currentTime=want}catch(e){}}
}
function opt(k,l,on){return '<button class="mi'+(on?' on':'')+'" data-m="'+k+'">'+(on?'✓ ':'')+esc(l)+'</button>'}
function row(l,m1,val,m2){return '<div class="mr"><span>'+esc(l)+'</span><button data-m="'+m1+'">−</button><b>'+val+'</b><button data-m="'+m2+'">+</button></div>'}
function liveInfo(i){return '👥 '+T('sh_viewers',{n:i.n})+(i.txt?' · '+i.txt:'')}
function dubTail(h){
if(S.dub){
if(S.dub.ix==null)h+=opt('dub:x',S.dub.name,true);
if(!S.dub.live||S.dub.relay)h+=row(T('pl.delay'),'do-',(S.dubOff>0?'+':'')+S.dubOff.toFixed(1)+'s','do+');
h+='<button class="mi" data-m="dub:rm">✕ '+esc(T('pl.rm'))+'</button>';
}
return h+'<button class="mi" data-m="adddub">＋ '+esc(T('pl.addDub'))+'</button><p class="mh">'+esc(T('pl.dubHint'))+'</p>';
}
function setMenu(h){var keep=menu.scrollTop;menu.innerHTML=h;menu.scrollTop=keep}
function renderLiveMenu(){
var L=SEN.live,i=L&&L.info();
menu.dir=(SEN.st&&SEN.st.lang==='en')?'ltr':'rtl';
if(!i){menu.innerHTML='';return}
var h='<h4>'+esc(T('sh_q'))+'</h4>';
[['auto','sh_qa'],['low','sh_ql'],['mid','sh_qm'],['high','sh_qh'],['max','sh_qx']].forEach(function(x){h+=opt('lq:'+x[0],T(x[1]),i.q===x[0])});
h+='<p class="mh" data-li>'+esc(liveInfo(i))+'</p><h4 data-sec="audio">'+esc(T('pl.audio'))+'</h4>'+opt('aud:orig',T('pl.orig'),!S.dub);
var od=(L.dubs?L.dubs():[]);
if(ffOk()&&od.length){
od.forEach(function(x){h+=opt('dx:'+x.i,ffLabel(x),!!(S.dub&&S.dub.stream&&S.dub.ix===x.i))});
h+=S.fx?'<p class="mh">⏳ '+esc(T('dx.open'))+'</p>':'<p class="mh">'+esc(T('dx.hint'))+'</p>';
}else h+='<p class="mh">'+esc(T('dx.ownnone'))+'</p>';
setMenu(dubTail(h));
}
function audLabel(at,i){
var mka=S.mk&&S.mk.auds?S.mk.auds:null;
if(mka&&mka.length===at.length)return trLabel(mka[i])+(mka[i].codec?' ('+mka[i].codec+')':'');
var lg=at[i].language||'';if(LN[lg]!==undefined)lg=LN[lg];
return [at[i].label,lg].filter(Boolean).join(' · ')||('#'+(i+1));
}
function renderMenu(){
if(!S.menu||!v)return;
var live=!!(SEN.player&&SEN.player.mode==='live');
if(live&&SEN.live&&SEN.live.own()){renderLiveMenu();return}
menu.dir=(SEN.st&&SEN.st.lang==='en')?'ltr':'rtl';
var h='<h4>'+esc(T('pl.subs'))+'</h4>',tt=v.textTracks||[],i;
h+=opt('sub:off',T('pl.off'),!S.cues&&S.embIdx<0);
for(i=0;i<tt.length;i++){if(tt[i].kind==='subtitles'||tt[i].kind==='captions')h+=opt('emb:'+i,(tt[i].label||tt[i].language||('#'+(i+1)))+' ('+T('pl.embSub')+')',S.embIdx===i)}
if(S.mk&&S.mk.subs&&S.mk.subs.length){
h+='<h4>'+esc(T('pl.mkSub'))+'</h4>';
S.mk.subs.forEach(function(t){
if(/^S_TEXT\//.test(t.codec||''))h+=opt('mks:'+t.n,trLabel(t),S.mkSel===t.n);
else h+='<p class="mh">'+esc(trLabel(t))+' — '+esc(T('pl.mkImg'))+'</p>';
});
if(S.mkScan)h+='<p class="mh">⏳ '+esc(T('pl.mkBusy'))+' … '+S.mkPct+'%</p>';
}
if(S.cues&&S.mkSel==null)h+=opt('sub:ext',S.subName,true);
h+='<button class="mi" data-m="addsub">＋ '+esc(T('pl.addSub'))+'</button>';
if(S.cues||S.embIdx>=0)h+=row(T('pl.delay'),'so-',(S.subOff>0?'+':'')+S.subOff.toFixed(1)+'s','so+')+row(T('pl.size'),'sz-',S.subSize,'sz+');
h+='<p class="mh">'+esc(T('pl.subHint'))+'</p><h4 data-sec="audio">'+esc(T('pl.audio'))+'</h4>';
var useFF=!live&&ffOk(),at=live?null:v.audioTracks,na=at?at.length:0,mka=(S.mk&&S.mk.auds)?S.mk.auds:[];
if(live){
h+=opt('aud:orig',T('pl.orig'),!S.dub);
var ld=(SEN.live&&SEN.live.dubs)?SEN.live.dubs():[];
ld.forEach(function(x){h+=opt('lv:'+x.i,ffLabel(x),!!(S.dub&&S.dub.live&&S.dub.ix==='L'+x.i))});
h+='<p class="mh">'+esc(T(ld.length?'dx.lvhint':'dx.lvnone'))+'</p>';
}else if(useFF){
h+=opt('aud:orig',T('pl.orig'),!S.dub);
var ff=S.ff;
if(!ff){if(srcDesc())h+='<p class="mh">⏳ '+esc(T('dx.look'))+'</p>'}
else if(ff.err==='nopath')h+='<p class="mh">'+esc(T('dx.nopath'))+'</p>';
else if(ff.err)h+='<p class="mh">'+esc(T('dx.err'))+' ('+esc(ff.err)+')</p>';
else if(!ff.streams.length)h+='<p class="mh">'+esc(T('dx.none'))+'</p>';
else ff.streams.forEach(function(st){h+=opt('dx:'+st.i,ffLabel(st),!!(S.dub&&S.dub.stream&&S.dub.ix===st.i))});
if(S.fx)h+='<p class="mh">⏳ '+esc(T('dx.open'))+'</p>';
else if(ff&&ff.streams&&ff.streams.length)h+='<p class="mh">'+esc(T('dx.hint'))+'</p>';
}else{
if(na>1){for(i=0;i<na;i++)h+=opt('aud:'+i,audLabel(at,i),!S.dub&&at[i].enabled)}
else h+=opt('aud:orig',T('pl.orig'),!S.dub);
if(mka.length>Math.max(1,na)){
h+='<h4>'+esc(T('pl.mkAud'))+'</h4>';
mka.forEach(function(t){h+='<p class="mh">🔈 '+esc(trLabel(t))+(t.codec?' ('+esc(t.codec)+')':'')+'</p>'});
h+='<p class="mh">'+esc(TN(na>1?'pl.mkAudLost':'pl.mkAudNote'))+'</p>';
}else if(na<=1)h+='<p class="mh">'+esc(TN('pl.noTracks'))+'</p>';
if(na<=1){
var rl=(SEN.dr&&SEN.dr.offers)?SEN.dr.offers():[];
if(rl.length){
h+='<h4>'+esc(T('dr.title'))+'</h4>';
rl.forEach(function(o){(o.list||[]).forEach(function(x){h+=opt('rl:'+encodeURIComponent(o.from)+':'+x.i,(o.name?o.name+' · ':'')+ffLabel(x),!!(S.dub&&S.dub.relay&&S.dub.ix==='R'+o.from+':'+x.i))})});
h+='<p class="mh">'+esc(T('dr.hint'))+'</p>';
}else h+='<p class="mh">'+esc(T('dr.none'))+'</p>';
}
}
setMenu(dubTail(h));
}
function openMenu(sec){
if(S.lock||(S.kind==='audio'&&!isLive()))return;
S.menu=true;menu.hidden=false;
if(v&&ffOk()&&!S.ff&&S.ffSrc!==(v.currentSrc||'')&&v.readyState>=1)ffProbe();
renderMenu();clearTimeout(S.hideT);
if(sec){var el=menu.querySelector('[data-sec="'+sec+'"]');if(el)menu.scrollTop=Math.max(0,el.offsetTop-10)}
}
function closeMenu(){S.menu=false;if(menu)menu.hidden=true;show()}
function pickFile(accept,cb){var i=document.createElement('input');i.type='file';i.accept=accept;i.onchange=function(){var f=i.files&&i.files[0];if(f)cb(f)};i.click()}
function menuAct(a){
var p=a.split(':'),k=p[0],x=p[1];
if(k==='lq'){if(SEN.live)SEN.live.setQ(x)}
else if(a==='sub:off'){S.cues=null;S.mkSel=null;S.mkScan=0;embOff()}
else if(k==='emb')embOn(+x);
else if(k==='mks')startMk(+x);
else if(a==='addsub')pickFile('.srt,.vtt,.ass,.ssa,.txt,text/*',function(f){readText(f).then(function(tx){var c=parseSub(tx);if(!c.length){SEN.toast&&SEN.toast(T('pl.badSub'));return}embOff();S.mkSel=null;S.mkScan=0;S.cues=c;S.subName=f.name;S.subOff=0;renderMenu()})});
else if(a==='so-')S.subOff-=.5;else if(a==='so+')S.subOff+=.5;
else if(a==='sz-'||a==='sz+'){S.subSize=Math.max(14,Math.min(44,S.subSize+(a==='sz+'?2:-2)));ui.style.setProperty('--sz',S.subSize+'px');try{localStorage.setItem('sen-subsz',S.subSize)}catch(e){}}
else if(a==='aud:orig'||a==='dub:rm')clearDub();
else if(k==='dx')ffMake(+x);else if(k==='lv')useLiveDub(+x);else if(k==='rl')useRelay(decodeURIComponent(x),+p[2]);
else if(k==='aud'){clearDub();var at=v.audioTracks;if(at)for(var i=0;i<at.length;i++)at[i].enabled=(i===+x)}
else if(a==='adddub')pickFile('audio/*,.mka,.m4a,.mp3,.aac,.flac,.ogg,.opus,.wav',setDub);
else if(a==='do-'||a==='do+'){S.dubOff+=(a==='do+'?.2:-.2);if(S.dub&&S.dub.relay){if(SEN.dr)SEN.dr.off(S.dubOff)}else dubRe()}
renderMenu();
}
function resetTracks(){
clearDub();S.cues=null;S.subOff=0;S.mk=null;S.mkSel=null;S.mkScan=0;S.mkPct=0;S.ffId++;S.ff=null;S.ffSrc='';S.fxId++;S.fx=null;
if(v)embOff();S.shown=null;if(sub){sub.textContent='';sub.hidden=true}if(menu&&S.menu)closeMenu();
}
function attach(){
var vv=V();if(!vv||v===vv)return;v=vv;
v.controls=false;v.removeAttribute('controls');v.setAttribute('playsinline','');
v.addEventListener('play',function(){if(S.dub&&S.dub.a.paused)S.dub.a.play().catch(function(){});wake(true);show()});
v.addEventListener('playing',function(){ui.classList.remove('wait')});
v.addEventListener('pause',function(){if(S.dub&&!S.dub.live)S.dub.a.pause();wake(false);show()});
v.addEventListener('seeked',function(){var d=S.dub;if(!d||d.live)return;if(d.stream)dubStart();else try{d.a.currentTime=tnow()+S.dubOff}catch(e){}});
v.addEventListener('waiting',function(){ui.classList.add('wait')});
v.addEventListener('canplay',function(){ui.classList.remove('wait')});
v.addEventListener('loadedmetadata',function(){applyKind();probe()});
}
function labels(){var l=ui.querySelectorAll('[data-k]');for(var i=0;i<l.length;i++){var t=T(l[i].getAttribute('data-k'));if(l[i].textContent!==t)l[i].textContent=t}}
function dedupe(){
if(!w||!ui)return;
var l=w.querySelectorAll('button');
for(var i=0;i<l.length;i++){var b=l[i];if(ui.contains(b)||b.dataset.dup)continue;if(/^\s*(🔄|⏱|📁)/.test(b.textContent)){b.dataset.dup='1';b.style.display='none'}}
}
function upd(){
if(!build())return;
var p=SEN.player;if(!p)return;
if(!v){attach();if(!v)return}
if(v.controls)v.controls=false;
if(S.lock&&!isFs())unlock();
var mode=p.mode,sm=streaming();
document.body.classList.toggle('senStream',sm);
ui.classList.toggle('m-play',mode==='play'||sm);ui.classList.toggle('m-live',mode==='live');ui.classList.toggle('m-need',mode==='need'&&!sm);
if(sm){
var sf=ftEl();
if(sf){
if(v.volume!==S.vol)v.volume=S.vol;
sf.volume=S.vol;sf.muted=S.muted;
if(sf.paused){try{var sr=sf.play();if(sr&&sr.catch)sr.catch(function(){})}catch(e){}}
}
}
labels();dedupe();
if(S.dub&&!v.muted)applyVol();
var ag=q('.sc-act [data-c=again]',ui);if(ag){var hh=!(p.media&&p.media.mode==='file');if(ag.hidden!==hh)ag.hidden=hh}
var k=applyKind();
if(mode==='play'){
var d=dur();
if(!S.drag)paint(d?v.currentTime/d:0);
t2.textContent=fmt(d);
var b=v.buffered;buf.style.width=(b&&b.length&&d?Math.min(100,b.end(b.length-1)/d*100):0)+'%';
ui.classList.toggle('playing',!v.paused&&!v.ended);
var tl=cleanName(p.media&&p.media.name);if(tl!==S.title){S.title=tl;titleEl.textContent=tl}
if(k==='audio'&&!S.lock)ui.classList.add('on');
var wn=k==='video'&&v.readyState>=2&&v.videoWidth===0&&!v.paused&&v.currentTime>1&&S.warnOff!==mk(p.media);
if(warn.hidden===wn)warn.hidden=!wn;
subTick();dubTick();
if(S.menu&&SEN.dr&&!ffOk()){var sg=SEN.dr.offers().map(function(o){return o.from+'#'+o.list.length}).join(',');if(sg!==S.drSig){S.drSig=sg;renderMenu()}}
}
if(sm){
var d3=dur(),t3=tgt();if(d3)t3=Math.min(t3,d3);
if(!S.drag)paint(d3?t3/d3:0);
t2.textContent=fmt(d3);buf.style.width='0%';
ui.classList.toggle('playing',!!p.S.playing);
var tl3=cleanName(p.media&&p.media.name);if(tl3!==S.title){S.title=tl3;titleEl.textContent=tl3}
if(k==='audio'&&!S.lock)ui.classList.add('on');
if(!warn.hidden)warn.hidden=true;
subTick();
}
if(mode==='live'){
var L=SEN.live,ls=L?L.state():null,own=!!(L&&L.own());
ui.classList.toggle('l-own',own);
var d2=dur();
if(!S.drag)paint(d2&&ls?ls.t/d2:0);
t2.textContent=fmt(d2);buf.style.width='0%';
ui.classList.toggle('playing',ls?!ls.paused:true);
if(k==='audio'&&!S.lock)ui.classList.add('on');
var inf=own&&L.info(),full=cleanName(p.media&&p.media.name)+(inf&&inf.n?'  ·  👥 '+inf.n:'');
if(full!==S.title){S.title=full;titleEl.textContent=full}
if(S.menu&&inf){var li=menu.querySelector('[data-li]');if(li){var tx=liveInfo(inf);if(li.textContent!==tx)li.textContent=tx}}
if(!own&&S.menu){var ln=(L&&L.dubs)?L.dubs().length:0;if(ln!==S.lvn){S.lvn=ln;renderMenu()}}
subTick();dubTick();
}
}
setInterval(upd,250);
SEN.on('player:media',function(){
var p=SEN.player,k=mk(p&&p.media);
if(k!==S.curKey){
var prev=S.curKey;S.curKey=k;S.lastMedia=Date.now();S.warnOff='';S.vsync=1;resetTracks();
if(prev!==null&&k&&p&&p.media&&p.media.mode!=='live'&&p.isLeader&&p.isLeader())setTimeout(function(){SEN.send({t:'seek',pos:0})},350);
}
try{var m=p&&p.media;if(m&&navigator.mediaSession)navigator.mediaSession.metadata=new MediaMetadata({title:cleanName(m.name),artist:'SENParty'})}catch(e){}
if(ui)show();
});
SEN.on('room:enter',function(){S.curKey=null;S.kind='';S.view='video';S.vsync=0});
SEN.on('room:leave',function(){S.curKey=null;resetTracks()});
SEN.on('tab',function(n){S.tabn=n;if(n==='movie')setView('video');else if(n==='music')setView('audio')});
SEN.on('dr:end',function(){if(S.dub&&S.dub.relay){clearDub();renderMenu()}});
if(typeof SEN.sys==='function'){var _sys=SEN.sys;SEN.sys=function(k){if(Date.now()-S.lastMedia<3000&&/seek/i.test(String(k)))return;return _sys.apply(SEN,arguments)}}
try{
var ms=navigator.mediaSession;
ms.setActionHandler('play',function(){if(S.lock)return;if(isLive()){SEN.live.ctl('play');return}SEN.send({t:'play',pos:pos()})});
ms.setActionHandler('pause',function(){if(S.lock)return;if(isLive()){SEN.live.ctl('pause');return}SEN.send({t:'pause',pos:pos()})});
ms.setActionHandler('seekbackward',function(){skip(-10)});ms.setActionHandler('seekforward',function(){skip(10)});
ms.setActionHandler('seekto',function(d){if(S.lock)return;if(isLive()){SEN.live.ctl('seek',d.seekTime);return}SEN.send({t:'seek',pos:d.seekTime})});
}catch(e){}
SEN.ctl={show:show,isFs:isFs,enterFs:enterFs,exitFs:exitFs,lock:lock,unlock:unlock};
SEN.dubInfo=function(){
var p=SEN.player;
if(!p||p.mode!=='play'||!p.media||!ffOk())return null;
var f=S.ff;
if(!f||f.err||!f.src||!f.streams||!f.streams.length)return null;
return {key:mk(p.media),src:f.src,streams:f.streams};
};
function fixDir(r){if(!r||!r.querySelectorAll)return;r.querySelectorAll('input:not([type]),input[type=text],textarea').forEach(function(i){if(!i.hasAttribute('dir'))i.setAttribute('dir','auto')})}
function fixMsg(n){if(!n||n.nodeType!==1)return;[n].concat([].slice.call(n.querySelectorAll('*'))).forEach(function(x){if(!x.children.length&&x.textContent.trim()&&!x.hasAttribute('dir'))x.setAttribute('dir','auto')})}
var rq=0;
new MutationObserver(function(){if(rq)return;rq=1;requestAnimationFrame(function(){rq=0;fixDir(document)})}).observe(document.body,{childList:true,subtree:true});
function watchMsgs(){var m=document.getElementById('msgs');if(!m)return setTimeout(watchMsgs,800);fixMsg(m);new MutationObserver(function(l){l.forEach(function(r){r.addedNodes.forEach(fixMsg)})}).observe(m,{childList:true})}
watchMsgs();fixDir(document);
function langUI(){
var b=document.getElementById('langBtn'),m=document.getElementById('langMenu');
if(!b||!m||b._ok)return;b._ok=1;
function cur(){return (SEN.st&&SEN.st.lang)||LSg('sen-lang','fa')}
function lab(){
var l=cur(),tx=document.getElementById('langTxt');
if(tx)tx.textContent={fa:'فا',en:'EN',ar:'ع'}[l]||l;
[].forEach.call(m.querySelectorAll('button'),function(x){x.classList.toggle('on',x.getAttribute('data-l')===l)});
}
b.addEventListener('click',function(e){
e.stopPropagation();
if(!m.hidden){m.hidden=true;return}
var r=b.getBoundingClientRect();m.hidden=false;m.style.top=(r.bottom+6)+'px';
var wd=m.offsetWidth,l=Math.min(Math.max(8,r.left+r.width/2-wd/2),innerWidth-wd-8);m.style.left=l+'px';
});
m.addEventListener('click',function(e){
e.stopPropagation();
var x=e.target.closest('[data-l]');if(!x)return;
var l=x.getAttribute('data-l');m.hidden=true;
if(typeof SEN.setLang==='function')SEN.setLang(l);
else{var s=document.getElementById('langSel');if(s){s.value=l;s.dispatchEvent(new Event('change',{bubbles:true}))}}
var s2=document.getElementById('langSel');if(s2)s2.value=l;
lab();
});
document.addEventListener('click',function(){m.hidden=true});
SEN.on('lang',lab);lab();
}
langUI();logoUI();
var ISAND=!ISAPP&&!!(window.Capacitor||/;\s*wv\)/.test(UA)),ONLINE='https://senparty.efmfib-1373.workers.dev';
var LOCALPAGE=/^(\d{1,3}\.){3}\d{1,3}$|^localhost$|\.local$/i.test(location.hostname||'');
function netInfo(){try{return SA.info()||{mode:'online',addrs:[]}}catch(e){return {mode:'online',addrs:[]}}}
var NM=SA?netInfo().mode:(LOCALPAGE?'local':'online');
function idHash(){try{return SEN.localHash?SEN.localHash():''}catch(e){return ''}}
function ask(msg,yes){
var o=document.createElement('div');
o.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px';
var rtl=!(SEN.st&&SEN.st.lang==='en');
o.innerHTML='<div dir="'+(rtl?'rtl':'ltr')+'" style="max-width:420px;width:100%;background:#0a1a33;border:1px solid rgba(155,217,255,.4);border-radius:18px;padding:18px;color:#fff;line-height:1.9;font-size:14px;font-family:inherit"><p style="margin:0 0 14px" data-p></p><div style="display:flex;gap:8px;justify-content:flex-end"><button data-n style="font:inherit;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:12px;padding:8px 16px;cursor:pointer"></button><button data-y style="font:inherit;color:#04162f;font-weight:700;background:linear-gradient(135deg,#9bd9ff,#3b82f6);border:0;border-radius:12px;padding:8px 16px;cursor:pointer"></button></div></div>';
o.querySelector('[data-p]').textContent=msg;o.querySelector('[data-n]').textContent=T('nm.no');o.querySelector('[data-y]').textContent=T('nm.go');
o.addEventListener('click',function(e){if(e.target.closest('[data-y]')){o.remove();yes()}else if(e.target.closest('[data-n]')||e.target===o)o.remove()});
document.body.appendChild(o);
}
function goTo(url){try{SEN.closeAll&&SEN.closeAll()}catch(e){}location.href=url}
function netSwitch(){
if(!SA)return;
var toLocal=NM!=='local';
ask(T(toLocal?'nm.cfmLocal':'nm.cfmOnline'),function(){
try{SEN.closeAll&&SEN.closeAll()}catch(e){}
SA.setMode(toLocal?'local':'online').then(function(r){if(r&&r.err)SEN.toast(T('nm.fail')+': '+r.err)}).catch(function(){SEN.toast(T('nm.fail'))});
});
}
function lanNorm(s){
s=String(s||'').trim().replace(/[۰-۹]/g,function(c){return String(c.charCodeAt(0)-1776)}).replace(/[٠-٩]/g,function(c){return String(c.charCodeAt(0)-1632)}).replace(/\s+/g,'');
if(!s)return '';
if(!/^https?:\/\//i.test(s))s='http://'+s;
var u;try{u=new URL(s)}catch(e){return ''}
if(!u.hostname||u.hostname.indexOf('.')<0&&u.hostname!=='localhost')return '';
return 'http://'+u.hostname+':'+(u.port||'8787');
}
function anGo(){
var i=document.getElementById('anIn'),u=lanNorm(i&&i.value);
if(!u){SEN.toast&&SEN.toast(T('an.bad'));return}
try{localStorage.setItem('sen-lan',u)}catch(e){}
ask(T(ISAND?'an.cfm':'an.cfmWeb'),function(){goTo(u+'/'+idHash())});
}
function phGo(){ask(T('ph.cfm'),function(){goTo('http://127.0.0.1:8787/'+idHash())})}
function anBack(){ask(T('an.cfmBack'),function(){goTo(ONLINE+'/')})}
function regNet(){
if(!SEN.sources)return;
if(SEN.sources.some(function(x){return x&&x.id==='netmode'}))return;
var o={id:'netmode',run:function(){
try{SEN.closeModal&&SEN.closeModal('mSrc')}catch(e){}
if(SA){netSwitch();return}
if(NM==='local'){anBack();return}
setTimeout(function(){var sb=document.getElementById('setBtn');if(sb)sb.click();setTimeout(renderNet,120)},150);
}};
Object.defineProperty(o,'icon',{enumerable:true,get:function(){return NM==='local'?'🌐':'📶'}});
Object.defineProperty(o,'t',{enumerable:true,get:function(){return T(NM==='local'?'nm.toOnline':'nm.toLocal')}});
Object.defineProperty(o,'d',{enumerable:true,get:function(){return SA||NM==='local'?T(NM==='local'?'nm.toOnlineD':'nm.toLocalD'):T('an.toLocalD')}});
SEN.sources.push(o);
}
function netBox(){
var m=document.getElementById('mSet');if(!m)return null;
var b=document.getElementById('netBox');
if(!b){
b=document.createElement('div');b.id='netBox';
var a=document.getElementById('stickyChk'),row=a&&(a.closest('label')||a.parentElement);
if(row&&row.parentNode)row.parentNode.insertBefore(b,row.nextSibling);
else (m.querySelector('.box,.card,.sheet')||m.firstElementChild||m).appendChild(b);
b.addEventListener('click',function(e){
var s=e.target.closest('[data-nm]'),c=e.target.closest('[data-ad]'),g=e.target.closest('[data-an-go]'),k=e.target.closest('[data-an-back]'),ph=e.target.closest('[data-ph-go]');
if(s)netSwitch();else if(ph)phGo();else if(g)anGo();else if(k)anBack();
else if(c){try{SA.copy(c.getAttribute('data-ad'))}catch(x){}SEN.toast&&SEN.toast(T('nm.copied'))}
});
}
return b;
}
function renderAnd(b){
var old=document.getElementById('anIn'),val=old?old.value:LSg('sen-lan',''),loc=NM==='local';
var h='<h4>'+esc(T('nm.title'))+'</h4><div class="nmCur">'+esc(T('nm.cur'))+': <b>'+esc(T(loc?'nm.local':'nm.online'))+'</b></div>';
if(loc){
h+='<div class="nmCur">'+esc(T('an.cur'))+'</div><div class="nmAd">'+esc(location.origin)+'</div><button type="button" class="nmSw" data-an-back="1">'+esc(T('an.back'))+'</button>';
}else{
if(ISAND)h+='<button type="button" class="nmSw" data-ph-go="1">'+esc(T('ph.go'))+'</button><p class="nmHelp">'+esc(T('ph.help'))+'</p>';
h+='<div class="nmCur">'+esc(T('an.addr'))+'</div><input id="anIn" class="nmIn" type="text" dir="ltr" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="192.168.1.5:8787"><button type="button" class="nmSw" data-an-go="1">'+esc(T('an.go'))+'</button>';
}
h+='<p class="nmHelp">'+esc(T(ISAND?'an.help':'an.helpWeb'))+'</p>';
b.innerHTML=h;
var inp=document.getElementById('anIn');if(inp)inp.value=val||'';
}
function renderNet(){
var b=netBox();if(!b)return;
if(!SA){renderAnd(b);return}
var i=netInfo(),loc=i.mode==='local';
var h='<h4>'+esc(T('nm.title'))+'</h4><div class="nmCur">'+esc(T('nm.cur'))+': <b>'+esc(T(loc?'nm.local':'nm.online'))+'</b></div><button type="button" class="nmSw" data-nm="1">'+esc(T(loc?'nm.toOnline':'nm.toLocal'))+'</button>';
if(loc){
h+='<div class="nmCur">'+esc(T('nm.addr'))+'</div>';
if(i.addrs&&i.addrs.length)i.addrs.forEach(function(a){h+='<button type="button" class="nmAd" data-ad="'+esc(a)+'">'+esc(a)+'</button>'});
else h+='<p class="nmHelp">'+esc(T('nm.noaddr'))+'</p>';
h+='<p class="nmHelp">'+esc(T('nm.help'))+'</p>';
}
b.innerHTML=h;
}
function modeChip(){
if(!(SA||ISAND||LOCALPAGE))return;
var c=document.getElementById('modeChip'),rc=document.getElementById('roomChip');
if(!c){if(!rc||!rc.parentNode)return;c=document.createElement('span');c.id='modeChip';rc.parentNode.insertBefore(c,rc.nextSibling)}
var tx=T(NM==='local'?'an.chipL':'an.chipO');if(c.textContent!==tx)c.textContent=tx;
var cl=NM==='local'?'loc':'';if(c.className!==cl)c.className=cl;
}
setInterval(regNet,1500);regNet();
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#setBtn'))setTimeout(renderNet,60)});
SEN.on('lang',function(){setTimeout(renderNet,30)});renderNet();
if(SA||ISAND||LOCALPAGE){setInterval(modeChip,1500);modeChip();SEN.on('lang',function(){setTimeout(modeChip,30)})}
['/app4j.js?v=15','/app4n.js?v=15'].forEach(function(u){var s=document.createElement('script');s.src=u;document.head.appendChild(s)});
})();
