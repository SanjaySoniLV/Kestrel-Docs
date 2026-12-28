// A stand-in for the desktop app's Python bridge (window.pywebview.api).
//
// The real app runs its HTML inside a native window and talks to Python
// through window.pywebview.api. For screenshots we load the same HTML in a
// headless browser and answer those calls with the invented data from
// fixtures.cjs. Any method not listed below resolves to null, which the app
// treats as "not available".

'use strict';

/** Runs in the page before any app script (page.addInitScript). */
function installBridgeStub(data) {
  const { folders, images, libraryRoot } = data;
  const settings = Object.assign({
    editor: 'darktable',
    treeScanDepth: 3,
    rating_profile: 'balanced',
    raw_preview_cache_enabled: true,
    auto_save_enabled: true,
    analytics_consent_shown: true,
    analytics_opted_in: false,
    crash_reports_enabled: true,
    main_tutorial_seen: true,
    culling_tutorial_seen: true,
    legal_agreed: true,
    bird_regions: ['NA'],
    show_scientific_names: false,
    quality_model: 'legacy',
    quality_feedback_mode: 'never',
    last_seen_whats_new_version: '9999',
    donate_milestones_shown: [1000, 5000, 10000, 50000],
  }, data.settings || {});

  try { localStorage.setItem('kestrel-webviz-settings-v1', JSON.stringify(settings)); } catch (_) { }

  const REGIONS = [
    ['NA', 'North America'], ['MA', 'Middle America & Caribbean'], ['SA', 'South America'],
    ['AF', 'Africa'], ['PAL', 'Eurasia (Palearctic)'], ['OR', 'South & SE Asia (Oriental)'],
    ['AU', 'Australasia'], ['AN', 'Antarctic'], ['AO', 'Atlantic Ocean'], ['PO', 'Pacific Ocean'],
    ['IO', 'Indian Ocean'], ['SO', 'Southern Ocean'], ['TrO', 'Tropical Oceans'],
    ['Worldwide', 'Worldwide (cosmopolitan species)'],
  ];

  const folderFor = (p) => {
    const norm = String(p || '').replace(/\\/g, '/').replace(/\/+$/, '');
    return folders[norm] ? norm : null;
  };

  const handlers = {
    get_settings: () => {
      // Mark the built-in "What's New" note as already seen.
      try { if (typeof WHATS_NEW !== 'undefined') settings.last_seen_whats_new_version = WHATS_NEW.version; } catch (_) { }
      return { success: true, settings };
    },
    save_settings_data: (s) => { Object.assign(settings, s || {}); return { success: true }; },
    get_legal_status: () => ({ success: true, needs_agreement: false, agreed: true }),
    get_platform_info: () => ({ success: true, platform: 'darwin', is_mac: true, is_windows: false }),
    get_dist_channel: () => ({ success: true, channel: 'direct' }),
    get_pipeline_version: () => ({ success: true, version: '3.0.0', major: 3 }),
    is_analysis_running: () => ({ success: true, running: false }),
    get_queue_status: () => ({ success: true, items: [], running: false, paused: false }),
    get_recovery_status: () => ({ success: true, has_recovery: false }),
    fetch_remote_version: () => null,
    get_auth_token: () => ({ success: true, token: null, signed_in: false }),
    get_perch_account: () => ({ success: false, signed_in: false }),
    get_bird_catalog_meta: () => ({
      success: true,
      regions: REGIONS.map(([code, label]) => ({ code, label })),
      default_regions: ['NA'],
      total_species: 0,
      region_counts: {},
    }),
    get_species_family_map: () => ({ success: true, map: {} }),
    get_family_sci_map: () => ({ success: true, map: {} }),
    read_kestrel_csv: (p) => {
      const f = folderFor(p);
      return f ? { success: true, data: folders[f].csv, root: f } : { success: false, error: 'not found' };
    },
    read_kestrel_scenedata: (p) => {
      const f = folderFor(p);
      return f ? { success: true, data: folders[f].scenedata } : { success: false };
    },
    read_kestrel_metadata: () => ({ success: true, data: { pipeline_version: '3.0.0', pipeline_major: 3 } }),
    get_rating_thresholds: () => ({ success: true, thresholds: { five: 0.85, four: 0.6, three: 0.4, two: 0.15 } }),
    apply_normalization: (p) => {
      const f = folderFor(p);
      return { success: true, normalized_ratings: f ? folders[f].ratings : {} };
    },
    preflight_perch_upload: (p) => {
      const f = folderFor(p);
      return { ok: true, signedIn: false, imageCount: f ? folders[f].imageCount : 0,
        sceneCount: f ? folders[f].sceneCount : 0, totalBytes: f ? folders[f].imageCount * 380000 : 0 };
    },
    get_folder_settings: () => ({ success: true, settings: {} }),
    get_folder_info: (p) => {
      const f = folderFor(p);
      return {
        success: true,
        info: {
          pipeline_version: '3.0.0', pipeline_major: 3,
          analyzed_utc: '2026-04-12T18:20:00Z',
          image_count: f ? folders[f].imageCount : 0,
          scene_count: f ? folders[f].sceneCount : 0,
          species_regions: ['NA'], wildlife_enabled: false, wildlife_crops: 0,
          rescore_supported: true, rescore_reason: '', settings: {},
        },
      };
    },
    read_perch_link: () => ({ success: true, present: false }),
    smart_search_status: () => ({ success: true, indexed: true, upgrade: { status: 'current', pipeline_major: 3 } }),
    compute_folder_diff: () => ({ success: true, drift: false, missing: [], added: [] }),
    read_image_file: (rel, root) => {
      const key = String(rel).replace(/\\/g, '/');
      const b64 = images[key];
      if (b64) return { success: true, data: b64, mime: 'image/jpeg' };
      const f = folderFor(root);
      if (!f || !folders[f].sample) return { success: false, data: '', mime: '' };
      // Sample sets: fetch the real JPEG from the screenshot server.
      return fetch(`/__samples/${folders[f].sample}/${key.replace(/^\/+/, '')}`)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('missing'))))
        .then((buf) => {
          let s = '';
          const u = new Uint8Array(buf);
          for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
          return { success: true, data: btoa(s), mime: 'image/jpeg' };
        })
        .catch(() => ({ success: false, data: '', mime: '' }));
    },
    list_subfolders: (p) => {
      const norm = String(p).replace(/\\/g, '/');
      if (norm === libraryRoot) {
        return {
          success: true, root_has_kestrel: false,
          tree: Object.keys(folders).map((fp) => ({
            name: folders[fp].name, path: fp, has_kestrel: !!data.analyzed,
            pipeline_major: data.analyzed ? 3 : null, pipeline_version: data.analyzed ? '3.0.0' : '',
            children: [],
          })),
        };
      }
      return { success: true, root_has_kestrel: !!folderFor(norm), tree: [] };
    },
    inspect_folders: (paths) => {
      const results = {};
      for (const p of paths || []) {
        const f = folderFor(p);
        const total = f ? folders[f].imageCount : 0;
        results[p] = {
          root: p, has_kestrel: !!data.analyzed && !!f, total,
          processed: data.analyzed && f ? total : 0, errored: 0, db_path: '',
        };
      }
      return { success: true, results, missing_paths: [] };
    },
    choose_directory: () => libraryRoot,
    choose_directories: () => [libraryRoot],
  };

  // Fixed answers a shot asks for (functions can't cross into the page).
  for (const [name, value] of Object.entries(data.returns || {})) handlers[name] = () => value;

  const api = new Proxy({}, {
    get(_t, name) {
      if (typeof name !== 'string') return undefined;
      if (name === 'then') return undefined;
      const h = handlers[name];
      return (...args) => {
        try { return Promise.resolve(h ? h(...args) : null); } catch (e) { return Promise.resolve(null); }
      };
    },
    has(_t, name) { return typeof name === 'string'; },
    ownKeys() { return Object.keys(handlers); },
    getOwnPropertyDescriptor(_t, name) {
      return { enumerable: true, configurable: true, value: handlers[name] };
    },
  });
  window.pywebview = { api };
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => window.dispatchEvent(new Event('pywebviewready')), 50);
  });
}

module.exports = { installBridgeStub };
