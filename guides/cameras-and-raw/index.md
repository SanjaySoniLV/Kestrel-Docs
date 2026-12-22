---
title: "Cameras and RAW files"
checked: "7.3.0"
updated: 2026-12-22
topic: analyzing
order: 4
excerpt: "Which cameras and file types Kestrel reads, RAW and JPEG pairs, Apple Photos and iCloud, and what to do when a photo won't analyze."
---
Kestrel reads RAW files from almost every camera maker, plus JPEG, PNG and TIFF. It looks at folders of files on your computer or an external drive, the same files your editor imports.

## RAW formats

| Maker | Files |
|---|---|
| Canon | `.CR2`, `.CR3` |
| Nikon | `.NEF`, `.NRW` |
| Sony | `.ARW`, `.SR2` |
| Fujifilm | `.RAF` |
| OM System / Olympus | `.ORF` |
| Panasonic | `.RW2` |
| Pentax | `.PEF` |
| Leica | `.RWL`, `.DNG` |
| Sigma | `.X3F` |
| Hasselblad | `.3FR`, `.FFF` |
| Phase One | `.IIQ` |
| Samsung | `.SRW` |
| Adobe and others | `.DNG` |

Older formats from Kodak, Minolta, Mamiya, Leaf and Epson work too.

**Two exceptions.** Nikon's **High Efficiency** RAW setting can't be decoded yet. Kestrel falls back to the small preview inside the file, which gives poorer results. See [Nikon High Efficiency RAW files](/docs/nikon-unsupported-raws/). And RAW files from the **Canon EOS R6 Mark III** can look pink or magenta. See [Canon EOS R6 Mark III: pink or magenta photos](/docs/canon-r6-mark-iii/).

## RAW, JPEG, or both?

Analyze RAW files if you have them. They hold more detail for judging sharpness, and in-camera JPEGs have already been sharpened, which pushes their scores around.

If you shoot RAW and JPEG together, Kestrel analyzes the RAW file of each pair. To save time on a big folder, turn on **Fast RAW analysis** in **Settings → Performance**. It uses the preview inside each RAW file and is much faster, with largely the same scores. See [Make analysis faster](/docs/faster-analysis/).

## Apple Photos and iCloud

Kestrel works on folders of files, not on the Photos library. Export the originals from Photos to a folder first (**File → Export → Export Unmodified Original**), then analyze that folder.

Photos that are only in iCloud aren't on your computer yet. Download them first, for example by turning on **Download Originals to this Mac** in the Photos settings.

## External drives and network folders

Analyzing on an external drive works. Keep the drive connected while Kestrel runs. If a drive is disconnected while a folder is open, Kestrel says it couldn't read the folder and changes nothing; reconnect it and open the folder again.

## When a photo won't analyze

A few photos in a folder can fail, for example a file that didn't finish copying. The folder shows as partly analyzed, with a red dot in the Analyze window.

1. Check the file opens in another app. If it doesn't, copy it from the card again.
2. Analyze the folder again with **Retry failed photos** ticked, under **All settings**.
3. Still failing? [Send a bug report](/docs/troubleshooting/) with your logs and the camera model.
