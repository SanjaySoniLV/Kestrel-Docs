---
title: "Culling history and undo"
checked: "7.3.0"
updated: 2026-11-28
topic: culling
order: 2
excerpt: "Look back at an earlier pass, put moved rejects back, return to the end of any pass, or start a folder's culling again. Nothing is ever deleted."
---
You can cull a folder as many times as you like, and change your mind about any of it. Kestrel keeps a record of every pass, and nothing it does to your photos is permanent: the most it does is move rejects into a `_KESTREL_Rejects` folder, and it can move them back.

## Passes

Each time you click **Finish** in [Cull mode](/docs/cull-mode/), the pass is recorded. The next pass looks again at only the photos you kept, with a stricter starting bar. The **Pass** badge at the top left tells you which pass you're on.

## Look at an earlier pass

Click the **Pass** badge and choose an earlier pass. Cull mode shows that pass exactly as it ended, read-only, with a note saying where its rejects are. Click **Back to pass 2** (or whichever pass you were on) to carry on.

![Viewing pass 1 read-only: a banner says its 19 rejects are in _KESTREL_Rejects, with a Back to pass 2 button](viewing-pass-1.webp)

## Culling history

Click **Culling history** at the top of Cull mode. It lists every finished pass with when it finished and what happened to its rejects. For each pass you can:

- **Undo move**: puts that pass's rejects back into the folder. Their reject decisions stay, so you can still see what you rejected.
- **Revert to this pass**: sets every decision back to where that pass ended, and moves back the photos that later passes put in `_KESTREL_Rejects`. It's offered only while every photo from that pass is still in the folder or in `_KESTREL_Rejects`.
- **View, read-only**: the same as choosing the pass from the badge.

At the bottom, **Reset folder** moves every photo back from `_KESTREL_Rejects` and clears every culling decision. You start again from pass 1's starting picks.

## What's always kept

- **Your photos.** Kestrel never deletes a photo, in any of these steps.
- **Favorites.** A favorite is always accepted, and stays a favorite through Undo, Revert and Reset.
- **Star ratings, species tags and scene names** are separate from culling, so none of these steps changes them.

## If you moved or deleted rejects yourself

If you have emptied `_KESTREL_Rejects` or moved photos out of it by hand, Kestrel can't put those photos back, and **Revert to this pass** isn't offered for passes that need them. Everything else still works. When a folder's photos and Kestrel's records no longer match, Kestrel offers to repair them. See [Where Kestrel keeps your data](/docs/data-and-storage/).

## Without Cull mode

You can also reset decisions from **Folder Actions → Folder settings…**, under **Reset accept and reject decisions**:

- **Reset confirmed** sends the Cull mode suggestions you confirmed back to Undecided.
- **Reset all…** sends every accepted and rejected photo back to Undecided.
