const { app, BrowserWindow, dialog, clipboard, Menu, ipcMain, shell, session, desktopCapturer } = require('electron');
const os = require('os');
const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');
const { spawn, execFile } = require('child_process');
const { startLocal } = require('./localserver');
/* آدرس سایت از site.config.json (توسط ساخت خودکار کنار برنامه کپی می‌شود) */
let SITE_URL = 'https://senparty.efmfib-1373.workers.dev';
try {
  const siteCfg = require('./site.config.json');
  if (siteCfg && /^https:\/\/\S+$/i.test(String(siteCfg.site || ''))) SITE_URL = String(siteCfg.site).replace(/\/+$/, '');
} catch (e) { /* آدرس پیش‌فرض بالا */ }
const APP = 'ESMAIRO Party';
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns');
/* انتخاب صدای دوبلهٔ داخل فایل فیلم */
app.commandLine.appendSwitch('enable-blink-features', 'AudioVideoTracks');
let win = null;
let local = null;
/* آدرس‌های مورد اعتماد: فقط سایت خودمان و سرور محلی همین دستگاه */
const trusted = (u) => {
  u = String(u || '');
  return u.startsWith(SITE_URL) || u.startsWith('http://localhost:') || u.startsWith('http://127.0.0.1:');
};
/* ───────── شناسهٔ ثابت این سیستم (برای هفتهٔ رایگان؛ با حذف و نصب دوباره عوض نمی‌شود) ───────── */
let devP = null;
function getDevId() {
  if (devP) return devP;
  devP = new Promise((res) => {
    const fin = (raw) => res(crypto.createHash('sha256').update('sen-win|' + raw).digest('hex'));
    const fallback = () => {
      try {
        const f = path.join(app.getPath('userData'), 'devid.txt');
        let v = '';
        try { v = fs.readFileSync(f, 'utf8').trim(); } catch (e) { v = ''; }
        if (!/^[a-f0-9]{32}$/.test(v)) { v = crypto.randomBytes(16).toString('hex'); fs.writeFileSync(f, v); }
        fin('f|' + v);
      } catch (e) { fin('x|' + os.hostname()); }
    };
    if (process.platform !== 'win32') return fallback();
    try {
      execFile('reg', ['query', 'HKLM\\SOFTWARE\\Microsoft\\Cryptography', '/v', 'MachineGuid'], { windowsHide: true, timeout: 8000 }, (err, out) => {
        const m = !err && /MachineGuid\s+REG_SZ\s+([0-9a-fA-F-]{16,})/.exec(String(out));
        if (m) fin(m[1].toLowerCase()); else fallback();
      });
    } catch (e) { fallback(); }
  });
  return devP;
}
/* ───────── ffmpeg برای پخش زندهٔ دوبله از داخل فیلم ───────── */
let FF = null;
try { FF = require('ffmpeg-static'); } catch (e) { FF = null; }
if (FF) {
  FF = String(FF).replace('app.asar' + path.sep, 'app.asar.unpacked' + path.sep);
  if (!fs.existsSync(FF)) FF = null;
}
const procs = new Set();
const streams = new Map();
let dubSrv = null;
let dubPort = 0;
function ffInput(src) {
  if (src && typeof src.path === 'string' && src.path) {
    try { if (!fs.statSync(src.path).isFile()) return null; } catch (e) { return null; }
    return ['-i', src.path];
  }
  if (src && typeof src.url === 'string' && /^https?:\/\//i.test(src.url)) {
    return ['-protocol_whitelist', 'http,https,tcp,tls,crypto', '-i', src.url];
  }
  return null;
}
function parseProbe(err) {
  if (err.indexOf('Input #0') < 0) return null;
  const out = [];
  let cur = null;
  let ai = 0;
  const lines = err.split(/\r?\n/);
  for (const L of lines) {
    const m = /^\s*Stream #0:(\d+)(?:\[0x[0-9a-fA-F]+\])?(?:\(([^)]*)\))?: (\w+): ([^,\s(]+)(.*)$/.exec(L);
    if (m) {
      if (m[3] === 'Audio') {
        const rest = m[5] || '';
        const c = /,\s*(mono|stereo|[0-9](?:\.[0-9])?)(?:\([^)]*\))?\s*(?:,|$)/.exec(rest);
        cur = { i: ai++, codec: m[4], lang: m[2] || '', ch: c ? c[1] : '', title: '' };
        out.push(cur);
      } else cur = null;
      continue;
    }
    if (cur) {
      const t = /^\s{4,}title\s*:\s*(.+)$/i.exec(L);
      if (t && !cur.title) cur.title = t[1].trim();
    }
  }
  return out;
}
function runProbe(src) {
  return new Promise((res) => {
    const input = ffInput(src);
    if (!input) return res(null);
    let err = '';
    let p;
    try { p = spawn(FF, ['-hide_banner', '-nostdin'].concat(input), { windowsHide: true }); } catch (e) { return res(null); }
    const to = setTimeout(() => { try { p.kill(); } catch (e) {} }, 60000);
    p.stderr.on('data', (d) => { err += d.toString(); if (err.length > 200000) err = err.slice(-200000); });
    p.on('error', () => { clearTimeout(to); res(null); });
    p.on('close', () => { clearTimeout(to); res(parseProbe(err)); });
  });
}
function killProcs() {
  procs.forEach((p) => { try { p.kill(); } catch (e) {} });
  procs.clear();
}
/* سرور محلی: برای هر درخواست، ffmpeg از نقطهٔ خواسته شروع می‌کند و صدا را زنده می‌فرستد */
function startDubSrv() {
  if (dubSrv) return Promise.resolve();
  return new Promise((res) => {
    const s = http.createServer((req, rs) => {
      const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Private-Network': 'true', 'Access-Control-Allow-Headers': 'Range', 'Access-Control-Expose-Headers': 'Content-Range, Content-Length, Accept-Ranges' };
      if (req.method === 'OPTIONS') { rs.writeHead(204, cors); rs.end(); return; }
      const u = (req.url || '').split('?');
      const m = /^\/s\/([a-f0-9]{16})$/.exec(u[0]);
      const ent = m && streams.get(m[1]);
      if (!ent || !FF) { rs.writeHead(404, cors); rs.end(); return; }
      let t = 0;
      try { t = Math.max(0, parseFloat(new URLSearchParams(u[1] || '').get('t')) || 0); } catch (e) { t = 0; }
      rs.writeHead(200, Object.assign({ 'Content-Type': 'audio/aac', 'Cache-Control': 'no-store' }, cors));
      if (req.method === 'HEAD') { rs.end(); return; }
      const args = ['-hide_banner', '-loglevel', 'error', '-nostdin'];
      if (t > 0) args.push('-ss', t.toFixed(3));
      args.push.apply(args, ent.input);
      args.push('-map', '0:a:' + ent.idx, '-vn', '-sn', '-dn', '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-f', 'adts', '-flush_packets', '1', 'pipe:1');
      let p;
      try { p = spawn(FF, args, { windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { try { rs.end(); } catch (x) {} return; }
      procs.add(p);
      const stop = () => { try { p.kill(); } catch (e) {} };
      rs.on('close', stop);
      rs.on('error', stop);
      p.stdout.on('error', () => {});
      p.on('error', () => { procs.delete(p); try { rs.end(); } catch (e) {} });
      p.on('close', () => { procs.delete(p); try { rs.end(); } catch (e) {} });
      p.stdout.pipe(rs);
    });
    s.on('error', () => res());
    s.listen(0, '127.0.0.1', () => { dubSrv = s; dubPort = s.address().port; res(); });
  });
}
const cfgFile = () => path.join(app.getPath('userData'), 'mode.json');
const loadMode = () => { try { return JSON.parse(fs.readFileSync(cfgFile(), 'utf8')).mode === 'local' ? 'local' : 'online'; } catch { return 'online'; } };
const saveMode = (m) => { try { fs.writeFileSync(cfgFile(), JSON.stringify({ mode: m })); } catch {} };
/* ───────── هویتِ ورود آنلاین: برای رفتن به حالت محلی بدون ورود دوباره ───────── */
const idFile = () => path.join(app.getPath('userData'), 'identity.json');
const loadId = () => {
  try {
    const o = JSON.parse(fs.readFileSync(idFile(), 'utf8'));
    return o && o.n && o.e > Date.now() ? { n: String(o.n), e: Number(o.e), l: String(o.l || '') } : null;
  } catch { return null; }
};
const saveId = (o) => { try { fs.writeFileSync(idFile(), JSON.stringify({ n: o.n, e: o.e, l: o.l || '' })); } catch {} };
async function readId() {
  try {
    if (!win || win.isDestroyed()) return null;
    if (!win.webContents.getURL().startsWith(SITE_URL)) return null;
    const r = await win.webContents.executeJavaScript(
      "(function(){try{var t=localStorage.getItem('sen-token'),u=JSON.parse(localStorage.getItem('sen-user')||'null');return t&&u&&u.name?{n:u.name,e:u.exp,l:localStorage.getItem('sen-lang')||''}:null}catch(e){return null}})()"
    );
    return r && r.n && r.e > Date.now() ? { n: String(r.n), e: Number(r.e), l: String(r.l || '') } : null;
  } catch { return null; }
}
async function recordId() {
  const r = await readId();
  if (r) saveId(r);
}
const idHash = (o) => (o ? '/#sen=' + encodeURIComponent(JSON.stringify({ n: o.n, e: o.e, l: o.l || '' })) : '');
const lanIPs = () => {
  const out = [];
  const n = os.networkInterfaces();
  for (const k in n) for (const i of n[k] || []) if (i.family === 'IPv4' && !i.internal) out.push(i.address);
  return out;
};
const addrList = () => (local ? lanIPs().map((ip) => 'http://' + ip + ':' + local.port) : []);
function startL() {
  return startLocal({
    dir: path.join(app.getPath('userData'), 'local'), port: 8787,
    siteDir: path.join(__dirname, 'site'),
    fontDir: path.join(__dirname, 'node_modules', 'vazirmatn'),
  });
}
/* عنوان پنجره همیشه حالت را نشان می‌دهد */
function setT() {
  if (!win || win.isDestroyed()) return;
  win.setTitle(APP + ' — ' + (local ? '📶 محلی (بدون اینترنت)' : '🌐 آنلاین'));
}
let switching = false;
async function switchMode(m) {
  if (switching) return { err: 'busy' };
  switching = true;
  try {
    if (m === 'local') {
      let id = await readId();
      if (id) saveId(id); else id = loadId();
      if (!id) {
        const r = await dialog.showMessageBox(win, {
          type: 'info', title: APP, buttons: ['ادامه به‌عنوان مهمان', 'انصراف'], defaultId: 1, cancelId: 1,
          message: 'اول یک بار آنلاین وارد شو و لایسنس را فعال کن',
          detail: 'بعد از آن، حالت محلی بدون ورود دوباره کار می‌کند. اگر فقط مهمان هستی، «ادامه» را بزن و یک نام بنویس.',
        });
        if (r.response === 1) return { ok: 1 };
      }
      if (!local) local = await startL();
      saveMode('local'); buildMenu(); setT();
      win.loadURL('http://localhost:' + local.port + idHash(id));
    } else {
      saveMode('online');
      if (local) { try { local.close(); } catch {} local = null; }
      buildMenu(); setT();
      win.loadURL(SITE_URL);
    }
    return { ok: 1 };
  } catch (x) {
    return { err: String((x && x.message) || x) };
  } finally {
    switching = false;
  }
}
async function showAddr() {
  if (!local) return;
  const list = addrList();
  if (!list.length) {
    await dialog.showMessageBox(win, {
      type: 'warning', title: APP, message: 'به هیچ شبکه‌ای وصل نیستی',
      detail: 'لپ‌تاپ را به وای‌فای وصل کن، یا هات‌اسپات ویندوز را روشن کن (تنظیمات ← شبکه و اینترنت ← هات‌اسپات سیار).',
    });
    return;
  }
  clipboard.writeText(list[0]);
  await dialog.showMessageBox(win, {
    type: 'info', title: APP, message: 'این آدرس را به دوستانت بده',
    detail: list.join('\n') + '\n\n(اولین آدرس کپی شد.)\nدوستانت باید به همین وای‌فای یا هات‌اسپات وصل باشند و این آدرس را در مرورگر باز کنند.\nاگر ویندوز درباره‌ی فایروال پرسید، «اجازه بده» (Allow) را بزن، هم برای Private و هم برای Public.',
  });
}
async function showDiag() {
  if (!local) return;
  const s = local.stat();
  await dialog.showMessageBox(win, {
    type: 'info', title: APP, message: 'گزارش تشخیص',
    detail:
      'فایل‌های سایت داخل برنامه: ' + (s.siteOk ? 'هست ✅' : 'نیست ❌') + '\n' +
      'فونت وزیر داخل برنامه: ' + (s.fontOk ? 'هست ✅' : 'نیست (فونت معمولی می‌آید)') + '\n' +
      'جداکنندهٔ دوبله (ffmpeg): ' + (FF ? 'هست ✅' : 'نیست ❌') + '\n' +
      'پورت: ' + local.port + '\n' +
      'تعداد اتاق‌ها: ' + s.rooms + '\n' +
      'تعداد وصل‌شده‌ها: ' + s.clients + '\n' +
      'آدرس‌ها:\n' + (addrList().join('\n') || 'هیچ شبکه‌ای وصل نیست'),
  });
}
async function showFF() {
  await dialog.showMessageBox(win, {
    type: 'info', title: APP, message: 'گزارش دوبله',
    detail: 'ffmpeg: ' + (FF ? 'هست ✅\n' + FF : 'نیست ❌') + '\nروش پخش: زنده و بی‌درنگ (بدون ذخیره)',
  });
}
/* دکمهٔ اشتراک صفحه سایت را از منو هم می‌شود زد */
function shareScreen() {
  if (!win) return;
  win.webContents
    .executeJavaScript("(function(){var b=document.getElementById('cScr');if(b){b.click();return 'ok'}return 'no-room'})()", true)
    .then((r) => {
      if (r === 'no-room') dialog.showMessageBox(win, {
        type: 'info', title: APP,
        message: 'برای اشتراک صفحه اول وارد یک اتاق شو',
        detail: 'بعد از ورود، دکمهٔ «🖥️ صفحه» کنار کنترل‌های پخش می‌آید. با F9 هم می‌شود.',
      });
    })
    .catch(() => {});
}
function buildMenu() {
  const go = (m) => () => {
    switchMode(m).then((r) => {
      if (r && r.err && r.err !== 'busy') dialog.showErrorBox(APP, 'تغییر حالت ناموفق بود: ' + r.err);
    });
  };
  const base = [
    { label: local ? '📶 حالت فعلی: محلی' : '🌐 حالت فعلی: آنلاین', enabled: false },
    local
      ? { label: '🌐 رفتن به حالت آنلاین', click: go('online') }
      : { label: '📶 رفتن به حالت محلی (بدون اینترنت)', click: go('local') },
    { label: '🔄 تازه‌سازی', role: 'reload' },
    { label: '♻️ تازه‌سازی کامل', role: 'forcereload' },
    { label: '⛶ تمام‌صفحه', role: 'togglefullscreen' },
    { label: '🖥️ اشتراک صفحه', accelerator: 'F9', click: shareScreen },
    { label: '🎧 وضعیت دوبله', click: showFF },
  ];
  if (local) base.push({ label: '📶 آدرس شبکه محلی', click: showAddr }, { label: '🔧 تشخیص', click: showDiag });
  Menu.setApplicationMenu(Menu.buildFromTemplate(base));
}
function makeWindow(url) {
  const opts = {
    width: 1250, height: 820, title: APP,
    autoHideMenuBar: true, backgroundColor: '#040b18',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false },
  };
  const ic = path.join(__dirname, 'icon.png');
  if (fs.existsSync(ic)) opts.icon = ic;
  win = new BrowserWindow(opts);
  win.on('page-title-updated', (e) => { e.preventDefault(); setT(); });
  win.webContents.on('did-fail-load', (e, code, desc, u, isMain) => {
    if (isMain) dialog.showErrorBox(APP, 'صفحه باز نشد: ' + desc + ' (' + code + ')\n' + u);
  });
  win.webContents.on('did-finish-load', () => { recordId(); });
  /* لینک ایمیل (خرید اشتراک) با برنامهٔ ایمیل سیستم باز می‌شود */
  win.webContents.on('will-navigate', (e, u) => {
    if (/^mailto:/i.test(u)) { e.preventDefault(); try { shell.openExternal(u); } catch (x) {} }
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^mailto:/i.test(url)) { try { shell.openExternal(url); } catch (x) {} return { action: 'deny' }; }
    return { action: 'allow' };
  });
  setT();
  win.loadURL(url);
}
const okSender = (e) => {
  try { const u = e.sender.getURL(); return u.startsWith(SITE_URL) || u.startsWith('http://localhost:'); } catch { return false; }
};
ipcMain.on('sen:info', (e) => {
  e.returnValue = okSender(e) ? { mode: local ? 'local' : 'online', port: local ? local.port : 0, addrs: addrList() } : { mode: 'online', port: 0, addrs: [] };
});
ipcMain.on('sen:copy', (e, t) => { if (okSender(e)) clipboard.writeText(String(t).slice(0, 2000)); });
ipcMain.handle('sen:devid', async (e) => (okSender(e) ? getDevId() : ''));
ipcMain.on('sen:dubok', (e) => { e.returnValue = !!(okSender(e) && FF); });
ipcMain.handle('sen:dubprobe', async (e, src) => {
  if (!okSender(e)) return { err: 'denied' };
  if (!FF) return { err: 'noffmpeg' };
  try {
    const list = await runProbe(src);
    if (!list) return { err: 'src' };
    return { ok: 1, streams: list };
  } catch (x) { return { err: String((x && x.message) || x) }; }
});
/* باز کردن یک صدا: فوری یک نشانی می‌دهد؛ ?t=ثانیه نقطهٔ شروع است */
ipcMain.handle('sen:dubopen', async (e, src, idx) => {
  if (!okSender(e)) return { err: 'denied' };
  if (!FF) return { err: 'noffmpeg' };
  idx = Math.max(0, Math.floor(+idx || 0));
  const input = ffInput(src);
  if (!input) return { err: 'src' };
  await startDubSrv();
  if (!dubPort) return { err: 'server' };
  const id = crypto.randomBytes(8).toString('hex');
  streams.set(id, { input, idx });
  if (streams.size > 60) streams.delete(streams.keys().next().value);
  return { ok: 1, url: 'http://127.0.0.1:' + dubPort + '/s/' + id };
});
ipcMain.handle('sen:mode', async (e, m) => {
  if (!okSender(e)) return { err: 'denied' };
  return switchMode(m === 'local' ? 'local' : 'online');
});
app.whenReady().then(async () => {
  /* اجازهٔ میکروفون و دوربین (برای تماس) فقط به سایت خودمان و سرور محلی همین دستگاه */
  try {
    const ses = session.defaultSession;
    ses.setPermissionRequestHandler((wc, perm, cb) => {
      let u = '';
      try { u = wc.getURL(); } catch (e) { u = ''; }
      cb(trusted(u));
    });
    ses.setPermissionCheckHandler((wc, perm, origin) => {
      let u = origin || '';
      if (!u) { try { u = wc.getURL(); } catch (e) { u = ''; } }
      return trusted(u);
    });
    /* ───────── اشتراک‌گذاری صفحه (getDisplayMedia) ─────────
       کروم/الکترون بدون این Handler اجازهٔ نمایش صفحه نمی‌دهد.
       صفحهٔ اصلی نمایش داده می‌شود و در ویندوز صدای سیستم هم برداشته می‌شود. */
    if (ses.setDisplayMediaRequestHandler) {
      ses.setDisplayMediaRequestHandler(async (request, callback) => {
        try {
          /* فقط صفحه‌های خودمان اجازهٔ گرفتن تصویر دارند */
          let o = '';
          try { o = String((request && request.securityOrigin) || ''); } catch (e) { o = ''; }
          if (o && !trusted(o)) return callback({});
          let sources = await desktopCapturer.getSources({
            types: ['screen'],
            thumbnailSize: { width: 0, height: 0 },
            fetchWindowIcons: false,
          });
          if (!sources || !sources.length) {
            sources = await desktopCapturer.getSources({ types: ['window'], thumbnailSize: { width: 0, height: 0 } });
          }
          const src = sources && sources[0];
          if (!src) return callback({});
          const opts = { video: src };
          if (process.platform === 'win32') opts.audio = 'loopback';
          callback(opts);
        } catch (err) {
          try { callback({}); } catch (e2) {}
        }
      }, { useSystemPicker: false });
    }
  } catch (e) {}
  getDevId();
  if (loadMode() === 'local') {
    try { local = await startL(); }
    catch (e) { dialog.showErrorBox(APP, 'راه‌اندازی شبکه محلی ناموفق بود: ' + e.message); local = null; saveMode('online'); }
  }
  buildMenu();
  makeWindow(local ? 'http://localhost:' + local.port + idHash(loadId()) : SITE_URL);
  setInterval(recordId, 30000);
});
app.on('window-all-closed', () => {
  killProcs();
  if (dubSrv) { try { dubSrv.close(); } catch (e) {} }
  if (local) { try { local.close(); } catch {} }
  app.quit();
});
