---
title: "A tour of the main window"
checked: "8.0.0"
updated: 2026-12-27
topic: getting-started
order: 3
excerpt: "The library on the left, the timeline of scenes on the right, and the filter bar, View menu and folder actions that sit between them."
---
The main window is where you browse what Kestrel found. Your folders are on the left. On the right, each folder's photos are laid out as a timeline of scenes.

![Kestrel's main window: the library of folders on the left, and on the right a timeline of scenes with the search box and View menu above it](main-window.webp)

## The library (left)

- **Analyze folders…** is the main button. It opens the [Analyze window](/docs/analyze-a-folder/) for new photos.
- **Add folders…** loads folders that Kestrel has already analyzed, so you can browse and cull them. Pick a parent folder, such as your whole "Birding" folder, and Kestrel finds every analyzed folder inside it.
- **Recent folders** show as small chips under the Library heading. Hover over one to see its full location.
- The **folder tree** lists what you have loaded. Tick a folder to show it on the timeline, untick it to hide it. **Select All**, **Select None** and **Clear** work on the whole list.
- If you have folders analyzed by an older version, **Upgrade all** appears here. See [Where Kestrel keeps your data](/docs/data-and-storage/).
- Along the bottom: **Settings**, **Feedback**, **Tutorial** and **Support**.

**Sign in** at the top is only needed for [Cloud Compute](/docs/cloud-compute/) and [Perch](/docs/perch-introduction/).

## The filter bar (top)

- **The search box** finds photos by species or family ("heron"), or by describing them ("bird in flight"). See [Smart search](/docs/smart-search/).
- **All / To review / Reviewed** shows every scene, only those you haven't worked on yet, or only those you have. A scene counts as reviewed once you accept or reject a photo in it, or set a star rating yourself.
- **View** holds everything else:

  ![The View menu: Only scenes with favorites, Sort by, Group by folder or by capture time, Show bird thumbnails, Multi-subject mode and Species match threshold](view-menu.webp)

  - **Only scenes with favorites**. A heart on the View button tells you this filter is on.
  - **Sort by** capture time, best quality, number of photos or scene number.
  - **Group** by folder or by capture time.
  - **Show bird thumbnails** puts the bird crop on each card instead of the whole photo.
  - **Show videos** puts the videos in your folders on the timeline. See below.
  - **Layout**: **Relaxed** or **Compact**. Compact packs scene cards and time headers more tightly, so more fits on screen.
  - **Multi-subject mode** also lists the other birds in each photo, which helps when you photograph flocks. An extra species is added to a scene when Kestrel finds it in two of the scene's photos, or is at least 90% sure of it in one.
  - **Species match threshold** hides species names Kestrel is unsure of. Names below the threshold aren't shown on scenes or used in search.

## A folder on the timeline

Each folder has a header with its name, its number of scenes and its analysis version. Under the name, click **Click to add description…** to note where and when you went, and **+ Add tags…** to add your own tags, separated by commas. Both are saved with the folder.

On the right of the header:

- **Folder Actions** (the ⋯ menu): **Open in File Explorer**, **Write Photo Metadata**, **Copy favorites to a folder…**, **Folder settings…** and **Clear Kestrel Analysis Data**. Folders from an older version of Kestrel also get **Upgrade to analysis version 4.0** here, and an **Upgrade to 4.0** button in the header.
- **Enter Cull mode** opens the folder in [Cull mode](/docs/cull-mode/).
- **Share with Perch** publishes the outing to [Perch](/docs/perch-introduction/).

If a folder has favorites, a **Favorites** strip sits above its timeline. See [Favorites](/docs/favorites/).

## Scene cards

Each card is one scene: a burst of photos of the same moment. It shows the best photo, the species Kestrel suggests, that photo's star rating and the number of photos. A check mark means you have reviewed the scene. Hover over a card for its quality score.

Click a card to open it in the [scene viewer](/docs/scene-viewer/).

To work on several scenes at once, <kbd>Ctrl</kbd>-click (<kbd>Cmd</kbd>-click on a Mac) to pick them, or <kbd>Shift</kbd>-click to pick a range. A bar appears with **Confirm species**, **Reject undecided** and **Merge into one scene**.

## Videos

With **View → Show videos** on, the videos from your camera appear on the timeline beside your photos, at the time you took them. Click one to play it in a full-screen viewer. If Kestrel can't play the format, **Open in your video player** opens it in the app your computer uses.

Kestrel only shows videos. It never changes, moves or tags them, and they aren't analyzed or included in Cull mode. Videos show only when the filter is set to **All**. You can favorite a video with its heart button, and **Only scenes with favorites** then keeps it on the timeline. Have an idea for how Kestrel should handle videos? The video viewer has a link to send feedback.

## The bottom of the window

- The **status bar** shows your Kestrel version. Hover over it for the release name and analysis version.
- The **zoom slider** at the bottom right makes the scene cards bigger or smaller.
- While analysis runs, the **Analysis Queue** panel shows progress, with **Pause**, **Live** and **Cancel**.

## Saving your changes

Star ratings, decisions, tags and scene changes are saved as you go. If you turn off **Save changes automatically** in **Settings → General**, **Save Changes** and **Revert Changes** buttons appear at the top left instead.
