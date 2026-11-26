// The list of screenshots. Each entry opens the app (with the stub bridge and
// invented folders), clicks to the right place and saves one or more PNGs
// beside a guide page: guides/<slug>/<file>.png.
//
// Selectors and button ids come from the desktop app's visualizer.html and
// culling.html. If the app's markup changes, update them here.

'use strict';

/** Click "+ Load Folders…": the stub's folder picker returns the invented library. */
async function loadLibrary(page, sleep) {
  await page.click('#pickFolder');
  await sleep(2500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(800);
}

module.exports = [
  {
    name: 'welcome',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await sleep(500);
      await save(page, 'install-and-first-run', 'welcome-screen.png');
      await page.evaluate(() => openTutorialChooser());
      await sleep(600);
      await save(page, 'install-and-first-run', 'tutorial-chooser.png', { selector: '#tutorialChooserDlg' });
    },
  },
  {
    name: 'analyze-dialog',
    async run({ openApp, save, sleep }) {
      const page = await openApp({ analyzed: false });
      await page.click('#analyzeQueueBtn');
      await sleep(800);
      await page.click('#analyzeDlgLoadFolders');
      await sleep(2500);
      await page.locator('#analyzeDlgTree input[type=checkbox]').nth(1).check().catch(() => {});
      await sleep(1500);
      await save(page, 'analyze-a-folder', 'analyze-folders-dialog.png', { selector: '#analyzeQueueDlg' });
    },
  },
  {
    name: 'timeline',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await loadLibrary(page, sleep);
      await save(page, 'scenes-and-sharpness', 'timeline.png');
    },
  },
  {
    name: 'scene-viewer',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await loadLibrary(page, sleep);
      // Open the first scene card (Great Blue Heron).
      await page.locator('#sceneGrid .scene-card, #sceneGrid [data-scene-id]').first().click();
      await sleep(2500);
      await save(page, 'scenes-and-sharpness', 'scene-viewer.png');
    },
  },
  {
    name: 'settings-regions',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await page.click('#openSettings');
      await sleep(1000);
      await page.evaluate(() => {
        const h = [...document.querySelectorAll('#settingsDlg h4')].find(x => /Species/.test(x.textContent));
        if (h) h.scrollIntoView({ block: 'start' });
      });
      await sleep(400);
      await save(page, 'bird-regions', 'settings-species-and-region.png', { selector: '#settingsDlg' });
    },
  },
  {
    name: 'analyze-region',
    async run({ openApp, save, sleep }) {
      const page = await openApp({ analyzed: false });
      await page.click('#analyzeQueueBtn');
      await sleep(800);
      await page.click('#analyzeDlgLoadFolders');
      await sleep(2500);
      await page.evaluate(() => {
        const q = document.getElementById('adlgSpeciesRegionBlock');
        if (q) q.scrollIntoView({ block: 'center' });
      });
      await sleep(300);
      const box = await page.locator('.analyze-dlg-settings-critical').boundingBox();
      await save(page, 'bird-regions', 'analyze-where-taken.png', {
        clip: { x: box.x - 8, y: box.y - 40, width: box.width + 16, height: box.height + 52 },
      });
    },
  },
  {
    name: 'change-settings',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await loadLibrary(page, sleep);
      await page.locator('.folder-group-actions-trigger').first().click();
      await sleep(800);
      await save(page, 'bird-regions', 'folder-actions-menu.png', {
        clip: { x: 800, y: 50, width: 640, height: 260 },
      });
      await page.locator('.folder-group-actions-item', { hasText: 'Change Settings' }).first().click();
      await sleep(1500);
      await save(page, 'bird-regions', 'change-settings-dialog.png', { selector: '#folderSettingsDlg' });
    },
  },
  {
    name: 'culling-assistant',
    async run({ openApp, save, sleep, roots }) {
      const page = await openApp({ html: 'culling.html', query: `?root=${encodeURIComponent(roots[0])}` });
      await sleep(2500);
      await page.click('#autoCatToggle');
      await sleep(600);
      await page.locator('.cull-card').first().hover().catch(() => {});
      await sleep(1200);
      await save(page, 'culling-assistant', 'culling-assistant.png');
      await page.click('#autoCatToggle');
      await sleep(300);
      await page.evaluate(() => { const b = document.getElementById('doneCullingBtn'); if (b) b.disabled = false; });
      await page.click('#doneCullingBtn');
      await sleep(1000);
      await save(page, 'culling-assistant', 'finish-culling.png', { selector: '#confirmDlg' });
    },
  },
  {
    name: 'feedback',
    async run({ openApp, save, sleep }) {
      const page = await openApp();
      await page.click('#openFeedback');
      await sleep(600);
      await page.selectOption('#feedbackType', 'bug');
      await page.fill('#feedbackDesc', 'Analysis stopped at about 40% on a folder of RAW files. The queue says "Error" and the folder shows as Partial.');
      await sleep(300);
      await save(page, 'send-feedback', 'feedback-dialog.png', { selector: '#feedbackDlg' });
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
      await save(page, 'perch-introduction', 'share-with-perch-signed-out.png', {
        clip: { x: dlg.x, y: dlg.y, width: dlg.width, height: Math.min(dlg.height, btn.y + btn.height + 20 - dlg.y) },
      });
    },
  },
];
