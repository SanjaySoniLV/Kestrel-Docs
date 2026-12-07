---
title: "Where Kestrel keeps your data"
checked: "7.3.0"
updated: 2026-12-07
topic: settings-and-data
order: 3
excerpt: "The hidden .kestrel folder beside your photos, per-folder settings, repairing a folder after you move or rename photos, upgrading older folders, and removing Kestrel's data."
---
Kestrel keeps everything it learns about a folder in a hidden `.kestrel` folder inside that folder. Your photos stay where they are, unchanged. Because the analysis travels with the photos, you can move a whole outing folder to another drive or computer and open it there.

## What's in the .kestrel folder

- **The analysis**: each photo's birds, Quality scores, species, scenes and capture times.
- **Your work**: star ratings, accept and reject decisions, favorites, scene names, species tags and Cull mode passes.
- **Previews**: a resized copy of each photo and a crop of each bird, which is what the app shows you, plus the data that makes search work.
- **RAW previews**: full-size previews of RAW files, if **Save RAW previews for faster loading** is on in **Settings → Previews**. These take the most space; turn the setting off to save disk space.

On a Mac, press <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>.</kbd> in Finder to see hidden folders. On Windows, choose **View → Show → Hidden items** in File Explorer.

## What Kestrel changes in your photo folder

Nothing, unless you ask it to:

- **Move rejected photos to _KESTREL_Rejects** at the end of a Cull mode pass moves rejects into that subfolder. [Culling history](/docs/culling-history/) can move them back.
- **Write Photo Metadata** adds a small `.xmp` file beside each photo. See [Send your picks to Lightroom or another editor](/docs/metadata-help/).
- **Also embed metadata into JPEG originals**, which you tick each time, writes into JPEG files.

Kestrel never deletes a photo and never changes a RAW file.

## Folder actions and Folder settings

Each folder on the timeline has a **Folder Actions** menu:

![The Folder Actions menu: Open in File Explorer, Write Photo Metadata, Folder settings… and Clear Kestrel Analysis Data](folder-actions-menu.webp)

**Folder settings…** opens a summary of the folder: how many photos and scenes it has, how many you have reviewed, and its accepted, rejected and undecided counts. **Folder details** shows where it is, its analysis version and when it was analyzed.

![Folder settings: counts at the top, then Species, Photos and scenes, and Reset accept and reject decisions](folder-settings.webp)

From here you can:

- **Re-score species** with a different region. See [Choose your bird region](/docs/bird-regions/).
- **Hide non-bird wildlife** in a folder analyzed with wildlife on. The detections stay saved, so you can show them again.
- **Adjust capture time…** and **Regroup scenes…**. See [Fix scenes and capture times](/docs/fix-scenes/).
- **Reset confirmed** or **Reset all…** accept and reject decisions. See [Culling history and undo](/docs/culling-history/).

## When photos and the analysis no longer match

Kestrel matches its analysis to photos by name and place. If you move, rename or delete photos outside Kestrel, it notices the next time you open the folder and offers **Repair Kestrel Data**. It shows what it found:

- **Photos that moved or were renamed**: Kestrel matches them by file size, and asks you to check the pairs before it updates its records.
- **Photos that are gone**: choose **I moved them…** to point Kestrel at their new folder, or **I deleted them** to drop their analysis.
- **New photos with no analysis**: analyze the folder again to include them. Photos already done are skipped.

Nothing is changed until you confirm. If Kestrel can't read the folder at all, for example because a drive is disconnected, it says so and offers no repair, so a missing drive can never wipe your work. **Dismiss for now** hides the warning until Kestrel next starts.

## Folders from older versions

Folders analyzed before analysis version 4.0 show **Upgrade to analysis version 4.0** in their Folder Actions and **Upgrade to 4.0** in their header, and **Upgrade all** appears in the library. Upgrading rescores sharpness with the new quality model and updates species and smart search, from the crops Kestrel already saved. It's much quicker than analyzing again, and it keeps your ratings, decisions and tags.

## Removing Kestrel's data

**Folder Actions → Clear Kestrel Analysis Data** deletes the folder's `.kestrel` folder: the analysis, previews, star ratings, accept and reject decisions and scene names. Your photos are untouched, and you can analyze the folder again any time. This can't be undone, so Kestrel asks first.

Deleting the `.kestrel` folder yourself does the same thing.

Removing Kestrel from your computer doesn't remove the `.kestrel` folders, so your work is still there if you reinstall.
