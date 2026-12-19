(function(){
'use strict';
var SEN=window.SEN; if(!SEN) return;
SEN.mods=SEN.mods||[]; SEN.mods.push('4e');
function T(k){return SEN.t?SEN.t(k):k}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* ---------- فهرست افکت‌ها: [شناسه، ایموجی، [فارسی، انگلیسی، عربی]] ---------- */
var CATS=[
['scenes','🎨',['صحنه‌های تصویری','Scenes','مشاهد'],[
 ['sad','🌙',['غمگین','Sad','حزين']],['happy','☀️',['شاد','Happy','سعيد']],['calm','🍃',['آرام','Calm','هادئ']],['energy','🔥',['پرانرژی','Energetic','حماسي']],
 ['night','🌌',['شب پرستاره','Starry night','ليل مرصع بالنجوم']],['snow','❄️',['برفی','Snowy','ثلجي']],['sakura','🌸',['بهاری','Spring','ربيعي']],['space','🪐',['فضایی','Space','فضائي']]]],
['bars','📊',['میله‌ها','Bars','أعمدة'],[
 ['b1','',['کلاسیک','Classic','كلاسيكي']],['b2','',['آینه‌ای','Mirrored','متماثل']],['b3','',['نئونی گرد','Rounded neon','نيون دائري']],
 ['b4','',['از مرکز','From center','من المركز']],['b5','',['نقطه‌ای','Dots','نقطي']],['b6','',['قله‌دار','Peaks','القمم']]]],
['waves','🌊',['موج‌ها','Waves','موجات'],[
 ['w1','',['لایه‌ای','Layered','طبقات']],['w2','',['اسیلوسکوپ','Oscilloscope','راسم الذبذبات']],['w3','',['روبان','Ribbons','شرائط']],
 ['w4','',['اقیانوس شب','Night ocean','محيط ليلي']],['w5','',['مارپیچ DNA','DNA helix','حلزون DNA']],['w6','',['نقطه‌های موجی','Wave dots','نقاط متموجة']]]],
['circles','⭕',['دایره‌ها','Circles','دوائر'],[
 ['c1','',['شعاعی','Radial','شعاعي']],['c2','',['حلقه‌های تپنده','Pulsing rings','حلقات نابضة']],['c3','',['مدارها','Orbits','مدارات']],
 ['c4','',['مارپیچ','Spiral','لولب']],['c5','',['تنفس','Breathing','تنفس']],['c6','',['رادار','Radar','رادار']]]],
['particles','✨',['ذرات','Particles','جسيمات'],[
 ['p1','',['کرم شب‌تاب','Fireflies','اليراعات']],['p2','',['حباب','Bubbles','فقاعات']],['p3','',['کاغذ رنگی','Confetti','قصاصات']],
 ['p4','',['غبار طلایی','Golden dust','غبار ذهبي']],['p5','',['قلب‌ها','Hearts','قلوب']],['p6','',['فواره','Fountain','نافورة']]]],
['neon','💜',['نئون','Neon','نيون'],[
 ['n1','',['سینت‌ویو','Synthwave','سينثويف']],['n2','',['تونل','Tunnel','نفق']],['n3','',['لیزر','Lasers','ليزر']],
 ['n4','',['ماتریکس','Matrix','ماتريكس']],['n5','',['شش‌ضلعی نئونی','Neon hexagons','سداسيات نيون']],['n6','',['خطوط ضربان','Pulse lines','خطوط النبض']]]],
['space','🚀',['فضا','Space','فضاء'],[
 ['s1','',['سرعت نوری','Warp speed','سرعة الضوء']],['s2','',['کهکشان','Galaxy','مجرة']],['s3','',['شفق قطبی','Aurora','شفق قطبي']],
 ['s4','',['شهاب‌باران','Meteors','شهب']],['s5','',['سحابی','Nebula','سديم']],['s6','',['منظومه شمسی','Solar system','المجموعة الشمسية']]]],
['nature','🌿',['طبیعت','Nature','طبيعة'],[
 ['f1','',['آتش','Fire','نار']],['f2','',['باران','Rain','مطر']],['f3','',['طوفان','Storm','عاصفة']],
 ['f4','',['برگ‌ریزان','Falling leaves','تساقط الأوراق']],['f5','',['غروب','Sunset','غروب']],['f6','',['مه','Fog','ضباب']]]],
['geo','🔷',['هندسی','Geometric','هندسي'],[
 ['g1','',['مربع‌ها','Squares','مربعات']],['g2','',['مثلث‌ها','Triangles','مثلثات']],['g3','',['شش‌ضلعی‌ها','Hex grid','خلايا سداسية']],
 ['g4','',['لیساژو','Lissajous','ليساجو']],['g5','',['کالیدوسکوپ','Kaleidoscope','كاليدوسكوب']],['g6','',['پلاسما','Plasma','بلازما']]]]
];
var D={fa:{'sc.random':'تصادفی','sc.song':'در حال پخش'},en:{'sc.random':'Random','sc.song':'Now playing'},ar:{'sc.random':'عشوائي','sc.song':'يُشغَّل الآن'}},ALL={},IDS=[],LG=['fa','en','ar'];
CATS.forEach(function(ct){
  LG.forEach(function(l,i){D[l]['scc.'+ct[0]]=ct[2][i]});
  ct[3].forEach(function(it){ALL[it[0]]=ct;IDS.push(it[0]);LG.forEach(function(l,i){D[l]['sc.'+it[0]]=it[2][i]})});
});
if(SEN.addI18n)SEN.addI18n(D);
/* ---------- صحنه‌های تصویری (SVG) ---------- */
function wave(y,a){return 'M0 '+y+' q25 -'+a+' 50 0 '+'t50 0 '.repeat(11)+'V300 H0z'}
function rain(n){var s='';for(var i=0;i<n;i++){var x=(i*37)%420;s+='<line class="scRn" x1="'+x+'" y1="-20" x2="'+(x-6)+'" y2="0" style="animation-duration:'+(.6+(i%5)*.12).toFixed(2)+'s;animation-delay:-'+((i%7)*.4).toFixed(1)+'s"/>'}return s}
function balloons(n){var s='',c=['#ff6b6b','#ffd93d','#6bcB77','#4d96ff','#ff9ff3','#ff9f43'];for(var i=0;i<n;i++){var x=20+(i*53)%360;s+='<g transform="translate('+x+',0)"><g class="scBal" style="animation-duration:'+(9+(i%5)*2)+'s;animation-delay:-'+((i*2.3)%11).toFixed(1)+'s"><ellipse rx="11" ry="14" fill="'+c[i%6]+'"/><path d="M0 14 q-4 14 0 28" stroke="#fff" fill="none" opacity=".7"/></g></g>'}return s}
function leaves(n){var s='',c=['#e0742a','#c4501f','#e8a33c','#a8391a'];for(var i=0;i<n;i++){var x=(i*53)%400,d=7+(i%5)*1.6;s+='<g transform="translate('+x+',-20)"><g class="scLf" style="animation-duration:'+d+'s;animation-delay:-'+((i*1.7)%d).toFixed(1)+'s"><path class="scLs" d="M0 0 q7 -9 14 0 q-7 9 -14 0z" fill="'+c[i%4]+'"/></g></g>'}return s}
function petals(n){var s='',c=['#ffb7d5','#ff9ec4','#ffd6e7','#ffc2dc'];for(var i=0;i<n;i++){var x=(i*47)%400,d=8+(i%5)*1.5;s+='<g transform="translate('+x+',-20)"><g class="scLf" style="animation-duration:'+d+'s;animation-delay:-'+((i*1.9)%d).toFixed(1)+'s"><ellipse class="scLs" rx="6" ry="3.4" fill="'+c[i%4]+'"/></g></g>'}return s}
function embers(n){var s='';for(var i=0;i<n;i++){var x=(i*61)%400;s+='<circle class="scEm" cx="'+x+'" cy="215" r="'+(1.5+(i%3))+'" fill="#ffcf4a" style="animation-duration:'+(3+(i%4))+'s;animation-delay:-'+((i*1.1)%5).toFixed(1)+'s"/>'}return s}
function hlines(){var s='';for(var i=0;i<8;i++){var y=160+i*20;s+='<line x1="0" x2="400" y1="'+y+'" y2="'+y+'" stroke="#ff2e88" stroke-width="1.2" opacity=".8"/>'}return s}
function vlines(){var s='';for(var x=-400;x<=800;x+=100)s+='<line x1="200" y1="180" x2="'+x+'" y2="300" stroke="#ff2e88" stroke-width="1" opacity=".55"/>';return s}
function stars(n,h){var s='';for(var i=0;i<n;i++){var x=(i*47+13)%400,y=(i*29+7)%h,r=(.6+(i%3)*.5).toFixed(1);s+='<circle class="scTw" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" style="animation-duration:'+(1.5+(i%5)*.6).toFixed(1)+'s;animation-delay:-'+((i%7)*.5).toFixed(1)+'s"/>'}return s}
function snow(n){var s='';for(var i=0;i<n;i++){var x=(i*43)%410,d=6+(i%6)*1.3;s+='<circle class="scSn" cx="'+x+'" cy="-10" r="'+(1.2+(i%3)*.8).toFixed(1)+'" fill="#fff" style="animation-duration:'+d.toFixed(1)+'s;animation-delay:-'+((i*1.3)%d).toFixed(1)+'s"/>'}return s}
function pine(x,y,k){return '<g transform="translate('+x+','+y+') scale('+k+')"><path d="M0 -52 L15 -24 H7 L20 2 H-20 L-7 -24 H-15z" fill="#1f3a40"/><path d="M0 -52 L8 -36 H-8z" fill="#eef3fa" opacity=".9"/><rect x="-2.5" y="2" width="5" height="9" fill="#3b2a20"/></g>'}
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
'<rect y="180" width="400" height="120" fill="#04122b"/><g clip-path="url(#en3)">'+vlines()+'<g class="scGr">'+hlines()+'</g></g>'+embers(14)+'</svg>'},
night:function(){return SV+'<defs><linearGradient id="ni1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050818"/><stop offset=".65" stop-color="#14204a"/><stop offset="1" stop-color="#2a3a72"/></linearGradient><radialGradient id="ni2"><stop offset="0" stop-color="#e8f7ff" stop-opacity=".6"/><stop offset="1" stop-color="#e8f7ff" stop-opacity="0"/></radialGradient></defs>'+
'<rect width="400" height="300" fill="url(#ni1)"/>'+stars(46,170)+
'<circle class="scGlow" cx="300" cy="80" r="70" fill="url(#ni2)"/><circle cx="300" cy="80" r="26" fill="#e8f7ff"/><circle cx="292" cy="74" r="5" fill="#d8ecff" opacity=".7"/><circle cx="310" cy="88" r="3.5" fill="#d8ecff" opacity=".6"/>'+
'<g class="scSh" style="animation-duration:7s;animation-delay:-2s"><line x1="0" y1="0" x2="34" y2="-15" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>'+
'<g transform="translate(0,50)"><g class="scSh" style="animation-duration:11s;animation-delay:-7s"><line x1="0" y1="0" x2="30" y2="-13" stroke="#cfe3ff" stroke-width="1.4" stroke-linecap="round"/></g></g>'+
'<path d="M0 232 L60 176 L120 218 L190 150 L260 214 L330 172 L400 222 V300 H0z" fill="#0a1030"/>'+
'<rect y="236" width="400" height="64" fill="#0b1438"/>'+
'<g class="scRef"><rect x="278" y="244" width="44" height="3" rx="1.5" fill="#e8f7ff" opacity=".55"/><rect x="286" y="254" width="28" height="3" rx="1.5" fill="#e8f7ff" opacity=".4"/><rect x="292" y="264" width="16" height="3" rx="1.5" fill="#e8f7ff" opacity=".3"/></g>'+
'<g class="scWv" style="animation-duration:8s"><path d="'+wave(262,5)+'" fill="#081030" opacity=".7"/></g>'+
'<g class="scWv" style="animation-duration:5s"><path d="'+wave(282,6)+'" fill="#050a22"/></g></svg>'},
snow:function(){return SV+'<defs><linearGradient id="sn1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a5e"/><stop offset=".65" stop-color="#8d9fc4"/><stop offset="1" stop-color="#e6d9d0"/></linearGradient></defs>'+
'<rect width="400" height="300" fill="url(#sn1)"/>'+stars(18,110)+
'<circle class="scGlow" cx="80" cy="64" r="34" fill="#e8f7ff" opacity=".25"/><circle cx="80" cy="64" r="17" fill="#e8f7ff" opacity=".9"/>'+
'<path d="M0 200 Q100 165 200 198 T400 185 V300 H0z" fill="#cfd9ec"/>'+pine(40,205,1.1)+pine(78,210,.8)+pine(350,200,1)+pine(318,206,.75)+
'<path d="M0 248 Q120 214 260 244 T400 234 V300 H0z" fill="#f2f6fc"/>'+
'<rect x="225" y="222" width="50" height="32" fill="#5a3b28"/><rect x="266" y="198" width="7" height="18" fill="#3b2a20"/>'+
'<path d="M216 224 L250 198 L284 224z" fill="#2f2420"/><path d="M221 223 L250 202 L279 223 Q250 215 221 223z" fill="#fff"/>'+
'<rect class="scWin" x="237" y="232" width="13" height="13" fill="#ffcf6b"/><rect x="236" y="231" width="15" height="15" fill="none" stroke="#2f2420" stroke-width="1.5"/>'+
'<circle class="scSm" cx="269" cy="196" r="5" fill="#e9edf5" style="animation-delay:0s"/><circle class="scSm" cx="269" cy="196" r="5" fill="#e9edf5" style="animation-delay:-1.5s"/><circle class="scSm" cx="269" cy="196" r="5" fill="#e9edf5" style="animation-delay:-3s"/>'+
snow(38)+'</svg>'},
sakura:function(){return SV+'<defs><linearGradient id="sk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc9e0"/><stop offset=".7" stop-color="#ffe6d0"/><stop offset="1" stop-color="#fff5dd"/></linearGradient></defs>'+
'<rect width="400" height="300" fill="url(#sk1)"/>'+
'<circle class="scGlow" cx="80" cy="84" r="52" fill="#fff" opacity=".35"/><circle cx="80" cy="84" r="30" fill="#fff8ea"/>'+
'<g class="scCl1"><ellipse cx="180" cy="70" rx="46" ry="11" fill="#fff" opacity=".8"/><ellipse cx="210" cy="62" rx="30" ry="9" fill="#fff" opacity=".8"/></g>'+
'<path d="M0 210 Q100 170 210 205 T400 195 V300 H0z" fill="#b6dfa6"/><path d="M0 250 Q130 212 250 246 T400 236 V300 H0z" fill="#8fcb86"/>'+
'<g class="scSw"><path d="M410 28 Q335 38 285 80 T185 104" fill="none" stroke="#5b3a2e" stroke-width="7" stroke-linecap="round"/><path d="M300 62 Q292 34 272 20" fill="none" stroke="#5b3a2e" stroke-width="4" stroke-linecap="round"/>'+
'<g fill="#ffb3d1"><circle cx="372" cy="34" r="15"/><circle cx="338" cy="46" r="17"/><circle cx="304" cy="66" r="16"/><circle cx="270" cy="90" r="17"/><circle cx="238" cy="100" r="15"/><circle cx="206" cy="104" r="14"/><circle cx="276" cy="22" r="13"/></g>'+
'<g fill="#ff8fba" opacity=".85"><circle cx="360" cy="42" r="9"/><circle cx="322" cy="56" r="10"/><circle cx="286" cy="80" r="9"/><circle cx="252" cy="96" r="9"/><circle cx="292" cy="30" r="8"/></g>'+
'<g fill="#ffe0ee" opacity=".9"><circle cx="384" cy="26" r="8"/><circle cx="346" cy="38" r="8"/><circle cx="262" cy="104" r="8"/><circle cx="222" cy="108" r="7"/></g></g>'+
petals(20)+'</svg>'},
space:function(){return SV+'<defs><linearGradient id="sp1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04020c"/><stop offset="1" stop-color="#190a38"/></linearGradient><radialGradient id="sp2" cx=".35" cy=".3"><stop offset="0" stop-color="#ffd59a"/><stop offset=".6" stop-color="#d9772f"/><stop offset="1" stop-color="#7a2f12"/></radialGradient><filter id="sp9"><feGaussianBlur stdDeviation="18"/></filter></defs>'+
'<rect width="400" height="300" fill="url(#sp1)"/>'+
'<g filter="url(#sp9)"><ellipse cx="290" cy="90" rx="110" ry="50" fill="#7a3cff" opacity=".4"/><ellipse cx="320" cy="220" rx="90" ry="40" fill="#ff4fa3" opacity=".3"/><ellipse cx="90" cy="250" rx="90" ry="34" fill="#2f7bff" opacity=".3"/></g>'+
stars(70,300)+
'<g class="scSh" style="animation-duration:9s;animation-delay:-4s"><line x1="0" y1="0" x2="36" y2="-16" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>'+
'<g class="scFl"><circle cx="130" cy="170" r="46" fill="url(#sp2)"/><ellipse cx="130" cy="170" rx="80" ry="17" transform="rotate(-20 130 170)" fill="none" stroke="#f6d9a8" stroke-width="5" opacity=".65"/>'+
'<g class="scOrb" style="transform-origin:130px 170px"><circle cx="218" cy="170" r="7" fill="#cfd6ff"/></g></g>'+
'<circle cx="330" cy="70" r="14" fill="#aab6ff" opacity=".9"/><circle cx="325" cy="66" r="4" fill="#8794e8" opacity=".7"/></svg>'}
};
/* ---------- افکت‌های بوم (Canvas) ---------- */
var cv=null,c=null,W=0,H=0,t=0,pl=false,X={},PI=Math.PI,P2=PI*2;
function M(){return Math.min(W,H)}
function rnd(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function hsl(h,s,l,a){return 'hsla('+(((h%360)+360)%360).toFixed(0)+','+s+'%,'+l+'%,'+(a==null?1:a)+')'}
function bass(){return .72+.28*Math.sin(t*6.2)}
function sp(i,k){k=k||1;var v=(Math.sin(t*2.1*k+i*.55)+.6*Math.sin(t*3.7*k+i*1.31)+.4*Math.sin(t*5.3*k+i*.21))/2;v=(.5+.5*v)*bass();return pl?v:.04+v*.1}
function bg(a,b){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)}
function fade(a,col){c.fillStyle=(col||'rgba(6,5,14,')+a+')';c.fillRect(0,0,W,H)}
function rg(x,y,r,c0,c1){var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c0);g.addColorStop(1,c1);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function heart(x,y,s){c.beginPath();c.moveTo(x,y+s*.35);c.bezierCurveTo(x-s,y-s*.3,x-s*.5,y-s*1.1,x,y-s*.5);c.bezierCurveTo(x+s*.5,y-s*1.1,x+s,y-s*.3,x,y+s*.35);c.fill()}
function hexp(cx,cy,r,rot){c.beginPath();for(var k=0;k<6;k++){var a=rot+k*PI/3,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(k)c.lineTo(x,y);else c.moveTo(x,y)}c.closePath()}
function tri(cx,cy,r,rot){c.beginPath();for(var k=0;k<3;k++){var a=rot+k*P2/3-PI/2,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(k)c.lineTo(x,y);else c.moveTo(x,y)}c.closePath()}
function drops(n,a,len){c.strokeStyle='rgba(190,215,255,'+a+')';c.lineWidth=1;c.beginPath();for(var i=0;i<n;i++){var d=.8+rnd(i)*.8,u=((t*d*.9+rnd(i+3))%1),x=rnd(i+1)*W*1.2-W*.1+u*40,y=u*H*1.1-20;c.moveTo(x,y);c.lineTo(x-4,y-len)}c.stroke()}
function starsC(n,sp2){for(var i=0;i<n;i++){c.fillStyle='rgba(255,255,255,'+(.2+.6*Math.abs(Math.sin(t*(sp2||.8)+i)))+')';c.fillRect(rnd(i)*W,rnd(i+9)*H,1.5,1.5)}}
var FN={
/* میله‌ها */
b1:function(){bg('#0b0b14','#1b1228');var n=48,w=W/n,y0=H*.76;for(var i=0;i<n;i++){var v=sp(i),h=v*H*.42;c.fillStyle=hsl(42,90,38+v*30);c.fillRect(i*w+w*.14,y0-h,w*.72,h);c.fillStyle='rgba(255,255,255,.06)';c.fillRect(i*w+w*.14,y0+4,w*.72,h*.35)}},
b2:function(){bg('#07101c','#0d2036');var n=40,w=W/n,y0=H*.58;for(var i=0;i<n;i++){var h=sp(i,1.1)*H*.2;c.fillStyle=hsl(190+i*3,85,55);c.fillRect(i*w+w*.15,y0-h,w*.7,h*2)}},
b3:function(){bg('#0a0612','#150a24');var n=28,w=W/n,y0=H*.76;c.lineCap='round';c.lineWidth=w*.5;c.shadowBlur=14;for(var i=0;i<n;i++){var h=Math.max(1,sp(i)*H*.4),col=hsl(300-i*7,95,60);c.strokeStyle=col;c.shadowColor=col;c.beginPath();c.moveTo(i*w+w/2,y0);c.lineTo(i*w+w/2,y0-h);c.stroke()}c.shadowBlur=0},
b4:function(){bg('#120a06','#2a1408');var n=30,w=W/2/n,y0=H*.76;for(var i=0;i<n;i++){var v=sp(i)*(1-i/n*.55),h=v*H*.42;c.fillStyle=hsl(20+i*1.5,95,50+v*15);c.fillRect(W/2+i*w+1,y0-h,w-2,h);c.fillRect(W/2-(i+1)*w+1,y0-h,w-2,h)}},
b5:function(){bg('#06100c','#0a1c14');var n=26,rows=14,gw=W/n,rh=Math.min(H*.032,16),y0=H*.76;for(var i=0;i<n;i++){var l=Math.round(sp(i)*rows);for(var r=0;r<rows;r++){c.fillStyle=r<l?hsl(140-r*7,85,50+r):'rgba(255,255,255,.05)';c.beginPath();c.arc(i*gw+gw/2,y0-r*rh*1.6,Math.min(gw*.3,rh*.6),0,P2);c.fill()}}},
b6:function(){bg('#0c0c14','#16162a');var n=36,w=W/n,y0=H*.76,pk=X.pk||(X.pk=[]);for(var i=0;i<n;i++){var h=sp(i)*H*.4;if(!(pk[i]>h))pk[i]=h;else pk[i]-=H*.0025;c.fillStyle=hsl(210+i*2,80,55);c.fillRect(i*w+w*.15,y0-h,w*.7,h);c.fillStyle='#9bd9ff';c.fillRect(i*w+w*.15,y0-pk[i]-5,w*.7,3)}},
/* موج‌ها */
w1:function(){bg('#0a1020','#16254a');for(var k=0;k<5;k++){c.fillStyle=hsl(200+k*25,80,50,.28);c.beginPath();c.moveTo(0,H);for(var x=0;x<=W;x+=8){c.lineTo(x,H*.55+k*H*.05+Math.sin(x/W*(4+k)+t*(1+k*.3))*(14+sp(k*3)*H*.12))}c.lineTo(W,H);c.closePath();c.fill()}},
w2:function(){fade(.18);var a=H*.05+sp(2)*H*.22;c.lineWidth=3;c.strokeStyle='#5dffb0';c.shadowColor='#2dff9a';c.shadowBlur=16;c.beginPath();for(var x=0;x<=W;x+=4){var u=x/W,y=H*.58+Math.sin(u*14+t*5)*a*.5*Math.sin(u*PI)+Math.sin(u*31-t*9)*a*.25*Math.sin(u*PI);if(x)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();c.shadowBlur=0},
w3:function(){bg('#150a24','#2a0f3a');c.lineCap='round';for(var k=0;k<4;k++){c.lineWidth=10+k*5;c.strokeStyle=hsl(310-k*35,90,62,.5);c.beginPath();for(var x=-10;x<=W+10;x+=8){var u=x/W,y=H*.58+Math.sin(u*5+t*(1.2+k*.25)+k)*(H*.06+sp(k*4)*H*.12);if(x<0)c.moveTo(x,y);else c.lineTo(x,y)}c.stroke()}},
w4:function(){bg('#02060f','#0c2a4a');rg(W*.75,H*.2,H*.25,'rgba(220,244,255,.5)','rgba(220,244,255,0)');c.fillStyle='#e8f7ff';c.beginPath();c.arc(W*.75,H*.2,H*.045,0,P2);c.fill();for(var k=0;k<6;k++){c.fillStyle=hsl(205,60,10+k*5,.9);c.beginPath();c.moveTo(0,H);for(var x=0;x<=W;x+=10){c.lineTo(x,H*.5+k*H*.08+Math.sin(x/(60+k*18)+t*(1+k*.4)*(k%2?-1:1))*(5+k*2.5))}c.lineTo(W,H);c.fill()}},
w5:function(){bg('#08101a','#0c1c2c');var n=44,cy=H*.55,A=H*.12+sp(1)*H*.1;for(var i=0;i<n;i++){var x=(i+.5)*W/n,ph=x/W*9+t*2,y1=cy+Math.sin(ph)*A,y2=cy-Math.sin(ph)*A,z=Math.cos(ph);c.strokeStyle='rgba(155,217,255,.22)';c.lineWidth=2;c.beginPath();c.moveTo(x,y1);c.lineTo(x,y2);c.stroke();c.fillStyle=hsl(45,90,60,.5+.5*z);c.beginPath();c.arc(x,y1,5+z*2.5,0,P2);c.fill();c.fillStyle=hsl(190,90,60,.5-.5*z);c.beginPath();c.arc(x,y2,5-z*2.5,0,P2);c.fill()}},
w6:function(){bg('#0a0a18','#14102a');var cols=34,rows=12;for(var r=0;r<rows;r++){for(var i=0;i<cols;i++){var x=(i+.5)*W/cols,d=Math.sin(i*.4+t*2.2+r*.5)*(8+sp(i)*H*.07);c.fillStyle=hsl(260+r*8+i*2,85,62,.35+r/rows*.6);c.beginPath();c.arc(x,H*.38+r*H*.04+d,1.5+r*.35,0,P2);c.fill()}}},
/* دایره‌ها */
c1:function(){bg('#0a0612','#1a0d2e');var cx=W/2,cy=H*.55,r0=M()*.2,n=72;c.lineWidth=Math.max(2,M()*.008);c.lineCap='round';for(var i=0;i<n;i++){var a=i/n*P2+t*.2,l=sp(Math.min(i,n-i))*M()*.22;c.strokeStyle=hsl(i/n*360+t*20,90,60);c.beginPath();c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);c.lineTo(cx+Math.cos(a)*(r0+l),cy+Math.sin(a)*(r0+l));c.stroke()}},
c2:function(){bg('#050a14','#0a1a30');var cx=W/2,cy=H*.55,R=Math.max(W,H)*.6;for(var i=0;i<7;i++){var u=((t*.18+i/7)%1);c.strokeStyle=hsl(190+i*20,90,60,(1-u)*.8);c.lineWidth=2+(1-u)*5*bass();c.beginPath();c.arc(cx,cy,u*R,0,P2);c.stroke()}},
c3:function(){fade(.12);var cx=W/2,cy=H*.55;for(var k=1;k<=4;k++){var r=M()*.09*k+sp(k)*10;c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=1;c.beginPath();c.arc(cx,cy,r,0,P2);c.stroke();for(var j=0;j<k+1;j++){var a=t*(1.4/k)*(k%2?1:-1)+j*P2/(k+1);c.fillStyle=hsl(40+k*55,90,62);c.beginPath();c.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,4+sp(j+k)*5,0,P2);c.fill()}}c.fillStyle='#9bd9ff';c.beginPath();c.arc(cx,cy,8+sp(0)*8,0,P2);c.fill()},
c4:function(){bg('#0a0614','#1a0a24');var cx=W/2,cy=H*.55,n=140;for(var i=0;i<n;i++){var a=i*.35+t*.8,r=i/n*M()*.42;c.fillStyle=hsl(i*2.6+t*30,90,62,.9);c.beginPath();c.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,1.5+sp(i%30)*5*(i/n+.3),0,P2);c.fill()}},
c5:function(){bg('#120a06','#24120a');var cx=W/2,cy=H*.55;for(var i=1;i<=12;i++){c.strokeStyle=hsl(35+i*3,90,40+i*3,.9-i*.05);c.lineWidth=2.5;c.beginPath();c.arc(cx,cy,i*M()*.035+sp(i)*M()*.05,0,P2);c.stroke()}},
c6:function(){bg('#02100a','#041a10');var cx=W/2,cy=H*.55,R=M()*.42;c.strokeStyle='rgba(60,255,150,.25)';c.lineWidth=1;for(var i=1;i<=4;i++){c.beginPath();c.arc(cx,cy,R*i/4,0,P2);c.stroke()}c.beginPath();c.moveTo(cx-R,cy);c.lineTo(cx+R,cy);c.moveTo(cx,cy-R);c.lineTo(cx,cy+R);c.stroke();var a=t*1.6;for(var k=0;k<30;k++){c.strokeStyle='rgba(60,255,150,'+(.5*(1-k/30))+')';c.lineWidth=3;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a-k*.03)*R,cy+Math.sin(a-k*.03)*R);c.stroke()}for(var b=0;b<7;b++){var ba=rnd(b)*P2,br=(.25+rnd(b+9)*.7)*R,d=((a-ba)%P2+P2)%P2;c.fillStyle='rgba(120,255,180,'+Math.max(0,1-d/2.5)+')';c.beginPath();c.arc(cx+Math.cos(ba)*br,cy+Math.sin(ba)*br,5,0,P2);c.fill()}},
/* ذرات */
p1:function(){bg('#02080a','#06140f');for(var i=0;i<44;i++){var x=(rnd(i)+Math.sin(t*.2+i)*.06)*W,y=(rnd(i+50)*.8+.1+Math.cos(t*.25+i*2)*.05)*H,a=.3+.7*Math.pow(Math.abs(Math.sin(t*.9+i*1.7)),2);rg(x,y,18,'rgba(220,255,120,'+(a*.9)+')','rgba(220,255,120,0)')}},
p2:function(){bg('#04182c','#0a4a6a');for(var i=0;i<30;i++){var u=((t*(.03+rnd(i)*.06)+rnd(i+7))%1),r=6+rnd(i+3)*22,x=rnd(i+1)*W+Math.sin(t+i)*14,y=H+r-u*(H+r*2);c.strokeStyle='rgba(200,240,255,.55)';c.lineWidth=1.5;c.beginPath();c.arc(x,y,r,0,P2);c.stroke();c.fillStyle='rgba(200,240,255,.08)';c.fill();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(x-r*.35,y-r*.35,r*.18,0,P2);c.fill()}},
p3:function(){bg('#1a1030','#2a1850');for(var i=0;i<70;i++){var u=((t*(.06+rnd(i)*.08)+rnd(i+5))%1),x=rnd(i+1)*W+Math.sin(t*1.5+i)*20,y=-20+u*(H+40);c.save();c.translate(x,y);c.rotate(t*(1+rnd(i+2)*3)+i);c.fillStyle=hsl(rnd(i+3)*360,90,60);c.fillRect(-5,-3,10,6);c.restore()}},
p4:function(){bg('#07060f','#120c24');for(var i=0;i<90;i++){var u=((t*(.01+rnd(i)*.02)+rnd(i+3))%1),x=rnd(i+1)*W+Math.sin(t*.3+i)*20,y=H-u*H,a=.2+.8*Math.abs(Math.sin(t*(1+rnd(i+4)*2)+i));c.fillStyle='rgba(155,217,255,'+a+')';c.beginPath();c.arc(x,y,1+rnd(i+2)*2.2,0,P2);c.fill()}},
p5:function(){bg('#2a0a1c','#4a1230');for(var i=0;i<26;i++){var u=((t*(.04+rnd(i)*.05)+rnd(i+5))%1),x=rnd(i+1)*W+Math.sin(t*1.2+i)*16,y=H+30-u*(H+60),s=8+rnd(i+2)*18;c.fillStyle=hsl(340+rnd(i+3)*30,85,62,1-u*.7);heart(x,y,s)}},
p6:function(){bg('#06101c','#0c2236');var n=90,x0=W/2,y0=H*.82,TT=1.8;for(var i=0;i<n;i++){var u=((t/TT+i/n)%1)*TT,vx=(rnd(i)-.5)*W*.35,vy=H*(.55+rnd(i+4)*.35)*(.8+sp(i%20)*.4),x=x0+vx*u,y=y0-vy*u+H*.62*u*u;c.fillStyle=hsl(195+rnd(i+2)*30,85,70,.85);c.beginPath();c.arc(x,y,2+rnd(i+3)*2,0,P2);c.fill()}},
/* نئون */
n1:function(){bg('#04122b','#3a0a5c');var hz=H*.52;rg(W/2,hz,M()*.3,'rgba(255,90,170,.5)','rgba(255,90,170,0)');var g=c.createLinearGradient(0,hz-M()*.2,0,hz);g.addColorStop(0,'#ffe066');g.addColorStop(1,'#ff2e88');c.fillStyle=g;c.beginPath();c.arc(W/2,hz,M()*.2,PI,0);c.fill();c.fillStyle='#04122b';c.fillRect(0,hz,W,H-hz);c.strokeStyle='#ff2ea6';c.lineWidth=1.2;c.shadowColor='#ff2ea6';c.shadowBlur=6;for(var i=0;i<12;i++){var u=(i+(t*.6)%1)/12,y=hz+u*u*(H-hz);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}for(var x=-10;x<=10;x++){c.beginPath();c.moveTo(W/2+x*8,hz);c.lineTo(W/2+x*W*.14,H);c.stroke()}c.shadowBlur=0},
n2:function(){bg('#04040c','#0a0820');var cx=W/2,cy=H*.55,R=Math.max(W,H);c.lineWidth=2.5;c.shadowBlur=10;for(var i=0;i<14;i++){var u=((i/14+t*.15)%1),s=u*u*R*.9+4,col=hsl(280+u*120+t*20,95,60,Math.min(1,u*2));c.strokeStyle=col;c.shadowColor=col;c.save();c.translate(cx,cy);c.rotate(t*.3+u*1.2);c.strokeRect(-s/2,-s/2,s,s);c.restore()}c.shadowBlur=0},
n3:function(){bg('#05030c','#0c0620');c.globalCompositeOperation='lighter';c.lineWidth=3;for(var i=0;i<9;i++){var a=-PI/2+Math.sin(t*(.6+i*.17)+i)*1.1,L=Math.max(W,H)*1.2;c.strokeStyle=hsl(i*40+t*30,100,55,.55+sp(i)*.4);c.beginPath();c.moveTo(W/2,H*.95);c.lineTo(W/2+Math.cos(a)*L,H*.95+Math.sin(a)*L);c.stroke()}c.globalCompositeOperation='source-over'},
n4:function(){fade(.2,'rgba(0,10,4,');c.font='14px monospace';var cols=Math.floor(W/18);for(var i=0;i<cols;i++){var hy=((t*(.5+rnd(i)*1.2)*.2+rnd(i+3))%1)*(H*1.3);for(var j=0;j<10;j++){var y=hy-j*16;if(y<0||y>H)continue;var ch=String.fromCharCode(0x30A0+Math.floor(rnd(i*50+j+Math.floor(t*3))*60));c.fillStyle=j?'rgba(0,255,120,'+((1-j/10)*.8)+')':'#d8ffe6';c.fillText(ch,i*18,y)}}},
n5:function(){bg('#050a14','#0a1630');var cx=W/2,cy=H*.55;c.lineWidth=2.5;c.shadowBlur=12;for(var i=1;i<=9;i++){var col=hsl(170+i*14,95,60);c.strokeStyle=col;c.shadowColor=col;hexp(cx,cy,i*M()*.05+sp(i)*12,t*.3*(i%2?1:-1));c.stroke()}c.shadowBlur=0},
n6:function(){bg('#050508','#0a0a12');var rows=16,top=H*.3,gap=H*.035;c.lineWidth=1.6;for(var r=0;r<rows;r++){var y0=top+r*gap;c.beginPath();for(var x=0;x<=W;x+=6){var u=x/W,e=Math.exp(-Math.pow((u-.5)*4,2)),y=y0-e*(sp(((x/6)%40)|0,.6+r*.02)*H*.14);if(x)c.lineTo(x,y);else c.moveTo(x,y)}c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fillStyle='#07070c';c.fill();c.strokeStyle=hsl(280+r*6,90,70,.9);c.stroke()}},
/* فضا */
s1:function(){fade(.35,'rgba(2,2,10,');var cx=W/2,cy=H*.5,R=Math.max(W,H);for(var i=0;i<160;i++){var a=rnd(i)*P2,u=((t*.25*(.5+rnd(i+9))+rnd(i+3))%1),r0=u*u*R,v=Math.max(0,u-.05),r1=v*v*R;c.strokeStyle='rgba(255,255,255,'+Math.min(1,u*1.6)+')';c.lineWidth=.5+u*2;c.beginPath();c.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);c.lineTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);c.stroke()}},
s2:function(){bg('#03020a','#0a0618');var cx=W/2,cy=H*.55;rg(cx,cy,M()*.3,'rgba(160,220,255,.45)','rgba(160,220,255,0)');for(var i=0;i<260;i++){var arm=i%3,k=Math.floor(i/3)/87,a=arm*P2/3+k*5+t*.15*(1.2-k),r=k*M()*.45+rnd(i)*10;c.fillStyle=hsl(210+k*120,80,70,.4+rnd(i+2)*.5);c.beginPath();c.arc(cx+Math.cos(a)*r*1.3,cy+Math.sin(a)*r*.62,1+rnd(i+1)*2,0,P2);c.fill()}},
s3:function(){bg('#020812','#06182a');starsC(40,1);for(var k=0;k<4;k++){var g=c.createLinearGradient(0,H*.1,0,H*.65),h=k%2?280:150;g.addColorStop(0,hsl(h,90,60,0));g.addColorStop(.5,hsl(h,90,60,.35));g.addColorStop(1,hsl(h,90,60,0));c.fillStyle=g;c.beginPath();c.moveTo(0,H*.65);for(var x=0;x<=W;x+=10){c.lineTo(x,H*.3+Math.sin(x/W*(3+k)+t*(.5+k*.2))*H*.08+k*H*.04-sp(k)*H*.06)}c.lineTo(W,H*.65);c.fill()}c.fillStyle='#02060c';c.fillRect(0,H*.82,W,H*.18)},
s4:function(){bg('#02030c','#0a1030');starsC(60,.8);for(var m=0;m<6;m++){var u=((t*.22+m/6)%1),x=W*(1.1-u*1.4)+rnd(m)*W*.3,y=-40+u*H*1.1*(.6+rnd(m+3)*.5),g=c.createLinearGradient(x,y,x+110,y-60);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');c.strokeStyle=g;c.lineWidth=2.2;c.beginPath();c.moveTo(x,y);c.lineTo(x+110,y-60);c.stroke()}},
s5:function(){bg('#04020c','#0a0618');var cs=[[280,.3,.35],[200,.7,.55],[330,.5,.8],[160,.2,.7]];for(var i=0;i<4;i++){var x=W*(cs[i][1]+Math.sin(t*.12+i)*.12),y=H*(cs[i][2]*.8+Math.cos(t*.1+i*2)*.1);rg(x,y,M()*.55,hsl(cs[i][0],85,50,.38+sp(i)*.12),hsl(cs[i][0],85,50,0))}starsC(70,.9)},
s6:function(){bg('#02020a','#08081c');var cx=W/2,cy=H*.55;rg(cx,cy,M()*.12,'rgba(255,210,100,.9)','rgba(255,150,40,0)');c.fillStyle='#ffd166';c.beginPath();c.arc(cx,cy,M()*.04,0,P2);c.fill();for(var i=1;i<=6;i++){var rx=i*M()*.075+M()*.05,ry=rx*.42,a=t*(1.1/Math.sqrt(i))+i*1.7;c.strokeStyle='rgba(255,255,255,.1)';c.lineWidth=1;c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,P2);c.stroke();c.fillStyle=hsl(i*55,70,62);c.beginPath();c.arc(cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,3+i*.8,0,P2);c.fill()}},
/* طبیعت */
f1:function(){bg('#0a0302','#2a0c04');c.globalCompositeOperation='lighter';for(var i=0;i<46;i++){var u=((t*(.5+rnd(i)*.5)+rnd(i+3))%1),x=W/2+(rnd(i+1)-.5)*W*.32*(1-u*.7)+Math.sin(t*3+i)*10*u,y=H*.86-u*H*.5*(.8+sp(i%12)*.4),r=(1-u)*M()*.09+6;rg(x,y,r*1.6,hsl(40-u*40,100,55,.5*(1-u)),hsl(10,100,40,0))}for(var j=0;j<30;j++){var v=((t*.3+rnd(j+30))%1),sx=W/2+(rnd(j+31)-.5)*W*.4+Math.sin(t*2+j)*20*v,sy=H*.8-v*H*.7;c.fillStyle='rgba(255,'+((160+rnd(j)*80)|0)+',60,'+(1-v)+')';c.fillRect(sx,sy,2,2)}c.globalCompositeOperation='source-over'},
f2:function(){bg('#0a1220','#1a2840');drops(110,.4,18);for(var k=0;k<8;k++){var w_=((t*.7+k/8)%1);c.strokeStyle='rgba(190,215,255,'+(.5*(1-w_))+')';c.lineWidth=1;c.beginPath();c.ellipse(rnd(k+40)*W,H*.9+rnd(k+50)*H*.08,w_*26,w_*8,0,0,P2);c.stroke()}},
f3:function(){bg('#070b16','#141c30');for(var k=0;k<5;k++)rg(W*(k/4)+Math.sin(t*.1+k)*30,H*.08,M()*.35,'rgba(20,26,40,.8)','rgba(20,26,40,0)');drops(160,.35,22);var cyc=Math.floor(t/5),ph=t-cyc*5;if(ph<.3){c.fillStyle='rgba(200,220,255,'+(Math.sin(ph*50)>-.3?.35:.1)+')';c.fillRect(0,0,W,H);var x=W*(.2+rnd(cyc)*.6);c.strokeStyle='rgba(235,245,255,.95)';c.lineWidth=3;c.shadowColor='#99ccff';c.shadowBlur=14;c.beginPath();c.moveTo(x,0);for(var k2=1;k2<9;k2++){x+=(rnd(cyc*9+k2)-.5)*50;c.lineTo(x,k2*H*.09)}c.stroke();c.shadowBlur=0}},
f4:function(){bg('#3a1a0a','#c4741f');for(var i=0;i<34;i++){var u=((t*(.05+rnd(i)*.05)+rnd(i+5))%1),x=rnd(i+1)*W+Math.sin(t*1.1+i)*40,y=-20+u*(H+40);c.save();c.translate(x,y);c.rotate(Math.sin(t+i)*1.2+i);c.fillStyle=hsl(10+rnd(i+2)*40,80,35+rnd(i+3)*20);c.beginPath();c.ellipse(0,0,12,6,0,0,P2);c.fill();c.strokeStyle='rgba(4,20,45,.5)';c.lineWidth=1;c.beginPath();c.moveTo(-12,0);c.lineTo(12,0);c.stroke();c.restore()}},
f5:function(){bg('#2a1a50','#ff9a52');var sy=H*.5+Math.sin(t*.12)*H*.03;rg(W/2,sy,M()*.4,'rgba(160,220,255,.6)','rgba(160,220,255,0)');c.fillStyle='#ffe3a0';c.beginPath();c.arc(W/2,sy,M()*.09,0,P2);c.fill();for(var k=0;k<3;k++){c.fillStyle=hsl(280-k*10,40,16-k*4);c.beginPath();c.moveTo(0,H);for(var x=0;x<=W;x+=12){c.lineTo(x,H*(.66+k*.07)-Math.sin(x/W*(3+k)+k*2+t*.05*(k+1))*H*.05-Math.sin(x/W*9+k)*H*.015)}c.lineTo(W,H);c.fill()}},
f6:function(){bg('#0a1220','#1a2c40');for(var i=0;i<9;i++){var x=((rnd(i)+t*.01*(1+rnd(i+2)))%1.4-.2)*W,y=H*(.35+rnd(i+4)*.5);rg(x,y,M()*(.3+rnd(i+6)*.3),'rgba(190,210,230,.16)','rgba(190,210,230,0)')}c.fillStyle='#050a12';for(var j=0;j<14;j++){var px=j*W/13,ph=H*(.12+rnd(j)*.1);c.beginPath();c.moveTo(px-ph*.25,H);c.lineTo(px,H-ph);c.lineTo(px+ph*.25,H);c.fill()}},
/* هندسی */
g1:function(){bg('#0a0a14','#14102a');var cx=W/2,cy=H*.55;c.lineWidth=2;for(var i=1;i<=16;i++){var s=i*M()*.045+sp(i)*10;c.save();c.translate(cx,cy);c.rotate(t*.15*(i%2?1:-1)+i*.12);c.strokeStyle=hsl(i*22+t*15,85,60,.8);c.strokeRect(-s/2,-s/2,s,s);c.restore()}},
g2:function(){bg('#140a10','#2a1220');var cx=W/2,cy=H*.55;c.lineWidth=2;for(var i=1;i<=14;i++){c.strokeStyle=hsl(10+i*10,90,60,.85);tri(cx,cy,i*M()*.035+sp(i)*8,t*.3*(i%2?1:-1)+i*.2);c.stroke()}},
g3:function(){bg('#07101a','#0c1c2e');var r=Math.max(24,M()*.06),h=r*1.732,cx=W/2,cy=H*.55;for(var i=0;i*r*1.5<W+r;i++){for(var j=0;j*h<H+h;j++){var x=i*r*1.5,y=j*h+(i%2?h/2:0),d=Math.hypot(x-cx,y-cy),a=.5+.5*Math.sin(d/70-t*2.4);c.fillStyle=hsl(190+d/6,85,50,.06+a*.5*(.5+sp(i%20)*.8));hexp(x,y,r*.92,0);c.fill()}}},
g4:function(){fade(.1);var cx=W/2,cy=H*.55,A=M()*.38,col=hsl(t*40,95,62);c.lineWidth=2.5;c.shadowBlur=10;c.strokeStyle=col;c.shadowColor=col;c.beginPath();for(var i=0;i<=240;i++){var u=i/240*P2,x=cx+Math.sin(3*u+t*.7)*A*(.8+sp(2)*.4)*1.4,y=cy+Math.sin(2*u)*A;if(i)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();c.shadowBlur=0},
g5:function(){bg('#0a0614','#16082a');var cx=W/2,cy=H*.55,n=12,R=M()*.42;for(var k=0;k<n;k++){c.save();c.translate(cx,cy);c.rotate(k*P2/n+t*.1);c.fillStyle=hsl(k*30+t*25,90,60,.35);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(R*.3,-R*.25*(1+sp(k)),R*.7,-R*.2,R*(.6+sp(k+3)*.4),0);c.bezierCurveTo(R*.7,R*.2,R*.3,R*.25*(1+sp(k)),0,0);c.fill();c.restore()}},
g6:function(){var s=Math.max(16,M()/28),nx=Math.ceil(W/s),ny=Math.ceil(H/s),b=sp(0)*10;for(var i=0;i<nx;i++)for(var j=0;j<ny;j++){var v=Math.sin(i*.35+t*1.3)+Math.sin(j*.3-t)+Math.sin((i+j)*.2+t*.7)+Math.sin(Math.hypot(i-nx/2,j-ny/2)*.35-t*1.6);c.fillStyle=hsl(240+v*45+t*10,80,35+v*8+b);c.fillRect(i*s,j*s,s+1,s+1)}}
};
/* ---------- رابط و حلقهٔ نمایش ---------- */
var css=document.createElement('style');
css.textContent=
'#senMus{position:absolute;inset:0;z-index:20;display:none;overflow:hidden;border-radius:inherit;direction:ltr;background:#0b0b14}'+
'#stageWrap.mplay #senMus,#senMus.on{display:block}'+
'#senMus .sm-bg{position:absolute;inset:0}#senMus .sm-svg{position:absolute;inset:0}#senMus .sm-bg svg{position:absolute;inset:0;width:100%;height:100%}'+
'#senMus .sm-cv{position:absolute;inset:0;width:100%;height:100%;display:none}'+
'#senMus .sm-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.08),rgba(0,0,0,.6));pointer-events:none}'+
'#senMus .sm-card{position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);width:min(86%,460px);padding:20px 20px 16px;border-radius:28px;background:rgba(10,8,18,.4);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(200,238,255,.3);box-shadow:0 20px 60px rgba(0,0,0,.5);text-align:center;color:#fff}'+
'#senMus .sm-eq{display:flex;gap:4px;align-items:flex-end;justify-content:center;height:54px}'+
'#senMus .sm-eq i{width:5px;height:100%;border-radius:3px;background:linear-gradient(var(--gold2,#9bd9ff),var(--gold,#3b82f6));transform-origin:bottom;transform:scaleY(.18);animation:smEq 1s ease-in-out infinite alternate;animation-play-state:paused}'+
'#senMus.pl .sm-eq i{animation-play-state:running}@keyframes smEq{from{transform:scaleY(.15)}to{transform:scaleY(1)}}'+
'#senMus .sm-t{margin:12px 0 4px;font-size:clamp(18px,3.4vw,26px);font-weight:800;color:#fff;word-break:break-word;unicode-bidi:plaintext}'+
'#senMus .sm-s{margin:0;opacity:.75;font-size:13px;color:#fff}'+
'#senMus .sm-sc{position:absolute;left:0;right:0;bottom:168px;display:flex;justify-content:center;align-items:center;gap:8px;padding:0 10px}'+
'#senMus .sm-sc button{font:inherit;font-size:13px;color:#fff;width:34px;height:34px;padding:0;border-radius:50%;background:rgba(10,8,18,.55);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.22);cursor:pointer;transition:transform .15s}'+
'#senMus .sm-sc button:active{transform:scale(.9)}'+
'#senMus .sm-sel{font:inherit;font-size:13px;font-weight:600;color:#fff;background:rgba(10,8,18,.6);backdrop-filter:blur(10px);border:1px solid rgba(155,217,255,.45);border-radius:20px;padding:7px 14px;max-width:min(70%,300px);cursor:pointer;outline:none}'+
'#senMus .sm-sel option,#senMus .sm-sel optgroup{background:#14101e;color:#fff}'+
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
'.scTw{animation:scTwk ease-in-out infinite alternate}@keyframes scTwk{from{opacity:.15}to{opacity:1}}'+
'.scSh{opacity:0;animation:scShk linear infinite}@keyframes scShk{0%{transform:translate(380px,0);opacity:0}6%{opacity:1}28%{transform:translate(160px,96px);opacity:0}100%{transform:translate(160px,96px);opacity:0}}'+
'.scSn{animation:scSnk linear infinite}@keyframes scSnk{to{transform:translate(24px,320px)}}'+
'.scWin{animation:scWn 3s ease-in-out infinite alternate}@keyframes scWn{from{opacity:.7}to{opacity:1}}'+
'.scSm{transform-box:fill-box;transform-origin:center;animation:scSmk 4.5s ease-out infinite}@keyframes scSmk{0%{transform:translate(0,0) scale(.6);opacity:.7}100%{transform:translate(16px,-48px) scale(1.9);opacity:0}}'+
'.scGlow{transform-box:fill-box;transform-origin:center;animation:scGw 5s ease-in-out infinite alternate}@keyframes scGw{to{transform:scale(1.2);opacity:.6}}'+
'.scRef{transform-box:fill-box;transform-origin:center;animation:scGg 4s ease-in-out infinite alternate}'+
'.scSw{transform-box:fill-box;transform-origin:100% 0;animation:scSwy 6s ease-in-out infinite alternate}@keyframes scSwy{to{transform:rotate(2.5deg)}}'+
'.scOrb{animation:scSp 14s linear infinite}'+
'.scFl{animation:scFlt 9s ease-in-out infinite alternate}@keyframes scFlt{to{transform:translateY(12px)}}';
document.head.appendChild(css);
var el=null,bg_,sv,tt,ss,sel,cur='sad',shown='',rndAt=0,lastKey='',selLang='',raf=0,lastTs=0,dpr=1;
try{cur=localStorage.getItem('sen-scene2')||'sad'}catch(e){}
if(!ALL[cur]&&cur!=='random')cur='sad';
function pick(not){var l=IDS.filter(function(x){return x!==not});return l[Math.floor(Math.random()*l.length)]}
function cleanName(n){return String(n||'').replace(/\.[a-z0-9]{2,5}$/i,'')}
function save(){try{localStorage.setItem('sen-scene2',cur)}catch(x){}}
/* دستگاهی که از دستگاه دیگر جریان زنده می‌گیرد (پخش‌کنندهٔ خودش خالی است) */
function ftv(){return document.getElementById('ftV')}
function str(){
  var p=SEN.player,f=ftv();
  return !!(p&&p.mode==='need'&&f&&f.srcObject&&f.srcObject.active!==false);
}
function isAud(m){
  var ty=String(m.type||'');
  if(/^a/i.test(ty))return true;
  if(/^v/i.test(ty))return false;
  var s=ftv().srcObject;
  return !!(s&&s.getVideoTracks&&!s.getVideoTracks().length);
}
function mus(){
  var w=document.getElementById('stageWrap');if(!w)return false;
  var p=SEN.player,on=w.classList.contains('mplay')||(str()&&isAud((p&&p.media)||{}));
  if(el)el.classList.toggle('on',!!on);
  return !!on;
}
function playing(){
  var p=SEN.player;if(!p)return false;
  if(str())return !!(p.S&&p.S.playing);
  var v=p.video;return !!(v&&!v.paused&&!v.ended);
}
function build(){
  if(el)return true;
  var w=document.getElementById('stageWrap');if(!w)return false;
  el=document.createElement('div');el.id='senMus';
  el.innerHTML='<div class="sm-bg"><div class="sm-svg"></div><canvas class="sm-cv"></canvas></div><div class="sm-card"><div class="sm-eq">'+bars+'</div><h2 class="sm-t" dir="auto"></h2><p class="sm-s"></p></div><div class="sm-sc"><button type="button" data-a="-1">◀</button><select class="sm-sel" dir="auto"></select><button type="button" data-a="1">▶</button></div>';
  w.appendChild(el);
  bg_=el.querySelector('.sm-bg');sv=el.querySelector('.sm-svg');cv=el.querySelector('.sm-cv');c=cv.getContext('2d');
  tt=el.querySelector('.sm-t');ss=el.querySelector('.sm-s');sel=el.querySelector('.sm-sel');
  sel.addEventListener('change',function(){cur=sel.value;rndAt=0;lastKey='';save();tick()});
  el.querySelector('.sm-sc').addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    var base=cur==='random'?shown:cur,i=IDS.indexOf(base);if(i<0)i=0;
    i=(i+parseInt(b.getAttribute('data-a'),10)+IDS.length)%IDS.length;
    cur=IDS[i];rndAt=0;lastKey='';save();tick();
  });
  return true;
}
var bars='';for(var i=0;i<30;i++)bars+='<i style="animation-duration:'+(.45+((i*7)%10)/10*.9).toFixed(2)+'s;animation-delay:-'+(i*.13).toFixed(2)+'s"></i>';
function fillSel(){
  var lg=(SEN.st&&SEN.st.lang)||'fa';
  if(selLang!==lg||!sel.options.length){
    selLang=lg;
    var h='<option value="random">🎲 '+esc(T('sc.random'))+'</option>';
    CATS.forEach(function(ct){
      h+='<optgroup label="'+esc(ct[1]+' '+T('scc.'+ct[0]))+'">';
      ct[3].forEach(function(it){h+='<option value="'+it[0]+'">'+esc((it[1]||ct[1])+' '+T('sc.'+it[0]))+'</option>'});
      h+='</optgroup>';
    });
    sel.innerHTML=h;
  }
  if(sel.value!==cur)sel.value=cur;
}
function live(){
  return !document.hidden&&!!el&&mus()&&!!FN[shown];
}
function loop(ts){
  raf=0;
  if(!live())return;
  raf=requestAnimationFrame(loop);
  if(ts-lastTs<30)return;
  var dt=Math.min(.1,(ts-lastTs)/1000||.03);lastTs=ts;
  pl=playing();
  t+=dt*(pl?1:.3);
  var cw=cv.clientWidth,ch=cv.clientHeight;if(!cw||!ch)return;
  if(cw!==W||ch!==H){W=cw;H=ch;dpr=Math.min(window.devicePixelRatio||1,1.5);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);X={}}
  c.setTransform(dpr,0,0,dpr,0,0);
  c.globalCompositeOperation='source-over';c.globalAlpha=1;c.shadowBlur=0;c.lineCap='butt';c.lineJoin='miter';
  try{FN[shown]()}catch(e){}
}
function startLoop(){if(!raf&&live())raf=requestAnimationFrame(loop)}
function tick(){
  if(!build())return;
  if(!mus())return;
  var p=SEN.player,m=(p&&p.media)||{},key=(m.key||m.url||m.name||'')+'';
  if(cur==='random'){
    if(key!==lastKey||!rndAt||Date.now()-rndAt>35000){shown=pick(shown);rndAt=Date.now()}
  }else shown=cur;
  lastKey=key;
  if(bg_.getAttribute('data-r')!==shown){
    bg_.setAttribute('data-r',shown);X={};
    if(FN[shown]){sv.innerHTML='';cv.style.display='block';if(c&&W)c.clearRect(0,0,cv.width,cv.height)}
    else{cv.style.display='none';sv.innerHTML=ART[shown]()}
  }
  var n=cleanName(m.name);if(tt.textContent!==n)tt.textContent=n;
  var sl=T('sc.song')+' · '+T('sc.'+(cur==='random'?'random':shown));if(ss.textContent!==sl)ss.textContent=sl;
  el.classList.toggle('pl',playing());
  fillSel();
  startLoop();
}
setInterval(tick,500);
SEN.on('player:media',function(){rndAt=0;setTimeout(tick,150)});
SEN.on('lang',function(){selLang='';tick()});
document.addEventListener('visibilitychange',function(){if(!document.hidden)startLoop()});
/* بارگذاری فایل‌های بخش‌های بعدی (در صورت وجود) */
['i','j','k','l','m','t'].forEach(function(c2){
  var s=document.createElement('script');s.src='/app4'+c2+'.js?v=15';s.async=false;s.onerror=function(){};
  document.body.appendChild(s);
});
})();
