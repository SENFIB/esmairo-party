/* SENParty app4k.js v2 — نوتیف تکراری، راست/چپ‌چین ورودی‌ها، خروجی صدا، آرم برند */
(function(){
'use strict';
if(window.__sen4k) return; window.__sen4k=1;
var D=document, LS=window.localStorage;
function $(s,r){return (r||D).querySelector(s)}
function lang(){var l='';try{l=LS.getItem('sen-lang')||''}catch(e){}
  if(!l) l=(D.documentElement.lang||'fa').slice(0,2);
  return /^(fa|en|ar)$/.test(l)?l:'fa';}
function onEv(n,f){try{if(window.SEN&&SEN.on) SEN.on(n,f);}catch(e){}}
function toast(m){try{if(window.SEN&&SEN.toast) SEN.toast(m);}catch(e){}}
var isEl=/Electron/i.test(navigator.userAgent);

/* ───── ۱) جلوگیری از نوتیف دوتایی ───── */
var lastT={};
function toastGuard(){
  var box=D.getElementById('toasts');
  if(!box){setTimeout(toastGuard,500);return;}
  new MutationObserver(function(ms){
    ms.forEach(function(m){
      for(var i=0;i<m.addedNodes.length;i++){
        var n=m.addedNodes[i];
        if(n.nodeType!==1) continue;
        var tx=(n.textContent||'').trim(); if(!tx) continue;
        var now=Date.now();
        if(lastT[tx]&&now-lastT[tx]<1500){ if(n.parentNode) n.parentNode.removeChild(n); continue; }
        lastT[tx]=now;
      }
    });
  }).observe(box,{childList:true});
}
toastGuard();

/* ───── ۲) جهت متن ورودی‌ها و placeholder ───── */
var RT=/[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/, LT=/[A-Za-z]/;
function firstDir(s){s=String(s||'');
  for(var i=0;i<s.length;i++){var c=s.charAt(i); if(RT.test(c)) return 'rtl'; if(LT.test(c)) return 'ltr';}
  return '';}
var SKIP=/^(checkbox|radio|range|color|file|button|submit|reset|image|hidden)$/;
function fixEl(el){
  if(!el||!el.tagName) return;
  var tn=el.tagName;
  if(tn!=='INPUT'&&tn!=='TEXTAREA') return;
  if(tn==='INPUT'&&SKIP.test(el.type)) return;
  var d=firstDir(el.value)||firstDir(el.placeholder)||(lang()==='en'?'ltr':'rtl');
  if(el.getAttribute('dir')!==d) el.setAttribute('dir',d);
}
function fixAll(r){var l=(r||D).querySelectorAll('input,textarea');for(var i=0;i<l.length;i++) fixEl(l[i]);}
D.addEventListener('input',function(e){fixEl(e.target)},true);
D.addEventListener('focusin',function(e){fixEl(e.target)},true);
new MutationObserver(function(ms){
  ms.forEach(function(m){
    if(m.type==='attributes'){fixEl(m.target);return;}
    for(var i=0;i<m.addedNodes.length;i++){
      var n=m.addedNodes[i];
      if(n.nodeType!==1) continue;
      if(n.tagName==='INPUT'||n.tagName==='TEXTAREA') fixEl(n); else if(n.querySelectorAll) fixAll(n);
    }
  });
}).observe(D.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['placeholder']});
fixAll(); setTimeout(fixAll,1000); setTimeout(fixAll,3000);

/* ───── ۳) انتخاب خروجی صدا ───── */
var sink=''; try{sink=LS.getItem('sen-sink')||''}catch(e){}
var canSink=('setSinkId' in HTMLMediaElement.prototype);
var canPick=!!(navigator.mediaDevices&&navigator.mediaDevices.selectAudioOutput);
var ctxs=[];

/* المان‌های audio / video */
function applyEl(el){
  if(!canSink||!el||el.__sk===sink) return;
  if(!sink&&el.__sk===undefined){el.__sk='';return;}
  el.__sk=sink;
  try{var p=el.setSinkId(sink); if(p&&p.catch) p.catch(function(){el.__sk=null;});}catch(e){}
}
if(canSink){
  var op=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){try{applyEl(this)}catch(e){} return op.apply(this,arguments);};
}

/* AudioContext (پلیر موزیک): هر کدام که ساخته شود ثبت و به دستگاه انتخابی وصل می‌شود */
function regCtx(c){
  if(!c||c.__skr) return; c.__skr=1; ctxs.push(c);
  if(sink&&typeof c.setSinkId==='function'){try{c.setSinkId(sink).catch(function(){})}catch(e){}}
}
(function(){
  var B=window.BaseAudioContext||window.AudioContext; if(!B||!B.prototype) return;
  ['createMediaElementSource','createGain','createAnalyser','createMediaStreamSource','createBufferSource','createOscillator','createMediaStreamDestination'].forEach(function(n){
    var o=B.prototype[n]; if(typeof o!=='function') return;
    B.prototype[n]=function(){regCtx(this);return o.apply(this,arguments);};
  });
})();

function applyAll(){
  var l=D.querySelectorAll('audio,video');
  for(var i=0;i<l.length;i++){ l[i].__sk=null; applyEl(l[i]); }
  ctxs.forEach(function(c){try{if(c.setSinkId) c.setSinkId(sink||'').catch(function(){})}catch(e){}});
}

var T={
 fa:{t:'🔊 خروجی صدا (بلندگو / هدفون)',d:'پیش‌فرض سیستم',r:'🔄 به‌روزرسانی فهرست دستگاه‌ها',p:'➕ انتخاب دستگاه',
     n:'در این دستگاه انتخاب خروجی صدا از داخل برنامه ممکن نیست. از تنظیمات صدای خود دستگاه استفاده کن.',
     ok:'خروجی صدا تغییر کرد',er:'این دستگاه در دسترس نیست',
     h:'اگر دستگاه شما در فهرست نیست، «انتخاب دستگاه» را بزن.',
     c:'دستگاه پیدا شده: '},
 en:{t:'🔊 Audio output (speaker / headphones)',d:'System default',r:'🔄 Refresh device list',p:'➕ Choose device',
     n:'Choosing an audio output from inside the app is not possible on this device. Use your device sound settings.',
     ok:'Audio output changed',er:'This device is not available',
     h:'If your device is not listed, press “Choose device”.',
     c:'Devices found: '},
 ar:{t:'🔊 مخرج الصوت (سماعة / سماعات الرأس)',d:'افتراضي النظام',r:'🔄 تحديث قائمة الأجهزة',p:'➕ اختيار جهاز',
     n:'اختيار مخرج الصوت من داخل التطبيق غير ممكن على هذا الجهاز. استخدم إعدادات الصوت في جهازك.',
     ok:'تم تغيير مخرج الصوت',er:'هذا الجهاز غير متاح',
     h:'إذا لم يظهر جهازك في القائمة، اضغط «اختيار جهاز».',
     c:'الأجهزة الموجودة: '}
};
var lastCount=0;
function labels(){
  var b=$('#sinkBox'); if(!b) return; var L=T[lang()];
  b.querySelector('.sk-t').textContent=L.t;
  b.querySelector('.sk-r').textContent=L.r;
  b.querySelector('.sk-p').textContent=L.p;
  b.querySelector('.sk-h').textContent=canSink?L.h:L.n;
  b.querySelector('.sk-d').textContent=canSink?(L.c+lastCount):'';
  b.querySelector('.sk-p').style.display=(canSink&&canPick)?'':'none';
}
async function listOut(){
  var list=[]; try{list=await navigator.mediaDevices.enumerateDevices();}catch(e){}
  return list.filter(function(d){return d.kind==='audiooutput'&&d.deviceId&&d.deviceId!=='default'&&d.deviceId!=='communications';});
}
async function fill(ask){
  var sel=$('#sinkSel'); if(!sel) return;
  var L=T[lang()], b=$('#sinkBox');
  if(!canSink||!navigator.mediaDevices||!navigator.mediaDevices.enumerateDevices){
    sel.style.display='none'; b.querySelector('.sk-r').style.display='none'; labels(); return;
  }
  var list=await listOut();
  var named=list.some(function(d){return d.label});
  if((ask||(!named&&isEl&&!fill.tried))&&navigator.mediaDevices.getUserMedia){
    fill.tried=1;
    try{var s=await navigator.mediaDevices.getUserMedia({audio:true});s.getTracks().forEach(function(t){t.stop()});}catch(e){}
    list=await listOut();
  }
  sel.innerHTML='';
  var o=D.createElement('option'); o.value=''; o.textContent=L.d; sel.appendChild(o);
  list.forEach(function(d,i){var x=D.createElement('option');x.value=d.deviceId;x.textContent=d.label||('🔈 '+(i+1));sel.appendChild(x);});
  if(sink&&!list.some(function(d){return d.deviceId===sink})){
    var y=D.createElement('option'); y.value=sink; y.textContent='🔈 ✔'; sel.appendChild(y);
  }
  sel.value=sink; if(sel.value!==sink) sel.value='';
  lastCount=list.length; labels();
}
function chooseSink(id){
  var L=T[lang()];
  function done(){sink=id;try{LS.setItem('sen-sink',id)}catch(e){} applyAll(); toast(L.ok);}
  if(!id){done();return;}
  try{
    var a=new Audio();
    a.setSinkId(id).then(done).catch(function(){toast(L.er);var s=$('#sinkSel');if(s) s.value=sink;});
  }catch(e){toast(L.er);}
}
async function pickDevice(){
  var L=T[lang()];
  try{
    var d=await navigator.mediaDevices.selectAudioOutput();
    if(!d||!d.deviceId) return;
    var sel=$('#sinkSel');
    if(sel&&!Array.prototype.some.call(sel.options,function(o){return o.value===d.deviceId})){
      var x=D.createElement('option'); x.value=d.deviceId; x.textContent=d.label||'🔈'; sel.appendChild(x);
    }
    if(sel) sel.value=d.deviceId;
    chooseSink(d.deviceId);
  }catch(e){ if(!e||e.name!=='NotAllowedError') toast(L.er); }
}
function buildSink(){
  var ms=$('#mSet'); if(!ms||$('#sinkBox')) return;
  var box=D.createElement('div'); box.id='sinkBox'; box.className='sinkBox';
  box.innerHTML='<div class="sk-t"></div><select id="sinkSel"></select>'+
    '<div class="sk-b"><button type="button" class="sk-p"></button><button type="button" class="sk-r"></button></div>'+
    '<div class="sk-h"></div><div class="sk-d"></div>';
  var slot=$('#lookSlot');
  if(slot&&slot.parentNode) slot.parentNode.insertBefore(box,slot); else ms.appendChild(box);
  box.querySelector('#sinkSel').addEventListener('change',function(){chooseSink(this.value)});
  box.querySelector('.sk-r').addEventListener('click',function(){fill(true)});
  box.querySelector('.sk-p').addEventListener('click',pickDevice);
  labels(); fill(false);
}
buildSink();
var sb=D.getElementById('setBtn'); if(sb) sb.addEventListener('click',function(){buildSink();fill(false);});
if(navigator.mediaDevices&&navigator.mediaDevices.addEventListener){
  navigator.mediaDevices.addEventListener('devicechange',function(){fill(false)});
}
onEv('lang',function(){fixAll();labels();fill(false);});
/* اگر دستگاه ذخیره‌شده از قبل هست، بعد از شروع برنامه اعمال شود */
setTimeout(applyAll,1500); setTimeout(applyAll,5000);

/* ───── ۴) آرم برند (هدر + تب مرورگر) ───── */
var GRAD='<linearGradient id="senG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#e2b64a"/><stop offset="1" stop-color="#9c6a12"/></linearGradient>'+
 '<radialGradient id="senBg" cx=".3" cy=".2" r="1.1"><stop offset="0" stop-color="#2c2c3e"/><stop offset="1" stop-color="#09090e"/></radialGradient>'+
 '<linearGradient id="senRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d77a" stop-opacity=".9"/><stop offset="1" stop-color="#8a5d10" stop-opacity=".25"/></linearGradient>';
var MARK='<rect width="512" height="512" rx="116" fill="url(#senBg)"/>'+
 '<rect x="8" y="8" width="496" height="496" rx="110" fill="none" stroke="url(#senRim)" stroke-width="5"/>'+
 '<path d="M24 190C24 90 90 24 190 24H322C422 24 488 90 488 190C380 130 140 130 24 190Z" fill="#fff" opacity=".05"/>'+
 '<path d="M136 170V342L282 256Z" fill="url(#senG)" stroke="url(#senG)" stroke-width="30" stroke-linejoin="round"/>'+
 '<path d="M318 200A80 80 0 0 1 318 312" fill="none" stroke="url(#senG)" stroke-width="24" stroke-linecap="round"/>'+
 '<path d="M358 160A130 130 0 0 1 358 352" fill="none" stroke="url(#senG)" stroke-width="24" stroke-linecap="round" opacity=".55"/>';
var FULL='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs>'+GRAD+'</defs>'+MARK+'</svg>';
function logo(){
  if(!D.body) return;
  if(!$('#senDefs')) D.body.insertAdjacentHTML('beforeend','<svg id="senDefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+GRAD+'</defs></svg>');
  var s=D.getElementById('i-logo');
  if(s&&s.getAttribute('data-sen')!=='k'){s.setAttribute('viewBox','0 0 512 512');s.innerHTML=MARK;s.setAttribute('data-sen','k');}
  var b=D.getElementById('logoBtn');
  if(b&&!(b.querySelector('use')&&s)&&!b.querySelector('svg[data-sen]')){
    b.innerHTML='<svg data-sen="k" viewBox="0 0 512 512" aria-hidden="true">'+MARK+'</svg>';
  }
  var fv=$('link[rel~="icon"]');
  if(!fv){fv=D.createElement('link');fv.rel='icon';D.head.appendChild(fv);}
  fv.type='image/svg+xml'; fv.href='data:image/svg+xml,'+encodeURIComponent(FULL);
}
logo(); setTimeout(logo,600); setTimeout(logo,2000); setTimeout(logo,5000);

var st=D.createElement('style');
st.textContent=
 '#logoBtn svg{width:38px;height:38px;display:block;filter:drop-shadow(0 2px 8px rgba(212,164,55,.35))}'+
 '#logoBtn{background:none!important;border:0!important;box-shadow:none!important;padding:2px!important}'+
 'input[dir],textarea[dir]{text-align:start}'+
 '.sinkBox{margin:14px 0;padding:12px;border:1px solid var(--line,#ffffff22);border-radius:14px;background:var(--card2,#ffffff0d);display:flex;flex-direction:column;gap:8px}'+
 '.sinkBox .sk-t{font-weight:700;color:var(--gold,#3b82f6)}'+
 '.sinkBox select{width:100%;padding:10px;border-radius:10px;background:var(--card,#0b1a33);color:var(--text,#fff);border:1px solid var(--line,#ffffff22);font:inherit}'+
 '.sinkBox .sk-b{display:flex;gap:8px;flex-wrap:wrap}'+
 '.sinkBox button{padding:8px 12px;border-radius:10px;background:var(--card,#0b1a33);color:var(--text,#fff);border:1px solid var(--line,#ffffff22);font:inherit;cursor:pointer}'+
 '.sinkBox .sk-p{border-color:var(--gold,#3b82f6)}'+
 '.sinkBox .sk-h{font-size:12px;color:var(--muted,#999);line-height:1.8}'+
 '.sinkBox .sk-d{font-size:11px;color:var(--muted,#999)}';
D.head.appendChild(st);
})();
