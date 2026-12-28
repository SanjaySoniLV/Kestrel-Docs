---
title: "Install Kestrel and take a first look"
checked: "8.0.0"
updated: 2026-12-27
topic: getting-started
order: 1
excerpt: "Get Project Kestrel onto your Mac or Windows PC, open it for the first time, and analyze your first folder of bird photos."
---
Project Kestrel is a free, open-source app that sorts through your bird photos on your own computer. It finds the birds, groups each burst into a scene, scores how sharp each bird is and suggests a species. This page gets you from download to your first analyzed folder.

> **Everything runs on your computer.** You don't need an account or an internet connection to analyze, browse and cull your photos. You only sign in if you choose to use [Cloud Compute](/docs/cloud-compute/) or [Perch](/docs/perch-introduction/).

## Check your computer

- **Mac:** a Mac with Apple silicon (M1 or newer) running macOS 14 or later. Intel Macs are no longer supported.
- **Windows:** Windows 10 (version 1809) or newer, with more than 8 GB of memory.
- **Linux:** there's no packaged build, but you can run Kestrel from source. The [GitHub page](https://github.com/SanjaySoniLV/ProjectKestrel) explains how.

Kestrel reads RAW files from almost every camera maker, plus JPEG, PNG and TIFF. See [Cameras and RAW files](/docs/cameras-and-raw/).

## Install on a Mac

You have two choices, and they are the same app:

- **The Mac App Store.** A paid listing that updates itself. Buying it is a way to help fund Kestrel. [Why it's paid](/notes/app-store-release/).
- **A free download** from the [Download page](/download). Open the `.dmg` file, drag Kestrel into your Applications folder, and open it from there. The free download doesn't update itself, so check the Download page now and then.

## Install on Windows

Get Kestrel from the Microsoft Store, using the button on the [Download page](/download). The Store keeps it up to date. The older `.exe` installer has been retired. [Here's why](/notes/windows-installer-retirement/).

## The first time you open Kestrel

A short tutorial starts on its own. It loads a few sample bird photos, so you can try scenes, ratings and filters without touching your own pictures. It also asks **where you usually photograph birds**, so that species names suit your part of the world. You can change that later in **Settings → Species**. See [Choose your bird region](/docs/bird-regions/).

![The tutorial chooser offering "Just the basics" or "Walk me through everything"](tutorial-chooser.webp)

- **Just the basics** is about eight quick steps: scenes, ratings, the filter bar and picking your photo editor.
- **Walk me through everything** adds bird crops, RAW zoom, search, merging scenes, Cull mode and writing metadata for your editor.

Replay it any time with the **Tutorial** button at the bottom left.

## Analyze your first folder

To see these steps on screen first, watch [Your first folder](https://youtu.be/mYGdFrnsmnQ) on YouTube. It goes from adding a folder to looking around your scenes.

1. Click **Analyze folders…** at the top left.
2. Click **Add folders…** and choose a folder of bird photos. Kestrel finds every subfolder inside it.
3. Click **Next: check settings**, answer the three questions about the shoot, then click **Next** again.
4. Choose **This computer** and click **Analyze folders**.

Kestrel takes around a second per photo on a recent laptop with GPU acceleration, and longer without a GPU. You can start while your card is still copying, and browse folders that have finished while the rest carry on. [Analyze a folder](/docs/analyze-a-folder/) explains each step.

Kestrel never changes your original photos while it analyzes. It saves what it finds in a hidden `.kestrel` folder inside each photo folder. [Where Kestrel keeps your data](/docs/data-and-storage/) explains what's in it.

## Look around

When the analysis finishes, your outing opens as a timeline. Each card is a **scene**, a group of photos taken together. [A tour of the main window](/docs/main-window/) names every part.

![The timeline, with scene cards grouped by the time they were taken](/assets/app/timeline.webp)

Open a scene to compare its photos. They run from sharpest to blurriest, with a close-up of the bird beside the photo, so you can look at the pose and the light. See [The scene viewer](/docs/scene-viewer/).

![A scene open in the viewer, with the photo on the left, a close-up of the bird on the right and the other photos along the bottom](/assets/app/scene.webp)

When you're ready to choose what to keep, click **Enter Cull mode** in the folder's header. Kestrel makes starting picks, and you check them scene by scene. Nothing is ever deleted. See [Cull a folder with Cull mode](/docs/cull-mode/).

![Cull mode, with scenes listed on the left and the photos of the current scene along the bottom](/assets/app/cull-mode.webp)

To find a photo later, type a bird's name in the search box, or describe what you remember, such as "feeding from a flower". See [Smart search](/docs/smart-search/).

![Search results for a described photo, with the best matches first](/assets/app/search.webp)

## A question you'll see later

After your first analysis, Kestrel asks whether you'd like to share anonymous usage statistics. It's optional, and you can change your answer in **Settings → Privacy**.

## Next steps

- [How Kestrel fits into my workflow](/docs/workflow/)
- [A tour of the main window](/docs/main-window/)
- [Share an outing with Perch](/docs/perch-introduction/)
