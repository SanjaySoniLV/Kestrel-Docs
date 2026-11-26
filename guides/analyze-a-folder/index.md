---
title: "Analyze a Folder of Photos"
date: 2026-11-26
section: guides
tags: [Desktop]
excerpt: "Pick the folders from your outing, answer a few questions about the shoot, and let Kestrel find, rank and identify the birds."
draft: true
topic: analyzing
order: 20
---
Analysis is where Kestrel does its work: it finds every bird in every photo, scores how sharp each one is, suggests a species, and groups your bursts into scenes. You do this once per folder. After that, the folder opens in seconds.

## 1. Open the Analyze Folders window

Click **🔬 Analyze Folders…** at the top left. The window has three columns: the folders on the left, your settings in the middle, and a preview of the job on the right.

![The Analyze Folders window with one folder ticked, the Review settings questions in the middle and the job preview on the right](analyze-folders-dialog.png)

## 2. Choose your folders

Click **+ 📂 Add Folders…** and pick a folder. You can pick a single outing, or a parent folder that holds many outings; Kestrel shows every folder inside it as a tree.

Tick the folders you want to analyze. Each one shows how many photos it holds and how many are already done (for example **0/36**). The colored dots tell you where each folder stands:

| Dot | Meaning |
|---|---|
| Solid | Done: every photo has been analyzed |
| Half-filled | Partial: some photos are done, some aren't |
| Outline | Not started yet |
| Grey outline | Not queued (not ticked) |
| Red | Errored: some photos couldn't be read |
| Faint dot | No photos in this folder |

Folders that are partly done pick up where they left off. Photos that were already analyzed aren't redone.

## 3. Answer the questions about your shoot

The middle column asks about your photos rather than about settings:

- **What subjects does this shoot contain?** Choose **Birds only**, or **Birds and other wildlife** to also name more than 1,200 kinds of non-bird animals, such as squirrels, deer and bears. Including wildlife adds a little time.
- **Should Kestrel identify the bird species?** **Yes, identify species** suggests a species for every bird. **No, skip species identification** is faster; finding birds and scoring sharpness work exactly the same either way.
- **Where were these photos taken?** Narrowing the list of possible species to the place you were birding makes identification more accurate. [Choose your bird region](/notes/bird-regions/) explains the options.
- **How many subjects should Kestrel analyze in each image?** Kestrel looks at up to this many birds per photo (10 to start with). Lower it for flock shots where you only care about the nearest few birds; each extra bird adds time.

## 4. More options (you can usually skip these)

Under **More options** are settings that most people never need to change:

- **Use GPU when available** lets Kestrel use your graphics card to speed things up. Turn it off if analysis is unstable on your computer.
- **Photos to load ahead** (1 to 5) keeps analysis moving. Lower it if your computer feels sluggish while Kestrel works.
- **Re-attempt errored images** tries again on any photo that failed last time.
- **Detection model**: **Accurate (recommended)** is right for almost every shoot. **Fast** finishes sooner but misses distant and partly hidden birds.
- **Detection confidence** is how sure Kestrel must be that it found an animal. Kestrel suggests **0.15**; higher values miss real birds.
- **Exposure correction** controls how strongly Kestrel brightens or darkens the bird in its saved crops. **Balanced** suits most photos.
- **Seconds between shots in one scene** (1 second to start with) and **Start a new scene after a pause of** decide how bursts are grouped. You can change grouping later without re-analyzing; see [Scenes, sharpness and star ratings](/notes/scenes-and-sharpness/).
- **Thumbnail width** and **Thumbnail JPEG compression** set the size and quality of the preview images Kestrel saves in the `.kestrel` folder.

## 5. Choose where to run it

At the bottom right, pick a destination:

- **💻 Local Analysis** runs on your computer, for free.
- **☁ Cloud Analysis** uploads the photos to Project Kestrel's cloud so your computer is free for other things. This is the paid [Cloud Compute](/cloud) add-on and needs you to sign in.

The summary above shows how many images and folders you've queued. Then click **➕ Add to Local Analysis Queue**.

## 6. While it runs

A small **🔬 Analysis Queue** panel appears at the bottom of the window with progress for each folder. From there you can:

- **Pause** and resume.
- Open **Live** to watch Kestrel's detections as each photo is processed.
- **Cancel** the remaining work.

You can keep browsing other folders while Kestrel works. If nothing else is open, the folder being analyzed appears on its own as soon as it starts.

How long it takes depends on your computer, the number of photos, and how many birds are in each one. Big batches are a good job to leave running overnight.

## Analyzing a folder again

Folders that are already fully analyzed are skipped, so you can't lose your work by accident. If you really want to start a folder over (for example, after changing the detection settings), tick **Re-analyze fully-analyzed folders** in the summary. Kestrel will ask you to confirm with **Erase data & analyze**, because this **erases your ratings, culling decisions and scene names** for those folders.

You don't need to re-analyze to:

- change the species region (use **Re-score species**, see [Choose your bird region](/notes/bird-regions/)),
- regroup scenes, or fix a wrong camera clock (both are under **Folder Actions → Change Settings…**),
- switch star-rating strictness (in **Settings**).

Folders analyzed with an older version of Kestrel show an **✨ Upgrade to 3.0** button in their header. Upgrading reuses the crops Kestrel already saved, so it's much quicker than starting over, and it keeps your ratings, culls and tags.

## Which photos can Kestrel read?

RAW files from most cameras (including `.CR2`, `.CR3`, `.NEF`, `.ARW`, `.DNG`, `.ORF`, `.RW2`, `.RAF` and `.PEF`), plus JPEG, PNG and TIFF. RAW files give the most accurate sharpness scores. Nikon's High Efficiency RAW setting isn't supported yet; see [Nikon High Efficiency RAW Files](/notes/nikon-unsupported-raws/).
