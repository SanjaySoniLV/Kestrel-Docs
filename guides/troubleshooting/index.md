---
title: "Troubleshooting and feedback"
checked: "8.0.0"
updated: 2026-12-27
topic: troubleshooting
order: 1
excerpt: "Quick fixes for common problems, and how to send feedback, a bug report or your logs from inside the app."
---
Most problems have a quick fix. If yours isn't here, send feedback from the app: it's read by the person who makes Kestrel.

## Common problems

**Analysis is slow.** Around a second a photo is normal on a recent laptop with GPU acceleration. Photos with many birds, and computers without a GPU, take longer. See [Make analysis faster](/docs/faster-analysis/).

**Analysis stops or crashes.** Turn off **Use the GPU when available** under **All settings** in the Analyze window and try again. On Windows, also turn off **Enhanced GPU performance** in **Settings → Performance** if you set it up. If Kestrel closes without warning, see [Kestrel keeps closing while it analyzes](/docs/gpu-crashes/).

**Kestrel can't find my photos.** Check the files are really in the folder, not only in iCloud or the Photos library. See [Cameras and RAW files](/docs/cameras-and-raw/).

**A folder I analyzed doesn't appear.** It may sit deeper than Kestrel looks. Raise **Folder levels to show** in **Settings → General**, then add the folder again.

**Kestrel didn't find the bird.** Very small, distant or hidden birds can be missed. Lower **Detection confidence** under **All settings** in the Analyze window, then analyze the folder again; Kestrel recommends 0.15.

**The species is wrong.** Check your [bird region](/docs/bird-regions/), then fix the tag in the [scene viewer](/docs/scene-viewer/). Kestrel's suggestion is a head start, not a verified record.

**The stars are too harsh or too generous.** Change the **Rating style** in **Settings → Star ratings**. It applies straight away. See [Scenes, Quality and star ratings](/docs/scenes-and-sharpness/).

**My editor doesn't show Kestrel's ratings.** Write photo metadata before importing, or ask the editor to read it again. See [Send your picks to Lightroom or another editor](/docs/metadata-help/).

**Kestrel says a folder needs repair.** You moved, renamed or deleted photos outside Kestrel. See [Where Kestrel keeps your data](/docs/data-and-storage/).

**Nikon files give poor results.** See [Nikon High Efficiency RAW files](/docs/nikon-unsupported-raws/).

**Canon EOS R6 Mark III photos look pink or magenta.** Version 8.0 fixes this for photos you analyze from now on. See [Canon EOS R6 Mark III: pink or magenta photos](/docs/canon-r6-mark-iii/).

## Still stuck? Tell me

Project Kestrel is made by one person, and every message gets read. The **Feedback** button inside the app is the fastest way to reach me, because it can attach the logs that show what went wrong.

## Send feedback from the app

1. Click **Feedback** at the bottom left of the main window.
2. Pick what it's about: **Something's wrong**, **An idea**, **Something I like**, **A translation problem**, **My story** (how you use Kestrel, with a box to tick if it may be shared on the Kestrel website) or **Something else**.
3. Under **Tell us more**, describe it. This is the only required box.
4. Fill in **Your email (optional)** if you'd like an answer and you're not signed in.
5. Click **Send anonymously**, or **Send** if **Send as my account** is on.

![The Send feedback window with Something's wrong picked, a description filled in, and Include recent logs switched on](feedback-dialog.webp)

### What makes a good bug report

You don't need to be technical. A few plain sentences help most:

- What you were trying to do.
- What you expected to happen.
- What happened instead, including any message on screen.
- The kind of files (RAW or JPEG, and which camera), and roughly how many photos.

### The options

- **Include recent logs** attaches Kestrel's own log files from your last three times using the app. It's switched on for you when you choose **Something's wrong**, and it's the single most useful thing for tracking down a problem. Before the logs leave your computer, Kestrel replaces your computer user name in any file paths with `[REDACTED]`. Folder and file names further along a path can still appear, so switch it off if those are private.
- **Attach a screenshot** lets you pick an image file to include: a PNG, JPEG or WebP under 10 MB. A screenshot of an error message or of something that looks wrong is very helpful.
- **Case reference, if any**: if you've already been in touch and got a reference like **K-1042**, add it so your new message is matched with the earlier one.
- **Send as my account** sends the report from your Project Kestrel account, so I can reply to you and keep your logs and screenshot together with your report. You need to be [signed in](/docs/your-account/) to use it. Otherwise the report is anonymous, and the only way I can reply is the email address you typed, if any.

After sending, Kestrel shows a short confirmation. If it gives you a case reference, note it down.

## Crash reports

If Kestrel crashed the last time you used it, it notices when you open it again and asks whether to send a crash report. Saying yes helps a lot. The **Send crash reports** option in **Settings → Privacy** controls whether Kestrel sends crash reports at all.

## GPU problems during analysis

If analysis has trouble with your graphics card, a strip appears in the **Analysis Queue** panel with a **Report a problem** button. Clicking it opens the feedback form and adds the GPU details to the log that goes with the report, so the text box starts empty. Add what you saw, or send it as it is.

## If you can't use the app's Feedback button

If Kestrel won't open at all, use the [contact form](/contact) on this website instead. It helps to include:

- your operating system (Windows or macOS, and the version),
- how you installed Kestrel (Microsoft Store, Apple App Store or direct download),
- what happens when you try to open it.

If I ask for log files, they're in a hidden folder called `.kestrel`, inside a `logs` folder, in your user's home folder. Each run of the app writes one file whose name starts with `kestrel_runtime_`.

## What happens next

I read everything. Bug reports with logs usually get looked at first, because they can be investigated straight away. Fixes go into the next release, and the [Release history](/docs/release-history/) lists what each release changed.
