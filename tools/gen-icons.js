/* ============================================================
   SENParty / ESMAIRO Party — icon generator
   ------------------------------------------------------------
   Source of truth:
     public/icon.svg        → app icon (main)
     public/admin-icon.svg  → app icon (admin = main + person)

   Usage (needs `sharp`, plus `png-to-ico` for .ico files):
     node tools/gen-icons.js web
     node tools/gen-icons.js win  <outDir>   [main|admin]
     node tools/gen-icons.js android <resDir> [main|admin]
     node tools/gen-icons.js preview <outFile>

   NODE_PATH=/path/to/node_modules is honoured, so CI can install
   sharp in a temporary folder and point to it.
   ============================================================ */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const mode = (process.argv[2] || '').toLowerCase();
const edition = process.argv.slice(2).indexOf('admin') >= 0 ? 'admin' : 'main';
const first = process.argv[3] && process.argv[3] !== 'main' && process.argv[3] !== 'admin' ? process.argv[3] : '';
const arg = first ? path.resolve(first) : '';

const svgFile = path.join(ROOT, 'public', edition === 'admin' ? 'admin-icon.svg' : 'icon.svg');
const svg = fs.readFileSync(svgFile);

let sharp;
try {
  sharp = require('sharp');
} catch (e) {
  const extra = String(process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean);
  for (const p of extra) {
    try { sharp = require(path.join(p, 'sharp')); break; } catch (x) { /* try next */ }
  }
  if (!sharp) {
    console.error('sharp is required. Run: npm install sharp png-to-ico');
    process.exit(1);
  }
}

function icoModule() {
  try { return require('png-to-ico'); }
  catch (e) {
    const extra = String(process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean);
    for (const p of extra) {
      try { return require(path.join(p, 'png-to-ico')); } catch (x) { /* next */ }
    }
    return null;
  }
}

const png = (size) => sharp(svg, { density: 720 }).resize(size, size, { fit: 'cover' }).png().toBuffer();

const BG_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<defs>
  <linearGradient id="bg" x1=".08" y1="0" x2=".92" y2="1">
    <stop offset="0" stop-color="#0B4189"/><stop offset=".4" stop-color="#06254F"/>
    <stop offset=".75" stop-color="#04173A"/><stop offset="1" stop-color="#01091B"/>
  </linearGradient>
  <radialGradient id="halo" cx=".44" cy=".26" r=".68">
    <stop offset="0" stop-color="#63CCFF" stop-opacity=".42"/>
    <stop offset=".55" stop-color="#2F7BFF" stop-opacity=".12"/>
    <stop offset="1" stop-color="#2F7BFF" stop-opacity="0"/>
  </radialGradient>
</defs>
<rect width="512" height="512" fill="url(#bg)"/>
<rect width="512" height="512" fill="url(#halo)"/>
</svg>`;

/* full-bleed icon for Android/PWA maskable:
   the artwork (without its own rounded frame) at 78% on the same gradient */
async function maskable(size) {
  const art = String(svg)
    .replace(/<rect width="512" height="512"[^>]*fill="url\(#(?:bg|halo)\)"[^>]*\/>/g, '')
    .replace(/<rect width="512" height="512"[^>]*fill="url\(#sweep\)"[^>]*\/>/g, '')
    .replace(/<rect x="6\.5"[^>]*\/>/g, '');
  const inner = Math.round(size * 0.78);
  const artPng = await sharp(Buffer.from(art), { density: 720 }).resize(inner, inner, { fit: 'cover' }).png().toBuffer();
  const bg = await sharp(Buffer.from(BG_SVG), { density: 720 }).resize(size, size).png().toBuffer();
  return sharp(bg).composite([{ input: artPng, gravity: 'center' }]).png().toBuffer();
}

async function writeIco(file, sizes) {
  const toIco = icoModule();
  if (!toIco) {
    console.warn('png-to-ico is missing; skipping ' + path.basename(file));
    return false;
  }
  const bufs = [];
  for (const s of sizes) bufs.push(await png(s));
  fs.writeFileSync(file, await toIco(bufs));
  return true;
}

async function makeWeb() {
  const dir = path.join(ROOT, 'public', 'icons');
  fs.mkdirSync(dir, { recursive: true });
  const pre = edition === 'admin' ? 'admin-' : '';
  const sizes = [48, 64, 96, 128, 144, 192, 256, 384, 512];
  for (const s of sizes) {
    fs.writeFileSync(path.join(dir, `${pre}icon-${s}.png`), await png(s));
  }
  /* maskable / safe-area friendly */
  fs.writeFileSync(path.join(dir, `${pre}icon-maskable-512.png`), await maskable(512));
  fs.writeFileSync(path.join(dir, `${pre}icon-maskable-192.png`), await maskable(192));
  /* Android home-screen & iOS */
  fs.writeFileSync(path.join(dir, `${pre}apple-touch-icon.png`), await maskable(180));
  /* favicons */
  const ico = icoModule();
  if (ico) {
    const bufs = [];
    for (const s of [16, 32, 48, 64]) bufs.push(await png(s));
    fs.writeFileSync(path.join(ROOT, 'public', pre ? 'admin-favicon.ico' : 'favicon.ico'), await ico(bufs));
  }
  for (const s of [32, 16]) {
    fs.writeFileSync(path.join(dir, `${pre}favicon-${s}.png`), await png(s));
  }
  console.log(`web icons ok (${edition}) → public/icons`);
}

async function makeWin(out) {
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'icon.png'), await png(256));
  const ok = await writeIco(path.join(out, 'icon.ico'), [16, 24, 32, 48, 64, 128, 256]);
  console.log(`windows icons ok (${edition}) → ${out}${ok ? '' : ' (ico skipped)'}`);
}

async function makeAndroid(res) {
  const D = {
    mdpi: [48, 108],
    hdpi: [72, 162],
    xhdpi: [96, 216],
    xxhdpi: [144, 324],
    xxxhdpi: [192, 432],
  };
  for (const name of Object.keys(D)) {
    const [legacy, adaptive] = D[name];
    const dir = path.join(res, 'mipmap-' + name);
    fs.mkdirSync(dir, { recursive: true });

    const square = await png(legacy);
    fs.writeFileSync(path.join(dir, 'ic_launcher.png'), square);

    const mask = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${legacy}" height="${legacy}"><circle cx="${legacy / 2}" cy="${legacy / 2}" r="${legacy / 2}" fill="#fff"/></svg>`
    );
    const round = await sharp(square).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    fs.writeFileSync(path.join(dir, 'ic_launcher_round.png'), round);

    const inner = await png(Math.round(adaptive * 0.66));
    const fg = await sharp({
      create: { width: adaptive, height: adaptive, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
    }).composite([{ input: inner, gravity: 'center' }]).png().toBuffer();
    fs.writeFileSync(path.join(dir, 'ic_launcher_foreground.png'), fg);
  }
  const values = path.join(res, 'values');
  fs.mkdirSync(values, { recursive: true });
  fs.writeFileSync(path.join(values, 'ic_launcher_background.xml'),
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#04173A</color>\n</resources>\n');
  console.log(`android icons ok (${edition}) → ${res}`);
}

async function makePreview(out) {
  const main = await sharp(path.join(ROOT, 'public', 'icon.svg'), { density: 720 }).resize(512, 512).png().toBuffer();
  const admin = await sharp(path.join(ROOT, 'public', 'admin-icon.svg'), { density: 720 }).resize(512, 512).png().toBuffer();
  const smalls = [];
  let x = 1100;
  for (const s of [128, 96, 64, 48, 32, 24, 16]) {
    smalls.push({ input: await sharp(main).resize(s, s).png().toBuffer(), left: x, top: 60 });
    x += s + 14;
  }
  x = 1100;
  for (const s of [128, 96, 64, 48, 32, 24, 16]) {
    smalls.push({ input: await sharp(admin).resize(s, s).png().toBuffer(), left: x, top: 300 });
    x += s + 14;
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await sharp({ create: { width: 1650, height: 600, channels: 4, background: '#0a1020' } })
    .composite([
      { input: main, left: 60, top: 44 },
      { input: admin, left: 620, top: 44 },
      ...smalls,
    ])
    .png()
    .toFile(out);
  console.log('preview ok → ' + out);
}

(async () => {
  if (mode === 'web') await makeWeb();
  else if (mode === 'win') await makeWin(arg);
  else if (mode === 'android') await makeAndroid(arg);
  else if (mode === 'preview') await makePreview(arg);
  else {
    console.error('usage: node tools/gen-icons.js web | win <dir> | android <res> | preview <file> [main|admin]');
    process.exit(1);
  }
})().catch((e) => { console.error(e); process.exit(1); });
