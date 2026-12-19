(function(){
'use strict';
var SEN=window.SEN; if(!SEN||!SEN.addI18n) return;
SEN.mods=SEN.mods||[]; if(SEN.mods.indexOf('4l')>=0) return; SEN.mods.push('4l');
var D=document;
function T(k,p){return SEN.t(k,p)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
SEN.addI18n({
fa:{'rm.title':'👑 مدیریت اتاق','rm.admin':'ادمین اتاق: {name}',
 'rm.open':'همه آزاد باشند (بدون نیاز به اجازه)',
 'rm.openD':'اگر خاموش باشد، هر کس بخواهد فیلم یا آهنگ جدیدی پخش کند، ابتدا باید ادمین اجازه بدهد.',
 'rm.noteMember':'برای پخش فیلم یا آهنگ جدید باید ادمین اتاق اجازه بدهد. پخش، توقف و جلو و عقب‌کردن برای همه آزاد است.',
 'rm.allowed':'همیشه مجاز:','rm.give':'واگذاری مدیریت به…','rm.giveBtn':'واگذاری',
 'rm.del':'🗑 حذف اتاق','rm.delAsk':'اتاق «{room}» برای همیشه حذف شود؟ همهٔ اعضا بیرون می‌روند و گفتگو، لیست‌ها و رأی‌ها پاک می‌شوند.',
 'rm.deleted':'اتاق توسط {name} حذف شد','rm.wait':'درخواست تو برای ادمین ({name}) فرستاده شد. منتظر اجازه بمان…',
 'rm.ok':'ادمین اجازه داد','rm.no':'ادمین اجازه نداد','rm.req':'{name} می‌خواهد «{title}» را پخش کند',
 'rm.once':'فقط این بار','rm.always':'همیشه','rm.deny':'نه',
 'rm.pw':'🔑 رمز اتاق','rm.pwOn':'رمز دارد','rm.pwOff':'بدون رمز (هر کس کد اتاق را بداند وارد می‌شود)',
 'rm.pwPh':'رمز تازه (حداقل ۴ کاراکتر)','rm.pwSave':'ثبت رمز','rm.pwClear':'حذف رمز',
 'rm.pwD':'با عوض‌کردن رمز، کسانی که قبلاً وارد شده بودند و الان بیرون هستند، دوباره باید رمز را بزنند.',
 'rm.pwOk':'رمز ذخیره شد','rm.pwShort':'رمز حداقل ۴ کاراکتر باشد','rm.pwGone':'رمز حذف شد',
 'rm.inv':'🔗 کپی لینک دعوت','rm.invNew':'ساخت لینک تازه','rm.invCopied':'لینک دعوت کپی شد','rm.invReset':'لینک قبلی باطل شد؛ لینک تازه ساخته شد',
 'rm.clock':'🔒 قفل گفتگو (فقط ادمین و معاون می‌نویسند)',
 'rl.dep':'معاون اتاق: {name}','rl.depNote':'تو معاون این اتاق هستی: می‌توانی اعضای عادی را اخراج کنی و درخواست‌های ورود را بپذیری یا رد کنی.',
 'rl.bans':'🚫 مسدودشدگان','rl.banNone':'کسی مسدود نیست.','rl.unban':'اجازهٔ ورود دوباره',
 'rl.areqT':'{name} می‌خواهد دوباره وارد اتاق شود','rl.accept':'قبول','rl.reject':'رد',
 'rl.areqToast':'{name} درخواست ورود دوباره داده است',
 'rl.youDep':'تو معاون اتاق شدی','rl.noDep':'دیگر معاون اتاق نیستی',
 'rl.banT':'از این اتاق اخراج شده‌ای','rl.banD':'ادمین یا معاون اتاق جلوی ورود تو را گرفته‌اند. می‌توانی درخواست دسترسی بفرستی.',
 'rl.ask':'درخواست دسترسی','rl.close':'بستن',
 'rl.sent':'درخواست فرستاده شد. منتظر پاسخ بمان…','rl.okR':'درخواستت پذیرفته شد؛ در حال ورود…','rl.noR':'درخواستت رد شد. اگر خواستی دوباره درخواست بده.',
 'rl.lost':'اتصال قطع شد. دوباره امتحان کن.',
 'e_banned':'تو از این اتاق اخراج شده‌ای'},
en:{'rm.title':'👑 Room management','rm.admin':'Room admin: {name}',
 'rm.open':'Everyone is free (no permission needed)',
 'rm.openD':'When off, anyone who wants to play a new movie or song must first get the admin’s permission.',
 'rm.noteMember':'The room admin must allow you to play a new movie or song. Play, pause and seeking are free for everyone.',
 'rm.allowed':'Always allowed:','rm.give':'Hand over admin to…','rm.giveBtn':'Hand over',
 'rm.del':'🗑 Delete room','rm.delAsk':'Delete room “{room}” permanently? Everyone is removed and chat, lists and polls are erased.',
 'rm.deleted':'The room was deleted by {name}','rm.wait':'Your request was sent to the admin ({name}). Please wait…',
 'rm.ok':'The admin allowed it','rm.no':'The admin declined','rm.req':'{name} wants to play “{title}”',
 'rm.once':'Only this time','rm.always':'Always','rm.deny':'No',
 'rm.pw':'🔑 Room password','rm.pwOn':'Has a password','rm.pwOff':'No password (anyone who knows the room code can enter)',
 'rm.pwPh':'New password (at least 4 characters)','rm.pwSave':'Save password','rm.pwClear':'Remove password',
 'rm.pwD':'When you change the password, people who joined before and are currently out must enter it again.',
 'rm.pwOk':'Password saved','rm.pwShort':'Password must be at least 4 characters','rm.pwGone':'Password removed',
 'rm.inv':'🔗 Copy invite link','rm.invNew':'New link','rm.invCopied':'Invite link copied','rm.invReset':'The old link no longer works; a new one was made',
 'rm.clock':'🔒 Lock the chat (only admin and deputy can write)',
 'rl.dep':'Room deputy: {name}','rl.depNote':'You are the deputy of this room: you can kick regular members and accept or reject re-entry requests.',
 'rl.bans':'🚫 Blocked','rl.banNone':'Nobody is blocked.','rl.unban':'Allow back in',
 'rl.areqT':'{name} wants to enter the room again','rl.accept':'Accept','rl.reject':'Reject',
 'rl.areqToast':'{name} asked to enter again',
 'rl.youDep':'You are now the room deputy','rl.noDep':'You are no longer the room deputy',
 'rl.banT':'You were kicked from this room','rl.banD':'The room admin or deputy blocked your entry. You can send an access request.',
 'rl.ask':'Request access','rl.close':'Close',
 'rl.sent':'Request sent. Please wait for a reply…','rl.okR':'Your request was accepted; entering…','rl.noR':'Your request was declined. You may ask again.',
 'rl.lost':'Connection lost. Try again.',
 'e_banned':'You were kicked from this room'},
ar:{'rm.title':'👑 إدارة الغرفة','rm.admin':'مشرف الغرفة: {name}',
 'rm.open':'الجميع أحرار (بدون إذن)',
 'rm.openD':'عند الإيقاف، يجب على كل من يريد تشغيل فيلم أو أغنية جديدة أن يحصل أولاً على إذن المشرف.',
 'rm.noteMember':'يجب أن يسمح لك مشرف الغرفة بتشغيل فيلم أو أغنية جديدة. التشغيل والإيقاف والتقديم متاحة للجميع.',
 'rm.allowed':'مسموح دائماً:','rm.give':'نقل الإشراف إلى…','rm.giveBtn':'نقل',
 'rm.del':'🗑 حذف الغرفة','rm.delAsk':'حذف الغرفة «{room}» نهائياً؟ سيخرج الجميع وتُمسح الدردشة والقوائم والتصويتات.',
 'rm.deleted':'تم حذف الغرفة بواسطة {name}','rm.wait':'تم إرسال طلبك إلى المشرف ({name}). يرجى الانتظار…',
 'rm.ok':'سمح المشرف','rm.no':'رفض المشرف','rm.req':'{name} يريد تشغيل «{title}»',
 'rm.once':'هذه المرة فقط','rm.always':'دائماً','rm.deny':'لا',
 'rm.pw':'🔑 كلمة مرور الغرفة','rm.pwOn':'لها كلمة مرور','rm.pwOff':'بدون كلمة مرور (يدخل كل من يعرف رمز الغرفة)',
 'rm.pwPh':'كلمة مرور جديدة (٤ أحرف على الأقل)','rm.pwSave':'حفظ','rm.pwClear':'حذف كلمة المرور',
 'rm.pwD':'عند تغيير كلمة المرور، يحتاج من دخل سابقاً وهو خارج الآن إلى إدخالها من جديد.',
 'rm.pwOk':'تم حفظ كلمة المرور','rm.pwShort':'كلمة المرور ٤ أحرف على الأقل','rm.pwGone':'تم حذف كلمة المرور',
 'rm.inv':'🔗 نسخ رابط الدعوة','rm.invNew':'رابط جديد','rm.invCopied':'تم نسخ رابط الدعوة','rm.invReset':'الرابط القديم لم يعد يعمل؛ تم إنشاء رابط جديد',
 'rm.clock':'🔒 قفل الدردشة (المشرف والنائب فقط يكتبون)',
 'rl.dep':'نائب المشرف: {name}','rl.depNote':'أنت نائب المشرف في هذه الغرفة: يمكنك طرد الأعضاء العاديين وقبول أو رفض طلبات الدخول.',
 'rl.bans':'🚫 المحظورون','rl.banNone':'لا يوجد محظورون.','rl.unban':'السماح بالدخول',
 'rl.areqT':'{name} يريد دخول الغرفة مرة أخرى','rl.accept':'قبول','rl.reject':'رفض',
 'rl.areqToast':'{name} طلب الدخول مرة أخرى',
 'rl.youDep':'أصبحت نائب المشرف','rl.noDep':'لم تعد نائب المشرف',
 'rl.banT':'تم طردك من هذه الغرفة','rl.banD':'منعك المشرف أو نائبه من الدخول. يمكنك إرسال طلب دخول.',
 'rl.ask':'طلب الدخول','rl.close':'إغلاق',
 'rl.sent':'تم إرسال الطلب. انتظر الرد…','rl.okR':'تم قبول طلبك؛ جارٍ الدخول…','rl.noR':'تم رفض طلبك. يمكنك الطلب مرة أخرى.',
 'rl.lost':'انقطع الاتصال. حاول مرة أخرى.',
 'e_banned':'تم طردك من هذه الغرفة'}
});
SEN.addI18n({
fa:{'nk.title':'🏷 لقب من','nk.desc':'لقبت کنار اسمت در چت، فهرست اعضا و تماس نشان داده می‌شود، در همهٔ اتاق‌ها. این امکان ویژهٔ Premium است. خالی بگذاری لقب حذف می‌شود.','nk.ph':'مثلاً ققنوس','nk.save':'ذخیره','nk.ok':'لقب ذخیره شد','pm.f_nick':'لقب (برای خودت و اعضای اتاق)'},
en:{'nk.title':'🏷 My title','nk.desc':'Your title is shown next to your name in chat, the member list and calls, in every room. Premium feature. Leave empty to remove it.','nk.ph':'e.g. Phoenix','nk.save':'Save','nk.ok':'Title saved','pm.f_nick':'Titles (for you and room members)'},
ar:{'nk.title':'🏷 لقبي','nk.desc':'يظهر لقبك بجانب اسمك في الدردشة وقائمة الأعضاء والمكالمات، في كل الغرف. ميزة Premium. اتركه فارغاً لحذفه.','nk.ph':'مثلاً العنقاء','nk.save':'حفظ','nk.ok':'تم حفظ اللقب','pm.f_nick':'الألقاب (لك ولأعضاء الغرفة)'}
});
var R={owner:'',dep:'',open:false,allow:[],locked:false,inv:'',ban:[],areq:[],cl:''};
function lc(s){return String(s||'').toLowerCase()}
function me(){var u=SEN.st&&SEN.st.user;return lc(u&&u.name)}
function admin(){return !!R.owner&&lc(R.owner)===me()}
function deputy(){return !!R.dep&&lc(R.dep)===me()}
function priv(){return admin()||deputy()}
function setRoom(x,quiet){
  var old=R, wasDep=deputy();
  R={owner:(x&&x.owner)||'',dep:(x&&x.dep)||'',open:!!(x&&x.open),allow:(x&&x.allow)||[],locked:!!(x&&x.locked),inv:(x&&x.inv)||'',ban:(x&&x.ban)||[],areq:(x&&x.areq)||[],cl:(x&&x.cl)||''};
  if(!quiet){
    if(!wasDep&&deputy()) SEN.toast(T('rl.youDep'));
    else if(wasDep&&!deputy()) SEN.toast(T('rl.noDep'));
    if(priv()){
      var oa=(old.areq||[]).map(lc);
      R.areq.forEach(function(n){if(oa.indexOf(lc(n))<0) SEN.toast(T('rl.areqToast',{name:n}))});
    }
  }
  render();card();
  try{if(SEN.renderMembers) SEN.renderMembers()}catch(e){}
}
SEN.roomInfo=function(){return R};
SEN.isAdmin=admin;
SEN.isDeputy=deputy;
SEN.isPriv=priv;
function inviteLink(){return location.origin+'/?r='+encodeURIComponent(SEN.st.room)+'&i='+encodeURIComponent(R.inv)}
function copyText(s,okMsg){
  function done(){SEN.toast(okMsg)}
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(done,function(){window.prompt('',s)});return}
  }catch(e){}
  try{
    var ta=D.createElement('textarea');ta.value=s;ta.style.position='fixed';ta.style.opacity='0';D.body.appendChild(ta);ta.select();
    var ok=D.execCommand('copy');ta.remove();if(ok){done();return}
  }catch(e){}
  window.prompt('',s);
}
/* ───── «لقب من» در تنظیمات (Premium) ───── */
function nbox(){
  var ms=D.getElementById('mSet'); if(!ms) return null;
  var b=D.getElementById('nickBox');
  if(!b){
    b=D.createElement('div'); b.id='nickBox'; b.className='nickBox';
    b.innerHTML='<div class="nk-t"></div><div class="nk-h"></div><div class="nk-r"><input id="nkIn" maxlength="20" autocomplete="off" dir="auto"><button type="button" id="nkSave"></button></div>';
    var slot=D.getElementById('lookSlot'), sh=ms.querySelector('.sheet');
    if(slot&&slot.parentNode) slot.parentNode.insertBefore(b,slot); else if(sh) sh.appendChild(b); else return null;
    b.querySelector('#nkSave').onclick=saveNick;
    b.querySelector('#nkIn').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();saveNick()}});
  }
  return b;
}
function nickRender(){
  var b=nbox(); if(!b) return;
  var loc=false; try{loc=!!(SEN.isLocal&&SEN.isLocal())}catch(e){}
  b.hidden=loc;
  b.querySelector('.nk-t').textContent=T('nk.title');
  b.querySelector('.nk-h').textContent=T('nk.desc');
  b.querySelector('#nkSave').textContent=T('nk.save');
  var inp=b.querySelector('#nkIn');
  inp.placeholder=T('nk.ph');
  if(D.activeElement!==inp){var u=SEN.st&&SEN.st.user;inp.value=(u&&u.nick)||''}
}
function needPrem(){
  if(SEN.prem&&SEN.prem.open) SEN.prem.open(T('pm.need',{f:T('pm.f_nick')}));
}
function saveNick(){
  var inp=D.getElementById('nkIn'); if(!inp) return;
  var v=(inp.value||'').trim();
  SEN.api('nick',{nick:v}).then(function(r){
    if(r&&r.user){SEN.setUser(r.user);SEN.send({t:'nick-me'});SEN.toast(T('nk.ok'))}
    else if(r&&r.err==='need_prem') needPrem();
    else if(r&&r.err==='relogin'&&!(SEN.isLocal&&SEN.isLocal())) SEN.logout();
    else SEN.toast(SEN.errText((r&&r.err)||'net'));
  });
}
/* ───── بخش «مدیریت اتاق» در تنظیمات ───── */
function box(){
  var ms=D.getElementById('mSet'); if(!ms) return null;
  var b=D.getElementById('roomBox');
  if(!b){
    b=D.createElement('div'); b.id='roomBox'; b.className='roomBox'; b.hidden=true;
    var slot=D.getElementById('lookSlot'), sh=ms.querySelector('.sheet');
    if(slot&&slot.parentNode) slot.parentNode.insertBefore(b,slot); else if(sh) sh.appendChild(b); else return null;
    b.addEventListener('change',function(e){
      if(e.target.id==='rbOpen') SEN.send({t:'room-set',open:e.target.checked});
      if(e.target.id==='rbCl') SEN.send({t:'chat-lock',on:e.target.checked});
    });
    b.addEventListener('click',function(e){
      var t=e.target;
      var rv=t.closest&&t.closest('[data-rv]');
      if(rv){SEN.send({t:'room-set',revoke:rv.getAttribute('data-rv')});return}
      var ub=t.closest&&t.closest('[data-ub]');
      if(ub){
        var un=ub.getAttribute('data-ub');
        SEN.send({t:'unban',name:un});
        R.ban=R.ban.filter(function(n){return lc(n)!==lc(un)});
        render();
        return;
      }
      if(t.id==='rbGiveBtn'){
        var v=D.getElementById('rbGive').value;
        if(v) SEN.send({t:'room-set',owner:v});
        return;
      }
      if(t.id==='rbPassBtn'){
        var inp=D.getElementById('rbPass'), pv=(inp.value||'').trim();
        if(pv.length<4){SEN.toast(T('rm.pwShort'));return}
        SEN.send({t:'room-set',pass:pv}); inp.value=''; SEN.toast(T('rm.pwOk'));
        return;
      }
      if(t.id==='rbPassClr'){SEN.send({t:'room-set',pass:''});SEN.toast(T('rm.pwGone'));return}
      if(t.id==='rbInv'){ if(R.inv) copyText(inviteLink(),T('rm.invCopied')); return }
      if(t.id==='rbInvNew'){SEN.send({t:'room-set',newInv:true});SEN.toast(T('rm.invReset'));return}
      if(t.id==='rbDel'){
        if(window.confirm(T('rm.delAsk',{room:SEN.st.room}))) SEN.send({t:'room-delete'});
      }
    });
  }
  return b;
}
function others(){
  var seen={},out=[],m=(SEN.st&&SEN.st.members)||[],mine=me();
  m.forEach(function(x){var k=lc(x.name);if(k===mine||seen[k])return;seen[k]=1;out.push(x.name)});
  return out;
}
function banSection(){
  var h='<div class="rb-t2">'+esc(T('rl.bans'))+'</div>';
  if(!R.ban.length) return h+'<div class="rb-h">'+esc(T('rl.banNone'))+'</div>';
  return h+'<div class="rb-c">'+R.ban.map(function(n){
    return '<span class="rb-chip">'+esc(n)+' <b data-ub="'+esc(n)+'" title="'+esc(T('rl.unban'))+'">✔ '+esc(T('rl.unban'))+'</b></span>';
  }).join('')+'</div>';
}
function clRow(){
  return '<label class="rb-r"><span>'+esc(T('rm.clock'))+'</span><input type="checkbox" class="sw" id="rbCl"'+(R.cl?' checked':'')+'></label>';
}
function render(){
  nickRender();
  var b=box(); if(!b) return;
  var ae=D.activeElement; if(ae&&ae.id==='rbPass') return;
  if(!SEN.st||!SEN.st.room||!R.owner){b.hidden=true;b.innerHTML='';return}
  b.hidden=false;
  var h='<div class="rb-t">'+esc(T('rm.title'))+'</div><div class="rb-s">'+esc(T('rm.admin',{name:R.owner}))+'</div>';
  if(R.dep) h+='<div class="rb-s">'+esc(T('rl.dep',{name:R.dep}))+'</div>';
  if(admin()){
    h+='<label class="rb-r"><span>'+esc(T('rm.open'))+'</span><input type="checkbox" class="sw" id="rbOpen"'+(R.open?' checked':'')+'></label>';
    h+='<div class="rb-h">'+esc(T('rm.openD'))+'</div>';
    h+=clRow();
    if(R.allow.length){
      h+='<div class="rb-h">'+esc(T('rm.allowed'))+'</div><div class="rb-c">'+
        R.allow.map(function(n){return '<span class="rb-chip">'+esc(n)+' <b data-rv="'+esc(n)+'">✕</b></span>'}).join('')+'</div>';
    }
    h+='<div class="rb-t2">'+esc(T('rm.pw'))+' — '+esc(R.locked?T('rm.pwOn'):T('rm.pwOff'))+'</div>';
    h+='<div class="rb-r"><input id="rbPass" dir="ltr" autocomplete="off" placeholder="'+esc(T('rm.pwPh'))+'"><button type="button" id="rbPassBtn">'+esc(T('rm.pwSave'))+'</button>'+
      (R.locked?'<button type="button" id="rbPassClr">'+esc(T('rm.pwClear'))+'</button>':'')+'</div>';
    h+='<div class="rb-h">'+esc(T('rm.pwD'))+'</div>';
    h+='<div class="rb-r"><button type="button" id="rbInv">'+esc(T('rm.inv'))+'</button><button type="button" id="rbInvNew">'+esc(T('rm.invNew'))+'</button></div>';
    var o=others();
    if(o.length){
      h+='<div class="rb-r"><select id="rbGive"><option value="">'+esc(T('rm.give'))+'</option>'+
        o.map(function(n){return '<option value="'+esc(n)+'">'+esc(n)+'</option>'}).join('')+'</select>'+
        '<button type="button" id="rbGiveBtn">'+esc(T('rm.giveBtn'))+'</button></div>';
    }
    h+=banSection();
    h+='<button type="button" class="rb-del" id="rbDel">'+esc(T('rm.del'))+'</button>';
  }else{
    h+='<div class="rb-h">'+esc(T('rm.noteMember'))+'</div>';
    if(deputy()){
      h+='<div class="rb-h">'+esc(T('rl.depNote'))+'</div>';
      h+=clRow();
      h+=banSection();
    }
  }
  b.innerHTML=h;
}
/* ───── کارت‌های بالای صفحه: درخواست پخش و درخواست ورود ───── */
var reqs={};
function card(){
  var c=D.getElementById('permCard');
  var ids=admin()?Object.keys(reqs):[], an=priv()?R.areq:[];
  if(!ids.length&&!an.length){if(c)c.remove();return}
  if(!c){
    c=D.createElement('div'); c.id='permCard'; c.className='permCard'; D.body.appendChild(c);
    c.addEventListener('click',function(e){
      var b=e.target.closest('button[data-a]'); if(!b) return;
      var a=b.getAttribute('data-a');
      if(a==='aok'||a==='ano'){
        var n=b.getAttribute('data-n');
        SEN.send({t:'areq-res',name:n,ok:a==='aok'});
        R.areq=R.areq.filter(function(x){return lc(x)!==lc(n)});
        card(); render();
        return;
      }
      var rid=b.getAttribute('data-r');
      SEN.send({t:'perm-res',rid:rid,ok:a!=='no',always:a==='always'});
      delete reqs[rid]; card();
    });
  }
  var h=ids.map(function(rid){
    var q=reqs[rid];
    return '<div class="pc-i"><div class="pc-t">'+(q.type==='audio'?'🎵':'🎬')+' '+esc(T('rm.req',{name:q.by,title:q.name}))+'</div>'+
      '<div class="pc-b"><button data-a="once" data-r="'+esc(rid)+'">✔ '+esc(T('rm.once'))+'</button>'+
      '<button data-a="always" data-r="'+esc(rid)+'">⭐ '+esc(T('rm.always'))+'</button>'+
      '<button data-a="no" data-r="'+esc(rid)+'" class="no">✕ '+esc(T('rm.deny'))+'</button></div></div>';
  }).join('');
  h+=an.map(function(n){
    return '<div class="pc-i"><div class="pc-t">🔓 '+esc(T('rl.areqT',{name:n}))+'</div>'+
      '<div class="pc-b"><button data-a="aok" data-n="'+esc(n)+'">✔ '+esc(T('rl.accept'))+'</button>'+
      '<button data-a="ano" data-n="'+esc(n)+'" class="no">✕ '+esc(T('rl.reject'))+'</button></div></div>';
  }).join('');
  c.innerHTML=h;
}
setInterval(function(){
  var n=Date.now(),ch=false;
  Object.keys(reqs).forEach(function(k){if(n-reqs[k].ts>300000){delete reqs[k];ch=true}});
  if(ch) card();
},30000);
/* ───── کاربر اخراج‌شده: کارت درخواست دسترسی ───── */
var NativeWS=window.WebSocket, lastUrl='', reqWs=null, pingT=0;
function buildUrl(){
  var room=(SEN.st&&SEN.st.room)||'';
  var tk=''; try{tk=String(localStorage.getItem('sen-token')||'').replace(/^"|"$/g,'')}catch(e){}
  if(!room||!tk) return '';
  return (location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws?room='+encodeURIComponent(room)+'&token='+encodeURIComponent(tk);
}
function areqUrl(){
  var u=lastUrl||buildUrl(); if(!u) return null;
  try{
    var U=new URL(u);
    U.searchParams.delete('create'); U.searchParams.delete('rp'); U.searchParams.set('areq','1');
    return {url:U.toString(),room:U.searchParams.get('room')||''};
  }catch(e){return null}
}
function stopReq(){
  clearInterval(pingT);
  if(reqWs){try{reqWs.close()}catch(e){} reqWs=null}
}
function showBanned(){
  if(D.getElementById('banCard')) return;
  var c=D.createElement('div'); c.id='banCard'; c.className='banCard';
  c.innerHTML='<div class="bc-b"><div class="bc-t">🚫 '+esc(T('rl.banT'))+'</div><div class="bc-d">'+esc(T('rl.banD'))+'</div>'+
    '<div class="bc-s" id="bcS"></div><div class="bc-r"><button type="button" id="bcAsk">'+esc(T('rl.ask'))+'</button><button type="button" id="bcX">'+esc(T('rl.close'))+'</button></div></div>';
  D.body.appendChild(c);
  var S=D.getElementById('bcS');
  D.getElementById('bcX').onclick=function(){stopReq();c.remove()};
  D.getElementById('bcAsk').onclick=function(){
    if(reqWs&&reqWs.readyState<2) return;
    var a=areqUrl(); if(!a||!NativeWS){S.textContent=T('rl.lost');return}
    var w;
    try{w=new NativeWS(a.url)}catch(e){S.textContent=T('rl.lost');return}
    reqWs=w; S.textContent='…';
    w.onmessage=function(ev){
      var m=null; try{m=JSON.parse(ev.data)}catch(e){return}
      if(!m||m.t!=='areq') return;
      if(m.st==='sent') S.textContent=T('rl.sent');
      else if(m.st==='ok'||m.st==='free'){
        S.textContent=T('rl.okR');
        setTimeout(function(){location.href=location.origin+'/?r='+encodeURIComponent(a.room)},1200);
      }else if(m.st==='no'){S.textContent=T('rl.noR');stopReq()}
    };
    w.onclose=function(){clearInterval(pingT); if(reqWs===w){reqWs=null; if(S.textContent==='…'||S.textContent===T('rl.sent')) S.textContent=T('rl.lost')}};
    w.onerror=function(){};
    clearInterval(pingT);
    pingT=setInterval(function(){try{if(w.readyState===1) w.send('ping')}catch(e){}},25000);
  };
}
if(NativeWS&&!NativeWS.__sen4l){
  var W=function(u,p){
    var w=(p===undefined)?new NativeWS(u):new NativeWS(u,p);
    try{
      var us=String(u);
      if(us.indexOf('/ws?')>=0&&us.indexOf('areq=1')<0){
        lastUrl=us;
        w.addEventListener('message',function(ev){
          var d=ev.data;
          if(typeof d==='string'&&d.charAt(0)==='{'&&d.indexOf('"banned"')>0){
            try{var m=JSON.parse(d); if(m&&m.t==='err'&&m.code==='banned') showBanned()}catch(x){}
          }
        });
      }
    }catch(x){}
    return w;
  };
  W.prototype=NativeWS.prototype;
  W.CONNECTING=0;W.OPEN=1;W.CLOSING=2;W.CLOSED=3;W.__sen4l=1;
  window.WebSocket=W;
}
/* ───── رویدادها ───── */
SEN.on('ws:init',function(m){reqs={};if(m&&m.room) setRoom(m.room,true);});
SEN.on('ws:room',function(m){setRoom(m)});
SEN.on('ws:err',function(m){if(m&&m.code==='banned') showBanned()});
SEN.on('ws:log',function(){render()});
SEN.on('ws:perm-req',function(m){
  if(!m||!m.rid) return;
  reqs[m.rid]={by:m.by,name:m.name,type:m.type,ts:Date.now()};
  card();
});
SEN.on('ws:perm',function(m){
  if(!m) return;
  if(m.st==='wait') SEN.toast(T('rm.wait',{name:m.owner||R.owner}));
  else if(m.st==='ok') SEN.toast(T('rm.ok'));
  else if(m.st==='no') SEN.toast(T('rm.no'));
});
SEN.on('ws:room-deleted',function(m){
  SEN.toast(T('rm.deleted',{name:(m&&m.by)||''}));
  try{SEN.closeAll()}catch(e){}
  try{SEN.leaveRoom()}catch(e){}
  try{if(SEN.route)SEN.route()}catch(e){}
});
SEN.on('room:leave',function(){R={owner:'',dep:'',open:false,allow:[],locked:false,inv:'',ban:[],areq:[],cl:''};reqs={};render();card()});
SEN.on('lang',function(){render();card()});
SEN.on('user',nickRender);
var sb=D.getElementById('setBtn'); if(sb) sb.addEventListener('click',render);
var st=D.createElement('style');
st.textContent=
'.roomBox,.nickBox{margin:12px 0;padding:12px;border:1px solid var(--line,#ffffff22);border-radius:14px;background:var(--card2,#ffffff0d);display:flex;flex-direction:column;gap:8px}'+
'.roomBox[hidden],.nickBox[hidden]{display:none}'+
'.nickBox .nk-t{font-weight:700;color:var(--gold,#3b82f6)}'+
'.nickBox .nk-h{font-size:12px;color:var(--muted,#999);line-height:1.8}'+
'.nickBox .nk-r{display:flex;gap:8px}'+
'.nickBox input{flex:1;min-width:0;padding:9px;border-radius:10px;background:var(--card,#0b1a33);color:var(--text,#fff);border:1px solid var(--line,#ffffff22);font:inherit}'+
'.nickBox button{padding:8px 12px;border-radius:10px;background:var(--card,#0b1a33);color:var(--text,#fff);border:1px solid var(--line,#ffffff22);font:inherit;cursor:pointer}'+
'.roomBox .rb-t{font-weight:700;color:var(--gold,#3b82f6)}'+
'.roomBox .rb-t2{font-weight:700;font-size:13px;margin-top:6px}'+
'.roomBox .rb-s{font-size:13px}'+
'.roomBox .rb-h{font-size:12px;color:var(--muted,#999);line-height:1.8}'+
'.roomBox .rb-r{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}'+
'.roomBox .rb-r select,.roomBox .rb-r input[type=text],.roomBox .rb-r input:not([type]){flex:1;min-width:0;padding:9px;border-radius:10px;background:var(--card,#0b1a33);color:var(--text,#fff);border:1px solid var(--line,#ffffff22);font:inherit}'+
'.roomBox button{padding:8px 12px;border-radius:10px;background:var(--card,#0b1a33);color:var(--text,#fff);border:1px solid var(--line,#ffffff22);font:inherit;cursor:pointer}'+
'.roomBox .rb-c{display:flex;flex-wrap:wrap;gap:6px}'+
'.roomBox .rb-chip{padding:3px 10px;border-radius:999px;background:var(--card,#0b1a33);border:1px solid var(--line,#ffffff22);font-size:12px}'+
'.roomBox .rb-chip b{cursor:pointer;opacity:.85;margin-inline-start:4px}'+
'.roomBox .rb-del{border-color:#e5534b;color:#e5534b;align-self:flex-start}'+
'.permCard{position:fixed;z-index:95;top:calc(var(--hh,56px) + 10px);left:50%;transform:translateX(-50%);width:min(440px,calc(100% - 20px));display:flex;flex-direction:column;gap:8px}'+
'.permCard .pc-i{background:var(--bg,#050e21);border:1px solid var(--gold,#3b82f6);border-radius:16px;padding:12px;box-shadow:0 10px 40px rgba(0,0,0,.5);color:var(--text,#fff)}'+
'.permCard .pc-t{font-weight:700;line-height:1.8;word-break:break-word}'+
'.permCard .pc-b{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}'+
'.permCard .pc-b button{flex:1;min-width:90px;padding:8px;border-radius:10px;border:1px solid var(--line,#ffffff22);background:var(--card2,#102441);color:var(--text,#fff);font:inherit;cursor:pointer}'+
'.permCard .pc-b button[data-a=once],.permCard .pc-b button[data-a=aok]{background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold3,#2563eb));color:#04162f;border-color:transparent}'+
'.permCard .pc-b button.no{color:#e5534b;border-color:#e5534b}'+
'.banCard{position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px}'+
'.banCard .bc-b{background:var(--bg,#050e21);color:var(--text,#fff);border:1px solid #e5534b;border-radius:18px;padding:18px;width:min(400px,100%);display:flex;flex-direction:column;gap:10px;box-shadow:0 10px 40px rgba(0,0,0,.6)}'+
'.banCard .bc-t{font-weight:800;font-size:17px;color:#e5534b}'+
'.banCard .bc-d{font-size:13px;line-height:1.9;color:var(--muted,#aaa)}'+
'.banCard .bc-s{min-height:20px;font-size:13px;color:var(--gold,#3b82f6)}'+
'.banCard .bc-r{display:flex;gap:8px}'+
'.banCard .bc-r button{flex:1;padding:10px;border-radius:12px;border:1px solid var(--line,#ffffff22);background:var(--card2,#102441);color:var(--text,#fff);font:inherit;cursor:pointer}'+
'.banCard .bc-r button#bcAsk{background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold3,#2563eb));color:#04162f;border-color:transparent;font-weight:700}';
D.head.appendChild(st);
nickRender();
})();
