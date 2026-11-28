---
title: "Fix scenes and capture times"
checked: "7.3.0"
updated: 2026-11-28
topic: reviewing
order: 3
excerpt: "Merge two scenes that belong together, split one that doesn't, regroup a whole folder, and shift every photo's time when your camera clock was wrong."
---
Kestrel groups photos into scenes by when they were taken and how alike they look. Most of the time it gets this right. When it doesn't, you can fix one scene by hand or regroup the whole folder, and nothing is analyzed again.

Your star ratings and accept or reject decisions always stay with their photos.

## Merge scenes

When one moment ended up in two scenes, for example because the bird flew off and came back:

1. On the timeline, <kbd>Ctrl</kbd>-click (<kbd>Cmd</kbd>-click on a Mac) each scene card you want to join. <kbd>Shift</kbd>-click picks a range.
2. In the bar that appears, click **Merge into one scene**.

## Split a scene

When one scene holds two different moments, such as two birds that happened to be photographed a second apart:

1. Open the scene in the [scene viewer](/docs/scene-viewer/) and click **Split Scene…**.
2. Click the photos that belong in the new scene. <kbd>Shift</kbd>-click picks a range.
3. Click **Create New Scene from Selected**, or **Cancel Scene Split** to leave things as they were.

At least one photo has to stay in the original scene.

## Regroup a whole folder

If most of a folder's scenes are too big or too small, regroup it instead of fixing scenes one at a time.

1. On the folder's header, choose **Folder Actions → Folder settings…**.
2. Under **Photos and scenes**, click **Regroup scenes…**.
3. Change the settings and watch the **Proposed grouping** beside the **Current grouping**:
   - **Group photos within (seconds)**: photos taken this close together always share a scene.
   - **New scene after a pause of**: splits a long session after a gap. Off at 0.
   - **How alike photos must look**: higher keeps only very similar photos together; lower lets scenes join up.
   - **Changed scenes only** shows just the scenes that would change.
4. Click **Apply Regrouping**.

Nothing changes until you apply. Scene names and confirmed species follow their photos where that is clear.

To set the grouping before analysis instead, use **Seconds between shots in one scene** and **Start a new scene after a pause of** under **All settings** in the [Analyze window](/docs/analyze-a-folder/).

## Fix a wrong camera clock

If your camera's clock was wrong, for example still on home time after a flight, the timeline puts the outing at the wrong time of day, and photos from two cameras won't line up. Shift every photo in a folder at once:

1. Choose **Folder Actions → Folder settings…**, then **Adjust capture time…** under **Photos and scenes**.
2. Kestrel shows the earliest photo in the folder. Enter the time it was really taken.
3. Kestrel shows how far every photo will move. Click **Save**.

![The Adjust Capture Time window: the earliest photo in the folder, the time it was originally reported, and a field for the time it was really taken](adjust-capture-time.webp)

This changes the times Kestrel shows and uses. It doesn't change the photo files.
