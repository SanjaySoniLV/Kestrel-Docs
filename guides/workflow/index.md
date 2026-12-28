---
title: "How Kestrel fits into my workflow"
checked: "8.0.0"
updated: 2026-12-27
topic: getting-started
order: 2
excerpt: "Where Kestrel sits between your memory card and your photo editor: copy, analyze, cull, then edit only the keepers."
---
Kestrel sits between your memory card and your photo editor. It does the slow part of a birding day's photos, finding the sharp frames in a few thousand near-identical ones, so that your editor only ever sees the keepers.

<video controls preload="none" playsinline poster="/assets/video/kestrel-in-your-workflow-poster.webp" style="width:100%;border-radius:10px" aria-label="Three ways to use Kestrel: do it all in Kestrel, keep your photo editor, or cull first and import less"><source src="/assets/video/kestrel-in-your-workflow.mp4" type="video/mp4" /></video>

## Three ways to use it

Use as much of Kestrel as suits you. The video above shows all three in a minute and a half.

- **Do it all in Kestrel.** Review your photos, mark your favorites, and open just the ones worth editing in your editor, straight from the scene viewer.
- **Keep your editor.** Rate, accept and reject in Kestrel, then use **Folder Actions → Write Photo Metadata**. Your star ratings and accept or reject decisions arrive in Lightroom, darktable, Capture One or another editor when you import.
- **Cull first, import less.** Go through the folder in Cull mode, and Kestrel moves the rejects aside so only the keepers reach your editor.

The steps below follow the third way, which most people with a big backlog start with.

## The short version

1. **Copy** the card to a folder on your computer, as you do now.
2. **Analyze** the folder in Kestrel. You can start while the card is still copying.
3. **Cull** it in Cull mode: Kestrel suggests the keepers, and you confirm or change them, one scene at a time.
4. **Finish**: Kestrel moves the rejects aside and writes your decisions and star ratings into files your editor reads.
5. **Import** the folder into Lightroom, darktable, Capture One or another editor, and edit only the keepers.

## 1. Copy the card

Kestrel works on ordinary folders of photo files. Keep using the folder layout you already have, for example one folder per outing such as `2026-04-12 Lakeside Marsh`. Copy the RAW files if you shoot RAW. Kestrel scores RAW files more reliably than the JPEGs your camera has already sharpened.

If your photos live in Apple Photos, export the originals to a folder first.

## 2. Analyze

Click **Analyze folders…**, add the folder, check the three questions about the shoot and start. For each photo, Kestrel:

- finds every bird (and other wildlife, if you ask it to),
- scores how sharp and well focused each bird is, from 0 to 1 (its **Quality**), and turns that into a star rating,
- suggests a species from the birds of your region,
- groups photos taken a moment apart into **scenes**, so a 30-frame burst of one heron becomes one item to look at.

You don't have to wait for the copy to end: Kestrel picks up new photos as they arrive. Analysis takes around a second a photo on a recent laptop with GPU acceleration, so 1,500 photos is roughly half an hour. It takes longer without a GPU. Use [Cloud Compute](/docs/cloud-compute/) if you don't want to wait. See [Analyze a folder](/docs/analyze-a-folder/).

## 3. Cull

Open the folder's **Enter Cull mode**. Kestrel has already made starting picks: the sharpest photos of each scene are accepted, shown with a dotted border. Go through the scenes and:

- press <kbd>Enter</kbd> when the picks look right, which confirms the scene and moves on,
- press <kbd>Space</kbd> to flip a photo you disagree with,
- press <kbd>F</kbd> on a photo you love, to mark it a favorite.

Most scenes need one key press. See [Cull a folder with Cull mode](/docs/cull-mode/).

If you'd rather look around first, the main window shows every scene on a timeline, and [smart search](/docs/smart-search/) finds photos by species or by describing them ("bird in flight").

## 4. Finish

Click **Finish**. Kestrel can:

- **move the rejects** into a `_KESTREL_Rejects` folder inside the photo folder, out of your editor's way,
- **write photo metadata**: a small `.xmp` file beside each photo with its accept or reject label and its star rating.

Nothing is deleted, and [Culling history](/docs/culling-history/) can put everything back. Want fewer keepers? Kestrel offers a second pass over just the photos you kept, with stricter starting picks.

## 5. Import and edit

Now import the folder into your editor. It reads the `.xmp` files on import, so your keepers arrive with their labels and stars, and you can filter to them straight away. Write the metadata before you import: most editors read `.xmp` files only once. [Send your picks to Lightroom or another editor](/docs/metadata-help/) has the details for each editor.

## Later

Keep the `.kestrel` folder. It lets you come back to an outing, search it ("heron with a fish"), add it to a library of all your outings, or [share it with Perch](/docs/perch-introduction/).
