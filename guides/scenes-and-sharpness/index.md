---
title: "Scenes, Quality and star ratings"
checked: "7.3.0"
updated: 2026-11-28
topic: reviewing
order: 1
excerpt: "What a scene is, what Kestrel's Quality score measures and what it doesn't, how scores become star ratings, and what counts as reviewed."
---
After analysis, Kestrel shows each outing as a timeline of scenes, with the sharpest photo of each scene up front. This page explains the three ideas behind that view: scenes, the Quality score, and star ratings.

## What is a scene?

A **scene** is one moment with one bird: usually a burst you fired off while a heron stalked or a kingfisher hovered. Kestrel puts photos in the same scene when they were taken close together in time (within one second of each other, unless you changed that when analyzing) and look alike.

Scenes let you compare like with like. Instead of judging 40 nearly identical frames one by one, you look at one scene, keep the best few, and move on.

If Kestrel joined two moments or split one, you can fix it. See [Fix scenes and capture times](/docs/fix-scenes/).

## What the quality score measures

Each bird gets a **Quality** score from 0 to 1, shown like `Quality 0.865`. It measures how sharp and in focus the bird is: crisp feather detail scores high, motion blur and missed focus score low.

It does **not** judge whether a photo is beautiful, well composed or worth keeping. A tack-sharp bird with its back to you can outscore a slightly soft portrait you love. Use the score to find the sharp frames quickly, then let your own eye decide.

A few things to know:

- **RAW files score most reliably.** In-camera JPEGs are often sharpened already, which can push their scores around.
- **Tiny, distant birds** have less detail to work with, so their scores are less certain.
- When a photo holds several birds, each one gets its own crop and score. See [Photos with several birds](/docs/scene-viewer/).

**Settings → Star ratings → Quality scorer** lets you choose between the **Original model** and the **Newer model** added in Arctic Tern. Both judge focus and sharpness only, and switching is instant.

## From scores to stars

Kestrel turns each score into a 1–5 star rating. A rating you set yourself (with the keys <kbd>1</kbd>–<kbd>5</kbd> in the scene viewer) always wins, and is never changed by the setting below.

How generous the stars are depends on the **Rating style** in **Settings → Star ratings**:

| Profile | 5 stars from | 4 stars from | 3 stars from | 2 stars from |
|---|---|---|---|---|
| Very Strict | 0.93 | 0.82 | 0.58 | 0.28 |
| Strict | 0.90 | 0.72 | 0.48 | 0.20 |
| **Balanced** (recommended) | 0.85 | 0.60 | 0.40 | 0.15 |
| Lenient | 0.78 | 0.53 | 0.32 | 0.12 |
| Very Lenient | 0.70 | 0.45 | 0.25 | 0.10 |

Anything below the 2-star line gets 1 star. If none of these suit you, choose **Custom** and drag each star to the Quality it needs.

![Settings, Star ratings section: Rating style set to Balanced, with its star bands shown as a strip, and the Quality scorer choice](settings-star-ratings.webp)

Changing the profile takes effect straight away for every loaded folder. There's no need to analyze again.

## Reviewed, and Confirm species

Two separate things can be "done" about a scene:

- **Reviewed** means you have worked on it: you accepted or rejected a photo in it, or set a star rating yourself. The **All / To review / Reviewed** switch above the timeline filters on this, and reviewed scenes show a check mark.
- **Confirm species** means you have checked the species and family tags Kestrel shows on the scene. Click **Confirm species** in the scene viewer, or select several scenes and confirm them together. Confirmed tags are kept if you later [re-score species](/docs/bird-regions/).

## Next steps

- [The scene viewer](/docs/scene-viewer/)
- [Cull a folder with Cull mode](/docs/cull-mode/)
