---
title: "Scenes, Sharpness and Star Ratings"
date: 2026-11-26
section: guides
tags: [Desktop]
excerpt: "How Kestrel groups your bursts into scenes, how it scores sharpness, and how those scores become star ratings you can adjust."
draft: true
topic: reviewing-and-culling
order: 30
---
After analysis, Kestrel shows your outing as a timeline of scenes, with the sharpest photo of each scene up front. This page explains what a scene is, what the quality score measures, and how to make the star ratings match your own taste.

## What is a scene?

A **scene** is one moment with one bird: usually a burst you fired off while a heron stalked or a kingfisher hovered. Kestrel groups photos into the same scene when they were taken close together in time (within one second of each other, unless you changed **Seconds between shots in one scene** when analyzing).

Grouping by scene means you compare like with like. Instead of judging 40 nearly identical frames one by one, you look at one scene, keep the best few, and move on.

## The timeline

![The timeline: scenes from one folder grouped by time of day, each card showing the species, the best quality score and the number of photos](timeline.png)

Each folder you load gets a header with its name, how many scenes it has, and buttons for **Folder Actions**, **Open Culling Assistant** and **Share with Perch**. Below it, scenes are laid out by date and time of day.

Every scene card shows:

- the best photo in the scene,
- the species Kestrel suggests,
- **★ 0.91**: the quality score of the best photo,
- **📸 6**: how many photos are in the scene.

The bar along the top lets you narrow things down:

- **Search** by species or family, or describe a photo ("bird in flight", "perched on a tree").
- **Confidence** hides species suggestions Kestrel is less sure of. If a search finds nothing, try lowering it.
- **Sort by** **Capture Time**, **Scene ID**, **Max Quality** or **Image Count**.
- **⚙ More** has **Review state** (show only scenes you've reviewed, or only the ones still to do), **Multi-subject mode** (helps search when photos hold more than one species), **Group by capture time**, **Group by folder** and **Show bird thumbnails**.

## Inside a scene

Click a scene card to open it.

![The scene viewer: the full image and the bird crop side by side, star rating and quality score below, and a filmstrip of the scene's photos ordered best quality first](scene-viewer.png)

- **Full Image** on the left and **Bird Crop** on the right. Click and hold on the full image to zoom into the original RAW file; scroll while holding to change the zoom.
- Below them: the file name, its stars, its **Quality** score, and **✓ Accept · Undecided · ✗ Reject** buttons for your culling decision.
- The filmstrip at the bottom is ordered **Best quality first**. Switch to **Capture order** to see the burst as you shot it.
- **Reject Undecided** rejects every photo in this scene that you haven't decided on yet, and leaves your accepts and rejects alone.
- **✂ Split Scene…** separates a scene that Kestrel joined by mistake. To join two scenes, close the viewer, hold <kbd>Ctrl</kbd> (<kbd>Cmd</kbd> on a Mac) and click both cards, then click **Merge selected scenes**.

Keyboard shortcuts make this quick. Click the ⌨ button at the top of the scene viewer to see them all. The ones you'll use most:

| Key | What it does |
|---|---|
| <kbd>←</kbd> <kbd>→</kbd> | Previous / next photo |
| <kbd>Z</kbd> or <kbd>7</kbd> | Accept |
| <kbd>X</kbd> or <kbd>8</kbd> | Reset to Undecided |
| <kbd>C</kbd> or <kbd>9</kbd> | Reject |
| <kbd>1</kbd>–<kbd>5</kbd> | Set your own star rating |
| <kbd>Space</kbd> | Open the photo in your photo editor |
| <kbd>Tab</kbd> | Next scene |
| <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>R</kbd> | Mark the scene as reviewed |

## What the quality score measures

Each bird gets a **quality score** from 0 to 1. It measures how sharp and in focus the bird is: crisp feather detail scores high, motion blur and missed focus score low.

It does **not** judge whether a photo is beautiful, well composed or worth keeping. A tack-sharp bird with its back to you can outscore a slightly soft portrait you love. Use the score to find the sharp frames quickly, then let your own eye decide.

A few things to know:

- **RAW files score most reliably.** In-camera JPEGs are often sharpened already, which can push their scores around.
- **Tiny, distant birds** have less detail to work with, so their scores are less certain.
- When a photo holds several birds, each one gets its own crop and score. Use the ◂ ▸ crop buttons (or <kbd>↑</kbd> <kbd>↓</kbd>) to switch between them.

If you want to try the newer scoring model, **Settings → Data & Preview → Quality scorer** lets you choose between the **Original sharpness model** and the **Newer sharpness model**.

## From scores to stars

Kestrel turns each score into a 1–5 star rating. **Blue stars** are Kestrel's rating; **gold stars** are a rating you set yourself. Changing the profile below only changes the blue ones.

How generous the stars are depends on your **Rating Profile** in **Settings → Star Rating System**:

| Profile | 5 stars from | 4 stars from | 3 stars from | 2 stars from |
|---|---|---|---|---|
| Very Strict | 0.93 | 0.82 | 0.58 | 0.28 |
| Strict | 0.90 | 0.72 | 0.48 | 0.20 |
| **Balanced** (recommended) | 0.85 | 0.60 | 0.40 | 0.15 |
| Lenient | 0.78 | 0.53 | 0.32 | 0.12 |
| Very Lenient | 0.70 | 0.45 | 0.25 | 0.10 |

Anything below the 2-star line gets 1 star. If none of these suit you, choose **Custom** and drag the thresholds yourself.

Changing the profile takes effect straight away for every loaded folder. There's no need to analyze again.

## Next steps

- Sort a whole folder into keepers and rejects with the [Culling Assistant](/notes/culling-assistant/).
- Get your ratings into Lightroom, darktable or Capture One: [Understanding XMP Metadata](/notes/metadata-help/).
