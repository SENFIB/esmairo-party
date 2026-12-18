const { app, BrowserWindow, shell, Menu, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const TITLE = 'ESMAIRO Party Admin';
const ADMIN_PATH = '/admin';

/* آدرس پیش‌فرض از site.config.json (کنار برنامه کپی می‌شود) */
let DEFAULT_SITE = 'https://senparty.efmfib-1373.workers.dev';
try {
  const c = require('./site.config.json');
  if (c && /^https:\/\/\S+$/i.test(String(c.site || ''))) DEFAULT_SITE = String(c.site).replace(/\/+$/, '');
} catch (e) { /* آدرس پیش‌فرض */ }

const cfgFile = () => path.join(app.getPath('userData'), 'admin-site.json');
function savedSite() {
  try {
    const o = JSON.parse(fs.readFileSync(cfgFile(), 'utf8'));
    if (/^https:\/\/\S+$/i.test(String(o.site || ''))) return String(o.site).replace(/\/+$/, '');
  } catch (e) { /* nothing saved */ }
  return DEFAULT_SITE;
}
function saveSite(u) {
  try {
    fs.mkdirSync(path.dirname(cfgFile()), { recursive: true });
    fs.writeFileSync(cfgFile(), JSON.stringify({ site: u }));
  } catch (e) { /* ignore */ }
}
const okSite = (u) => /^https:\/\/[a-z0-9.-]+(:\d+)?(\/[^\s]*)?$/i.test(u);

let win = null;

function openPanel(site) {
  win.loadURL((site || savedSite()) + ADMIN_PATH);
}
function showSetup(err) {
  win.loadFile(path.join(__dirname, 'offline.html'), { query: { site: savedSite(), err: err || '' } });
}

function create() {
  win = new BrowserWindow({
    width: 1280,
    height: 830,
    minWidth: 420,
    minHeight: 560,
    title: TITLE,
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: '#04173A',
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      webSecurity: true,
    },
  });
  win.once('ready-to-show', () => win.show());
  win.on('page-title-updated', (e) => { e.preventDefault(); win.setTitle(TITLE); });
  win.webContents.on('did-fail-load', (e, code, desc, url, isMain) => {
    if (isMain && code !== -3) showSetup(desc);
  });

  /* لینک‌های بیرونی با مرورگر سیستم باز می‌شوند */
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (url.startsWith('senadmin://')) {
      e.preventDefault();
      let u = '';
      try { u = decodeURIComponent(new URL(url).searchParams.get('u') || ''); } catch (x) { u = ''; }
      if (url.startsWith('senadmin://open')) {
        if (okSite(u)) shell.openExternal(u + ADMIN_PATH);
        return;
      }
      if (!okSite(u)) { showSetup('آدرس باید با https:// شروع شود'); return; }
      saveSite(u);
      openPanel(u);
    }
  });

  /* صفحهٔ تنظیم آدرس (فایل داخلی) آدرس را از این‌جا می‌خواند و ذخیره می‌کند */
  const fromApp = (e) => {
    try { return String(e.sender.getURL() || '').startsWith('file://'); } catch (x) { return false; }
  };
  ipcMain.on('sen:site:get', (e) => {
    e.returnValue = fromApp(e) ? savedSite() : '';
  });
  ipcMain.handle('sen:site:set', (e, url) => {
    if (!fromApp(e)) return { err: 'denied' };
    const u = String(url || '').trim().replace(/\/+$/, '');
    if (!okSite(u)) return { err: 'bad_url' };
    saveSite(u);
    openPanel(u);
    return { ok: 1 };
  });

  const menu = [
    { label: '🔄 باز کردن دوباره', accelerator: 'F5', click: () => openPanel() },
    { label: '⚙️ تغییر آدرس پنل', click: () => showSetup('') },
    { label: '⛶ تمام‌صفحه', role: 'togglefullscreen' },
    { type: 'separator' },
    { label: '🚪 خروج', role: 'quit' },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(menu));

  openPanel();
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
  app.whenReady().then(create);
  app.on('window-all-closed', () => app.quit());
}
