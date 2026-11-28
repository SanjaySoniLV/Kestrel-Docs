---
title: "Settings, section by section"
checked: "7.3.0"
updated: 2026-11-28
topic: settings-and-data
order: 1
excerpt: "Every option in Kestrel's Settings window, what it does, and when you might change it."
---
Click **Settings** at the bottom left. The sections are listed down the left side. Most changes apply when you click **Save**.

Options for one analysis, such as species identification and wildlife detection, aren't here. You choose them each time in the [Analyze window](/docs/analyze-a-folder/). Options for one folder are in **Folder Actions → Folder settings…**; see [Where Kestrel keeps your data](/docs/data-and-storage/).

![Settings, General section: Photo editor, Save changes automatically, Folder levels to show, and Search whole photos, not only birds](settings-general.webp)

## General

- **Photo editor**: the app that opens your originals when you press <kbd>Space</kbd> in the scene viewer. **System default** uses whatever your computer opens the file with. Lightroom Classic, Photoshop, Capture One, darktable, DxO PhotoLab and a dozen more are listed, or choose **Other app…** and give its location.
- **Save changes automatically**: ratings, tags and scene changes are saved as you go. Turn it off if you'd rather save by hand; **Save Changes** and **Revert Changes** buttons appear instead.
- **Folder levels to show**: how many levels of subfolders Kestrel looks through when you add a folder, from 1 to 6. Raise it if your outings sit deep inside year and month folders.
- **Search whole photos, not only birds**: bird crops are always searchable. This also indexes each whole photo, so searches like "bird on a wire" or "wide landscape" work. It applies to the next analysis and adds about 0.1–0.2 seconds a photo. See [Smart search](/docs/smart-search/).

## Keyboard

Change any key in Cull mode and the scene viewer, or start from a one-handed layout. See [Keyboard shortcuts and one-handed culling](/docs/keyboard-shortcuts/).

## Species

- **Bird regions**: where you photograph birds. Kestrel suggests species from these regions when you tag a scene, and uses them as the default for new analyses. See [Choose your bird region](/docs/bird-regions/).
- **Show scientific names**: adds the Latin name in italics under each species and family name.

## Star ratings

- **Rating style**: how strict Kestrel is when it turns Quality scores into stars, from **Very strict** to **Very lenient**. **Balanced** suits most photographers. **Custom** lets you drag each star to the Quality it needs. Stars you set yourself never change.
- **Quality scorer**: the **Original model** or the **Newer model** added in Arctic Tern. Both judge focus and sharpness only, and both scores are saved during analysis, so switching is instant.

![Settings, Star ratings section: Rating style with its star bands shown as a strip, and the Quality scorer](settings-star-ratings.webp)

See [Scenes, Quality and star ratings](/docs/scenes-and-sharpness/).

## Previews

Nothing here changes your files or the analysis.

- **Exposure adjustment**: how much of Kestrel's exposure correction the previews show. 0% shows the photo as exported; 100% matches the bird crop. The scene viewer has the same slider.
- **Save RAW previews for faster loading**: keeps full-size previews of your RAW files in each folder's `.kestrel` folder, so they open quickly. Turn it off to save disk space; previews are then made again each time.

## Performance

**Fast RAW analysis**, where the species and search models run, and **Enhanced GPU performance** on Windows. See [Make analysis faster](/docs/faster-analysis/).

## Privacy

What Kestrel shares to help improve the app. File names, folder paths and photos are never shared.

- **Share anonymous usage data**: which features are used and how long analysis takes.
- **Send crash reports**: sends a report if Kestrel crashes, so the problem can be found and fixed.
- **Quality feedback**: now and then the scene viewer asks you to sort a few bird crops by sharpness, which helps train a better Quality model. Choose **Always ask**, **Always share** or **Never**. **View what I've shared** and **Forget my shared feedback** are below it.

The section also shows how many photos Kestrel has analyzed on this computer.
