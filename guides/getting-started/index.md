---
title: "Install Kestrel and take a first look"
checked: "7.3.0"
updated: 2026-11-28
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

1. Click **Analyze folders…** at the top left.
2. Click **Add folders…** and choose a folder of bird photos. Kestrel finds every subfolder inside it.
3. Click **Next: check settings**, answer the three questions about the shoot, then click **Next** again.
4. Choose **This computer** and click **Analyze folders**.

Kestrel takes a few seconds per photo, so a big card is a good one to start before dinner. You can browse folders that have finished while the rest carry on. [Analyze a folder](/docs/analyze-a-folder/) explains each step.

Kestrel never changes your original photos while it analyzes. It saves what it finds in a hidden `.kestrel` folder inside each photo folder. [Where Kestrel keeps your data](/docs/data-and-storage/) explains what's in it.

## A question you'll see later

After your first analysis, Kestrel asks whether you'd like to share anonymous usage statistics. It's optional, and you can change your answer in **Settings → Privacy**.

## Next steps

- [How Kestrel fits into my workflow](/docs/workflow/)
- [A tour of the main window](/docs/main-window/)
- [Cull a folder with Cull mode](/docs/cull-mode/)
