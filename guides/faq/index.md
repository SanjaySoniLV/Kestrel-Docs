---
title: "Frequently asked questions"
checked: "8.0.0"
updated: 2026-12-28
topic: faq
order: 1
excerpt: "Short answers about cost, privacy, cameras, RAW and JPEG pairs, Apple Photos, how long analysis takes, and how Kestrel fits with your photo editor."
---
Short answers, with links to the longer pages.

## Is Kestrel really free?

Yes. The desktop app is free and open source, and updates are free. Two things cost money, and both are optional:

- The **Mac App Store** version is a paid listing with automatic updates. It is the same app as the free download, and buying it helps fund development. [Why it is paid](/notes/app-store-release/).
- **Cloud Compute** analyzes your photos on a fast cloud GPU instead of your own computer. See [Cloud Compute plans and your photos](/docs/cloud-compute-plans/).

## Which computers does it run on?

Macs with Apple silicon (M1 or newer) on macOS 14 or later, and Windows 10 (version 1809) or newer with more than 8 GB of memory. Intel Macs are no longer supported. On Linux you can run it from source. See [Install Kestrel and take a first look](/docs/getting-started/).

## Do I need an account?

No. Analyzing, browsing and culling need no account and no internet. You only sign in for Cloud Compute or Perch. See [Your account](/docs/your-account/).

## Does Kestrel upload my photos?

Not unless you ask it to. Analyzing, browsing and culling all happen on your own computer, and Kestrel works without an internet connection.

Photos only leave your computer if you choose to share an outing with Perch or send a folder to Cloud Compute. Usage statistics are off unless you opt in, and they never include file names, folder paths or images.

## Will Kestrel change or delete my photos?

It never deletes them. It saves its results in a hidden `.kestrel` folder beside your photos and leaves the originals alone. It only touches photo files when you ask: moving rejected photos into a folder at the end of culling, or writing a rating into a JPEG if you turn that option on. RAW files are never modified. [Where Kestrel keeps your data](/docs/data-and-storage/) explains the `.kestrel` folder and how to remove it.

## Which cameras and file types work?

JPEG and PNG, plus RAW files from Canon, Nikon, Sony, Fujifilm, Olympus, Panasonic, Pentax, Leica, Sigma and DNG, among others. [Cameras and RAW files](/docs/cameras-and-raw/) has the full list. For Nikon's High Efficiency setting, Kestrel uses the JPEG inside the file, see [Nikon High Efficiency RAW files](/docs/nikon-unsupported-raws/).

## What happens when I shoot RAW and JPEG together?

Kestrel looks at the RAW file by default, because it holds more detail for judging sharpness and exposure. If you would rather use the JPEG of each pair, Kestrel can do that and finish faster, but we don't recommend it, because scores are less reliable on JPEGs that your camera has already sharpened.

## Does Kestrel work with Apple Photos?

Not directly. Kestrel works on folders of photo files. If your pictures live in the Photos app, export the originals to a folder first, then point Kestrel at that folder. Photos that exist only in iCloud need to be downloaded before Kestrel can see them.

## What happens to my Lightroom or other catalog?

Nothing. Kestrel doesn't read or change your catalog. It can write its star ratings and labels into standard XMP sidecar files next to your photos. Lightroom, Capture One and darktable can read those files. Write them before you import the photos into your editor. [Send your picks to Lightroom or another editor](/docs/metadata-help/) has the details for each program.

## How long does analysis take?

Plan on around a second per photo on a recent laptop with GPU acceleration, so 1,500 photos takes roughly half an hour. Photos with several birds take longer, and so does a computer without a GPU. You can start while your card is still copying. [Cloud Compute](/docs/cloud-compute/) is there if you would rather not wait, and [Make analysis faster](/docs/faster-analysis/) has other tips.

## Does it use my graphics card?

Yes, when it can. **Use the GPU when available** is on to start with, under **All settings** in the Analyze window. Turn it off there if analysis is unstable on your computer. See [Make analysis faster](/docs/faster-analysis/).

## How good is the species identification?

Good, but not perfect. Kestrel suggests a species for each bird, and it does best on a clear view of the bird. Treat it as a head start, and double-check rare birds or anything you plan to submit to a checklist.

## Does it judge whether my photo is good?

It measures how sharp and in focus the bird is. It doesn't judge composition, light or behavior. Those are up to you.

## Does Kestrel come in my language?

Kestrel's menus and messages come in 15 languages besides English, and bird names in 27. Change them in **Settings → General**. The translations are machine-made, so some wording may be off. See [Use Kestrel in your language](/docs/languages/).

## Do my stats leave my computer?

Not unless you turn on **Sync my stats to my account**. Even then, only counts, capture dates and species names are sent. Bird thumbnails, file names and folder locations stay on your computer. See [Your stats and Kestrel Rewind](/docs/stats-and-rewind/).

## Something isn't working. Who do I tell?

Use the feedback button in the app. It is the quickest way to reach me, and I read everything. You can also [contact me](/contact). [Troubleshooting and feedback](/docs/troubleshooting/) covers the common problems.
