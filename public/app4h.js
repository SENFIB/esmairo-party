(function(){
'use strict';
var SEN=window.SEN; if(!SEN) return;

if(SEN.addI18n)SEN.addI18n({
fa:{'fx.codec':'این فایل تصویر قابل‌نمایش ندارد؛ مرورگر کدک تصویر آن (معمولاً H.265 / HEVC) را پشتیبانی نمی‌کند و فقط صدا پخش می‌شود. راه‌حل: فایل را با برنامهٔ رایگان HandBrake به MP4 (H.264) تبدیل کنید.'},
en:{'fx.codec':'This file has no displayable picture; the browser does not support its video codec (usually H.265 / HEVC), so only sound plays. Fix: convert the file to MP4 (H.264) with the free HandBrake.'},
ar:{'fx.codec':'لا يمكن عرض صورة هذا الملف؛ المتصفح لا يدعم ترميز الفيديو (غالباً H.265 / HEVC) فيُشغَّل الصوت فقط. الحل: حوّل الملف إلى MP4 (H.264) ببرنامج HandBrake المجاني.'}
});

function wave(y,a){return 'M0 '+y+' q25 -'+a+' 50 0 '+'t50 0 '.repeat(11)+'V300 H0z'}
function rain(n){var s='';for(var i=0;i<n;i++){var x=(i*37)%420;s+='<line class="scRn" x1="'+x+'" y1="-20" x2="'+(x-6)+'" y2="0" style="animation-duration:'+(.6+(i%5)*.12).toFixed(2)+'s;animation-delay:-'+((i%7)*.4).toFixed(1)+'s"/>'}return s}
function balloons(n){var s='',c=['#ff6b6b','#ffd93d','#6bcB77','#4d96ff','#ff9ff3','#ff9f43'];for(var i=0;i<n;i++){var x=20+(i*53)%360;s+='<g transform="translate('+x+',0)"><g class="scBal" style="animation-duration:'+(9+(i%5)*2)+'s;animation-delay:-'+((i*2.3)%11).toFixed(1)+'s"><ellipse rx="11" ry="14" fill="'+c[i%6]+'"/><path d="M0 14 q-4 14 0 28" stroke="#fff" fill="none" opacity=".7"/></g></g>'}return s}
function leaves(n){var s='',c=['#e0742a','#c4501f','#e8a33c','#a8391a'];for(var i=0;i<n;i++){var x=(i*53)%400,d=7+(i%5)*1.6;s+='<g transform="translate('+x+',-20)"><g class="scLf" style="animation-duration:'+d+'s;animation-delay:-'+((i*1.7)%d).toFixed(1)+'s"><path class="scLs" d="M0 0 q7 -9 14 0 q-7 9 -14 0z" fill="'+c[i%4]+'"/></g></g>'}return s}
function embers(n){var s='';for(var i=0;i<n;i++){var x=(i*61)%400;s+='<circle class="scEm" cx="'+x+'" cy="215" r="'+(1.5+(i%3))+'" fill="#ffcf4a" style="animation-duration:'+(3+(i%4))+'s;animation-delay:-'+((i*1.1)%5).toFixed(1)+'s"/>'}return s}
function hlines(){var s='';for(var i=0;i<8;i++){var y=160+i*20;s+='<line x1="0" x2="400" y1="'+y+'" y2="'+y+'" stroke="#ff2e88" stroke-width="1.2" opacity=".8"/>'}return s}
function vlines(){var s='';for(var x=-400;x<=800;x+=100)s+='<line x1="200" y1="180" x2="'+x+'" y2="300" stroke="#ff2e88" stroke-width="1" opacity=".55"/>';return s}
var SV='<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">';
var ART={
sad:function(){return SV+'<defs><linearGradient id="sa1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a33"/><stop offset=".6" stop-color="#5b3f66"/><stop offset="1" stop-color="#c9795f"/></linearGradient><linearGradient id="sa2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3358"/><stop offset="1" stop-color="#0a0d1c"/></linearGradient></defs>'+
'<rect width="400" height="300" fill="url(#sa1)"/><g class="scSunk"><circle cx="200" cy="170" r="40" fill="#ffb07a" opacity=".8"/></g>'+
'<g class="scCl1"><ellipse cx="90" cy="70" rx="60" ry="12" fill="#0c2450" opacity=".7"/><ellipse cx="130" cy="82" rx="50" ry="9" fill="#0c2450" opacity=".6"/></g>'+
'<g class="scCl2"><ellipse cx="300" cy="110" rx="70" ry="11" fill="#33284a" opacity=".6"/></g>'+
'<rect y="172" width="400" height="130" fill="url(#sa2)"/>'+
'<g class="scGl"><rect x="170" y="180" width="60" height="3" rx="1.5" fill="#ffb07a" opacity=".5"/><rect x="180" y="190" width="40" height="3" rx="1.5" fill="#ffb07a" opacity=".4"/><rect x="188" y="200" width="24" height="3" rx="1.5" fill="#ffb07a" opacity=".3"/></g>'+
'<g class="scWv" style="animation-duration:9s"><path d="'+wave(195,7)+'" fill="#26224a" opacity=".65"/></g>'+
'<g class="scWv" style="animation-duration:6s"><path d="'+wave(225,9)+'" fill="#171a38" opacity=".8"/></g>'+
'<g class="scWv" style="animation-duration:4s"><path d="'+wave(255,10)+'" fill="#0c0e22"/></g>'+rain(22)+'</svg>'},
happy:function(){return SV+'<defs><linearGradient id="ha1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb4f5"/><stop offset="1" stop-color="#e8f7ff"/></linearGradient></defs>'+
'<rect width="400" height="300" fill="url(#ha1)"/><circle cx="320" cy="70" r="46" fill="#ffe066" opacity=".35"/>'+
'<g class="scSpin" style="transform-origin:320px 70px"><g stroke="#ffd43b" stroke-width="3" stroke-linecap="round"><line x1="320" y1="14" x2="320" y2="26"/><line x1="320" y1="114" x2="320" y2="126"/><line x1="264" y1="70" x2="276" y2="70"/><line x1="364" y1="70" x2="376" y2="70"/><line x1="280" y1="30" x2="288" y2="38"/><line x1="352" y1="102" x2="360" y2="110"/><line x1="360" y1="30" x2="352" y2="38"/><line x1="288" y1="102" x2="280" y2="110"/></g></g>'+
'<circle cx="320" cy="70" r="30" fill="#ffd43b"/>'+
'<g class="scCl1"><ellipse cx="90" cy="60" rx="38" ry="12" fill="#fff"/><ellipse cx="115" cy="52" rx="26" ry="11" fill="#fff"/></g><g class="scCl2"><ellipse cx="220" cy="105" rx="34" ry="10" fill="#fff" opacity=".9"/></g>'+
'<path d="M0 230 Q100 170 200 215 T400 200 V300 H0z" fill="#66bb6a"/><path d="M0 262 Q120 212 240 257 T400 240 V300 H0z" fill="#43a047"/>'+balloons(9)+'</svg>'},
calm:function(){return SV+'<defs><linearGradient id="ca1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a3f"/><stop offset=".5" stop-color="#d9622b"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs>'+
'<rect width="400" height="300" fill="url(#ca1)"/><circle class="scPulse" cx="200" cy="190" r="70" fill="#ffd27a" opacity=".25"/><circle cx="200" cy="190" r="44" fill="#ffd27a" opacity=".9"/>'+
'<path d="M0 215 Q100 190 200 210 T400 205 V300 H0z" fill="#7a3a1e"/>'+
'<rect x="66" y="165" width="8" height="75" fill="#04182f"/><circle cx="70" cy="150" r="30" fill="#c4501f"/><circle cx="48" cy="166" r="22" fill="#e0742a"/><circle cx="93" cy="166" r="24" fill="#b8431b"/><circle cx="70" cy="128" r="20" fill="#e89a3c"/>'+
'<rect x="326" y="178" width="7" height="65" fill="#04182f"/><circle cx="330" cy="165" r="26" fill="#b8431b"/><circle cx="310" cy="178" r="19" fill="#e89a3c"/><circle cx="351" cy="178" r="20" fill="#c4501f"/><circle cx="330" cy="146" r="17" fill="#e0742a"/>'+
'<path d="M0 238 Q200 218 400 238 V300 H0z" fill="#2a170d"/>'+leaves(16)+'</svg>'},
energy:function(){return SV+'<defs><linearGradient id="en1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0221"/><stop offset=".55" stop-color="#4a0a6b"/><stop offset="1" stop-color="#ff2e88"/></linearGradient><linearGradient id="en2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#ff2e88"/></linearGradient><clipPath id="en3"><rect y="180" width="400" height="120"/></clipPath></defs>'+
'<rect width="400" height="300" fill="url(#en1)"/>'+
'<g class="scBeat" style="transform-origin:200px 150px"><circle cx="200" cy="150" r="56" fill="url(#en2)"/><rect x="140" y="152" width="120" height="3" fill="#4d0b6d"/><rect x="140" y="163" width="120" height="4" fill="#4d0b6d"/><rect x="140" y="175" width="120" height="5" fill="#4d0b6d"/></g>'+
'<path d="M0 182 L60 140 L110 176 L170 128 L230 178 L300 134 L360 170 L400 148 V182 H0z" fill="#1a0536"/><path d="M0 182 L60 140 L110 176 L170 128 L230 178 L300 134 L360 170 L400 148" fill="none" stroke="#ff5cc8" stroke-width="1.2" opacity=".7"/>'+
'<rect y="180" width="400" height="120" fill="#04122b"/><g clip-path="url(#en3)">'+vlines()+'<g class="scGr">'+hlines()+'</g></g>'+embers(14)+'</svg>'}
};
var NAMES=['sad','happy','calm','energy'];

var css=document.createElement('style');
css.textContent='.senScn{position:absolute;inset:0;z-index:-1;overflow:hidden;border-radius:inherit;animation:scIn .8s}'+
'.senScn::after{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.05),rgba(0,0,0,.6))}'+
'.senScn svg{position:absolute;inset:0;width:100%;height:100%}.senHide{display:none!important}'+
'@keyframes scIn{from{opacity:0}to{opacity:1}}'+
'.scRn{stroke:#cfd8ff;stroke-opacity:.35;stroke-width:1;animation:scRf linear infinite}@keyframes scRf{to{transform:translate(-40px,330px)}}'+
'.scSunk{animation:scSk 40s ease-in-out infinite alternate}@keyframes scSk{to{transform:translateY(34px)}}'+
'.scCl1{animation:scCd 60s linear infinite alternate}.scCl2{animation:scCd 80s linear infinite alternate-reverse}@keyframes scCd{to{transform:translateX(60px)}}'+
'.scGl{transform-origin:200px 190px;animation:scGg 4s ease-in-out infinite alternate}@keyframes scGg{from{opacity:.4;transform:scaleX(.8)}to{opacity:1;transform:scaleX(1.1)}}'+
'.scWv{animation:scWw linear infinite}@keyframes scWw{to{transform:translateX(-100px)}}'+
'.scSpin{animation:scSp 30s linear infinite}@keyframes scSp{to{transform:rotate(360deg)}}'+
'.scBal{animation:scRs linear infinite}@keyframes scRs{from{transform:translateY(340px)}to{transform:translateY(-70px)}}'+
'.scPulse{transform-origin:200px 190px;animation:scPl 5s ease-in-out infinite alternate}@keyframes scPl{to{transform:scale(1.25);opacity:.4}}'+
'.scLf{animation:scLfl linear infinite}@keyframes scLfl{to{transform:translateY(340px)}}'+
'.scLs{transform-box:fill-box;transform-origin:center;animation:scLsw 2.4s ease-in-out infinite alternate}@keyframes scLsw{from{transform:translateX(-14px) rotate(-40deg)}to{transform:translateX(14px) rotate(50deg)}}'+
'.scBeat{animation:scBt .6s ease-in-out infinite alternate}@keyframes scBt{to{transform:scale(1.07)}}'+
'.scGr{animation:scGrr 1s linear infinite}@keyframes scGrr{to{transform:translateY(20px)}}'+
'.scEm{animation:scEmm linear infinite}@keyframes scEmm{from{transform:translateY(0);opacity:1}to{transform:translateY(-200px);opacity:0}}'+
'#senCodec{position:absolute;left:8px;right:8px;top:8px;z-index:40;display:flex;gap:10px;align-items:flex-start;background:rgba(4,16,34,.9);border:1px solid var(--gold);color:#fff;border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.8}'+
'#senCodec button{background:none;border:0;color:#fff;font-size:16px;cursor:pointer}';
document.head.appendChild(css);

/* ---- scenes ---- */
var cur='',shown='',rndAt=0,lastLS='',cnt=0;
var MAP={sad:'sad',rain:'sad',moon:'sad',happy:'happy',joy:'happy',bubbles:'happy',sun:'happy',calm:'calm',leaf:'calm',leaves:'calm',autumn:'calm',chill:'calm',energy:'energy',fire:'energy',neon:'energy',random:'random',dice:'random',mix:'random'};
function readLS(){var r='';try{r=localStorage.getItem('sen-scene')||''}catch(e){}return MAP[r.replace(/["']/g,'').toLowerCase()]||''}
try{cur=readLS()||localStorage.getItem('sen-scene2')||'sad';lastLS=readLS()}catch(e){cur='sad'}
function pick(not){var l=NAMES.filter(function(x){return x!==not});return l[Math.floor(Math.random()*l.length)]}

document.addEventListener('click',function(e){
  var m=document.getElementById('music');if(!m||!e.target.closest)return;
  var b=e.target.closest('button');if(!b||!m.contains(b))return;
  var t=b.textContent||'';
  var s=t.indexOf('🌙')>=0?'sad':t.indexOf('☀')>=0?'happy':t.indexOf('🍃')>=0?'calm':t.indexOf('🔥')>=0?'energy':t.indexOf('🎲')>=0?'random':'';
  if(s){cur=s;rndAt=0;try{localStorage.setItem('sen-scene2',s)}catch(x){}setTimeout(tick,30)}
},true);

function killDisc(m){
  var best=null,ba=0,els=m.querySelectorAll('*');
  for(var i=0;i<els.length;i++){
    var el=els[i];
    if(el.closest('.senScn')||el.closest('.senHide')||el.querySelector('button,input'))continue;
    var cs=getComputedStyle(el);
    var anim=cs.animationName&&cs.animationName!=='none';
    if(!anim&&String(cs.borderRadius).indexOf('50%')<0)continue;
    var r=el.getBoundingClientRect();
    if(r.width<90||r.height<90||Math.abs(r.width-r.height)>r.width*.25)continue;
    var a=r.width*r.height;if(a>ba){best=el;ba=a}
  }
  if(!best)return;
  var n=best,w=best.getBoundingClientRect().width;
  while(n.parentElement&&n.parentElement!==m){
    var p=n.parentElement;
    if(p.querySelector('button,input'))break;
    if(p.getBoundingClientRect().width>w*1.4)break;
    n=p;
  }
  n.classList.add('senHide');
}

/* ---- video picture fix ---- */
var VEXT=/\.(mp4|mkv|webm|mov|avi|m4v|wmv|flv|3gp|mpg|mpeg)$/i,dismissedCodec='';
function banner(on,name){
  var w=document.getElementById('stageWrap');if(!w)return;
  var b=document.getElementById('senCodec');
  if(!on||dismissedCodec===name){if(b)b.remove();return}
  if(b)return;
  b=document.createElement('div');b.id='senCodec';
  b.innerHTML='<span>'+SEN.t('fx.codec')+'</span><button>✕</button>';
  b.querySelector('button').onclick=function(){dismissedCodec=name;b.remove()};
  w.appendChild(b);
}
function fixVideo(){
  var P=SEN.player;if(!P||!P.video||P.mode!=='play')return;
  var v=P.video,w=document.getElementById('stageWrap');if(!w||v.readyState<1)return;
  var mus=document.getElementById('music'),stg=document.getElementById('stage'),mm=P.media||{};
  var hasPic=v.videoWidth>0,isVid=hasPic||VEXT.test(mm.name||'');
  if(isVid){
    if(w.classList.contains('amode')){w.classList.remove('amode');w.setAttribute('data-fx','1')}
    if(mus&&mus.style.getPropertyValue('display')!=='none'){mus.style.setProperty('display','none','important');mus.setAttribute('data-fx','1')}
    if(stg){if(stg.style.opacity==='0')stg.style.opacity='';if(stg.style.height==='1px')stg.style.height=''}
    if(mm.type==='audio')mm.type='video';
    banner(!hasPic,mm.name||'');
  }else{
    banner(false);
    if(mus&&mus.getAttribute('data-fx')){mus.style.removeProperty('display');mus.removeAttribute('data-fx')}
    if(w.getAttribute('data-fx')){w.classList.add('amode');w.removeAttribute('data-fx')}
  }
}

function tick(){
  var r=readLS();if(r&&r!==lastLS){lastLS=r;cur=r;rndAt=0}
  var m=document.getElementById('music');
  if(m&&m.offsetParent!==null){
    if(getComputedStyle(m).position==='static')m.style.position='relative';
    m.style.isolation='isolate';
    var real=cur;
    if(cur==='random'){if(!rndAt||Date.now()-rndAt>35000){real=pick(shown);rndAt=Date.now()}else real=shown}
    var b=m.querySelector('.senScn');
    if(!b||b.getAttribute('data-n')!==cur||b.getAttribute('data-r')!==real){
      if(!b){b=document.createElement('div');b.className='senScn';m.insertBefore(b,m.firstChild)}
      b.setAttribute('data-n',cur);b.setAttribute('data-r',real);
      b.style.animation='none';void b.offsetWidth;b.style.animation='';
      b.innerHTML=ART[real]();
    }
    shown=real;
    if(!m.querySelector('.senHide')&&(cnt++%3===0))killDisc(m);
  }
  fixVideo();
}
setInterval(tick,800);
SEN.on('player:media',function(){rndAt=0;setTimeout(tick,200);setTimeout(tick,1200)});
if(SEN.player&&SEN.player.video){['loadedmetadata','loadeddata','resize'].forEach(function(ev){SEN.player.video.addEventListener(ev,fixVideo)})}
})();
