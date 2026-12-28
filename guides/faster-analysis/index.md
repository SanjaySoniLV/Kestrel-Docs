---
title: "Make analysis faster"
checked: "8.0.0"
updated: 2026-12-27
topic: analyzing
order: 3
excerpt: "What decides how long analysis takes, and the settings that speed it up: the GPU, Fast RAW analysis, Enhanced GPU performance on Windows, and Cloud Compute."
---
Kestrel looks hard at every photo: it finds each bird, outlines it, scores it and names it. On a recent laptop with GPU acceleration that takes around a second a photo, so 1,500 photos is roughly half an hour. Without a GPU it takes longer. Here is what makes it faster or slower, and what you can change.

## What takes the time

- **Number of photos.** Time grows with the size of the folder.
- **Birds per photo.** Each bird is scored on its own, so a flock shot takes longer than a portrait. Lowering **How many subjects should Kestrel analyze in each photo?** in the [Analyze window](/docs/analyze-a-folder/) helps with flocks.
- **RAW files.** Decoding a RAW file is slower than reading a JPEG, but gives better scores.
- **Extras.** Identifying species, finding other wildlife and indexing whole photos for search each add a little.

You can start while your card is still copying, and browse folders that have finished while the rest carry on. Without a GPU, start a big folder before dinner or bed.

## Use the GPU

**Use the GPU when available** (in the Analyze window, under **All settings**) is on to start with, and Kestrel remembers your choice between launches. It uses your graphics hardware, and is the biggest single speed-up. On a Mac it uses Apple's own acceleration. Turn it off only if analysis is unstable on your computer.

## The Performance settings

Open **Settings → Performance**. These apply to the next analysis you start.

![Settings, Performance section: Fast RAW analysis, and where the species and search models run](settings-performance.webp)

- **Fast RAW analysis** analyzes the JPEG preview your camera stores inside each RAW file, instead of decoding the RAW. It's much faster, and Quality scores are largely the same. But highlight recovery is skipped, and some older cameras store only a small preview, which gives poorer results. Cloud Compute always uses the full RAW.
- **Species and search models run on** chooses where species identification and search run when the GPU is on. **Auto** is right for almost everyone: the GPU on Windows, and the CPU on a Mac, where the GPU can't run these models.
- **Enhanced GPU performance** (Windows only, experimental) uses extra GPU software made for your graphics hardware. Click **Set up enhanced GPU performance**: Kestrel downloads the software from Windows and tests its models on your computer. It's turned on only if it really is faster. If anything goes wrong later, Kestrel goes back to standard GPU acceleration on its own. **After updating to version 8.0, click Run setup again** to get the full speed. Until you do, Kestrel uses standard GPU acceleration.

If the GPU fails while Kestrel is analyzing, Kestrel goes back to one photo at a time for a while, which is slower but safer. If a GPU driver refuses a model, Kestrel runs that part on the CPU and the folder still analyzes, more slowly. **Settings → Performance** says when some steps are on the CPU. If **Advanced diagnostics** finds the GPU gives different results from the CPU, it offers **Turn off the GPU for analysis**.

If setup doesn't finish, Kestrel offers **Send bug report**. The report includes the GPU options Windows offered, which helps support more hardware.

## Don't want to wait?

[Cloud Compute](/docs/cloud-compute/) analyzes your photos on fast cloud GPUs while your computer is free for other things. It's a paid add-on. The Analyze window shows an estimate for both, side by side, before you start.

## If analysis stops or crashes

- Turn off **Use the GPU when available** and try again.
- On Windows, if you set up Enhanced GPU performance, turn it off in **Settings → Performance**.
- If your graphics driver keeps crashing on Windows, see [Kestrel keeps closing while it analyzes](/docs/gpu-crashes/).
- Tick **Retry failed photos** to try photos that failed again.

If it still fails, [send a bug report](/docs/troubleshooting/) with your logs.
