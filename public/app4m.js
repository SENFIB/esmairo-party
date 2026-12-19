(function(){
'use strict';
var SEN=window.SEN; if(!SEN||!SEN.addI18n) return;
SEN.mods=SEN.mods||[]; if(SEN.mods.indexOf('4m')>=0) return; SEN.mods.push('4m');
var D=document, st=SEN.st, esc=SEN.esc;
function T(k,p){return SEN.t(k,p)}
SEN.addI18n({
fa:{'ly.noMedia':'ابتدا یک آهنگ پخش کن، بعد متنش را بگذار.','ly.none':'برای این آهنگ هنوز متنی گذاشته نشده است.',
 'ly.noSong':'هنوز آهنگی پخش نمی‌شود.','ly.by':'گذاشته‌شده توسط {name}',
 'ly.edit':'✏️ گذاشتن یا عوض‌کردن متن','ly.ph':'متن آهنگ را اینجا بچسبان…',
 'ly.save':'ثبت برای همه','ly.file':'📂 انتخاب فایل .lrc یا .txt','ly.clear':'🗑 پاک‌کردن',
 'ly.saved':'متن آهنگ برای همه گذاشته شد','ly.cleared':'متن آهنگ پاک شد',
 'ly.hint':'فایل .lrc همگام با آهنگ، خط‌به‌خط جلو می‌رود. متن ساده فقط نمایش داده می‌شود.','ly.off':'به اتاق وصل نیستی','ly.big':'حجم فایل زیاد است'},
en:{'ly.noMedia':'Play a song first, then add its lyrics.','ly.none':'No lyrics have been added for this song yet.',
 'ly.noSong':'No song is playing yet.','ly.by':'Added by {name}',
 'ly.edit':'✏️ Add or change lyrics','ly.ph':'Paste the lyrics here…',
 'ly.save':'Save for everyone','ly.file':'📂 Pick a .lrc or .txt file','ly.clear':'🗑 Clear',
 'ly.saved':'Lyrics shared with the room','ly.cleared':'Lyrics cleared',
 'ly.hint':'A .lrc file follows the song line by line. Plain text is only displayed.','ly.off':'Not connected to the room','ly.big':'File is too large'},
ar:{'ly.noMedia':'شغّل أغنية أولاً ثم أضف كلماتها.','ly.none':'لم تتم إضافة كلمات لهذه الأغنية بعد.',
 'ly.noSong':'لا توجد أغنية قيد التشغيل.','ly.by':'أضافها {name}',
 'ly.edit':'✏️ إضافة أو تغيير الكلمات','ly.ph':'الصق كلمات الأغنية هنا…',
 'ly.save':'حفظ للجميع','ly.file':'📂 اختيار ملف .lrc أو .txt','ly.clear':'🗑 مسح',
 'ly.saved':'تمت مشاركة الكلمات مع الغرفة','ly.cleared':'تم مسح الكلمات',
 'ly.hint':'ملف .lrc يتحرك مع الأغنية سطراً بسطر. النص العادي يُعرض فقط.','ly.off':'غير متصل بالغرفة','ly.big':'الملف كبير جداً'}
});
var map={}, parsed=null, parsedFor='', active=-1, el=null, open=false, btn=null;
function q(s){return el?el.querySelector(s):null}
function hash(s){var h=5381;s=String(s);for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h}
function media(){return SEN.player&&SEN.player.media||null}
function mkey(){var m=media();return m?String(m.name||'')+'|'+(m.size||0):''}
function kvKey(){var k=mkey();return k?'ly_'+hash(k).toString(36):''}
function pv(v){if(typeof v==='string'){try{return JSON.parse(v)}catch(e){return null}}return v}
function wide(){return !!(window.matchMedia&&window.matchMedia('(min-width:901px)').matches)}
/* ---------- تجزیهٔ LRC ---------- */
function parseText(text){
  var lines=String(text).split(/\r?\n/), out=[], off=0, re=/\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
  lines.forEach(function(line){
    var mo=line.match(/^\s*\[offset:\s*(-?\d+)\s*\]/i); if(mo){off=(+mo[1])/1000;return}
    var stamps=[],m,last=0; re.lastIndex=0;
    while((m=re.exec(line))){
      stamps.push((+m[1])*60+(+m[2])+(m[3]?(+m[3])/Math.pow(10,m[3].length):0));
      last=re.lastIndex;
    }
    if(!stamps.length) return;
    var tx=line.slice(last).trim();
    stamps.forEach(function(t){out.push({t:t,s:tx})});
  });
  if(out.length>=2){
    out.sort(function(a,b){return a.t-b.t});
    out.forEach(function(x){x.t=Math.max(0,x.t-off)});
    return {sync:true,lines:out};
  }
  return {sync:false,lines:lines.map(function(s){return{t:0,s:s}})};
}
/* ---------- ظاهر ---------- */
var css=D.createElement('style');
css.textContent=
'#senLy{position:absolute;inset:0;z-index:25;display:flex;flex-direction:column;gap:10px;padding:58px 14px 178px;background:rgba(8,6,16,.86);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff;border-radius:inherit;overflow:hidden}'+
'#senLy[hidden]{display:none!important}'+
'#senLy .ly-h{display:flex;align-items:center;gap:8px;flex:none}'+
'#senLy .ly-hh{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}'+
'#senLy .ly-n{color:var(--gold2,#9bd9ff);font-weight:800;word-break:break-word;unicode-bidi:plaintext}'+
'#senLy .ly-by{font-size:12px;opacity:.65}'+
'#senLy .ly-x{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.1);color:#fff;cursor:pointer;font-size:14px;padding:0}'+
'#senLy .ly-pp{display:none}'+
'#senLy .ly-box{position:relative;flex:1;min-height:60px;overflow-y:auto;-webkit-overflow-scrolling:touch;text-align:center;font-size:17px;line-height:2.1;padding:10px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}'+
'#senLy .ly-l{opacity:.5;transition:opacity .25s,color .25s,font-size .25s;padding:0 4px;word-break:break-word}'+
'#senLy .ly-l.on{opacity:1;color:var(--gold2,#9bd9ff);font-size:20px;font-weight:800}'+
'#senLy .ly-p{padding:0 4px;word-break:break-word;min-height:1.4em}'+
'#senLy .ly-empty{opacity:.7;padding:26px 8px;font-size:14px}'+
'#senLy .ly-ed{flex:none;max-height:55%;overflow-y:auto;border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:6px 10px;background:rgba(255,255,255,.06)}'+
'#senLy .ly-ed summary{cursor:pointer;font-weight:700;padding:4px 0;font-size:13px}'+
'#senLy .ly-ed textarea{width:100%;box-sizing:border-box;height:84px;margin-top:6px;padding:9px;border-radius:12px;background:rgba(0,0,0,.35);color:#fff;border:1px solid rgba(255,255,255,.16);resize:none;font:inherit;font-size:14px;outline:none}'+
'#senLy .ly-b{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}'+
'#senLy .ly-b button{flex:1 1 auto;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.16);font:inherit;font-size:12.5px;cursor:pointer;white-space:nowrap}'+
'#senLy .ly-b .ly-gold{background:linear-gradient(135deg,var(--gold2,#9bd9ff),var(--gold,#3b82f6));color:#04162f;border-color:transparent;font-weight:700}'+
'#senLy .ly-hint{opacity:.6;font-size:11.5px;line-height:1.8;margin-top:4px}'+
/* گوشی: تمام‌صفحه، جمع‌وجور */
'@media (max-width:900px){'+
'#senLy{position:fixed;z-index:400;border-radius:0;gap:8px;background:rgba(8,6,16,.95);padding:calc(env(safe-area-inset-top,0px) + 10px) 12px calc(env(safe-area-inset-bottom,0px) + 12px)}'+
'#senLy .ly-n{font-size:15px}'+
'#senLy .ly-x,#senLy .ly-pp{width:40px;height:40px;font-size:16px}'+
'#senLy .ly-pp{display:inline-flex;align-items:center;justify-content:center}'+
'#senLy .ly-box{font-size:16px;line-height:2;padding:8px}'+
'#senLy .ly-l.on{font-size:18px}'+
'#senLy .ly-ed textarea{height:64px;font-size:13px}'+
'#senLy .ly-b button{font-size:12px;padding:8px 6px;white-space:normal}'+
'#senLy .ly-hint{font-size:11px;line-height:1.6}'+
'}'+
/* دکمهٔ متن آهنگ در نوار پلیر: فقط برای آهنگ */
'#senUI .sc-act [data-c=lyr]{display:none}'+
'#senUI.aud .sc-act [data-c=lyr]{display:inline-flex}'+
'#senUI.m-live .sc-act [data-c=lyr]{display:none}'+
'#senUI .sc-act [data-c=lyr].lyon{background:rgba(155,217,255,.38);border-color:rgba(155,217,255,.6)}';
D.head.appendChild(css);
function ensure(){
  if(el) return true;
  var w=D.getElementById('stageWrap'); if(!w) return false;
  if(getComputedStyle(w).position==='static') w.style.position='relative';
  el=D.createElement('div'); el.id='senLy'; el.hidden=true;
  el.innerHTML=
  '<div class="ly-h"><div class="ly-hh"><b class="ly-n" dir="auto"></b><small class="ly-by"></small></div><button type="button" class="ly-x ly-pp" aria-label="play/pause">⏯</button><button type="button" class="ly-x ly-cl" aria-label="close">✕</button></div>'+
  '<div class="ly-box"></div>'+
  '<details class="ly-ed"><summary></summary><textarea dir="auto"></textarea>'+
  '<div class="ly-b"><button type="button" class="ly-gold" data-a="save"></button><button type="button" data-a="file"></button><button type="button" data-a="clr"></button></div>'+
  '<div class="ly-hint"></div></details>';
  w.appendChild(el);
  q('.ly-cl').onclick=function(){setOpen(false)};
  q('.ly-pp').onclick=function(){
    var v=SEN.player&&SEN.player.video; if(!v) return;
    if(v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause();
  };
  q('[data-a=save]').onclick=function(){save(q('textarea').value)};
  q('[data-a=file]').onclick=pickFile;
  q('[data-a=clr]').onclick=clearLy;
  texts();
  return true;
}
function texts(){
  if(!el) return;
  q('summary').textContent=T('ly.edit');
  q('textarea').placeholder=T('ly.ph');
  q('[data-a=save]').textContent=T('ly.save');
  q('[data-a=file]').textContent=T('ly.file');
  q('[data-a=clr]').textContent=T('ly.clear');
  q('.ly-hint').textContent=T('ly.hint');
}
function refresh(){
  if(!el) return;
  var box=q('.ly-box'), m=media(), k=kvKey(), rec=k?pv(map[k]):null;
  q('.ly-n').textContent=m?(m.name||''):T('ly.noSong');
  q('.ly-by').textContent=(rec&&rec.o)?T('ly.by',{name:rec.o}):'';
  active=-1;
  if(!m){box.innerHTML='<div class="ly-empty">'+esc(T('ly.noMedia'))+'</div>';parsed=null;return}
  if(!rec||!rec.x){box.innerHTML='<div class="ly-empty">'+esc(T('ly.none'))+'</div>';parsed=null;return}
  var pk=k+'|'+rec.x.length+'|'+hash(rec.x);
  if(parsedFor!==pk){parsed=parseText(rec.x);parsedFor=pk}
  var h='';
  parsed.lines.forEach(function(l,i){
    h+=parsed.sync?'<div class="ly-l" dir="auto" data-i="'+i+'">'+esc(l.s||'♪')+'</div>':'<div class="ly-p" dir="auto">'+esc(l.s)+'</div>';
  });
  box.innerHTML=h;
}
function tick(){
  if(!el||el.hidden||!parsed||!parsed.sync) return;
  var v=SEN.player&&SEN.player.video; if(!v) return;
  var t=v.currentTime||0, L=parsed.lines, ix=-1;
  for(var i=0;i<L.length;i++){if(L[i].t<=t+0.15)ix=i;else break}
  if(ix===active) return;
  active=ix;
  var box=q('.ly-box'), els=box.querySelectorAll('.ly-l');
  for(var j=0;j<els.length;j++) els[j].classList.toggle('on',j===ix);
  if(ix>=0&&els[ix]){
    var e=els[ix];
    box.scrollTo({top:e.offsetTop-box.clientHeight/2+e.clientHeight/2,behavior:'smooth'});
  }
}
/* ---------- باز و بسته کردن ---------- */
function onStage(){var w=D.getElementById('stageWrap');return !!(w&&w.classList.contains('mplay'))}
function setOpen(on){
  open=!!on;
  if(open){
    if(!ensure()){open=false;return}
    refresh();
    var k=kvKey(), rec=k?pv(map[k]):null;
    /* در گوشی خودکار باز نمی‌شود تا جا را نگیرد */
    q('.ly-ed').open=(!rec||!rec.x)&&wide();
  }
  sync();
}
function sync(){
  if(el) el.hidden=!(open&&onStage());
  if(btn) btn.classList.toggle('lyon',open);
  if(el&&!el.hidden) tick();
}
SEN.lyrics={open:function(){setOpen(true)},close:function(){setOpen(false)},toggle:function(){setOpen(!open)}};
/* ---------- دکمه داخل نوار پلیر ---------- */
function addBtn(){
  var a=D.querySelector('#senUI .sc-act'); if(!a) return;
  var b=a.querySelector('[data-c=lyr]');
  if(b){btn=b;return}
  b=D.createElement('button'); b.type='button'; b.setAttribute('data-c','lyr');
  b.innerHTML='📝 <span data-k="tLyric"></span>';
  b.querySelector('span').textContent=T('tLyric');
  b.addEventListener('click',function(){setOpen(!open)});
  a.appendChild(b); btn=b;
  if(open) b.classList.add('lyon');
}
/* ---------- ثبت و پاک‌کردن ---------- */
function save(text){
  var m=media(), k=kvKey();
  if(!m||!k){SEN.toast(T('ly.noMedia'));return}
  text=String(text||'').replace(/\u0000/g,'').replace(/^\uFEFF/,'').slice(0,40000);
  if(!text.trim()) return;
  var val=JSON.stringify({mk:mkey(),nm:m.name||'',o:(st.user&&st.user.name)||'',x:text});
  if(!SEN.send({t:'set',key:k,value:val})){SEN.toast(T('ly.off'));return}
  q('textarea').value='';
  q('.ly-ed').open=false;
  SEN.toast(T('ly.saved'));
}
function clearLy(){
  var k=kvKey(); if(!k) return;
  if(SEN.send({t:'set',key:k,value:null})) SEN.toast(T('ly.cleared'));
}
function decode(buf){
  var txt;
  try{txt=new TextDecoder('utf-8',{fatal:true}).decode(buf)}
  catch(e){try{txt=new TextDecoder('windows-1256').decode(buf)}catch(e2){txt=new TextDecoder().decode(buf)}}
  return txt.replace(/^\uFEFF/,'');
}
function pickFile(){
  if(!media()){SEN.toast(T('ly.noMedia'));return}
  var i=D.createElement('input'); i.type='file'; i.accept='.lrc,.txt,text/plain';
  i.onchange=function(){
    var f=i.files&&i.files[0]; if(!f) return;
    if(f.size>400000){SEN.toast(T('ly.big'));return}
    f.arrayBuffer().then(function(b){save(decode(b))});
  };
  i.click();
}
/* ---------- رویدادها ---------- */
SEN.on('ws:set',function(m){
  if(!m||m.key==null) return;
  var k=String(m.key).replace(/^kv:/,'');
  if(k.indexOf('ly_')!==0) return;
  if(m.value===null||m.value===undefined) delete map[k]; else map[k]=m.value;
  refresh();
});
SEN.on('ws:init',function(m){
  if(m&&m.kv&&typeof m.kv==='object'){
    Object.keys(m.kv).forEach(function(k){var kk=k.replace(/^kv:/,'');if(kk.indexOf('ly_')===0)map[kk]=m.kv[k]});
  }
  setTimeout(refresh,600);
});
SEN.on('room:enter',function(){map={};parsed=null;parsedFor='';open=false;sync();refresh()});
SEN.on('room:leave',function(){map={};parsed=null;parsedFor='';open=false;sync();refresh()});
SEN.on('player:media',function(){setTimeout(refresh,200)});
SEN.on('ws:media',function(){setTimeout(refresh,400)});
SEN.on('lang',function(){texts();refresh()});
setInterval(function(){addBtn();sync();tick()},300);
})();
