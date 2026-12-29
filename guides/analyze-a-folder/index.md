---
title: "Analyze a folder"
checked: "8.0.0"
updated: 2026-12-29
topic: analyzing
order: 1
excerpt: "Pick the folders from your outing, answer three questions about the shoot, and choose where it runs. Kestrel finds the birds, scores them, suggests species and groups bursts into scenes."
---
Analysis is where Kestrel does its work. For every photo it finds each bird, scores how sharp it is, suggests a species, and groups your bursts into scenes. You do this once per folder. After that, the folder opens in seconds.

Click **Analyze folders…** at the top left. The window has three steps, shown at the top: **1 Folders**, **2 Settings** and **3 Run**. Press <kbd>Enter</kbd> to move to the next step.

## 1. Folders

![Step 1 of the Analyze folders window: a tree of four folders with photo counts, one ticked, and "83 photos to analyze" at the bottom](step-1-folders.webp)

Click **Add folders…** and pick a folder. Pick a single outing, or a parent folder that holds many; Kestrel shows every folder inside it as a tree. Your recent folders appear as chips above the tree.

Tick the folders to analyze, or click **Select all** to tick every folder that still has photos to analyze (the button then reads **Select none**). Each shows how many of its photos are done, for example **0/36**. The dots say where each folder stands (click the ⓘ next to the heading for the key):

- filled: already analyzed,
- half-filled: partly analyzed,
- empty: not analyzed yet,
- grey: not ticked,
- red: some photos failed last time.

A partly analyzed folder picks up where it left off. Photos already done aren't redone.

## 2. Settings

![Step 2: three questions about the shoot, which subjects, whether to identify species and where, and how many subjects per photo](step-2-settings.webp)

Three questions about the shoot:

- **What subjects does this shoot contain?** **Birds only**, or **Birds and other wildlife** to also name mammals and other animals, such as squirrels, deer and bears. Wildlife adds a little time.
- **Should Kestrel identify the bird species?** **Yes, identify species**, or **No, skip it**, which is faster. Finding birds and scoring them works the same either way. If you say yes, **Where were these photos taken?** narrows the species to the right part of the world. See [Choose your bird region](/docs/bird-regions/).
- **How many subjects should Kestrel analyze in each photo?** Up to 10 to start with. Lower it for flock shots where you only care about the nearest few birds; each extra bird adds time.

Everything else is under **All settings**. You rarely need it, and a dot marks any option you have changed from the recommended value:

- **Use the GPU when available** speeds things up on most computers, and Kestrel remembers your choice next time. Turn it off if analysis is unstable. See [Make analysis faster](/docs/faster-analysis/).
- **Photos to load ahead** keeps analysis moving. Lower it if your computer feels sluggish while Kestrel works.
- **Retry failed photos** tries again on photos that failed last time.
- **Detection confidence** is how sure Kestrel must be that it found an animal. Kestrel recommends 0.15; higher values miss real birds.
- **Exposure correction** is how far Kestrel may brighten or darken the bird in its crops: **Lenient** (±3 stops), **Balanced** (±5) or **Aggressive** (±8).
- **Seconds between shots in one scene** and **Start a new scene after a pause of** decide how bursts are grouped. You can regroup later without analyzing again; see [Fix scenes and capture times](/docs/fix-scenes/).
- **Thumbnail size** and **Thumbnail JPEG quality** set the size of the previews Kestrel saves.

## 3. Run

![Step 3: This computer, about 5 minutes on your GPU, and Cloud Compute, as fast as 2 minutes, side by side, with what will happen to each folder](step-3-run.webp)

Choose where it runs. Each choice shows an estimated time:

- **This computer** is free. Your computer stays busy until it finishes, at around a second a photo on a recent laptop with GPU acceleration, and longer without a GPU.
- **Cloud Compute** uploads the photos and frees up your computer. It needs you to sign in, and it's retiring on January 31, 2027. **Test my upload speed** improves its estimate. See [Analyze in the cloud with Cloud Compute](/docs/cloud-compute/).

**What will happen** lists each folder and what Kestrel will do with it. Then click **Analyze N folders**.

## While it runs

The **Analysis Queue** panel at the bottom of the window shows each folder's progress. **Pause** and resume, **Live** to watch each photo being analyzed, or **Cancel** what's left.

You can browse other folders while Kestrel works. If the GPU fails partway through, Kestrel goes back to analyzing one photo at a time on its own.

## Analyze while your card is still copying

You don't have to wait for the copy to end. Add the folder and start as soon as the first photos are in it, and Kestrel analyzes each photo once it has fully arrived.

- The queue shows how far it has got, for example **4 of 17 so far**.
- Kestrel finishes 30 seconds after the last new photo arrives. To stop waiting sooner, click **Finish now**. Photos you copy later can be added by analyzing the folder again.
- Photos can arrive in any order and still end up in the right scenes. Scenes you've already named, tagged or reviewed are never split or merged.

This works for **This computer**. For [Cloud Compute](/docs/cloud-compute/), let the copy end first.

## Analyzing a folder again

Folders that are already done are skipped, so you can't lose your work by accident. To start one over, tick **Also analyze folders that are already done** in step 3. This erases the folder's ratings, decisions and scene names, so Kestrel asks you to confirm with **Erase data & analyze**.

You usually don't need to. Without analyzing again you can:

- change the species region: **Re-score species**, see [Choose your bird region](/docs/bird-regions/),
- regroup scenes or fix a wrong camera clock: see [Fix scenes and capture times](/docs/fix-scenes/),
- make the star ratings stricter or more generous: see [Scenes, Quality and star ratings](/docs/scenes-and-sharpness/).

Folders analyzed with an older version of Kestrel can be upgraded instead, from **Folder Actions → Upgrade to analysis version 4.0**, or in step 1, where an older folder offers **Upgrade to analysis version 4.0 (fast, keeps your culls)**. Upgrading reads the crops Kestrel already saved, scores their sharpness with the new quality model, and updates species and smart search. It's much quicker than a full analysis, and it keeps your ratings, decisions and edited tags. Sharpness scored from saved crops can differ a little from a full analysis. Upgrades run on your computer, never on Cloud Compute.

## Which photos can Kestrel read?

RAW files from almost every camera, plus JPEG, PNG and TIFF. See [Cameras and RAW files](/docs/cameras-and-raw/).
