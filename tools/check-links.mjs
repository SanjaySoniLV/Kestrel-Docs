#!/usr/bin/env node
// Checks every page in guides/: links to other docs pages point at a page that exists, every image a page
// references is in its folder, and every image in a folder is used. With --site <website checkout>, links to
// other parts of the website (/download, /perch, /contact, ...) are checked against that checkout's files.
//
//   node tools/check-links.mjs
//   node tools/check-links.mjs --site ../kestrel-website
//
// Exits 1 if anything is wrong, so it can gate a commit.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const guides = path.join(root, 'guides');
const siteArg = process.argv.indexOf('--site');
const site = siteArg > -1 ? path.resolve(process.argv[siteArg + 1]) : null;

const slugs = fs.readdirSync(guides).filter((d) => fs.existsSync(path.join(guides, d, 'index.md')));
const problems = [];
// Pages the website build generates itself rather than from guides/.
const sitePages = ['release-history'];

function siteHas(urlPath) {
  const clean = urlPath.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
  const candidates = [clean, `${clean}.html`, path.join(clean, 'index.html')];
  return candidates.some((c) => fs.existsSync(path.join(site, c)));
}

for (const slug of slugs) {
  const dir = path.join(guides, slug);
  const text = fs.readFileSync(path.join(dir, 'index.md'), 'utf8');
  const used = new Set();

  for (const [, target] of text.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    if (/^(https?:|mailto:)/.test(target)) continue;
    const docs = target.match(/^\/docs\/([^/#?]+)\/?$/);
    if (docs) {
      if (!slugs.includes(docs[1]) && !sitePages.includes(docs[1])) problems.push(`${slug}: link to missing page ${target}`);
    } else if (target.startsWith('/docs')) {
      if (target !== '/docs/') problems.push(`${slug}: docs link not in /docs/<slug>/ form: ${target}`);
    } else if (target.startsWith('/')) {
      if (site && !siteHas(target)) problems.push(`${slug}: site path not found in website: ${target}`);
    } else if (target.includes('#')) {
      problems.push(`${slug}: heading anchors aren't supported: ${target}`);
    } else {
      used.add(target);
      if (!fs.existsSync(path.join(dir, target))) problems.push(`${slug}: missing image ${target}`);
    }
  }
  for (const [, src] of text.matchAll(/(?:src|poster)="([^"]+)"/g)) {
    if (src.startsWith('/') && site && !siteHas(src)) problems.push(`${slug}: media not found in website: ${src}`);
  }
  for (const file of fs.readdirSync(dir)) {
    if (/\.(webp|png|jpe?g|gif)$/i.test(file) && !used.has(file)) problems.push(`${slug}: unused image ${file}`);
  }
}

if (problems.length) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} problem(s) in ${slugs.length} pages.`);
  process.exit(1);
}
console.log(`All links and images fine in ${slugs.length} pages${site ? ' (site paths checked)' : ''}.`);
