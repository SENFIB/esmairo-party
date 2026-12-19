(function(){
'use strict';
var SEN=window.SEN; if(!SEN||!SEN.addI18n) return;
var st=SEN.st, esc=SEN.esc;
SEN.addI18n({
fa:{'lib.tonight':'امشب','lib.mine':'کتابخانهٔ من','lib.friends':'دوستان','lib.movies':'فیلم‌ها','lib.music':'موسیقی',
'lib.empty':'لیست خالی است. از «کتابخانهٔ من» یا «دوستان» آیتم اضافه کنید.','lib.addLink':'افزودن لینک','lib.linkName':'نام (اختیاری)','lib.add':'افزودن',
'lib.badLink':'لینک باید با http یا https شروع شود.','lib.poll':'رای‌گیری از این لیست','lib.pollV':'امشب چه ببینیم؟','lib.pollM':'امشب چه گوش دهیم؟',
'lib.pollNeed':'برای رای‌گیری دست‌کم دو آیتم در لیست لازم است.','lib.pollNew':'رای‌گیری تازه','lib.end':'پایان رای‌گیری','lib.win':'برنده','lib.tie':'(تساوی؛ به‌صورت تصادفی انتخاب شد)',
'lib.addDir':'افزودن پوشه','lib.addFiles':'افزودن فایل‌ها','lib.rescan':'به‌روزرسانی','lib.perm':'فعال‌سازی دسترسی','lib.noDirs':'هنوز پوشه‌ای اضافه نشده است.',
'lib.noFriends':'هنوز دوستی کتابخانه‌ای به اشتراک نگذاشته است.',
'lib.hint':'تیک کنار هر پوشه یا فایل یعنی دوستان آن را در فهرست خود می‌بینند. فایل‌ها آپلود نمی‌شوند؛ فقط نامشان دیده می‌شود و اگر دوستی خواست آن را از دستگاه تو پخش کند، اول از تو اجازه می‌گیرد.',
'lib.hintMob':'این مرورگر از پوشهٔ دائمی پشتیبانی نمی‌کند. فایل‌های انتخاب‌شده (تا ۳۰۰ مگابایت) در حافظهٔ برنامه می‌مانند؛ فایل‌های بزرگ‌تر مثل فیلم فقط تا بستن برنامه.',
'lib.noNext':'آیتم بعدی در لیست امشب نیست.','lib.noPrev':'آیتم قبلی در لیست امشب نیست.','lib.noCur':'ابتدا چیزی را پخش کنید.',
'lib.dup':'این مورد قبلاً در لیست هست.','lib.added':'به لیست امشب اضافه شد.','lib.scanning':'در حال بررسی پوشه‌ها…',
'lib.needperm':'برای پخش خودکار از کتابخانه، در بخش «کتابخانهٔ من» دسترسی را فعال کنید.','lib.session':'فایل‌های من',
'lib.noFolder':'این دستگاه انتخاب پوشه را پشتیبانی نمی‌کند. فایل‌ها را (چندتا را با هم) انتخاب کن.',
'lib.filesAdded':'{n} فایل اضافه شد. برای نمایش به دوستان، تیک کنارش را بزن.','lib.noneValid':'فایل صوتی یا تصویری قابل‌پخش پیدا نشد.',
'ft.ask':'«{w}» می‌خواهد «{n}» را از روی دستگاه تو ببیند یا بشنود. پخش مستقیم از دستگاه تو برایش می‌رود؛ فایل جایی آپلود یا ذخیره نمی‌شود. تا پایان پخش، این برنامه باید روی دستگاه تو باز بماند.',
'ft.once':'فقط این بار','ft.always':'همیشه مجاز','ft.no':'نه',
'ft.has':'«{n}» روی دستگاه «{o}» است. می‌خواهی از دستگاه او پخش شود؟','ft.req':'پخش از دستگاه او','ft.off':'«{n}» روی دستگاه «{o}» است ولی او الان آنلاین نیست.',
'ft.nope':'نه، لازم نیست',
'ft.tap':'برای شنیدن یا دیدن، دکمه را بزن','ft.play':'پخش','ft.close':'بستن',
'ft.denied':'«{o}» اجازه نداد.','ft.nofile':'«{o}» الان این را پخش نمی‌کند یا به اشتراک نگذاشته است.',
'ft.fail':'شبکهٔ اینترنت شما اجازهٔ اتصال مستقیم نمی‌دهد. روی هر دو دستگاه مسیر اتصال اینترنت را تغییر دهید (مثلاً با ابزار تغییر مسیر شبکه یا تغییر آی‌پی) و دوباره امتحان کنید. اگر جواب نداد، آن ابزار را با ابزار دیگری عوض کنید.','ft.noans':'«{o}» جواب نداد.',
'ft.granted':'دوستانی که همیشه مجازند','ft.revoke':'لغو اجازه',
'ft.q':'کیفیت پخش برای دوستان','ft.qa':'خودکار','ft.qh':'بالا','ft.qm':'متوسط','ft.ql':'پایین',
'ft.qhint':'کیفیت پایین‌تر یعنی مصرف اینترنت کمتر و پخش روان‌تر؛ مخصوصاً وقتی دوستت با اینترنت دیگری وصل است.'},
en:{'lib.tonight':'Tonight','lib.mine':'My library','lib.friends':'Friends','lib.movies':'Movies','lib.music':'Music',
'lib.empty':'The list is empty. Add items from "My library" or "Friends".','lib.addLink':'Add link','lib.linkName':'Name (optional)','lib.add':'Add',
'lib.badLink':'The link must start with http or https.','lib.poll':'Poll from this list','lib.pollV':'What do we watch tonight?','lib.pollM':'What do we listen to tonight?',
'lib.pollNeed':'You need at least two items in the list for a poll.','lib.pollNew':'New poll','lib.end':'End poll','lib.win':'Winner','lib.tie':'(tie; picked randomly)',
'lib.addDir':'Add folder','lib.addFiles':'Add files','lib.rescan':'Refresh','lib.perm':'Enable access','lib.noDirs':'No folders added yet.',
'lib.noFriends':'No friend has shared a library yet.',
'lib.hint':'A checked folder or file is visible to friends in their list. Files are not uploaded; only names are shown, and a friend must ask you before playing a file from your device.',
'lib.hintMob':'This browser has no persistent folder support. Picked files (up to 300 MB) are kept inside the app; bigger files such as movies last only until you close the app.',
'lib.noNext':'No next item in tonight list.','lib.noPrev':'No previous item in tonight list.','lib.noCur':'Play something first.',
'lib.dup':'Already in the list.','lib.added':'Added to tonight list.','lib.scanning':'Scanning folders…',
'lib.needperm':'For auto-play from your library, enable access in "My library".','lib.session':'My files',
'lib.noFolder':'This device cannot pick a folder. Choose files instead (several at once).',
'lib.filesAdded':'{n} file(s) added. Tick them to show them to friends.','lib.noneValid':'No playable audio or video file found.',
'ft.ask':'"{w}" wants to watch or hear "{n}" from your device. It is streamed live from your device; the file is not uploaded or saved anywhere. This app must stay open on your device while it plays.',
'ft.once':'Just this once','ft.always':'Always allow','ft.no':'No',
'ft.has':'"{n}" is on {o}\'s device. Play it from there?','ft.req':'Play from their device','ft.off':'"{n}" is on {o}\'s device but they are offline.',
'ft.nope':'No, thanks',
'ft.tap':'Tap to watch or listen','ft.play':'Play','ft.close':'Close',
'ft.denied':'{o} did not allow it.','ft.nofile':'{o} is not playing this right now or has not shared it.',
'ft.fail':'Your network does not allow a direct connection. On both devices, change your internet route (for example with a network routing tool, or by changing your IP) and try again. If that does not work, switch to a different tool.','ft.noans':'{o} did not answer.',
'ft.granted':'Friends always allowed','ft.revoke':'Revoke',
'ft.q':'Streaming quality for friends','ft.qa':'Auto','ft.qh':'High','ft.qm':'Medium','ft.ql':'Low',
'ft.qhint':'Lower quality uses less internet and plays smoother, especially when your friend is on another network.'},
ar:{'lib.tonight':'الليلة','lib.mine':'مكتبتي','lib.friends':'الأصدقاء','lib.movies':'الأفلام','lib.music':'الموسيقى',
'lib.empty':'القائمة فارغة. أضف عناصر من «مكتبتي» أو «الأصدقاء».','lib.addLink':'إضافة رابط','lib.linkName':'الاسم (اختياري)','lib.add':'إضافة',
'lib.badLink':'يجب أن يبدأ الرابط بـ http أو https.','lib.poll':'تصويت من هذه القائمة','lib.pollV':'ماذا نشاهد الليلة؟','lib.pollM':'ماذا نسمع الليلة؟',
'lib.pollNeed':'يلزم عنصران على الأقل في القائمة للتصويت.','lib.pollNew':'تصويت جديد','lib.end':'إنهاء التصويت','lib.win':'الفائز','lib.tie':'(تعادل؛ اختير عشوائياً)',
'lib.addDir':'إضافة مجلد','lib.addFiles':'إضافة ملفات','lib.rescan':'تحديث','lib.perm':'تفعيل الوصول','lib.noDirs':'لم تتم إضافة مجلدات بعد.',
'lib.noFriends':'لم يشارك أي صديق مكتبة بعد.',
'lib.hint':'العنصر المحدد يراه الأصدقاء في قائمتهم. لا يتم رفع الملفات؛ تظهر الأسماء فقط ويطلب الصديق إذنك قبل التشغيل من جهازك.',
'lib.hintMob':'هذا المتصفح لا يدعم المجلدات الدائمة. الملفات المختارة (حتى 300 ميغابايت) تبقى داخل التطبيق؛ الملفات الأكبر كالأفلام حتى إغلاق التطبيق.',
'lib.noNext':'لا يوجد عنصر تالٍ في قائمة الليلة.','lib.noPrev':'لا يوجد عنصر سابق في قائمة الليلة.','lib.noCur':'شغّل شيئاً أولاً.',
'lib.dup':'موجود في القائمة.','lib.added':'تمت الإضافة إلى قائمة الليلة.','lib.scanning':'جارٍ فحص المجلدات…',
'lib.needperm':'للتشغيل التلقائي من مكتبتك، فعّل الوصول في «مكتبتي».','lib.session':'ملفاتي',
'lib.noFolder':'هذا الجهاز لا يدعم اختيار مجلد. اختر الملفات بدلاً من ذلك (عدة ملفات معاً).',
'lib.filesAdded':'تمت إضافة {n} ملف. ضع علامة عليها لإظهارها للأصدقاء.','lib.noneValid':'لم يتم العثور على ملف صوتي أو فيديو قابل للتشغيل.',
'ft.ask':'«{w}» يريد مشاهدة أو سماع «{n}» من جهازك. يُبث مباشرة من جهازك ولا يُرفع الملف أو يُحفظ في أي مكان. يجب أن يبقى التطبيق مفتوحاً على جهازك أثناء التشغيل.',
'ft.once':'هذه المرة فقط','ft.always':'مسموح دائماً','ft.no':'لا',
'ft.has':'«{n}» على جهاز «{o}». هل تريد التشغيل من جهازه؟','ft.req':'التشغيل من جهازه','ft.off':'«{n}» على جهاز «{o}» لكنه غير متصل الآن.',
'ft.nope':'لا، شكراً',
'ft.tap':'اضغط للمشاهدة أو الاستماع','ft.play':'تشغيل','ft.close':'إغلاق',
'ft.denied':'«{o}» لم يسمح.','ft.nofile':'«{o}» لا يشغّل هذا الآن أو لم يشاركه.',
'ft.fail':'شبكة الإنترنت لديك لا تسمح بالاتصال المباشر. على كلا الجهازين غيّر مسار اتصال الإنترنت (مثلاً بأداة تغيير مسار الشبكة أو بتغيير عنوان IP) ثم حاول مرة أخرى. إذا لم ينجح ذلك فبدّل الأداة بأداة أخرى.','ft.noans':'«{o}» لم يرد.',
'ft.granted':'أصدقاء مسموح لهم دائماً','ft.revoke':'إلغاء الإذن',
'ft.q':'جودة البث للأصدقاء','ft.qa':'تلقائي','ft.qh':'عالية','ft.qm':'متوسطة','ft.ql':'منخفضة',
'ft.qhint':'الجودة الأقل تستهلك إنترنت أقل وتعمل بسلاسة أكبر، خاصة عندما يكون صديقك على شبكة أخرى.'}
});
var T=function(k,p){return SEN.t(k,p)};
/* ---------- state ---------- */
function ld(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return{}}}
function sv(k,o){try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}}
var kv={}, seg='video', sub='tonight', dirs=[], memDirs=[], idx=new Map(), scanning=false, reg=[], dirty=false, linkOpen=false;
var shares=ld('sen-libshare'), grants=ld('sen-ftg'), okO=ld('sen-fto'), openSet=new Set(), LIM=300*1048576;
var VEXT=/\.(mp4|mkv|webm|mov|avi|m4v|wmv|flv|3gp|mpg|mpeg)$/i, AEXT=/\.(mp3|m4a|aac|wav|flac|ogg|oga|opus|wma|amr)$/i;
function tyOf(n){return VEXT.test(n||'')?'video':AEXT.test(n||'')?'audio':''}
function hash(s){var h=5381;s=String(s);for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h}
function myName(){
  var u=st.user||st.me;
  if(u&&typeof u==='object')u=u.name||u.username||u.user||u.u;
  if(!u){try{var r=localStorage.getItem('sen-user');try{r=JSON.parse(r)}catch(e){}u=(r&&typeof r==='object')?(r.name||r.username):r}catch(e){}}
  return String(u||'user');
}
function uidOf(n){return hash(String(n).toLowerCase()).toString(36)}
function uid(){return uidOf(myName())}
function parse(v){if(typeof v==='string'){try{return JSON.parse(v)}catch(e){return v}}return v}
function setKV(key,val){kv[key]=parse(val);SEN.send({t:'set',key:key,value:val});onKV()}
function mems(){var m=st.members;return Array.isArray(m)?m:Object.keys(m||{}).map(function(k){return m[k]})}
function mname(x){return String(x&&(x.name||x.user||x.username||x.u)||'')}
function idByName(n){var l=String(n).toLowerCase(),r=mems().filter(function(x){return x&&mname(x).toLowerCase()===l})[0];return r?r.id:null}
function nameById(i){var r=mems().filter(function(x){return x&&x.id===i})[0];return r?mname(r):''}
function fmtSize(b){if(!b)return'';return b>1e9?(b/1e9).toFixed(1)+'GB':(b/1e6).toFixed(b<1e7?1:0)+'MB'}
function ikey(i){return i.u?i.u:i.s+':'+i.n}
function cur(){return SEN.player&&SEN.player.media||null}
function mkey(m){return m?(m.key||m.url||((m.size||'')+':'+m.name)):''}
function mty(m){return tyOf(m.name||'')||tyOf(m.url||'')||m.type||'video'}
function leader(){return !!(SEN.player&&SEN.player.isLeader&&SEN.player.isLeader())}
function isTouch(){return (window.matchMedia&&matchMedia('(pointer:coarse)').matches)||/Android|iPhone|iPad/i.test(navigator.userAgent)}
/* ---------- IndexedDB (پوشه‌ها و فایل‌های ماندگار) ---------- */
function idb(){return new Promise(function(res,rej){var r=indexedDB.open('sen-lib',2);
  r.onupgradeneeded=function(){var d=r.result;if(!d.objectStoreNames.contains('dirs'))d.createObjectStore('dirs',{keyPath:'id'});if(!d.objectStoreNames.contains('files'))d.createObjectStore('files',{keyPath:'k'})};
  r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
function dbq(s,m,f){return idb().then(function(d){return new Promise(function(res){var q=f(d.transaction(s,m).objectStore(s));q.onsuccess=function(){res(q.result)};q.onerror=function(){res()}})}).catch(function(){})}
function dbAll(s){return dbq(s,'readonly',function(o){return o.getAll()}).then(function(r){return r||[]})}
function dbPut(s,o){return dbq(s,'readwrite',function(q){return q.put(o)})}
function dbDel(s,k){return dbq(s,'readwrite',function(q){return q.delete(k)})}
function saveF(x){if(x.f&&x.s<=LIM)dbPut('files',{k:x.d+'|'+x.p+'|'+x.n+'|'+x.s,d:x.d,n:x.n,p:x.p,s:x.s,ty:x.ty,f:x.f})}
/* ---------- scanning ---------- */
function allDirs(){return dirs.concat(memDirs)}
function perm(h,ask){return Promise.resolve().then(function(){return h.queryPermission({mode:'read'})}).then(function(p){
  if(p==='granted')return true;
  if(ask)return h.requestPermission({mode:'read'}).then(function(q){return q==='granted'});
  return false}).catch(function(){return false})}
async function walk(h,path,d,out){
  for await(var ent of h.entries()){
    if(out.length>4000)return;
    var name=ent[0],e=ent[1];
    if(e.kind==='directory'){await walk(e,path?path+'/'+name:name,d,out)}
    else{var ty=tyOf(name);if(!ty)continue;try{var f=await e.getFile();out.push({n:name,p:path,s:f.size,ty:ty,h:e,d:d.id})}catch(_){}}
  }
}
async function scan(ask){
  if(scanning)return;scanning=true;if(ask!==undefined)render();
  for(var i=0;i<dirs.length;i++){
    var d=dirs[i],ok=await perm(d.handle,ask);d.state=ok?'ok':'prompt';
    if(ok){try{var out=[];await walk(d.handle,'',d,out);d.files=out}catch(e){d.state='err'}}
  }
  rebuildIdx();scanning=false;publishLib();render();
}
function rebuildIdx(){idx=new Map();allDirs().forEach(function(d){(d.files||[]).forEach(function(f){idx.set(f.s+':'+f.n,f)})});setTimeout(autoMatch,100)}
function getFile(rec){return rec.f?Promise.resolve(rec.f):rec.h.getFile()}
async function addFolder(){
  if(isTouch()){pickInput(false,true);SEN.toast(T('lib.noFolder'));return}
  if(window.showDirectoryPicker){
    try{
      var h=await window.showDirectoryPicker({mode:'read'});
      var d={id:'d'+Date.now().toString(36),name:h.name,handle:h};
      await dbPut('dirs',d);dirs.push({id:d.id,name:d.name,handle:h,state:'ok',files:[]});
      openSet.add('D|'+d.id);await scan(false);return;
    }catch(e){if(e&&e.name==='AbortError')return}
  }
  pickInput(true);
}
function pickInput(folder,any){
  var i=document.createElement('input');i.type='file';i.multiple=true;i.style.display='none';
  if(folder){i.webkitdirectory=true}
  else i.accept=any?'audio/*,video/*,.mkv,.flac,.opus,.m4a':(seg==='audio'?'audio/*,.flac,.opus,.m4a':'video/*,.mkv');
  i.oncancel=function(){i.remove()};
  i.onchange=function(){
    var fs=Array.prototype.slice.call(i.files||[]);i.remove();
    if(!fs.length)return;
    var root=(folder&&fs[0].webkitRelativePath)?fs[0].webkitRelativePath.split('/')[0]:T('lib.session');
    var d=memDirs.filter(function(x){return x.name===root})[0];
    if(!d){d={id:'m'+hash(root).toString(36),name:root,mem:true,state:'ok',files:[]};memDirs.push(d)}
    var ok=0,added=[];
    fs.forEach(function(f){
      var ty=tyOf(f.name)||(/^video\//.test(f.type)?'video':/^audio\//.test(f.type)?'audio':'');if(!ty)return;
      var rel=f.webkitRelativePath?f.webkitRelativePath.split('/').slice(1,-1).join('/'):'';
      if(d.files.some(function(x){return x.n===f.name&&x.s===f.size&&x.p===rel}))return;
      var rec={n:f.name,p:rel,s:f.size,ty:ty,f:f,d:d.id};d.files.push(rec);added.push(rec);ok++;
    });
    if(!d.files.length)memDirs=memDirs.filter(function(x){return x!==d});
    if(ok){dbPut('dirs',{id:d.id,name:d.name,mem:true});added.forEach(saveF)}
    SEN.toast(ok?T('lib.filesAdded',{n:ok}):T('lib.noneValid'));
    openSet.add('D|'+d.id);rebuildIdx();publishLib();render();
  };
  document.body.appendChild(i);
  i.click();
}
/* ---------- sharing ---------- */
function fileFull(f){return f.p?f.p+'/'+f.n:f.n}
function eff(d,full){
  var p=full;
  while(true){var k=d+'|'+p;if(k in shares)return !!shares[k];if(p==='')return false;var i=p.lastIndexOf('/');p=i<0?'':p.slice(0,i)}
}
function setShare(d,path,val){
  var pre=path===''?d+'|':d+'|'+path+'/';
  Object.keys(shares).forEach(function(k){if(k!==d+'|'+path&&k.indexOf(pre)===0)delete shares[k]});
  shares[d+'|'+path]=val;sv('sen-libshare',shares);publishLib();
}
var pubT=0,lastPub='';
function publishLib(){
  clearTimeout(pubT);
  pubT=setTimeout(function(){
    if(!st.room)return;
    if(!st.connected){pubT=setTimeout(publishLib,2000);return}
    var it=[],mid=st.me&&st.me.id;
    allDirs().forEach(function(d){(d.files||[]).forEach(function(f){if(eff(d.id,fileFull(f)))it.push([f.n,f.s,f.ty==='video'?'v':'a',f.p])})});
    if(!it.length&&!kv['lib_'+uid()])return;
    var val=JSON.stringify({o:myName(),i:mid,it:it});
    while(val.length>500000&&it.length>10){it=it.slice(0,Math.floor(it.length*.8));val=JSON.stringify({o:myName(),i:mid,it:it})}
    if(val===lastPub)return;lastPub=val;setKV('lib_'+uid(),val);
  },1200);
}
/* ---------- tonight list ---------- */
function merged(){
  var out=[],me='pl_'+uid();
  Object.keys(kv).forEach(function(k){
    if(k.indexOf('pl_')!==0)return;var v=kv[k];if(!v||!v.it)return;
    v.it.forEach(function(i){out.push({n:i.n,s:i.s,ty:i.ty,u:i.u,t:i.t,id:k+':'+i.t,by:v.o||'',own:k===me})});
  });
  out.sort(function(a,b){return a.t-b.t});return out;
}
function addToTonight(o){
  var key=ikey(o);
  if(merged().some(function(i){return ikey(i)===key&&i.ty===o.ty}))return SEN.toast(T('lib.dup'));
  var k='pl_'+uid(),v=kv[k]||{o:myName(),it:[]};v.o=myName();
  if(v.it.length>=150)v.it.shift();
  v.it.push({n:o.n,s:o.s||0,ty:o.ty,u:o.u||'',t:SEN.srvNow()});
  setKV(k,JSON.stringify(v));SEN.toast(T('lib.added'));
}
function removeMine(id){
  var k='pl_'+uid();if(id.indexOf(k+':')!==0)return;var t=id.slice(k.length+1),v=kv[k];if(!v)return;
  v.it=v.it.filter(function(i){return String(i.t)!==t});setKV(k,JSON.stringify(v));
}
/* ---------- playing ---------- */
var pend=null,oc=HTMLInputElement.prototype.click;
HTMLInputElement.prototype.click=function(){
  if(pend&&this.type==='file'){
    var f=pend;pend=null;
    try{var dt=new DataTransfer();dt.items.add(f);this.files=dt.files;this.dispatchEvent(new Event('change',{bubbles:true}));return}catch(e){}
  }
  return oc.apply(this,arguments);
};
function inject(file){
  var S=SEN.sources||[];
  var s=S.filter(function(x){return x.id==='file'})[0]||S.filter(function(x){return /📁/.test(x.icon||'')})[0];
  if(!s)return false;
  pend=file;setTimeout(function(){pend=null},700);
  try{s.run()}catch(e){}
  return !pend;
}
function injectMatch(file){
  if(!SEN.pickFile)return inject(file);
  pend=file;setTimeout(function(){pend=null},700);
  try{SEN.pickFile('match')}catch(e){}
  return !pend;
}
function playRec(rec,fn){return getFile(rec).then(fn||inject).catch(function(){return false})}
function mediaOf(i){
  return i.u?{mode:'url',type:i.ty,name:i.n,key:i.u,url:i.u}:{mode:'file',type:i.ty,name:i.n,size:i.s,dur:0,key:ikey(i)};
}
function sendMedia(i){SEN.send({t:'media',media:mediaOf(i)})}
/* «armed»: وقتی رسانهٔ انتخاب‌شده رسید، خودکار «پخش از صفر» فرستاده می‌شود */
var wantF=0,armed=null;
function arm(md){armed={k:mkey(md).slice(0,200),t:Date.now()}}
function playItem(i){
  if(!i)return;
  arm(mediaOf(i));
  if(i.u){sendMedia(i);return}
  var rec=idx.get(ikey(i));
  if(rec)playRec(rec).then(function(ok){if(!ok)sendMedia(i)});else{wantF=Date.now();sendMedia(i)}
}
function go(i,auto,m){
  if(!auto||!m||!m.id){playItem(i);return}
  var md=mediaOf(i);arm(md);
  SEN.send({t:'ended',mid:m.id,next:md});
}
var warned=false;
function autoMatch(){
  var p=SEN.player;if(!p||p.mode!=='need'||!p.media)return;
  if(p.media.mode&&p.media.mode!=='file')return;
  var rec=idx.get(mkey(p.media));
  if(!rec){wantAuto();return}
  playRec(rec,injectMatch).then(function(ok){if(!ok&&!warned){warned=true;SEN.toast(T('lib.needperm'))}});
}
function folderList(m,ty,k){
  var rec=idx.get(k),L=null;
  if(rec){
    L=[];
    allDirs().forEach(function(d){(d.files||[]).forEach(function(f){if(f.d===rec.d&&f.p===rec.p&&f.ty===ty)L.push({n:f.n,s:f.s,ty:ty})})});
  }else{
    Object.keys(kv).forEach(function(q){
      if(L||q.indexOf('lib_')!==0)return;
      var v=kv[q];if(!v||!v.it)return;
      var a=v.it.filter(function(x){return x[0]===m.name&&String(x[1])===String(m.size)})[0];
      if(a)L=v.it.filter(function(x){return (x[3]||'')===(a[3]||'')&&(x[2]==='a'?'audio':'video')===ty}).map(function(x){return{n:x[0],s:x[1],ty:ty}});
    });
  }
  if(L)L.sort(function(a,b){return a.n<b.n?-1:1});
  return L;
}
function step(dir,auto,m0){
  var m=m0||cur();
  if(!m){if(!auto)SEN.toast(T('lib.noCur'));return false}
  var ty=mty(m),L=merged().filter(function(i){return i.ty===ty}),k=mkey(m),ix=-1;
  for(var j=0;j<L.length;j++){if(ikey(L[j])===k||(L[j].n===m.name&&String(L[j].s)===String(m.size))){ix=j;break}}
  if(ix<0&&auto){
    var F=folderList(m,ty,k),fi=-1;
    if(F)for(var q=0;q<F.length;q++){if(F[q].n===m.name&&String(F[q].s)===String(m.size)){fi=q;break}}
    if(fi<0)return false;
    var fn=fi+dir;
    if(fn>=F.length||fn<0){if(ty==='audio'&&F.length>1)fn=(fn+F.length)%F.length;else return false}
    go(F[fn],auto,m);return true;
  }
  if(ix<0){if(!L.length){SEN.toast(dir>0?T('lib.noNext'):T('lib.noPrev'));return false}ix=dir>0?-1:L.length}
  var n=ix+dir;
  if(n>=L.length||n<0){
    if(ty==='audio'&&L.length>1){n=(n+L.length)%L.length}
    else{if(!auto)SEN.toast(dir>0?T('lib.noNext'):T('lib.noPrev'));return false}
  }
  go(L[n],auto,m);return true;
}
function hookNav(){
  try{navigator.mediaSession.setActionHandler('nexttrack',function(){step(1)});navigator.mediaSession.setActionHandler('previoustrack',function(){step(-1)})}catch(e){}
  var nb=document.getElementById('nowBar');
  if(nb&&!nb.querySelector('.lbNav')){var d=document.createElement('span');d.className='lbNav';d.innerHTML='<button data-n="-1">⏮</button><button data-n="1">⏭</button>';nb.appendChild(d)}
}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.lbNav button');if(!b)return;
  e.stopPropagation();step(+b.getAttribute('data-n'));
},true);
/* ---------- پخش مستقیم از دستگاه صاحب فایل (WebRTC؛ بدون دانلود) ---------- */
var asks=[], serving={}, R=null, tmpOk={}, dead={}, noAuto='', fv=null, hideHas='';
/* کیفیت اشتراک (فقط تصویر): a=خودکار h=بالا m=متوسط l=پایین */
var qual='a';
try{qual=localStorage.getItem('sen-ftq')||'a'}catch(e){qual='a'}
var QL={a:{br:0,sc:1},h:{br:5000000,sc:1},m:{br:2000000,sc:1.5},l:{br:800000,sc:2}};
if(!QL[qual])qual='a';
function applyQ(S){
  var q=QL[qual]||QL.a;
  (S&&S.vs||[]).forEach(function(s){
    try{
      var pr=s.getParameters();
      if(!pr.encodings||!pr.encodings.length)pr.encodings=[{}];
      var e=pr.encodings[0];
      if(q.br)e.maxBitrate=q.br;else delete e.maxBitrate;
      e.scaleResolutionDownBy=q.sc;
      s.setParameters(pr).catch(function(){});
    }catch(x){}
  });
}
function setQ(v){
  if(!QL[v])return;
  qual=v;
  try{localStorage.setItem('sen-ftq',v)}catch(e){}
  Object.keys(serving).forEach(function(i){applyQ(serving[i])});
  render();ftRender();
}
function qHTML(attr){
  var h='<div class="ftQ"><small>'+T('ft.q')+':</small>';
  [['a','ft.qa'],['h','ft.qh'],['m','ft.qm'],['l','ft.ql']].forEach(function(o){
    h+='<button '+attr+'="q" data-q="'+o[0]+'"'+(qual===o[0]?' class="on"':'')+'>'+T(o[1])+'</button>';
  });
  return h+'</div>';
}
function sig(to,d){SEN.send({t:'sig',to:to,data:d})}
function reply(to,id,ok,why){sig(to,{ft:'res',id:id,ok:ok,why:why})}
function ice(){
  var dflt={iceServers:[{urls:'stun:stun.l.google.com:19302'}]};
  return Promise.resolve().then(function(){return SEN.api('ice')}).then(function(r){
    var s=r&&(r.iceServers||r.servers||r.ice)||(Array.isArray(r)?r:null);
    return s&&s.length?{iceServers:s}:dflt;
  }).catch(function(){return dflt});
}
function kill(x){try{x.pc&&x.pc.close()}catch(e){}clearTimeout(x.tm)}
function addIce(x,c){
  if(x.pc&&x.pc.remoteDescription)x.pc.addIceCandidate(c).catch(function(){});
  else x.q.push(c);
}
function flush(x){var q=x.q;x.q=[];q.forEach(function(c){x.pc.addIceCandidate(c).catch(function(){})})}
/* --- سمت صاحب فایل --- */
function onReq(d,from){
  var rec=idx.get(d.s+':'+d.n);
  if(!rec||!eff(rec.d,fileFull(rec)))return reply(from,d.id,false,'nofile');
  var who=nameById(from)||String(d.who||'?'),u=uidOf(who);
  if(grants[u]||tmpOk[u])return serve(from,d.id,d.mk,d.go);
  asks.push({id:d.id,from:from,who:who,n:d.n,mk:d.mk,go:d.go});ftRender();
}
/* go: دوستی که تازه ▶ زده؛ اگر پخش نیست، خودِ صاحب فایل «پخش» را می‌فرستد */
function serve(to,id,mk,go){
  var t0=Date.now(),sent=false;
  (function w(){
    if(dead[id])return;
    var p=SEN.player,v=p&&p.video,ms=null;
    if(p&&p.mode==='play'&&v&&mkey(p.media)===mk){
      if(go&&!sent&&!p.S.playing){sent=true;SEN.send({t:'play',pos:v.currentTime||0})}
      try{ms=v.captureStream?v.captureStream():(v.mozCaptureStream?v.mozCaptureStream():null)}catch(e){}
      if(ms&&ms.getTracks().length)return begin(to,id,mk,ms,v.duration);
    }
    if(Date.now()-t0>15000)return reply(to,id,false,'nofile');
    setTimeout(w,400);
  })();
}
function begin(to,id,mk,ms,dur){
  reply(to,id,true);
  ice().then(function(cfg){
    if(dead[id])return;
    var pc=new RTCPeerConnection(cfg),S={pc:pc,to:to,q:[],mk:mk,tm:0,vs:[]};
    serving[id]=S;
    ms.getTracks().forEach(function(t){var sn=pc.addTrack(t,ms);if(t.kind==='video')S.vs.push(sn)});
    applyQ(S);
    pc.onicecandidate=function(e){if(e.candidate)sig(to,{ft:'ice',id:id,c:e.candidate})};
    pc.onconnectionstatechange=function(){
      var c=pc.connectionState;
      if(c==='connected'){clearTimeout(S.tm);applyQ(S)}
      if(c==='failed'||c==='closed'){kill(S);delete serving[id]}
    };
    S.tm=setTimeout(function(){if(serving[id]===S&&pc.connectionState!=='connected'){kill(S);delete serving[id]}},30000);
    return pc.createOffer().then(function(o){return pc.setLocalDescription(o)}).then(function(){sig(to,{ft:'off',id:id,sdp:pc.localDescription,dur:isFinite(dur)&&dur>0?dur:0})});
  }).catch(function(){});
}
/* --- سمت گیرنده --- */
function offerInfo(){
  var p=SEN.player,m=p&&p.media;
  if(!p||p.mode!=='need'||!m||(m.mode&&m.mode!=='file'))return null;
  var k=mkey(m);if(idx.has(k))return null;
  var mine='lib_'+uid(),r=null;
  Object.keys(kv).forEach(function(q){
    if(r||q===mine||q.indexOf('lib_')!==0)return;var v=kv[q];if(!v||!v.it)return;
    if(v.it.some(function(x){return x[0]===m.name&&String(x[1])===String(m.size)}))r={name:m.name,size:m.size,o:v.o||'',to:idByName(v.o)||v.i||null,mk:k};
  });
  return r;
}
function autoOk(o){return !!(o&&o.to&&noAuto!==o.mk&&(Date.now()-wantF<20000||okO[uidOf(o.o)]))}
function wantAuto(){
  var o=offerInfo();ftRender();
  if(!o||R||!autoOk(o))return;
  startReq(o);
}
function showStream(r){
  var sw=document.getElementById('stageWrap')||document.body;
  if(!fv){fv=document.createElement('video');fv.id='ftV';fv.playsInline=true;fv.autoplay=true}
  fv.style.cssText='position:'+(sw===document.body?'fixed':'absolute')+';inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:8';
  try{if(sw!==document.body&&getComputedStyle(sw).position==='static')sw.style.position='relative'}catch(e){}
  if(fv.parentNode!==sw)sw.appendChild(fv);
  if(fv.srcObject!==r.ms)fv.srcObject=r.ms;
  var q=fv.play();
  if(q&&q.catch)q.catch(function(){if(R===r){r.tap=1;ftRender()}});
}
function hideStream(){
  if(!fv)return;
  try{fv.pause();fv.srcObject=null}catch(e){}
  if(fv.parentNode)fv.parentNode.removeChild(fv);
}
function fail(r,k){if(R!==r)return;kill(r);hideStream();r.state='fail';r.err=k;ftRender()}
function startReq(a){
  if(!a.to)return SEN.toast(T('ft.off',{n:a.name,o:a.o}));
  if(R&&R.state!=='fail')return;
  var id=Math.random().toString(36).slice(2,10),go=Date.now()-wantF<20000?1:0,r={id:id,name:a.name,size:a.size,o:a.o,to:a.to,mk:a.mk,state:'wait',q:[],tap:0,dur:0,go:go};
  R=r;
  sig(a.to,{ft:'req',id:id,n:a.name,s:a.size,mk:a.mk,who:myName(),go:go});
  r.tm=setTimeout(function(){if(r.state==='wait')fail(r,'ft.noans')},60000);
  ftRender();
}
function onOff(d,from){
  var r=R;if(!r||r.id!==d.id)return;
  r.to=from;r.dur=+d.dur||0;
  var m0=cur();if(m0&&r.dur>0)m0.dur=r.dur;
  ice().then(function(cfg){
    var pc=new RTCPeerConnection(cfg);r.pc=pc;
    pc.onicecandidate=function(e){if(e.candidate)sig(from,{ft:'ice',id:r.id,c:e.candidate})};
    pc.onconnectionstatechange=function(){var c=pc.connectionState;if(c==='failed'||c==='closed')fail(r,'ft.fail')};
    pc.ontrack=function(e){
      if(R!==r)return;
      r.ms=(e.streams&&e.streams[0])||new MediaStream([e.track]);
      clearTimeout(r.tm);r.state='live';okO[uidOf(r.o)]=1;sv('sen-fto',okO);
      showStream(r);ftRender();
      var p=SEN.player;
      if(r.go&&p&&p.S&&!p.S.playing)SEN.send({t:'play',pos:p.S.pos||0});
    };
    return pc.setRemoteDescription(d.sdp).then(function(){flush(r);return pc.createAnswer()}).then(function(a){return pc.setLocalDescription(a)}).then(function(){sig(from,{ft:'ans',id:r.id,sdp:pc.localDescription})});
  }).catch(function(){fail(r,'ft.fail')});
}
function endReq(tell){
  if(!R)return;
  if(tell)sig(R.to,{ft:'x',id:R.id});
  kill(R);R=null;hideStream();
}
SEN.on('ws:sig',function(m){
  var d=m&&m.data;if(!d||!d.ft)return;var f=m.from;
  if(d.ft==='req')onReq(d,f);
  else if(d.ft==='res'){
    var r=R;
    if(r&&r.id===d.id&&r.state==='wait'){
      if(d.ok){r.state='recv';clearTimeout(r.tm);r.tm=setTimeout(function(){if(R===r&&r.state==='recv')fail(r,'ft.fail')},25000);ftRender()}
      else fail(r,d.why==='nofile'?'ft.nofile':'ft.denied');
    }
  }
  else if(d.ft==='off')onOff(d,f);
  else if(d.ft==='ans'){var S=serving[d.id];if(S&&S.to===f)S.pc.setRemoteDescription(d.sdp).then(function(){flush(S)}).catch(function(){})}
  else if(d.ft==='ice'){var X=serving[d.id]||(R&&R.id===d.id?R:null);if(X)addIce(X,d.c)}
  else if(d.ft==='x'){
    dead[d.id]=1;
    var Y=serving[d.id];if(Y){kill(Y);delete serving[d.id]}
    asks=asks.filter(function(a){return a.id!==d.id});ftRender();
  }
});
/* کارت‌ها: درخواست اجازه (برای صاحب فایل)، «▶ پخش» اگر مرورگر پخش خودکار را بست، خطا، و «پخش از دستگاه او» فقط وقتی پخش خودکار شروع نمی‌شود */
function ftRender(){
  var b=document.getElementById('ftBox');if(!b)return;
  var h='',c=function(t,btn){return '<div class="ftC"><p>'+t+'</p><div>'+btn+'</div></div>'};
  var B=function(f,l,id){return '<button data-f="'+f+'"'+(id?' data-id="'+esc(id)+'"':'')+'>'+l+'</button>'};
  asks.forEach(function(a){
    h+='<div class="ftC"><p>'+T('ft.ask',{w:esc(a.who),n:esc(a.n)})+'</p>'+qHTML('data-f')+'<div>'+B('once','✅ '+T('ft.once'),a.id)+B('always','♾️ '+T('ft.always'),a.id)+B('no','⛔ '+T('ft.no'),a.id)+'</div></div>';
  });
  if(R){
    if(R.state==='live'){if(R.tap)h+=c(T('ft.tap'),B('tap','▶ '+T('ft.play')))}
    else if(R.state==='fail')h+=c(T(R.err,{o:esc(R.o)}),B('close','✕ '+T('ft.close')));
  }else{
    var f=offerInfo();
    if(f&&!autoOk(f)&&hideHas!==f.mk)h+=f.to?c(T('ft.has',{n:esc(f.name),o:esc(f.o)}),B('req','📥 '+T('ft.req'))+B('nope','✕ '+T('ft.nope'))):c(T('ft.off',{n:esc(f.name),o:esc(f.o)}),B('nope','✕ '+T('ft.close')));
  }
  if(b.__h!==h){b.__h=h;b.innerHTML=h}
}
function ftClick(e){
  var b=e.target.closest&&e.target.closest('[data-f]');if(!b)return;
  var f=b.getAttribute('data-f'),id=b.getAttribute('data-id');
  var a=asks.filter(function(x){return x.id===id})[0];
  if(a){
    asks=asks.filter(function(x){return x!==a});
    if(f==='no')reply(a.from,a.id,false,'no');
    else{
      if(f==='always'){grants[uidOf(a.who)]=a.who;sv('sen-ftg',grants);render()}
      else tmpOk[uidOf(a.who)]=1;
      serve(a.from,a.id,a.mk,a.go);
    }
    ftRender();return;
  }
  if(f==='q'){setQ(b.getAttribute('data-q'));return}
  if(f==='nope'){var o2=offerInfo();hideHas=o2?o2.mk:'';ftRender();return}
  if(f==='req'){var o=offerInfo();if(o){noAuto='';hideHas='';startReq(o)}}
  else if(f==='tap'&&R){R.tap=0;if(fv){var q=fv.play();if(q&&q.catch)q.catch(function(){})}ftRender()}
  else if(f==='close'&&R){noAuto=R.mk;R=null;ftRender()}
}
/* ---------- tonight poll ---------- */
function tally(p){
  var c=p.opts.map(function(){return 0}),total=0;
  Object.keys(kv).forEach(function(k){
    if(k.indexOf('vv_')!==0)return;var v=kv[k];
    if(v&&v.p===p.id&&c[v.i]!==undefined){c[v.i]++;total++}
  });
  return{c:c,total:total};
}
function startPoll(){
  var L=merged().filter(function(i){return i.ty===seg});
  if(L.length<2)return SEN.toast(T('lib.pollNeed'));
  var p={id:SEN.srvNow().toString(36),title:T(seg==='audio'?'lib.pollM':'lib.pollV'),ty:seg,
    opts:L.slice(0,12).map(function(i){return{n:i.n,s:i.s,ty:i.ty,u:i.u||''}}),by:myName(),at:SEN.srvNow()};
  setKV('vp',JSON.stringify(p));
}
function vote(i){
  var p=kv.vp;if(!p||p.done)return;
  setKV('vv_'+uid(),JSON.stringify({p:p.id,i:i}));
}
function finish(p){
  if(!kv.vp||kv.vp.done||kv.vp.id!==p.id)return;
  var t=tally(p),c=t.c;
  if(!t.total){setKV('vp',JSON.stringify(Object.assign({},p,{done:1,win:-1,dat:SEN.srvNow()})));return}
  var max=Math.max.apply(null,c),tied=[];c.forEach(function(x,i){if(x===max)tied.push(i)});
  var w=tied[hash(p.id)%tied.length];
  setKV('vp',JSON.stringify(Object.assign({},p,{done:1,win:w,tie:tied.length>1,dat:SEN.srvNow()})));
  playItem(p.opts[w]);
}
function checkPoll(){
  var p=kv.vp;if(!p||!p.opts||p.done)return;
  if(tally(p).total>=Math.max(1,mems().length)&&leader())finish(p);
}
var dismissed={},lastPoll='',doneTimer={};
function pollCard(){
  var c=document.getElementById('lbPoll'),p=kv.vp,show=false;
  if(p&&p.opts&&!dismissed[p.id]){
    var now=SEN.srvNow();
    if(!p.done&&now-p.at<6*3600e3)show=true;
    if(p.done&&now-(p.dat||0)<12000){show=true;if(!doneTimer[p.id]){doneTimer[p.id]=1;setTimeout(pollCard,12100)}}
  }
  if(!show){if(c)c.remove();return}
  if(p.id!==lastPoll){lastPoll=p.id;if(!p.done&&p.by!==myName())SEN.toast('🗳️ '+T('lib.pollNew')+': '+p.title)}
  var t=tally(p),mine=kv['vv_'+uid()],h='<div class="hd"><b>🗳️ '+esc(p.title)+'</b><span class="x" data-x="1">✕</span></div>';
  p.opts.forEach(function(o,i){
    var pc=t.total?Math.round(t.c[i]*100/t.total):0;
    h+='<div class="o'+(mine&&mine.p===p.id&&mine.i===i?' me':'')+(p.done&&p.win===i?' win':'')+'" data-i="'+i+'"><i style="width:'+pc+'%"></i><span>'+esc(o.n)+'</span><em>'+t.c[i]+'</em></div>';
  });
  if(p.done){if(p.win>=0)h+='<div class="rs">🏆 '+T('lib.win')+': '+esc(p.opts[p.win].n)+(p.tie?' '+T('lib.tie'):'')+'</div>'}
  else h+='<button class="fin" data-e="1">'+T('lib.end')+'</button>';
  if(!c){
    c=document.createElement('div');c.id='lbPoll';c.className='lbPoll';document.body.appendChild(c);
    c.addEventListener('click',function(e){
      var q=kv.vp;if(!q)return;
      if(e.target.closest('[data-x]')){dismissed[q.id]=1;pollCard();return}
      if(e.target.closest('[data-e]')){finish(q);return}
      var o=e.target.closest('.o');if(o)vote(+o.getAttribute('data-i'));
    });
  }
  c.innerHTML=h;
}
/* ---------- rendering ---------- */
function segHead(){
  return '<div class="lbHead">'+(seg==='audio'?'🎵 '+T('lib.music'):'🎬 '+T('lib.movies'))+'</div>';
}
function buildTree(files){
  var root={f:{},a:[],c:0};
  files.forEach(function(x){
    var n=root;n.c++;
    if(x.p)x.p.split('/').forEach(function(s){n=n.f[s]||(n.f[s]={f:{},a:[],c:0});n.c++});
    n.a.push(x);
  });
  return root;
}
function treeHTML(node,pre,path,mode,owner){
  var h='';
  Object.keys(node.f).sort().forEach(function(name){
    var ch=node.f[name],p=path?path+'/'+name:name,k=pre+'|'+p,op=openSet.has(k);
    h+='<details data-k="'+esc(k)+'"'+(op?' open':'')+'><summary>';
    if(mode==='mine')h+='<input type="checkbox" data-sh="1" data-d="'+esc(owner)+'" data-p="'+esc(p)+'"'+(eff(owner,p)?' checked':'')+'> ';
    h+='📁 '+esc(name)+'<small>'+ch.c+'</small></summary>';
    if(op)h+=treeHTML(ch,pre,p,mode,owner);
    h+='</details>';
  });
  node.a.sort(function(a,b){return a.n<b.n?-1:1}).forEach(function(x){
    var r=reg.push(x)-1;
    h+='<div class="lbF">';
    if(mode==='mine')h+='<input type="checkbox" data-sh="1" data-d="'+esc(owner)+'" data-p="'+esc(fileFull(x))+'"'+(eff(owner,fileFull(x))?' checked':'')+'>';
    h+='<span class="nm">'+(x.ty==='audio'?'🎵':'🎬')+' '+esc(x.n)+'<small>'+fmtSize(x.s)+'</small></span><button class="sm" data-a="fplay" data-r="'+r+'">▶</button><button class="sm" data-a="fadd" data-r="'+r+'">＋</button></div>';
  });
  return h;
}
function tonightHTML(){
  var L=merged().filter(function(i){return i.ty===seg}),m=cur(),ck=m?mkey(m):'';
  var h='<div class="lbBar"><button data-a="prev">⏮</button><button data-a="next">⏭</button><button data-a="poll">🗳️ '+T('lib.poll')+'</button></div>';
  if(!L.length)h+='<p class="lbHint">'+T('lib.empty')+'</p>';
  else{
    h+='<ol class="lbList">';
    L.forEach(function(i,n){
      h+='<li class="lbIt'+(ck&&ikey(i)===ck?' cur':'')+'"><span class="no">'+(n+1)+'</span><span class="nm">'+esc(i.n)+'<small>'+esc(i.by)+'</small></span><button class="sm" data-a="play" data-id="'+esc(i.id)+'">▶</button>'+(i.own?'<button class="sm" data-a="del" data-id="'+esc(i.id)+'">✕</button>':'')+'</li>';
    });
    h+='</ol>';
  }
  h+='<details class="lbLink"'+(linkOpen?' open':'')+'><summary>🔗 '+T('lib.addLink')+'</summary><input id="lbU" dir="ltr" placeholder="https://…"><input id="lbN" placeholder="'+esc(T('lib.linkName'))+'"><button data-a="addlink">'+T('lib.add')+'</button></details>';
  return h;
}
function mineHTML(){
  var h='<div class="lbBar"><button data-a="addDir">📁 '+T('lib.addDir')+'</button><button data-a="addFiles">'+(seg==='audio'?'🎵':'🎞️')+' '+T('lib.addFiles')+'</button><button data-a="rescan">↻ '+T('lib.rescan')+'</button>';
  if(dirs.some(function(d){return d.state==='prompt'}))h+='<button data-a="perm" class="on">🔓 '+T('lib.perm')+'</button>';
  h+='</div>';
  if(scanning)h+='<p class="lbHint">'+T('lib.scanning')+'</p>';
  h+='<p class="lbHint">'+T('lib.hint')+((window.showDirectoryPicker&&!isTouch())?'':' '+T('lib.hintMob'))+'</p>';
  h+=qHTML('data-a')+'<p class="lbHint">'+T('ft.qhint')+'</p>';
  var gk=Object.keys(grants);
  if(gk.length){
    h+='<details class="lbRoot" data-k="G"'+(openSet.has('G')?' open':'')+'><summary>🔐 '+T('ft.granted')+'<small>'+gk.length+'</small></summary>';
    gk.forEach(function(g){h+='<div class="lbF"><span class="nm">👤 '+esc(grants[g])+'</span><button class="sm" data-a="revoke" data-g="'+esc(g)+'">'+T('ft.revoke')+'</button></div>'});
    h+='</details>';
  }
  var ds=allDirs();
  if(!ds.length)return h+'<p class="lbHint">'+T('lib.noDirs')+'</p>';
  ds.forEach(function(d){
    var k='D|'+d.id,op=openSet.has(k);
    var fl=(d.files||[]).filter(function(f){return f.ty===seg});
    h+='<details class="lbRoot" data-k="'+esc(k)+'"'+(op?' open':'')+'><summary><input type="checkbox" data-sh="1" data-d="'+esc(d.id)+'" data-p=""'+(eff(d.id,'')?' checked':'')+'> 💽 '+esc(d.name)+(d.state==='prompt'?' 🔒':'')+'<small>'+fl.length+'</small><button class="sm" data-a="rmdir" data-d="'+esc(d.id)+'">✕</button></summary>';
    if(op)h+=treeHTML(buildTree(fl),k,'','mine',d.id);
    h+='</details>';
  });
  return h;
}
function friendsHTML(){
  var h='',me='lib_'+uid(),any=false;
  Object.keys(kv).sort().forEach(function(k){
    if(k.indexOf('lib_')!==0||k===me)return;var v=kv[k];if(!v||!v.it||!v.it.length)return;
    var files=v.it.map(function(a){return{n:a[0],s:a[1],ty:a[2]==='a'?'audio':'video',p:a[3]||''}}).filter(function(f){return f.ty===seg});
    if(!files.length)return;
    any=true;
    var kk='F|'+k,op=openSet.has(kk);
    h+='<details class="lbRoot" data-k="'+esc(kk)+'"'+(op?' open':'')+'><summary>👤 '+esc(v.o||'')+'<small>'+files.length+'</small></summary>';
    if(op)h+=treeHTML(buildTree(files),kk,'','fr',k);
    h+='</details>';
  });
  return any?h:'<p class="lbHint">'+T('lib.noFriends')+'</p>';
}
function render(){
  var P=document.getElementById('pLib'),body=document.getElementById('lbBody');if(!P||!body)return;
  var ae=document.activeElement;
  if(ae&&body.contains(ae)&&/INPUT|TEXTAREA/.test(ae.tagName)&&ae.type!=='checkbox'){dirty=true;return}
  dirty=false;reg=[];
  var sc=[P,document.getElementById('side')].map(function(e){return e?e.scrollTop:0});
  P.querySelectorAll('.lbTabs button').forEach(function(b){
    var s=b.getAttribute('data-s');
    b.classList.toggle('on',s===sub);
    b.textContent={tonight:'🌙 ',mine:'📚 ',friends:'👥 '}[s]+T({tonight:'lib.tonight',mine:'lib.mine',friends:'lib.friends'}[s]);
  });
  body.innerHTML=segHead()+(sub==='tonight'?tonightHTML():sub==='mine'?mineHTML():friendsHTML());
  [P,document.getElementById('side')].forEach(function(e,i){if(e)e.scrollTop=sc[i]});
}
var rT=0;
function onKV(){clearTimeout(rT);rT=setTimeout(function(){render();pollCard();checkPoll();ftRender()},60)}
/* ---------- init ---------- */
function css(){
  var s=document.createElement('style');
  s.textContent='.lb{padding:10px;display:flex;flex-direction:column;gap:10px}.lbTabs,.lbSeg,.lbBar{display:flex;gap:6px;flex-wrap:wrap}'+
  '.lbHead{font-weight:800;color:var(--gold);font-size:15px;padding:2px 2px 0}'+
  '.lb button{font:inherit;color:var(--text);background:var(--card2);border:1px solid var(--line);border-radius:10px;padding:7px 11px;cursor:pointer}'+
  '.lb button.on{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#04162f;border-color:transparent;font-weight:700}'+
  '.lbTabs button,.lbSeg button{flex:1}.lb .sm{padding:3px 9px;flex:none}'+
  '.lbList{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}'+
  '.lbIt,.lbF{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:12px;background:var(--card);border:1px solid var(--line)}'+
  '.lbIt.cur{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold) inset}.lbIt .no{color:var(--gold);min-width:18px;text-align:center}'+
  '.lb .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lb small{color:var(--muted);margin-inline-start:6px}'+
  '.lbHint{color:var(--muted);font-size:12.5px;line-height:1.8;margin:0}.lb summary{cursor:pointer;display:flex;align-items:center;gap:6px;padding:6px 2px}'+
  '.lb summary small{margin-inline-start:auto}.lb details details{margin-inline-start:14px}.lbRoot{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:4px 10px}'+
  '.lbF{margin:4px 0;background:transparent;border-color:transparent;padding:4px 2px}.lb input[type=text],.lbLink input{width:100%;box-sizing:border-box;margin:4px 0;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit}'+
  '.lb input[type=checkbox]{accent-color:var(--gold);width:17px;height:17px}.lbNav{margin-inline-start:8px;display:inline-flex;gap:4px}'+
  '.lbNav button{background:transparent;border:1px solid var(--line);color:var(--text);border-radius:8px;cursor:pointer;padding:1px 7px}'+
  '.lbPoll{position:fixed;z-index:90;bottom:84px;left:50%;transform:translateX(-50%);width:min(420px,calc(100% - 20px));background:var(--bg);border:1px solid var(--gold);border-radius:16px;padding:12px;box-shadow:0 10px 40px rgba(0,0,0,.45);color:var(--text)}'+
  '.lbPoll .hd{display:flex;justify-content:space-between;align-items:center}.lbPoll .x{cursor:pointer;opacity:.7;padding:2px 6px}'+
  '.lbPoll .o{position:relative;display:flex;justify-content:space-between;gap:8px;padding:8px 10px;margin-top:6px;border:1px solid var(--line);border-radius:10px;cursor:pointer;overflow:hidden}'+
  '.lbPoll .o i{position:absolute;inset:0 auto 0 0;background:var(--gold);opacity:.22;transition:width .3s}.lbPoll .o span,.lbPoll .o em{position:relative;font-style:normal}'+
  '.lbPoll .o.me{border-color:var(--gold)}.lbPoll .o.win{border-color:var(--gold);box-shadow:0 0 12px var(--gold)}'+
  '.lbPoll .rs{margin-top:8px;color:var(--gold);font-weight:700}.lbPoll .fin{margin-top:8px;width:100%;font:inherit;color:var(--text);background:var(--card2);border:1px solid var(--line);border-radius:10px;padding:7px;cursor:pointer}'+
  '#ftBox{position:fixed;z-index:95;bottom:140px;left:50%;transform:translateX(-50%);width:min(420px,calc(100% - 20px))}'+
  'body.senStream #ftBox{display:block!important}'+
  '.ftC{background:var(--bg);border:1px solid var(--gold);border-radius:14px;padding:10px 12px;margin-top:8px;box-shadow:0 10px 40px rgba(0,0,0,.45);color:var(--text);font-size:13.5px;line-height:1.8}'+
  '.ftC p{margin:0}.ftC div{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.ftC div:empty{display:none}'+
  '.ftC button{flex:1;font:inherit;color:var(--text);background:var(--card2);border:1px solid var(--line);border-radius:10px;padding:7px;cursor:pointer}'+
  '.ftQ{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.ftQ small{width:100%;margin:0;color:var(--muted)}.ftQ button{flex:1}'+
  '.ftC button.on{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#04162f;border-color:transparent;font-weight:700}';
  document.head.appendChild(s);
}
function init(){
  var P=document.getElementById('pLib');if(!P)return;
  css();
  var fb=document.createElement('div');fb.id='ftBox';document.body.appendChild(fb);fb.addEventListener('click',ftClick);
  P.innerHTML='<div class="lb"><div class="lbTabs"><button data-s="tonight"></button><button data-s="mine"></button><button data-s="friends"></button></div><div id="lbBody"></div></div>';
  P.addEventListener('click',function(e){
    var b=e.target.closest('[data-s],[data-a]');if(!b)return;
    if(b.hasAttribute('data-s')){sub=b.getAttribute('data-s');render();if(sub==='mine')scan(false);return}
    var a=b.getAttribute('data-a'),id=b.getAttribute('data-id');
    var x=b.hasAttribute('data-r')?reg[+b.getAttribute('data-r')]:null;
    if(a==='play'){playItem(merged().filter(function(i){return i.id===id})[0])}
    else if(a==='q')setQ(b.getAttribute('data-q'));
    else if(a==='del')removeMine(id);
    else if(a==='prev')step(-1);
    else if(a==='next')step(1);
    else if(a==='poll')startPoll();
    else if(a==='addlink'){
      var u=(document.getElementById('lbU').value||'').trim();
      if(!/^https?:\/\//i.test(u))return SEN.toast(T('lib.badLink'));
      var n=(document.getElementById('lbN').value||'').trim();
      if(!n){try{n=decodeURIComponent(u.split('?')[0].split('/').pop())||u}catch(_){n=u}}
      linkOpen=false;addToTonight({n:n,s:0,ty:tyOf(n)||seg,u:u});
    }
    else if(a==='addDir')addFolder();
    else if(a==='addFiles')pickInput(false);
    else if(a==='rescan')scan(false);
    else if(a==='perm')scan(true);
    else if(a==='revoke'){delete grants[b.getAttribute('data-g')];sv('sen-ftg',grants);render()}
    else if(a==='rmdir'){
      e.preventDefault();var did=b.getAttribute('data-d');
      dirs=dirs.filter(function(d){return d.id!==did});memDirs=memDirs.filter(function(d){return d.id!==did});
      dbDel('dirs',did);
      dbAll('files').then(function(rows){rows.forEach(function(r){if(r.d===did)dbDel('files',r.k)})});
      rebuildIdx();publishLib();render();
    }
    else if(a==='fplay'&&x)playItem({n:x.n,s:x.s,ty:x.ty});
    else if(a==='fadd'&&x)addToTonight({n:x.n,s:x.s,ty:x.ty});
  });
  P.addEventListener('change',function(e){
    var c=e.target;if(c.getAttribute&&c.getAttribute('data-sh')){setShare(c.getAttribute('data-d'),c.getAttribute('data-p'),c.checked);render()}
  });
  P.addEventListener('toggle',function(e){
    var d=e.target;if(!d.getAttribute)return;var k=d.getAttribute('data-k');
    if(k){if(d.classList.contains('lbLink')){linkOpen=d.open;return}
      if(d.open){if(!openSet.has(k)){openSet.add(k);render()}}else openSet.delete(k)}
    else if(d.classList&&d.classList.contains('lbLink'))linkOpen=d.open;
  },true);
  P.addEventListener('focusout',function(){setTimeout(function(){if(dirty)render()},200)});
  render();
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){})}catch(e){}
  dbAll('dirs').then(function(rows){
    rows.forEach(function(r){
      if(r.mem){if(!memDirs.some(function(d){return d.id===r.id}))memDirs.push({id:r.id,name:r.name,mem:true,state:'ok',files:[]})}
      else dirs.push({id:r.id,name:r.name,handle:r.handle,state:'prompt',files:[]});
    });
    return dbAll('files');
  }).then(function(fl){
    fl.forEach(function(r){
      var d=memDirs.filter(function(x){return x.id===r.d})[0];
      if(d&&r.f&&!d.files.some(function(x){return x.n===r.n&&x.s===r.s&&x.p===r.p}))d.files.push({n:r.n,p:r.p,s:r.s,ty:r.ty,f:new File([r.f],r.n,{type:r.f.type}),d:r.d});
    });
    return scan(false);
  });
  setInterval(function(){var p=document.getElementById('pLib');if(p&&p.offsetParent!==null&&!scanning&&sub==='mine')scan(false)},60000);
  setInterval(hookNav,2000);
  setInterval(ftRender,2500);
  /* صدای جریان دریافتی از نوار صدای برنامه؛ طول فایل (که صاحب فایل فرستاده) برای نوار پیشرفت */
  setInterval(function(){
    var p=SEN.player,v=p&&p.video;
    if(!(fv&&fv.parentNode&&v))return;
    try{fv.volume=v.volume}catch(e){}
    if(R&&R.dur>0&&p.media&&p.media.dur!==R.dur)p.media.dur=R.dur;
  },400);
}
SEN.on('ws:set',function(m){
  if(!m||m.key==null)return;
  kv[String(m.key).replace(/^kv:/,'')]=parse(m.value);onKV();
});
SEN.on('ws:init',function(m){
  if(m&&m.kv&&typeof m.kv==='object'){Object.keys(m.kv).forEach(function(k){kv[k.replace(/^kv:/,'')]=parse(m.kv[k])});onKV()}
});
SEN.on('ws:log',function(){setTimeout(checkPoll,400)});
SEN.on('room:enter',function(){kv={};lastPub='';hideHas='';render();pollCard();publishLib();ftRender()});
SEN.on('room:leave',function(){
  kv={};endReq(false);
  Object.keys(serving).forEach(function(i){kill(serving[i]);delete serving[i]});
  render();pollCard();ftRender();
});
SEN.on('lang',function(){render();ftRender()});
SEN.on('tab',function(t){
  if(t==='movie')seg='video';
  else if(t==='music')seg='audio';
  else if(t!=='lib')return;
  render();scan(false);
});
SEN.on('player:media',function(){
  var c=cur(),k=c?mkey(c):'';
  if(R&&R.mk!==k){endReq(true)}
  if(noAuto&&noAuto!==k)noAuto='';
  if(hideHas&&hideHas!==k)hideHas='';
  Object.keys(serving).forEach(function(i){if(serving[i].mk!==k){kill(serving[i]);delete serving[i]}});
  Promise.resolve().then(autoMatch);
  setTimeout(autoMatch,250);setTimeout(autoMatch,1500);hookNav();render();ftRender();
  if(armed&&c&&Date.now()-armed.t<20000&&k.slice(0,200)===armed.k){armed=null;SEN.send({t:'play',pos:0})}
});
/* پایان پخش: صفحه روشن = سرپرست بعد از ۰٫۷ ثانیه و بقیه با تأخیر بیشتر؛ صفحه قفل/پنهان = فوری.
   سرور فقط اولین پیام «ended» را می‌پذیرد. */
SEN.on('player:ended',function(){
  var m=cur();if(!m)return;
  var r=0;
  if(!leader()){
    var me=st.me&&st.me.id;
    mems().forEach(function(x){if(x&&me&&x.id<me)r++});
    r=Math.max(r,1);
  }
  function run(){
    var c=cur();
    if(c&&mkey(c)!==mkey(m))return;
    if(c&&c.id&&m.id&&c.id!==m.id)return;
    step(1,true,m);
  }
  if(document.hidden)run();else setTimeout(run,700+r*2500);
});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
