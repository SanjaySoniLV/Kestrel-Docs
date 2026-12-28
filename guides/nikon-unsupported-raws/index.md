---
title: "Nikon High Efficiency RAW files"
checked: "8.0.0"
updated: 2026-12-28
topic: analyzing
order: 5
excerpt: "Kestrel analyzes the camera's own JPEG for Nikon files shot in High Efficiency (HE / HE*). What that changes, why, and how to get full RAW analysis."
---
Why Kestrel shows a banner for some Nikon .NEF files, what it means for your results, and how to change it at the camera.

> **The Key Point:** Kestrel doesn't decode Nikon's **High Efficiency (HE / HE\*)** RAW compression. For those files it analyzes the full-size JPEG your camera stores inside the NEF. Your birds are still found, identified and scored, but without the extra detail and highlight recovery of RAW data. Shooting in **Lossless compressed** gives you full RAW analysis.

## What you get with HE files

Every HE file from the cameras we checked (Z5 II, Z6 III, Z8, Z9 and Zf) carries a JPEG at the full size of the photo. Kestrel uses that for everything. Compared with real RAW data, that JPEG:

- Has already been sharpened by the camera, so quality scores can differ a little from other RAW files
- Can't bring back bright areas that are already white, such as a sunlit egret

Your NEF files are never changed, and editors that support HE still open them normally.

## Why Kestrel doesn't decode HE

HE and HE\* use a compression technology called TicoRAW, made by a company named intoPIX. It's patented, and it's closely related to JPEG XS, whose patent holders [charge software makers for each copy](https://www.jpegxspool.com/).

LibRaw, the open-source library Kestrel uses to read RAW files, has recently learned to decode HE files. But LibRaw's license covers its code, not those patents, and Kestrel is free, with no way to pay a fee for every download. So Kestrel leaves that decoder out.

This only affects HE and HE\*. Nikon's **Lossless compressed**, **Compressed** and **Uncompressed** RAW files don't use this technology, and Kestrel reads them in full.

## How to get full RAW analysis

Switch your camera's RAW compression setting away from High Efficiency:

1. On your camera, open the **Photo Shooting Menu**
2. Find **NEF (RAW) recording → NEF (RAW) compression** (menu wording varies slightly by model)
3. Choose **Lossless compressed** instead of **High efficiency** / **High efficiency\***

Lossless compressed files are larger than HE files. If you prefer HE for its smaller files, you can keep using it: Kestrel will carry on with the camera's JPEG.

Photos you've already taken in HE stay as they are. Changing the setting only affects new shots.

## Will Kestrel support HE eventually?

Only if there's a clear way for free, open-source software to use it. If the patent holders offer one, I'd be glad to turn it on.

## Still stuck?

**Please use the feedback button in Kestrel**, or [contact me directly](/contact), and mention your camera model and that you're seeing the "unsupported compression type" banner.
