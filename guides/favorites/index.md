---
title: "Keep track of your favorites"
checked: "7.7.0"
updated: 2026-12-22
topic: reviewing
order: 5
excerpt: "Mark the photos you love, find them again in the Favorites strip, open them in your editor, and copy or move them to another folder."
---
A favorite is a photo you want to come back to: the frame you'll edit first, print, or send to a friend. Favorites are separate from accept and reject, so marking one never changes your culling decisions.

## Mark a favorite

- In the [scene viewer](/docs/scene-viewer/) or [Cull mode](/docs/cull-mode/), press <kbd>F</kbd>, or click the heart on the photo.
- Click the button again, or press <kbd>F</kbd> again, to step up to **Best**: the heart turns into a gold award ribbon. Once more takes the mark off.
- <kbd>Shift</kbd>+<kbd>F</kbd>, or <kbd>Shift</kbd>+click on the heart, sets **Best** directly.

**Best** is for your final picks. A Best photo is always a favorite too: removing the favorite also clears Best, and clearing Best keeps the favorite. Videos can't be marked Best, and photo stats don't count Best yet. When you publish to [Perch](/docs/perch-introduction/), your favorites go along; Best photos arrive as favorites.

Favorites are saved with the folder and kept if you upgrade or analyze it again. In Cull mode, **Keep at most** never drops a favorite.

## The Favorites strip

Once a folder has favorites, a **Favorites** strip appears above its timeline with a thumbnail of each one. Best photos come first. Click the heart beside the **Favorites** label to hide or show it.

Click a thumbnail to open all of the folder's favorites together in the scene viewer. Everything works as usual there: accept, reject, stars and hearts are saved to the photo. **View in scene** jumps to the scene the photo came from.

To see only scenes that hold a favorite, use **View → Only scenes with favorites**.

## Open them in your editor

**Open all in** your editor (for example **Open all in Lightroom Classic**) opens the originals of the folder's favorites in the photo editor set in **Settings → General**, up to 200 at a time.

## Copy or move them to another folder

1. Click **Folder Actions** (the ⋯ menu) on the folder, then **Copy favorites to a folder…**.
2. Click **Choose folder…** and pick where they should go.
3. If the folder has Best photos, choose **Best only** to copy just those. Tick **Move instead of copy** if you want them to leave this folder.
4. Click **Copy** (or **Move**).

Matching RAW, JPEG and `.xmp` files go with each photo. Files already in the destination are never replaced: a photo that's already there is skipped, and a different photo with the same name is saved with `-2` added to its name.

If you move photos, Kestrel keeps their previews and decisions, but it can't open the originals any more. Rejected favorites are only ever copied.

## Send them to your editor's catalog

**Write Photo Metadata** can add a `Kestrel|Favorite` keyword to your favorites, so you can find them in Lightroom or another editor. Tick **Favorite** when you write metadata, or make it a default in **Settings → Metadata export**. See [Send your picks to Lightroom or another editor](/docs/metadata-help/).

## Next steps

- [The scene viewer](/docs/scene-viewer/)
- [Cull a folder with Cull mode](/docs/cull-mode/)
