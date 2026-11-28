// Loads the desktop app's demo photo sets (ProjectKestrel/analyzer/sample_sets)
// as the screenshot library, so screenshots show real birds instead of the
// drawn placeholders. The sets are the app developer's own photos, already
// analyzed, so each one carries a real .kestrel folder.

'use strict';

const fs = require('fs');
const path = require('path');
const { LIBRARY_ROOT } = require('./fixtures.cjs');

const RATING_EDGES = [[0.85, 5], [0.6, 4], [0.4, 3], [0.15, 2]];
const rating = (q) => (Number.isFinite(q) && q >= 0 ? (RATING_EDGES.find(([e]) => q >= e) || [0, 1])[1] : 0);

/** "2_houston_migration" → "Houston Migration" */
function prettyName(dir) {
  return dir.replace(/^\d+_/, '').split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

/** Minimal CSV reader: enough for the quality column and filenames. */
function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const head = rows.shift();
  return rows.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

/**
 * Returns { libraryRoot, folders, files } where folders is the shape the
 * bridge stub expects and files maps a served URL prefix to its sample dir.
 */
function loadSamples(samplesDir) {
  const folders = {};
  const files = {};
  const dirs = fs.readdirSync(samplesDir).filter((d) => fs.existsSync(path.join(samplesDir, d, '.kestrel', 'kestrel_database.csv'))).sort();
  for (const d of dirs) {
    const k = path.join(samplesDir, d, '.kestrel');
    const csv = fs.readFileSync(path.join(k, 'kestrel_database.csv'), 'utf8');
    const scenedata = JSON.parse(fs.readFileSync(path.join(k, 'kestrel_scenedata.json'), 'utf8'));
    const rows = parseCsv(csv);
    const ratings = {};
    for (const r of rows) ratings[r.filename] = rating(parseFloat(r.quality));
    const name = prettyName(d);
    const root = `${LIBRARY_ROOT}/${name}`;
    folders[root] = {
      name, csv, scenedata, ratings, sample: d,
      imageCount: rows.length, sceneCount: Object.keys(scenedata.scenes || {}).length,
    };
    files[d] = path.join(samplesDir, d);
  }
  return { libraryRoot: LIBRARY_ROOT, folders, files };
}

module.exports = { loadSamples };
