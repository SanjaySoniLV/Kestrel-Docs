// Invented demo data for the documentation screenshots.
//
// Everything here is made up: the folder names, file names, capture times and
// scores. Species names are ordinary, common North American birds so the
// screenshots read naturally; the "photos" themselves are drawn placeholders
// (see placeholder-images.cjs), never real photographs.

'use strict';

// A generic, username-free path. Forward slashes keep the app's path
// normalisation simple on every platform.
const LIBRARY_ROOT = '/Volumes/Photos/Birding';

const FOLDERS = [
  {
    name: '2026-04-12 Lakeside Marsh',
    startIso: '2026-04-12T06:48:00',
    scenes: [
      { species: 'Great Blue Heron', family: 'Heron/Egret/Bittern sp.', palette: 'heron',
        qualities: [0.91, 0.84, 0.77, 0.62, 0.41, 0.22] },
      { species: 'Red-winged Blackbird', family: 'Troupial/Blackbird sp.', palette: 'blackbird',
        qualities: [0.88, 0.71, 0.58, 0.33, 0.18] },
      { species: 'Belted Kingfisher', family: 'Kingfisher sp.', palette: 'kingfisher',
        qualities: [0.79, 0.66, 0.47, 0.29] },
      { species: 'Snowy Egret', family: 'Heron/Egret/Bittern sp.', palette: 'egret',
        qualities: [0.93, 0.86, 0.81, 0.64, 0.52, 0.37, 0.16] },
      { species: 'Song Sparrow', family: 'New World Sparrow sp.', palette: 'sparrow',
        qualities: [0.69, 0.44, 0.27] },
      { species: 'Killdeer', family: 'Plover sp.', palette: 'killdeer',
        qualities: [0.83, 0.74, 0.39, 0.21] },
      { species: 'Tree Swallow', family: 'Swallow sp.', palette: 'swallow',
        qualities: [0.57, 0.48, 0.31, 0.12] },
      { species: 'Mallard', family: 'Duck/Goose/Swan sp.', palette: 'mallard',
        qualities: [0.87, 0.80, 0.55] },
    ],
  },
  {
    name: '2026-05-03 River Trail',
    startIso: '2026-05-03T07:15:00',
    scenes: [
      { species: 'Yellow Warbler', family: 'Warbler sp.', palette: 'warbler',
        qualities: [0.82, 0.63, 0.35] },
      { species: 'Northern Cardinal', family: 'Cardinal/Grosbeak/Bunting sp.', palette: 'cardinal',
        qualities: [0.9, 0.7, 0.45, 0.2] },
    ],
  },
];

const CSV_FIELDS = [
  'filename', 'species', 'species_confidence', 'family', 'family_confidence', 'quality',
  'export_path', 'crop_path', 'crops_json', 'primary_crop_index', 'scene_count',
  'feature_similarity', 'feature_confidence', 'color_similarity', 'color_confidence', 'similar',
  'secondary_species_list', 'secondary_species_scores', 'secondary_family_list',
  'secondary_family_scores', 'exposure_correction', 'exposure_pipeline', 'exposure_subject_stops',
  'exposure_meter_scale', 'detection_scores', 'capture_time', 'file_size', 'quality_siglip',
  'quality_legacy', 'orientation',
];

function csvCell(v) {
  const s = String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function rating(q) {
  // The app's "Balanced" profile cut-offs.
  if (q >= 0.85) return 5;
  if (q >= 0.60) return 4;
  if (q >= 0.40) return 3;
  if (q >= 0.15) return 2;
  return 1;
}

function isoPlus(startIso, seconds) {
  const d = new Date(startIso + 'Z');
  d.setUTCSeconds(d.getUTCSeconds() + seconds);
  return d.toISOString().slice(0, 19);
}

/** Build every folder's CSV text, scenedata object and image specs. */
function buildFixtures() {
  let fileNo = 4100;
  const folders = {};
  for (const folder of FOLDERS) {
    const root = `${LIBRARY_ROOT}/${folder.name}`;
    const lines = [CSV_FIELDS.join(',')];
    const scenes = {};
    const images = {};
    const ratings = {};
    let clock = 0;
    folder.scenes.forEach((scene, si) => {
      const sceneId = String(si + 1);
      const filenames = [];
      clock += 300 + si * 137; // a few minutes between scenes
      // Shuffle capture order so "best first" differs from capture order.
      const n0 = scene.qualities.length;
      const key = (i) => (i % 2 === 0 ? i : n0 + (n0 - i)) + si; // interleave: best, 3rd, 5th… then the rest
      const order = scene.qualities.map((q, i) => ({ q, i })).sort((a, b) => key(a.i) - key(b.i));
      order.forEach(({ q, i }, n) => {
        const base = `IMG_${fileNo++}`;
        const filename = `${base}.CR3`;
        filenames.push(filename);
        const exportRel = `.kestrel/export/${base}_export.jpg`;
        const cropRel = `.kestrel/crop/${base}_crop_0.jpg`;
        const conf = Math.min(0.99, 0.72 + q * 0.27);
        const crop = {
          crop_index: 0, crop_path: cropRel, detection_index: 0,
          detection_confidence: 0.9, species: scene.species, species_confidence: conf,
          family: scene.family, family_confidence: 0.99, quality: q,
          quality_siglip: q, quality_legacy: q, rating: rating(q),
          bbox: { x_min_norm: 0.28, x_max_norm: 0.72, y_min_norm: 0.2, y_max_norm: 0.85,
            x_center_norm: 0.5, y_center_norm: 0.52 },
          animal_score: 0.97, subject: 'bird', bird_prob: 0.99,
        };
        const row = {
          filename, species: scene.species, species_confidence: conf, family: scene.family,
          family_confidence: 0.99, quality: q, export_path: exportRel, crop_path: cropRel,
          crops_json: JSON.stringify([crop]), primary_crop_index: 0, scene_count: sceneId,
          feature_similarity: -1, feature_confidence: -1, color_similarity: -1, color_confidence: -1,
          similar: 'False', secondary_species_list: JSON.stringify([scene.species]),
          secondary_species_scores: JSON.stringify([conf]),
          secondary_family_list: JSON.stringify([scene.family]),
          secondary_family_scores: JSON.stringify([0.99]),
          exposure_correction: 0, exposure_pipeline: '', exposure_subject_stops: 0,
          exposure_meter_scale: 1, detection_scores: '[0.9]',
          capture_time: isoPlus(folder.startIso, clock + n * 0.4),
          file_size: 28000000, quality_siglip: q, quality_legacy: q, orientation: 'landscape',
        };
        ratings[filename] = rating(q);
        lines.push(CSV_FIELDS.map(f => csvCell(row[f])).join(','));
        // Blur grows as quality drops, so the ranking is visible in the pictures.
        const blur = Math.max(0, (1 - q) * 14 - 1);
        const variant = (i * 3 + si) % 5;
        images[exportRel] = { kind: 'export', palette: scene.palette, blur, variant };
        images[cropRel] = { kind: 'crop', palette: scene.palette, blur, variant };
      });
      clock += scene.qualities.length;
      scenes[sceneId] = {
        scene_id: sceneId, image_filenames: filenames, name: '', status: 'pending',
        user_tags: { species: [], families: [], finalized: false },
      };
    });
    folders[root] = {
      name: folder.name,
      csv: lines.join('\n') + '\n',
      scenedata: { version: '2.0', image_ratings: {}, scenes },
      images,
      ratings,
      imageCount: lines.length - 1,
      sceneCount: folder.scenes.length,
    };
  }
  return { libraryRoot: LIBRARY_ROOT, folders };
}

module.exports = { buildFixtures, LIBRARY_ROOT };
