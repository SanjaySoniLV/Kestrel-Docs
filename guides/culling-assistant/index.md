---
title: "Cull a Folder with the Culling Assistant"
date: 2026-11-26
section: guides
tags: [Desktop]
excerpt: "Sort a whole outing into keepers and rejects with a few simple rules, adjust by hand, then hand the result to your photo editor."
draft: true
topic: reviewing-and-culling
order: 35
---
The Culling Assistant sorts every photo in a folder into **Accept** and **Reject** using rules you set, such as "keep anything at four stars or better, but always keep at least one photo per scene". You then move individual photos with a click, and finish by writing the decisions out for your photo editor or moving the rejects aside.

It never deletes anything. The worst it does to a reject is move it into a subfolder, and even that can be undone.

## Open it

Load a folder, then click **✂ Open Culling Assistant** in the folder's header. It opens in its own window. If you have unsaved changes in the main window, Kestrel offers to save them first.

![The Culling Assistant: rules at the top, each scene split into Accept and Reject columns, and a preview of the hovered photo on the right](culling-assistant.png)

Any Accept or Reject decisions you already made in the scene viewer come with you.

## Set the rules

Click **⚙ Auto-Categorize ▾** to open the rules. A one-line summary of them stays visible next to the button.

- **Accept if quality is at least**: the sharpness score a photo needs to be accepted. The little star marks under the slider show where each star rating starts, so you can think in stars if you prefer. It starts at the 4-star line.
- **Min Accepted Per Scene**: keep at least this many photos from every scene, even if none clear the bar. Set it to 1 if you never want a scene to disappear completely. Click the number to type an exact value.
- **Max Accepted Per Scene**: keep at most this many from each scene, best first. **∞** (or 0) means no limit. Handy for long bursts where you only want the top two or three.
- **Auto-Reject / Auto-Accept unrated images**: what to do with photos that have no rating, for example frames where Kestrel found no bird.

When you change a rule, the **↻ Re-apply** button pulses. Click it to sort again. Re-apply keeps every decision you made by hand. **⚠ Reset** clears your manual decisions too and starts over from the rules, so it asks first.

## Adjust by hand

Each scene is a row with an **✓ Accept** column and an **✗ Reject** column. Photos are ordered best first.

- **Hover** over a photo to see it large in the **Preview** pane, with the bird crop and its details below.
- **Click and hold** on the preview to zoom in; Kestrel loads the original RAW file if it has it. Scroll while holding to change the zoom.
- **<kbd>Shift</kbd>+click** a photo, or **drag** it, to move it to the other column.
- Click the **★** stars on a photo to set your own rating.
- **Accept All** and **Reject All** on a scene's row move the whole scene at once.
- If a photo holds more than one bird, <kbd>↑</kbd> <kbd>↓</kbd> switch between them and <kbd>Enter</kbd> makes the current one the main bird.

Everything is saved as you go. The counts at the top right tell you how many photos are accepted and rejected so far.

## Finish up

When you're happy, click **Done Culling, Proceed to Review** at the bottom right.

![The Finish Culling window with three options: Write XMP Sidecar Files, Move Rejects to Folder and Confirm auto-categorized decisions](finish-culling.png)

Choose any of:

- **Write XMP Sidecar Files**: writes a small `.xmp` file next to each photo with its star rating and an Accept/Reject color label, so Lightroom, darktable, Capture One and other editors can read your decisions. You can choose which fields to include: **Star Rating**, **Color Label**, **Species Tag**, **Family Tag** and **Quality Score**.
  - For folders with JPEGs, there's an extra option to **embed the metadata inside the JPEG files** themselves, because Lightroom ignores sidecars for JPEGs. This changes your original JPEG files, so it's off unless you tick it. RAW files are never modified.
- **Move Rejects to Folder**: moves the rejected files into a `_KESTREL_Rejects` folder inside the photo folder. Kestrel backs up its own data first, and you can put everything back with **↩ Undo Move** at the bottom of the Culling Assistant.
- **Confirm auto-categorized decisions**: turns the rule-based decisions into confirmed ones, so they show in the main window just like decisions you made by hand.

Then click **Execute ✓**.

> **Write XMP files before you import into your photo editor.** Once Lightroom or Capture One has imported a photo, it usually ignores new sidecar files. If a photo already has an `.xmp` file made by another program, Kestrel asks before overwriting it. [Understanding XMP Metadata](/notes/metadata-help/) has the details for each editor.

## Changed your mind?

To clear decisions for a whole folder, use **⋯ Folder Actions → Change Settings…** in the main window. Under **Reset culling decisions**, **Reset Confirmed Decisions** clears the confirmed automatic ones, and **Reset All Decisions…** clears your manual ones as well. Star ratings and tags are left as they are.

You can also write XMP files at any time without culling: **⋯ Folder Actions → Write Photo Metadata**.
