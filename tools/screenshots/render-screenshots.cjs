#!/usr/bin/env node
// Renders the documentation screenshots from the desktop app's real HTML.
//
//   node tools/screenshots/render-screenshots.cjs --app <path-to-ProjectKestrel/analyzer> [--only name,name] [--work <dir>]
//
// What it does:
//   1. Copies the app's HTML, JS, CSS and logo into a temporary work folder
//      (never touches the app checkout).
//   2. Serves that copy on 127.0.0.1 and opens it in headless Chromium
//      (Playwright), with window.pywebview.api replaced by bridge-stub.cjs.
//   3. Loads invented folders (fixtures.cjs) whose "photos" are drawn
//      placeholders (placeholder-images.cjs), clicks through the UI, and saves
//      PNGs beside the guide pages under guides/<slug>/.
//
// Requires Node 18+ and the `playwright` package with a Chromium build
// available. Nothing here sends data anywhere.

'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');
const { buildFixtures } = require('./fixtures.cjs');
const { drawAllInPage } = require('./placeholder-images.cjs');
const { installBridgeStub } = require('./bridge-stub.cjs');
const { loadSamples } = require('./samples.cjs');

const REPO = path.resolve(__dirname, '..', '..');
const GUIDES = path.join(REPO, 'guides');

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}

const APP = arg('--app', process.env.KESTREL_APP_DIR || '');
const SAMPLES = arg('--samples', '');
const ONLY = (arg('--only', '') || '').split(',').filter(Boolean);
if (!APP || !fs.existsSync(path.join(APP, 'visualizer.html'))) {
  console.error('Pass --app <path to ProjectKestrel/analyzer> (the folder that holds visualizer.html).');
  process.exit(2);
}

// ── 1. Copy the app's front end into a work folder ──────────────────────────
const WORK_PARENT = arg('--work', os.tmpdir());
fs.mkdirSync(WORK_PARENT, { recursive: true });
const WORK = fs.mkdtempSync(path.join(WORK_PARENT, 'kestrel-docs-shots-'));
function copyDir(src, dst, filter) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d, filter);
    else if (filter(e.name)) fs.copyFileSync(s, d);
  }
}
for (const f of ['visualizer.html', 'culling.html', 'csv_parser.js', 'logo.png', 'perch-logo.png', 'VERSION.txt']) {
  if (fs.existsSync(path.join(APP, f))) fs.copyFileSync(path.join(APP, f), path.join(WORK, f));
}
copyDir(path.join(APP, 'js'), path.join(WORK, 'js'), (n) => n.endsWith('.js'));
copyDir(path.join(APP, 'css'), path.join(WORK, 'css'), (n) => /\.(css|png|svg|woff2?)$/.test(n));

// ── 2. Serve it ────────────────────────────────────────────────────────────
const MIME = { '.txt': 'text/plain', '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };
let sampleFiles = {};
const server = http.createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);
  const m = url.match(/^\/__samples\/([^/]+)\/(.+)$/);
  if (m && sampleFiles[m[1]]) {
    const base = sampleFiles[m[1]];
    const f = path.join(base, path.normalize(m[2]).replace(/^([/\\])+/, ''));
    if (!f.startsWith(base) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': 'image/jpeg' });
    fs.createReadStream(f).pipe(res);
    return;
  }
  const file = path.join(WORK, path.normalize(url).replace(/^([/\\])+/, ''));
  if (!file.startsWith(WORK) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end(); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: 'dark' });

  // Draw the placeholder photos once.
  let fx;
  let images = {};
  const folders = {};
  if (SAMPLES) {
    // Real demo photos: images are fetched from the server on demand.
    fx = loadSamples(SAMPLES);
    sampleFiles = fx.files;
    Object.assign(folders, fx.folders);
  } else {
    fx = buildFixtures();
    const specs = {};
    for (const f of Object.values(fx.folders)) Object.assign(specs, f.images);
    const drawPage = await context.newPage();
    await drawPage.goto(`${base}/logo.png`);
    images = await drawPage.evaluate(drawAllInPage, specs);
    await drawPage.close();
    for (const [root, f] of Object.entries(fx.folders)) {
      folders[root] = { name: f.name, csv: f.csv, scenedata: f.scenedata, ratings: f.ratings, imageCount: f.imageCount, sceneCount: f.sceneCount };
    }
  }
  const roots = Object.keys(folders);

  async function openApp(opts = {}) {
    const page = await context.newPage();
    page.on('pageerror', (e) => { if (process.env.SHOTS_DEBUG) console.warn('  [pageerror]', e.message); });
    await page.addInitScript(installBridgeStub, {
      folders, images, libraryRoot: fx.libraryRoot, analyzed: opts.analyzed !== false, settings: opts.settings || {}, returns: opts.returns || {},
    });
    await page.goto(`${base}/${opts.html || 'visualizer.html'}${opts.query || ''}`);
    await sleep(1200);
    return page;
  }

  async function loadFolders(page, paths) {
    await page.evaluate(async (p) => { await loadMultipleFolders(p); }, paths);
    await sleep(1500);
    // Let lazy thumbnails decode.
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(800);
  }

  async function save(page, slug, name, opts = {}) {
    const dir = path.join(GUIDES, slug);
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, name);
    const target = opts.selector ? page.locator(opts.selector).first() : page;
    if (name.endsWith('.webp')) {
      // Playwright only writes PNG/JPEG; let Chromium's own encoder make the WebP.
      const png = await target.screenshot({ type: 'png', clip: opts.clip });
      const enc = await context.newPage();
      const b64 = await enc.evaluate(async (src) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        const c = document.createElement('canvas');
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        c.getContext('2d').drawImage(img, 0, 0);
        return c.toDataURL('image/webp', 0.86).split(',')[1];
      }, `data:image/png;base64,${png.toString('base64')}`);
      await enc.close();
      fs.writeFileSync(file, Buffer.from(b64, 'base64'));
    } else {
      await target.screenshot({ path: file, type: 'png', clip: opts.clip });
    }
    const kb = Math.round(fs.statSync(file).size / 1024);
    console.log(`  ✓ ${path.relative(REPO, file)} (${kb} KB)`);
    if (kb > 800) console.warn(`    ! over 800 KB — consider a smaller clip`);
  }

  const shots = require('./shots.cjs');
  for (const shot of shots) {
    if (ONLY.length && !ONLY.includes(shot.name)) continue;
    console.log(`• ${shot.name}`);
    try {
      await shot.run({ openApp, loadFolders, save, sleep, roots, libraryRoot: fx.libraryRoot });
    } catch (e) {
      console.error(`  ✗ ${shot.name}: ${e.message}`);
      process.exitCode = 1;
    }
  }

  await browser.close();
  server.close();
  fs.rmSync(WORK, { recursive: true, force: true });
}

main().catch((e) => { console.error(e); process.exit(1); });
