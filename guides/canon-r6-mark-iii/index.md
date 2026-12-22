---
title: "Canon EOS R6 Mark III: pink or magenta photos"
checked: "7.6.0"
updated: 2026-12-22
topic: analyzing
order: 6
excerpt: "Why Canon EOS R6 Mark III RAW files (.CR3) can show a pink or magenta tint in Kestrel, and the setting that avoids it when you analyze."
---
RAW files from the Canon EOS R6 Mark III can look pink or magenta in Kestrel. This is a known issue. Your original photos are fine, and Kestrel never changes them.

> **The short version:** turn on **Fast RAW analysis** in **Settings → Performance** before you analyze R6 Mark III photos. Kestrel then uses the full-size JPEG your camera stores inside each RAW file, and that JPEG has the right colors.

## What you might see

- Photos and bird crops with a strong pink or magenta tint, as if through a colored filter.
- Birds that are missed, or species and Quality scores that look wrong. Kestrel judges the tinted picture, so its results can suffer too.

It affects `.CR3` RAW files from this camera. JPEGs from the camera aren't affected.

## Why it happens

Kestrel reads RAW files with **LibRaw**, an open-source library that many photo apps use. The version Kestrel includes gets this camera's black level wrong, which is the value the sensor records for pure black. That shifts every color toward pink.

The people who make LibRaw have marked the problem as fixed in a newer test version. Kestrel will pick up the fix once it's in a regular release. I don't have a date for that.

## What to do for now

1. Open **Settings → Performance** and turn on **Fast RAW analysis**.
2. Analyze your R6 Mark III folder on your own computer. [Cloud Compute](/docs/cloud-compute/) always uses the full RAW, so its results can still be tinted.

**Already analyzed a folder?** You need to analyze it again to replace the tinted pictures. In the Analyze window, tick **Also analyze folders that are already done**. This erases the ratings, decisions and scene names in that folder, so skip it if you've already finished culling. See [Analyze a folder](/docs/analyze-a-folder/).

## What to know

- When you zoom in on a photo, Kestrel loads the full RAW file, so the zoomed view can still look pink.
- Fast RAW analysis applies to every RAW file you analyze, from any camera. Quality scores are largely the same, but highlight recovery is skipped. You can turn it off again for other cameras. See [Make analysis faster](/docs/faster-analysis/).

## Another camera, or still pink?

Tell me with the **Feedback** button in Kestrel or the [contact form](/contact), and mention your camera model. See [Troubleshooting and feedback](/docs/troubleshooting/).
