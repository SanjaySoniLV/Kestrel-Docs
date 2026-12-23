---
title: "Cull a folder with Cull mode"
checked: "7.7.0"
updated: 2026-12-22
topic: culling
order: 1
excerpt: "Go through an outing one scene at a time, accept or reject each photo starting from Kestrel's picks, then move the rejects aside and write your decisions for your photo editor."
---
Cull mode asks one question of every photo: keep it or not? You don't rate, name or tag anything here. Kestrel makes starting picks, you check them scene by scene, and you finish by moving the rejects aside or writing your decisions for your photo editor.

It never deletes anything. The most it does to a reject is move it into a subfolder, and you can put it back.

## Start

Load a folder, then click **Enter Cull mode** in the folder's header on the timeline. Cull mode fills the main window. Click **Exit** at the top right to go back to the library at any time. Your decisions are saved as you go, so exiting loses nothing.

The first time, a short tour called **How it works** explains the screen. You can replay it from the button of that name at the top.

![Cull mode: scenes listed on the left, the photos of the current scene along the bottom, and the large image with its bird crop](cull-mode.webp)

## Set the starting picks

Before the first scene, Kestrel asks you to confirm your **starting picks**. Photos at or above a **Quality** bar are accepted to begin with. The slider shows where each star rating starts, and you can hold <kbd>Shift</kbd> to snap to a star edge. A line below it tells you how many photos that accepts.

You can also set:

- **Accept at least**: keep at least this many photos from every scene, sharpest first, even if none clear the bar.
- **Keep at most**: keep at most this many from each scene. Favorites are always kept.
- **Photos with no bird found**: these have no quality score, so Kestrel can't pick for them. They stay marked so you can check them yourself.

Above the histogram, **What counts besides sharpness** has two sliders, **Visible head and face** and **Leaves or branches in front**, from **None** to **Strong**. They start from your settings in **Settings → Star ratings**. Drag one and watch the histogram and the count change as photos move above or below the bar. They apply to this pass only and carry over into the next pass. They never change your settings or your star ratings. See [Head visibility and leaves in front](/docs/scenes-and-sharpness/).

![Start pass 1: a histogram of Quality scores with the bar at 0.40, 54 of 73 photos accepted, Accept at least 1 per scene, and the choice for photos with no bird found](starting-picks.webp)

Click **Start pass 1**, or press <kbd>Enter</kbd>. You can change these rules later from **Starting picks** at the top.

## Go through the scenes

Each photo shows a ring that says where its decision came from:

- A **dotted** ring is Kestrel's suggestion.
- A **solid** ring is a decision you have confirmed or made yourself.

For each scene:

1. Move through the photos with <kbd>←</kbd> <kbd>→</kbd>, or move the mouse over them. Click and hold the large image to zoom into the RAW file.
2. Press <kbd>Space</kbd> to flip a photo between accept and reject, or use <kbd>Z</kbd> to accept and <kbd>C</kbd> to reject. <kbd>Shift</kbd> with either one applies it to the whole scene. Press <kbd>F</kbd> to mark a favorite; press it again for **Best**, or use <kbd>Shift</kbd>+<kbd>F</kbd>. **Reject undecided** (<kbd>V</kbd>) rejects every photo in the scene you haven't decided yourself, and keeps your own accepts, rejects and favorites.
3. Press <kbd>Enter</kbd> to confirm the scene and open the next one.

<kbd>Tab</kbd> skips a scene and leaves its picks as suggestions. Skipped scenes wait in the **Unconfirmed** list on the left.

The left pane lists the scenes **By species** or **By time**, with how many you have confirmed. **Unconfirmed** shows only the scenes you still have to check, and **Favorites** collects every photo you have marked across the folder. Photos in a scene can be ordered **Sharpest first** or in **Capture order**.

Above the photo, a species row shows a chip for each species in the scene, with a green, amber or red dot for how sure Kestrel is. Click a chip, or press <kbd>T</kbd>, to change it, and press <kbd>R</kbd> or click **Confirm species** to confirm it. The picker works as in [the scene viewer](/docs/scene-viewer/). The same dot shows beside each scene in the left pane. The **Check species** filter shows only scenes whose species aren't confirmed and aren't all high-confidence. A scene with no species that Kestrel is sure enough about is grouped under **Unknown species**.

Tap <kbd>Alt</kbd> to show each shortcut as a small badge on its control, and tap it again to hide them.

## Photos with several birds

When a photo holds more than one bird, the full image outlines each one and the photo's card says how many ("3 birds"). Click a bird, or use <kbd>↑</kbd> <kbd>↓</kbd>, to see its close-up in the bird crop ("bird 1 of 4").

![Cull mode on a photo of four pelicans: each bird is outlined and numbered on the full image, and the bird crop shows bird 1 of 4](several-birds.webp)

- <kbd>S</kbd> focuses the whole scene on that bird. Each photo's Quality and species then follow that bird, and the scene moves to that bird's species group.
- <kbd>Shift</kbd>+<kbd>Enter</kbd> makes it the main bird for that one photo.

The full list of keys, and how to change them, is in [Keyboard shortcuts](/docs/keyboard-shortcuts/).

## Finish a pass

When every scene is confirmed, **Finish** replaces **Confirm and next** on the last scene. If some scenes are still unconfirmed, Finish takes you to them first, or you can choose **Confirm all as suggested**.

![The finish window: how many photos were accepted and rejected, the option to move rejects, and the option to write photo metadata](finish-pass.webp)

The finish window offers:

- **Move rejected photos to _KESTREL_Rejects**: moves the rejects into a folder of that name inside your photo folder.
- **Write photo metadata**: writes a small `.xmp` file beside each photo with its accept or reject label and star rating, so Lightroom, darktable, Capture One and other editors can read it. If a photo already has an `.xmp` file from another program, Kestrel skips it and tells you.

Click **Finish culling**. Nothing is deleted.

> **Write photo metadata before you import into your photo editor.** Once an editor has imported a photo, it usually ignores new sidecar files. [Understanding XMP metadata](/docs/metadata-help/) has the details for each editor.

## Another pass

After a pass, Kestrel offers a second one. Pass 2 looks again at only the photos you kept, with a stricter starting bar. Your own decisions stay. You can also start it later. Use the **Pass** button at the top to look back at an earlier pass, read-only.

## Change your mind

Nothing in Cull mode is final. **Culling history** at the top lists every finished pass, and lets you undo a move, go back to the end of any pass, or start the folder again. See [Culling history and undo](/docs/culling-history/).

You can write photo metadata at any time without culling, from **Folder Actions → Write Photo Metadata**. See [Send your picks to Lightroom or another editor](/docs/metadata-help/).
