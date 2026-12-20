---
title: "Scenes, Quality and star ratings"
checked: "7.6.0"
updated: 2026-12-20
topic: reviewing
order: 1
excerpt: "What a scene is, what Kestrel's Quality score measures, how head visibility and leaves can count, how scores become star ratings, and what counts as reviewed."
---
After analysis, Kestrel shows each outing as a timeline of scenes, with the sharpest photo of each scene up front. This page explains the three ideas behind that view: scenes, the Quality score, and star ratings.

## What is a scene?

A **scene** is one moment with one bird: usually a burst you fired off while a heron stalked or a kingfisher hovered. Kestrel puts photos in the same scene when they were taken close together in time (within one second of each other, unless you changed that when analyzing) and look alike.

Scenes let you compare like with like. Instead of judging 40 nearly identical frames one by one, you look at one scene, keep the best few, and move on.

If Kestrel joined two moments or split one, you can fix it. See [Fix scenes and capture times](/docs/fix-scenes/).

## What the quality score measures

Each bird gets a **Quality** score from 0 to 1, shown like `Quality 0.865`. At its core it measures how sharp and in focus the bird is: crisp feather detail scores high, motion blur and missed focus score low. Analysis version 4.0, new in v7.4.0, uses a sharpness model trained for Kestrel on bird photos.

It does **not** judge whether a photo is beautiful, well composed or worth keeping. A tack-sharp bird in harsh light can outscore a slightly soft portrait you love. Use the score to find the sharp frames quickly, then let your own eye decide.

A few things to know:

- **RAW files score most reliably.** In-camera JPEGs are often sharpened already, which can push their scores around.
- **Tiny, distant birds** have less detail to work with, so their scores are less certain.
- **Sharp grass in front of a soft bird** can still fool it now and then. If a frame looks wrong, trust your eye.
- When a photo holds several birds, each one gets its own crop and score. See [Photos with several birds](/docs/scene-viewer/).

## Head visibility and leaves in front

A sharp heron with its head tucked under a wing, or a warbler mostly behind leaves, is rarely the frame you keep. Kestrel also checks two things about each bird, and lets them nudge the Quality score a little:

- **Head visibility**: are the head and face clearly visible? A visible head raises the score and a hidden one lowers it.
- **Occlusion**: do leaves, twigs or branches cover a large part of the bird? This only ever lowers the score. A thin twig across an otherwise clear bird doesn't count.

Set how much each one counts in **Settings → Star ratings**, under **Head visibility influence** and **Occlusion influence**: **None**, **Slight (default)**, **Moderate** or **Strong**. At **Moderate**, a clearly hidden head moves a mid-range photo by about one star. Sharpness always counts most: the nudge is biggest for photos in the middle of the range and small near the top and bottom, so a blurry bird with a perfect pose is never rescued. When Kestrel isn't sure, the score doesn't move.

Changes apply straight away to every loaded folder, with no need to analyze again. Older folders pick this up after you [upgrade them to analysis version 4.0](/docs/analyze-a-folder/).

### Why this Quality?

In the scene viewer, the Quality score has a small row beside it for each thing that changed it:

| Mark | Means |
|---|---|
| **+ Head visible** (green) | Kestrel is fairly sure the head and face are visible, so the score went up. |
| **− Head hidden** (red) | Kestrel is fairly sure the head is hidden, so the score went down. |
| **− Leaves in front** (red) | Kestrel is fairly sure leaves or branches cover the bird, so the score went down. |
| **~** (grey) | Kestrel isn't sure. The score changes little or not at all. |

Hover over a mark to see the bird's sharpness score on its own and exactly how much the mark changed it. Click it to open the setting and change how much it counts. A clear bird with no leaves in front shows no occlusion mark.

In [Cull mode](/docs/cull-mode/), the starting picks have sliders for the same two things, which apply to one pass only.

## From scores to stars

Kestrel turns each score into a 1–5 star rating. A rating you set yourself (with the keys <kbd>1</kbd>–<kbd>5</kbd> in the scene viewer) always wins, and is never changed by the settings below.

Roughly, with the default settings:

- **5 stars**: tack sharp. Feather detail holds up at full size.
- **4 stars**: sharp enough for almost any use, a touch softer than the best.
- **3 stars**: usable, softer. Fine for a record shot or a small print.
- **2 stars**: noticeably soft or blurred.
- **1 star**: missed focus, heavy motion blur, or a bird Kestrel could barely see.

How generous the stars are depends on the **Rating style** in **Settings → Star ratings**:

| Profile | 5 stars from | 4 stars from | 3 stars from | 2 stars from |
|---|---|---|---|---|
| Very strict | 0.93 | 0.82 | 0.58 | 0.28 |
| Strict | 0.90 | 0.72 | 0.48 | 0.20 |
| **Balanced** (recommended) | 0.85 | 0.60 | 0.40 | 0.15 |
| Lenient | 0.78 | 0.53 | 0.32 | 0.12 |
| Very lenient | 0.70 | 0.45 | 0.25 | 0.10 |

Anything below the 2-star line gets 1 star.

![Settings, Star ratings section: Rating style set to Balanced with its star bands shown as a strip, and Head visibility influence and Occlusion influence both set to Slight](settings-star-ratings.webp)

**Which one should I pick?** Start with **Balanced**. If you shoot in low light, at long range or through heat haze, and good photos keep landing on 2 or 3 stars, try **Lenient**. If you shoot big, close birds in good light and too many photos reach 5 stars to be useful, try **Strict**.

**Custom** shows a bar from 0 to 1 with a handle for each star. Drag a handle to the Quality that star needs, or click it and use the arrow keys to move it by 0.01. **Reset to Balanced** puts them back.

Changing the profile takes effect straight away for every loaded folder. There's no need to analyze again.

## Reviewed, and Confirm species

Two separate things can be "done" about a scene:

- **Reviewed** means you have worked on it: you accepted or rejected a photo in it, or set a star rating yourself. The **All / To review / Reviewed** switch above the timeline filters on this, and reviewed scenes show a check mark.
- **Confirm species** means you have checked the species Kestrel shows on the scene. Click **Confirm species** in the scene viewer (or press <kbd>R</kbd>), or select several scenes and confirm them together. Confirmed species are kept if you later [re-score species](/docs/bird-regions/).

## Next steps

- [The scene viewer](/docs/scene-viewer/)
- [Cull a folder with Cull mode](/docs/cull-mode/)
