---
title: "Install Kestrel and Take a First Look"
date: 2026-11-26
section: guides
tags: [Desktop]
excerpt: "Get Project Kestrel onto your Windows PC or Mac, open it for the first time, and find your way around the main window."
draft: true
topic: getting-started
order: 10
---
Project Kestrel is a free, open-source app that sorts through your bird photos on your own computer. It finds the birds, groups each burst into a scene, ranks every photo by how sharp the bird is, and suggests a species. This page gets you from download to your first look around.

> **Everything runs on your computer.** Kestrel doesn't need an account or an internet connection to analyze and browse your photos. You only sign in if you choose to use [Perch](/notes/perch-introduction/) or Cloud Compute.

## Get the app

Head to the [Download page](/download) and pick your system.

### Windows

Get Kestrel from the **Microsoft Store**. Search for "Project Kestrel", or use the button on the Download page. The Store keeps Kestrel up to date for you.

The older stand-alone `.exe` installer is being retired. [Here's why](/notes/windows-installer-retirement/).

### Mac

You have two choices, and they're the same app:

- **The Apple App Store.** A paid listing that includes automatic updates. Buying it is a way to support the project. [More about the App Store version](/notes/app-store-release/).
- **A free direct download** (`.dmg`) from the Download page. Open the file, drag Kestrel into your Applications folder, and launch it from there. Direct downloads don't update themselves, so check the Download page now and then.

Recent versions need macOS 14 (Sonoma) or later on Apple Silicon Macs. Intel Macs can still use an older build from the Download page.

### Linux

There's no packaged Linux build, but you can run Kestrel from source. The [GitHub page](https://github.com/SanjaySoniLV/ProjectKestrel) explains how.

## Opening Kestrel for the first time

The first time Kestrel opens, a short tutorial starts on its own. It loads a few sample bird photos so you can try scenes, ratings and filters without touching your own pictures. Follow along, or click **Skip Tour** to jump straight in.

You can replay the tour at any time with the **Tutorial** button at the bottom left. Kestrel will ask which version you'd like:

![The tutorial chooser offering "Just the basics" or "Walk me through everything"](tutorial-chooser.png)

- **Just the basics** is about eight quick steps: scenes, ratings, the filter bar, and picking your photo editor.
- **Walk me through everything** adds crop navigation, RAW zoom, library-wide search, merging scenes, the Culling Assistant and writing metadata for your editor.

## A quick tour of the main window

![Kestrel's main window before any folders are loaded, with the Analyze Folders and Load Folders buttons on the left](welcome-screen.png)

On the left:

- **🔬 Analyze Folders…** sends new photos through Kestrel. Start here with a fresh card's worth of photos. See [Analyze a folder of photos](/notes/analyze-a-folder/).
- **+ 📂 Load Folders…** opens folders Kestrel has already analyzed, so you can browse and cull them. Pick a parent folder (say, your whole "Birding" folder) and Kestrel finds every analyzed folder inside it, so you can search across all your outings at once.
- Along the bottom: **⚙ Settings**, **Feedback**, **Tutorial** and **💛 Support**.

On the right, until you load a folder, you'll see a rotating set of tips. After an update, a **What's New** card shows what changed.

At the top right, **Sign In** is only needed for Perch and Cloud Compute.

## Where Kestrel keeps its work

When Kestrel analyzes a folder, it saves its results in a hidden `.kestrel` folder inside that photo folder. Your original photos aren't changed, moved or renamed unless you ask Kestrel to (for example, by moving rejects into a subfolder at the end of culling). [Data & Storage](/notes/data-and-storage/) explains what's inside and how to remove it.

## A question you'll see later

After your first analysis finishes, Kestrel asks whether you'd like to share anonymous usage statistics. It's entirely optional, and you can change your answer later in **Settings → Analytics & Privacy**.

## Next steps

- [Analyze a folder of photos](/notes/analyze-a-folder/)
- [Scenes, sharpness and star ratings](/notes/scenes-and-sharpness/)
- [Choose your bird region](/notes/bird-regions/)
