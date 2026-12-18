/* آدرس سایت را از site.config.json داخل پروژه‌های موبایل می‌گذارد.
   در ساخت خودکار و قبل از cap sync اجرا می‌شود. */
const fs = require('fs');
const path = require('path');
const { site, admin } = require('./site');

const ROOT = path.resolve(__dirname, '..');
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
const readJson = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

/* برنامهٔ اصلی اندروید */
try {
  const f = 'app-android/capacitor.config.json';
  const c = readJson(f);
  c.server = Object.assign({}, c.server, { url: site });
  write(f, JSON.stringify(c, null, 2) + '\n');
  console.log('patched ' + f + ' → ' + site);
} catch (e) {
  console.log('skip app-android: ' + e.message);
}

/* برنامهٔ ادمین اندروید */
try {
  const f = 'app-android-admin/capacitor.config.json';
  const c = readJson(f);
  c.server = Object.assign({}, c.server, {
    url: admin,
    allowNavigation: [new URL(site).hostname],
  });
  write(f, JSON.stringify(c, null, 2) + '\n');

  const err = 'app-android-admin/www/error.html';
  const html = fs.readFileSync(path.join(ROOT, err), 'utf8')
    .replace(/var site = '[^']*';/, "var site = '" + admin + "';");
  write(err, html);
  console.log('patched ' + f + ' → ' + admin);
} catch (e) {
  console.log('skip app-android-admin: ' + e.message);
}

/* برنامه‌های ویندوز (کنار برنامه کپی می‌شوند) */
for (const app of ['app-windows', 'app-windows-admin']) {
  try {
    write(app + '/site.config.json', JSON.stringify({ site, adminPath: '/admin' }, null, 2) + '\n');
    console.log('copied site.config.json → ' + app);
  } catch (e) {
    console.log('skip ' + app + ': ' + e.message);
  }
}
