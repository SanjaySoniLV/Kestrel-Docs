// The list of screenshots. Each entry opens the app (with the stub bridge and
// the demo library), clicks to the right place and saves one or more images
// beside a guide page: guides/<slug>/<file>.
//
// Selectors and button ids come from the desktop app's visualizer.html and
// js/*.js. If the app's markup changes, update them here.
//
// Cull mode is not rendered here: it needs more of the app's Python side than
// the stub provides. Its screenshots are captured from the real app.

'use strict';

/** Click "Add folders…": the stub's folder picker returns the demo library. */
async function loadLibrary(page, sleep) {
  await page.click('#pickFolder');
  await sleep(3500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(800);
}

/** Open the Analyze window with the library added and the first folder ticked. */
async function openAnalyze(page, sleep) {
  await page.click('#analyzeQueueBtn');
  await sleep(800);
  await page.click('#analyzeDlgLoadFolders');
  await sleep(2500);
  await page.locator('#analyzeDlgTree input[type=checkbox]').nth(1).check().catch(() => {});
  await sleep(1200);
}

/** Open Settings on one section. */
async function openSettings(page, sleep, section) {
  await page.click('#openSettings');
  await sleep(1000);
  await page.click(`[data-settings-section="${section}"]`);
  await sleep(600);
}

module.exports = [
  {
    name: 'welcome',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await page.evaluate(() => openTutorialChooser());
      await sleep(600);
      await save(page, 'getting-started', 'tutorial-chooser.webp', { selector: '#tutorialChooserDlg' });
    },
  },
  {
    name: 'timeline',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await loadLibrary(page, sleep);
      await save(page, 'main-window', 'main-window.webp');
      await page.click('#tfbMoreBtn');
      await sleep(500);
      const box = await page.locator('#tfbMorePopover').boundingBox();
      await save(page, 'main-window', 'view-menu.webp', {
        clip: { x: box.x - 16, y: 0, width: box.width + 32, height: box.y + box.height + 16 },
      });
    },
  },
  {
    name: 'analyze-dialog',
    async run({ openApp, save, sleep }) {
      const page = await openApp({ analyzed: false });
      await openAnalyze(page, sleep);
      await save(page, 'analyze-a-folder', 'step-1-folders.webp', { selector: '#analyzeQueueDlg' });
      await page.click('#adlgNext');
      await sleep(800);
      await save(page, 'analyze-a-folder', 'step-2-settings.webp', { selector: '#analyzeQueueDlg' });
      await page.click('#adlgNext');
      await sleep(1200);
      await save(page, 'analyze-a-folder', 'step-3-run.webp', { selector: '#analyzeQueueDlg' });
    },
  },
  {
    name: 'analyze-region',
    async run({ openApp, save, sleep }) {
      const page = await openApp({ analyzed: false });
      await openAnalyze(page, sleep);
      await page.click('#adlgNext');
      await sleep(800);
      const sel = await page.locator('#adlgSpeciesRegionMode').boundingBox();
      const dlg = await page.locator('#analyzeQueueDlg').boundingBox();
      await save(page, 'bird-regions', 'analyze-where-taken.webp', {
        clip: { x: dlg.x, y: sel.y - 60, width: dlg.width, height: 130 },
      });
    },
  },
  {
    name: 'scene-viewer',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await loadLibrary(page, sleep);
      await page.locator('#sceneGrid .scene-card, #sceneGrid [data-scene-id]').first().click();
      await sleep(3000);
      await save(page, 'scene-viewer', 'scene-viewer.webp');
    },
  },
  {
    name: 'settings',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      for (const [section, file, slug] of [
        ['general', 'settings-general.webp', 'settings'],
        ['ratings', 'settings-star-ratings.webp', ['settings', 'scenes-and-sharpness']],
        ['performance', 'settings-performance.webp', 'faster-analysis'],
        ['species', 'settings-species.webp', 'bird-regions'],
        ['keyboard', 'settings-keyboard.webp', 'keyboard-shortcuts'],
      ]) {
        await openSettings(page, sleep, section);
        for (const s of [].concat(slug)) await save(page, s, file, { selector: '#settingsDlg' });
        await page.click('#settingsCancel');
        await sleep(400);
      }
    },
  },
  {
    name: 'folder-settings',
    async run({ openApp, save, sleep, roots }) {
      const page = await openApp();
      await loadLibrary(page, sleep);
      await page.locator('.folder-group-actions-trigger').first().click();
      await sleep(600);
      const menu = await page.locator('.folder-group-actions-menu').first().boundingBox();
      await save(page, 'data-and-storage', 'folder-actions-menu.webp', {
        clip: { x: menu.x - 220, y: Math.max(0, menu.y - 50), width: menu.width + 240, height: menu.height + 70 },
      });
      await page.keyboard.press('Escape');
      await page.evaluate((p) => openFolderSettingsDialog(p), roots[0]);
      await sleep(1500);
      await save(page, 'data-and-storage', 'folder-settings.webp', { selector: '#folderSettingsDlg' });
      await save(page, 'bird-regions', 'folder-settings.webp', { selector: '#folderSettingsDlg' });
    },
  },
  {
    name: 'fix-scenes',
    async run({ openApp, save, sleep, roots }) {
      const page = await openApp();
      await loadLibrary(page, sleep);
      // Regroup scenes is not rendered: its preview needs the app's Python side.
      await page.evaluate((p) => showAdjustCaptureTimeDialog(p), roots[1]);
      await sleep(1500);
      await save(page, 'fix-scenes', 'adjust-capture-time.webp', { selector: 'dialog[open] >> nth=-1' });
    },
  },
  {
    name: 'write-metadata',
    async run({ openApp, save, sleep, roots }) {
      const page = await openApp();
      await loadLibrary(page, sleep);
      await page.evaluate((p) => { writeMetadataForFolder(p); }, roots[0]);
      await sleep(1500);
      await save(page, 'metadata-help', 'write-photo-metadata.webp', { selector: 'dialog[open]' });
    },
  },
  {
    name: 'feedback',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await page.click('#openFeedback');
      await sleep(600);
      await page.click('[data-feedback-type="bug"]');
      await page.fill('#feedbackDesc', 'Analysis stopped at about 40% on a folder of RAW files. The queue says "Error" and the folder shows as partly analyzed.');
      await sleep(300);
      await save(page, 'troubleshooting', 'feedback-dialog.webp', { selector: '#feedbackDlg' });
    },
  },
  {
    name: 'perch',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await loadLibrary(page, sleep);
      await page.locator('.folder-perch-btn').first().click();
      await sleep(1500);
      // The dialog is sized for the signed-in view; crop away the empty space
      // below the signed-out explainer and its buttons.
      await page.evaluate(() => {
        const d = document.getElementById('perchUploadDlg');
        d.style.height = 'auto';
        d.querySelectorAll('*').forEach((n) => { if (getComputedStyle(n).flexGrow === '1') n.style.flexGrow = '0'; });
      });
      await sleep(300);
      const dlg = await page.locator('#perchUploadDlg').boundingBox();
      const btn = await page.locator('#perchUploadSignInBtn').boundingBox();
      await save(page, 'perch-introduction', 'share-with-perch-signed-out.webp', {
        clip: { x: dlg.x, y: dlg.y, width: dlg.width, height: Math.min(dlg.height, btn.y + btn.height + 20 - dlg.y) },
      });
    },
  },
  {
    name: 'gpu-crashes',
    async run({ openApp, save, sleep }) {
      // The previous launches ended in two Intel graphics driver crashes.
      const page = await openApp({
        returns: {
          get_recovery_status: { success: true, unclean_shutdown: true, unclean_shutdown_utc: '2026-12-12T19:30:00Z', exit_reason: 'unknown' },
          get_gpu_crash_notice: { success: true, notice: { count: 2, vendor: 'intel', module: 'igd12umd64.dll', latest: '2026-12-12T19:40:00Z' } },
        },
      });
      await page.waitForSelector('dialog.k-ask[open]', { timeout: 15000 });
      await sleep(400);
      await save(page, 'gpu-crashes', 'gpu-crash-dialog.webp', { selector: 'dialog.k-ask[open]' });
    },
  },
];
