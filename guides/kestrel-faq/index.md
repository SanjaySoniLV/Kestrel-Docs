---
title: "Frequently Asked Questions"
date: 2026-11-26
section: guides
tags: [Desktop, Perch, Cloud Compute]
excerpt: "Short answers to the questions people ask most about Project Kestrel: cost, privacy, cameras, accuracy and how it fits with your photo editor."
draft: true
topic: faq
order: 90
---
Short answers, with links to the longer guides.

## Is Kestrel really free?

Yes. The desktop app is free and open source (AGPLv3), and updates are free too. Two things cost money, and both are optional:

- The **Apple App Store** version is a paid listing with automatic updates. It's the same app as the free direct download; buying it is a way to support the project. [Why it's paid](/notes/app-store-release/).
- **Cloud Compute**, which analyzes your photos on a fast cloud GPU instead of your own computer. See [Cloud Compute](/cloud).

[Perch](/notes/perch-introduction/) is free.

## Does Kestrel upload my photos?

Not unless you ask it to. Analyzing, browsing and culling all happen on your own computer, and Kestrel works without an internet connection.

Photos only leave your computer if you choose to:

- **Share with Perch**, which uploads small preview images (never your originals or RAW files), or
- use **Cloud Analysis**, which uploads the photos you queue so they can be analyzed in the cloud.

Usage statistics are off unless you opt in, and they never include file names, folder paths or images.

## Will Kestrel change or delete my photos?

It never deletes them. It writes its results into a hidden `.kestrel` folder beside your photos and leaves the originals alone. The only times it touches photo files are when you explicitly ask it to:

- **Move Rejects to Folder** at the end of culling moves rejected files into a `_KESTREL_Rejects` subfolder (and can move them back).
- Writing metadata can, if you tick that option, embed ratings inside JPEG files. RAW files are never modified.

[Data & Storage](/notes/data-and-storage/) explains the `.kestrel` folder and how to remove it.

## Which cameras and file types work?

RAW files from most cameras, including Canon, Nikon, Sony, Fujifilm, Olympus/OM System, Panasonic, Pentax and DNG, plus JPEG, PNG and TIFF. Nikon's High Efficiency RAW setting isn't supported yet: see [Nikon High Efficiency RAW Files](/notes/nikon-unsupported-raws/).

## Does it use my graphics card?

Yes, when it can. **Use GPU when available** is on by default in the Analyze Folders window. Turn it off there if analysis is unstable on your computer.

## How good is the species identification?

Good, but not infallible. Kestrel suggests a species for every bird; it doesn't verify a sighting. It does best when you [tell it where you were birding](/notes/bird-regions/), and on clear views of the bird. Treat its suggestions as a head start, and check rarities or anything you plan to submit to a records committee or checklist.

## Does it judge whether my photo is good?

No. The quality score measures how **sharp and in focus** the bird is. It doesn't judge composition, light or behavior; those are up to you. [Scenes, sharpness and star ratings](/notes/scenes-and-sharpness/) explains the score.

## Can it find animals other than birds?

Yes. In the Analyze Folders window, answer **Birds and other wildlife** to also find and name more than 1,200 kinds of mammals and other animals.

## How do I get my ratings into Lightroom, darktable or Capture One?

Write XMP sidecar files, from the end of the [Culling Assistant](/notes/culling-assistant/) or from **Folder Actions → Write Photo Metadata**. Do it **before** you import the photos into your editor. [Understanding XMP Metadata](/notes/metadata-help/) has details for each editor.

## Something isn't working. Who do I tell?

Use the **Feedback** button in the app. [Send feedback, a bug report or your logs](/notes/send-feedback/) explains what to include.
