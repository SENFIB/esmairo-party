(function(){
'use strict';
var SEN=window.SEN; if(!SEN||!SEN.addCss)return;
SEN.mods=SEN.mods||[];
if(SEN.mods.indexOf('4j')>=0)return;
SEN.mods.push('4j');
var st=SEN.st,LS=SEN.LS;
function T(k,p){return SEN.t(k,p)}
SEN.addI18n({
fa:{lk_title:'شخصی‌سازی ظاهر',lk_hdr:'نوار بالا',lk_main:'پس‌زمینهٔ صفحه',lk_side:'کادر کنار پخش',lk_chat:'پس‌زمینهٔ گفتگو',lk_acc:'رنگ اصلی (طلایی)',lk_dim:'تیرگی روی عکس',lk_font:'فونت',lk_follow:'ظاهر تعیین‌شده برای اتاق را بپذیر',lk_share:'اعمال برای همهٔ اعضای اتاق',lk_clr:'حذف ظاهر اتاق',lk_rst:'بازگشت به حالت اولیه',lk_shared:'{name} ظاهر اتاق را تغییر داد',lk_sent:'ظاهر برای همهٔ اعضا ارسال شد ✅',lk_big:'حجم عکس‌ها زیاد بود؛ فقط رنگ‌ها و فونت ارسال شد',lk_noroom:'برای اعمال روی اتاق، اول وارد اتاق شو',lk_full:'حافظهٔ مرورگر پر است؛ عکس کوچک‌تری انتخاب کن'},
en:{lk_title:'Customize appearance',lk_hdr:'Top bar',lk_main:'Page background',lk_side:'Side panel',lk_chat:'Chat background',lk_acc:'Main color (gold)',lk_dim:'Darkness over images',lk_font:'Font',lk_follow:'Accept the look set for the room',lk_share:'Apply for everyone in the room',lk_clr:'Remove room look',lk_rst:'Reset to default',lk_shared:'{name} changed the room look',lk_sent:'Look sent to everyone ✅',lk_big:'Images were too large; only colors and font were sent',lk_noroom:'Join a room first to apply it to the room',lk_full:'Browser storage is full; pick a smaller image'},
ar:{lk_title:'تخصيص المظهر',lk_hdr:'الشريط العلوي',lk_main:'خلفية الصفحة',lk_side:'اللوحة الجانبية',lk_chat:'خلفية الدردشة',lk_acc:'اللون الرئيسي (ذهبي)',lk_dim:'التعتيم فوق الصور',lk_font:'الخط',lk_follow:'قبول المظهر المحدد للغرفة',lk_share:'تطبيق على جميع أعضاء الغرفة',lk_clr:'حذف مظهر الغرفة',lk_rst:'العودة إلى الافتراضي',lk_shared:'{name} غيّر مظهر الغرفة',lk_sent:'تم إرسال المظهر للجميع ✅',lk_big:'الصور كبيرة؛ أُرسلت الألوان والخط فقط',lk_noroom:'ادخل غرفة أولاً لتطبيقه عليها',lk_full:'ذاكرة المتصفح ممتلئة؛ اختر صورة أصغر'}
});
SEN.addCss(
'.lk{display:flex;flex-direction:column;gap:10px;padding:12px;border-radius:16px;background:var(--card2);border:1px solid var(--line);margin:10px 0}'+
'.lk h4{margin:0 0 2px;color:var(--gold2);font-size:14px}'+
'.lkr{display:flex;align-items:center;gap:8px;font-size:13px}'+
'.lkr>span{flex:1}'+
'.lkr input[type=color]{width:42px;height:32px;padding:0;border:1px solid var(--line);border-radius:8px;background:none;cursor:pointer}'+
'.lkr input[type=range]{flex:0 0 130px;accent-color:var(--gold)}'+
'.lkr select{flex:0 0 150px;background:var(--card);color:inherit;border:1px solid var(--line);border-radius:10px;padding:7px;font:inherit}'+
'.lkr .chip{height:32px;padding:0 10px}'+
'.lkb{display:flex;gap:8px;flex-wrap:wrap}'
);
var PARTS=[['hdr','--c-hdr','lk_hdr','#14141c'],['main','--c-main','lk_main','#050e21'],['side','--c-side','lk_side','#14141c'],['chat','--c-chat','lk_chat','#101016']];
var FONTS=[
['vazir','Vazirmatn',"'Vazirmatn',Tahoma,sans-serif",''],
['shabnam','Shabnam',"'Shabnam','Vazirmatn',Tahoma,sans-serif",'https://cdn.jsdelivr.net/gh/rastikerdar/shabnam-font@v5.0.1/dist/font-face.css'],
['sahel','Sahel',"'Sahel','Vazirmatn',Tahoma,sans-serif",'https://cdn.jsdelivr.net/gh/rastikerdar/sahel-font@v3.4.0/dist/font-face.css'],
['samim','Samim',"'Samim','Vazirmatn',Tahoma,sans-serif",'https://cdn.jsdelivr.net/gh/rastikerdar/samim-font@v4.0.5/dist/font-face.css'],
['sys','Tahoma',"Tahoma,'Segoe UI',Arial,sans-serif",''],
['serif','Serif',"'Times New Roman','Traditional Arabic',Georgia,serif",'']
];
var mine={c:{},img:{},dim:25,accent:'',font:'vazir'},roomLook=null,loaded={};
try{var sv=JSON.parse(LS.get('sen-look','null'));if(sv&&typeof sv==='object')mine=Object.assign(mine,sv);mine.c=mine.c||{};mine.img=mine.img||{}}catch(e){}
var follow=LS.get('sen-lookfollow','1')==='1';
function persist(){try{LS.set('sen-look',JSON.stringify(mine));return true}catch(e){SEN.toast(T('lk_full'));return false}}
function hx(h){var n=parseInt(h.slice(1),16);return [n>>16&255,n>>8&255,n&255]}
function mix(h,t,a){return '#'+hx(h).map(function(v){var x=Math.round(v+(t-v)*a);return ('0'+x.toString(16)).slice(-2)}).join('')}
function fontDef(id){for(var i=0;i<FONTS.length;i++)if(FONTS[i][0]===id)return FONTS[i];return FONTS[0]}
function applyLook(L){
  var r=document.documentElement.style;
  L=L||{};
  PARTS.forEach(function(p){
    var img=L.img&&L.img[p[0]],c=L.c&&L.c[p[0]];
    if(img){var d=(L.dim||0)/100;r.setProperty(p[1],(d>0?'linear-gradient(rgba(0,0,0,'+d+'),rgba(0,0,0,'+d+')),':'')+'url("'+img+'") center/cover no-repeat')}
    else if(c)r.setProperty(p[1],c);
    else r.removeProperty(p[1]);
  });
  if(L.accent&&/^#[0-9a-f]{6}$/i.test(L.accent)){r.setProperty('--gold',L.accent);r.setProperty('--gold2',mix(L.accent,255,.4));r.setProperty('--gold3',mix(L.accent,0,.35))}
  else{r.removeProperty('--gold');r.removeProperty('--gold2');r.removeProperty('--gold3')}
  var f=fontDef(L.font||'vazir');
  if(f[3]&&!loaded[f[0]]){loaded[f[0]]=1;var l=document.createElement('link');l.rel='stylesheet';l.href=f[3];document.head.appendChild(l)}
  if(L.font&&L.font!=='vazir'){r.setProperty('--font',f[2]);document.documentElement.style.fontFamily=f[2]}
  else{r.removeProperty('--font');document.documentElement.style.fontFamily=''}
}
function refresh(){applyLook(follow&&roomLook?roomLook:mine)}
function shrink(file,cb){
  var img=new Image(),u=URL.createObjectURL(file);
  img.onload=function(){
    var base=Math.min(1,1100/Math.max(img.width,img.height)),d='',s=1;
    var c=document.createElement('canvas');
    for(;s>0.2;s-=0.2){
      c.width=Math.max(60,Math.round(img.width*base*s));c.height=Math.max(60,Math.round(img.height*base*s));
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      d=c.toDataURL('image/jpeg',0.72);
      if(d.length<=110000)break;
    }
    URL.revokeObjectURL(u);cb(d);
  };
  img.onerror=function(){URL.revokeObjectURL(u)};
  img.src=u;
}
function pickImg(part){
  var i=document.createElement('input');i.type='file';i.accept='image/*';
  i.onchange=function(){var f=i.files&&i.files[0];if(!f)return;shrink(f,function(d){mine.img[part]=d;if(persist())refresh()})};
  i.click();
}
function labels(){
  var s=document.getElementById('lookSlot');if(!s)return;
  [].forEach.call(s.querySelectorAll('[data-k]'),function(e){e.textContent=T(e.getAttribute('data-k'))});
}
function share(){
  if(!st.room){SEN.toast(T('lk_noroom'));return}
  var v=JSON.parse(JSON.stringify(mine));
  if(JSON.stringify(v).length>560000){v.img={};SEN.toast(T('lk_big'),4500)}
  if(SEN.send({t:'set',key:'look',value:v}))SEN.toast(T('lk_sent'));
}
function build(){
  var s=document.getElementById('lookSlot');if(!s||s._ok)return;s._ok=1;
  var h='<div class="lk"><h4 data-k="lk_title"></h4>';
  PARTS.forEach(function(p){h+='<div class="lkr"><span data-k="'+p[2]+'"></span><input type="color" data-c="'+p[0]+'" value="'+p[3]+'"><button type="button" class="chip" data-i="'+p[0]+'">🖼</button><button type="button" class="chip" data-x="'+p[0]+'">✕</button></div>'});
  h+='<div class="lkr"><span data-k="lk_acc"></span><input type="color" id="lkAcc" value="'+(mine.accent||'#3b82f6')+'"></div>';
  h+='<div class="lkr"><span data-k="lk_dim"></span><input type="range" id="lkDim" min="0" max="70" value="'+mine.dim+'"></div>';
  h+='<div class="lkr"><span data-k="lk_font"></span><select id="lkFont">'+FONTS.map(function(f){return '<option value="'+f[0]+'"'+(mine.font===f[0]?' selected':'')+'>'+f[1]+'</option>'}).join('')+'</select></div>';
  h+='<label class="lkr"><span data-k="lk_follow"></span><input type="checkbox" id="lkFol"'+(follow?' checked':'')+'></label>';
  h+='<div class="lkb"><button type="button" class="btn sm" id="lkShare" data-k="lk_share"></button><button type="button" class="chip" id="lkClr" data-k="lk_clr"></button><button type="button" class="chip" id="lkRst" data-k="lk_rst"></button></div></div>';
  s.innerHTML=h;labels();
  s.addEventListener('input',function(e){
    var t=e.target;
    if(t.dataset&&t.dataset.c){mine.c[t.dataset.c]=t.value;mine.img[t.dataset.c]='';persist();refresh()}
    else if(t.id==='lkAcc'){mine.accent=t.value;persist();refresh()}
    else if(t.id==='lkDim'){mine.dim=+t.value;persist();refresh()}
  });
  s.addEventListener('change',function(e){
    var t=e.target;
    if(t.id==='lkFont'){mine.font=t.value;persist();refresh()}
    else if(t.id==='lkFol'){follow=t.checked;LS.set('sen-lookfollow',follow?'1':'0');refresh()}
  });
  s.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.dataset.i)pickImg(b.dataset.i);
    else if(b.dataset.x){mine.img[b.dataset.x]='';mine.c[b.dataset.x]='';persist();refresh()}
    else if(b.id==='lkShare')share();
    else if(b.id==='lkClr'){if(st.room)SEN.send({t:'set',key:'look',value:null});roomLook=null;refresh()}
    else if(b.id==='lkRst'){mine={c:{},img:{},dim:25,accent:'',font:'vazir'};persist();refresh();var o=document.getElementById('lookSlot');o._ok=0;build()}
  });
}
SEN.on('ws:set',function(m){
  if(m.key!=='look')return;
  roomLook=m.value||null;refresh();
  var me=String((st.user&&st.user.name)||'').toLowerCase();
  if(!m.init&&m.value&&m.by&&String(m.by).toLowerCase()!==me)SEN.toast(T('lk_shared',{name:m.by}),3500);
});
SEN.on('room:enter',function(){roomLook=null;refresh()});
SEN.on('room:leave',function(){roomLook=null;refresh()});
SEN.on('lang',labels);
build();refresh();
})();
