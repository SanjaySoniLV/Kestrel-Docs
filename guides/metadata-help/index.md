---
title: "Send your picks to Lightroom or another editor"
checked: "7.6.0"
updated: 2026-12-20
topic: culling
order: 4
excerpt: "Write your accept and reject decisions, star ratings and species into XMP files that Lightroom, darktable, Capture One and other editors read, and open photos in your editor straight from Kestrel."
---
Kestrel doesn't edit photos. When you have picked your keepers, you take them to your photo editor. Kestrel hands over its work in **XMP files**: small `.xmp` files next to each photo that hold its star rating, its accept or reject label and its species. Almost every photo editor reads them.

> **Write photo metadata before you import the folder into your editor.** Most editors read `.xmp` files only once, when a photo is first imported.

## Write photo metadata

There are two ways:

- At the end of a pass in [Cull mode](/docs/cull-mode/), tick **Write photo metadata** in the finish window.
- Any time, from **Folder Actions → Write Photo Metadata** on the folder's header.

The second way lets you choose what to write:

![The Write Photo Metadata window: XMP sidecar files, with Star Rating, Color Label, Species Tag, Family Tag and Quality Score ticked, and a reminder to write metadata before importing](write-photo-metadata.webp)

| Field | What your editor shows |
|---|---|
| **Star Rating** | 1 to 5 stars |
| **Color Label** | Green for accepted photos, red for rejected ones |
| **Species Tag** | A keyword with the species, such as "Great Egret" |
| **Family Tag** | A keyword with the bird family |
| **Quality Score** | Kestrel's Quality score, in the photo's description |
| **Favorite** | A `Kestrel|Favorite` keyword on your favorites, and `Kestrel|Favorite|Best` on your Best photos |

Which fields start ticked, and how species keywords are laid out, are set in **Settings → Metadata export**. Lightroom Classic users can choose **Grouped by family** there to get one keyword tree with each species under its family.

Click **Write Metadata**. Photos you haven't decided on get no color label. Kestrel's starting picks in Cull mode count as decided once you have confirmed their scene.

## JPEGs and Lightroom

Adobe Lightroom ignores `.xmp` files for JPEGs; it only reads metadata stored inside the JPEG. If the folder holds JPEGs, the window offers **Also embed metadata into JPEG originals**. This writes the same fields inside each JPEG file. The picture itself isn't changed, but the file is, so it's off unless you tick it each time. RAW files are never changed.

## When a photo already has an XMP file

If you have already imported or edited a photo in another program, it may have its own `.xmp` file holding your edits. Kestrel never overwrites one of those without asking. It writes everything else, then lists the photos it skipped, with **Skip these files** and **Overwrite Anyway**.

Overwriting replaces that file, which can remove edit settings stored in it. If you aren't sure, skip them, or copy the folder and write metadata into the copy.

Kestrel does update its own `.xmp` files freely, as long as no other program has changed them since.

## Already imported? Update your editor

If the photos are already in your editor, write the metadata, then ask the editor to read it again:

- **Lightroom Classic:** select the photos in the Library module and choose **Metadata → Read Metadata from Files**. Or right-click the folder, choose **Synchronize Folder…** and tick "Scan for metadata updates".
- **darktable:** in **Preferences → Storage**, turn on "look for updated XMP files on startup", then restart darktable.
- **Capture One:** select the photos, right-click and choose **Load Metadata**.

## Filter to your keepers

Once imported, filter on the green label, or on star ratings, to see only the keepers. If you moved rejects into `_KESTREL_Rejects` when you finished, you can also just leave that folder out of the import.

## Open a photo in your editor from Kestrel

In the scene viewer, press <kbd>Space</kbd> or click **Open** to open the original photo in your editor. Choose the editor in **Settings → General → Photo editor**. Lightroom Classic, Photoshop, Capture One, darktable, Affinity Photo, DxO PhotoLab and a dozen others are listed, or choose **Other app…** and point Kestrel at it.

## Next steps

- [How Kestrel fits into my workflow](/docs/workflow/)
- [Cull a folder with Cull mode](/docs/cull-mode/)
