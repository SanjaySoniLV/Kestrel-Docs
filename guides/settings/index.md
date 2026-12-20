---
title: "Settings, section by section"
checked: "7.6.0"
updated: 2026-12-20
topic: settings-and-data
order: 1
excerpt: "Every option in Kestrel's Settings window, what it does, and when you might change it."
---
Click **Settings** at the bottom left. The sections are listed down the left side. Most changes apply when you click **Save**.

Options for one analysis, such as species identification and wildlife detection, aren't here. You choose them each time in the [Analyze window](/docs/analyze-a-folder/). Options for one folder are in **Folder Actions → Folder settings…**; see [Where Kestrel keeps your data](/docs/data-and-storage/).

![Settings, General section: Language, Bird names, Photo editor, Save changes automatically, Folder levels to show, and Search whole photos, not only birds](settings-general.webp)

## General

- **Language**: the language of Kestrel's menus and messages. **Same as my computer** follows your system. Kestrel reloads to switch and reopens the folders you had open. See [Use Kestrel in your language](/docs/languages/).
- **Bird names**: the language species names are shown in. Tags and searches keep the English names.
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
- **Head visibility influence**: how much a visible head raises the Quality score and a hidden head lowers it. **None**, **Slight (default)**, **Moderate** or **Strong**. Sharpness always counts most.
- **Occlusion influence**: how much leaves, twigs or branches in front of the bird lower the Quality score. Same choices.

![Settings, Star ratings section: Rating style set to Balanced with its star bands shown as a strip, and Head visibility influence and Occlusion influence both set to Slight](settings-star-ratings.webp)

See [Scenes, Quality and star ratings](/docs/scenes-and-sharpness/).

## Metadata export

Defaults for **Write Photo Metadata** and for finishing a Cull mode pass. Nothing in your files changes until you write metadata.

- **Species keyword layout**: **Separate branches (default)** writes `Kestrel|Species|…` and `Kestrel|Family|…`. **Grouped by family** writes one keyword tree, with each species under its family, for Lightroom Classic.
- **Top-level keyword**: the parent keyword above each bird family when you group by family. Choose **None (start with family)** to start directly with family names.
- **Species name language**: the language for species keywords: **English (default)** or **Same as bird names in the app**. Family names stay in English.
- **Default fields to write**: which fields are ticked to begin with: **Star Rating**, **Color Label**, **Species Tag**, **Family Tag**, **Quality Score** and **Favorite**.

See [Send your picks to Lightroom or another editor](/docs/metadata-help/).

## Previews

Nothing here changes your files or the analysis.

- **Exposure adjustment**: how much of Kestrel's exposure correction the previews show. 0% shows the photo as exported; 100% matches the bird crop. The scene viewer has the same slider.
- **Save RAW previews for faster loading**: keeps full-size previews of your RAW files in each folder's `.kestrel` folder, so they open quickly. Turn it off to save disk space; previews are then made again each time.

## Performance

**Fast RAW analysis**, where the species and search models run, and **Enhanced GPU performance** on Windows. It also says when some steps run on the CPU because the GPU refused a model. See [Make analysis faster](/docs/faster-analysis/).

## Privacy

What Kestrel shares to help improve the app. File names, folder paths and photos are never shared.

- **Share anonymous usage data**: which features are used and how long analysis takes.
- **Send crash reports**: sends a report if Kestrel crashes, so the problem can be found and fixed.
- **Quality feedback**: now and then the scene viewer asks you to sort a few bird crops by sharpness, which helps train a better Quality model. Choose **Always ask**, **Always share** or **Never**. **View what I've shared** and **Forget my shared feedback** are below it.

The section also shows how many photos Kestrel has analyzed on this computer.

## Stats

Your photography across every folder you have opened in Kestrel: photos processed, how you culled, birds found, your top species, and **Kestrel Rewind**. You can share your stats as an image and, if you like, sync them to your account. See [Your stats and Kestrel Rewind](/docs/stats-and-rewind/).

## About

The app version and **Analysis version**, your system, and **Copy version info** for when you report a problem. Below that are links to the website and source code, and thanks to the teams whose models, bird names and open-source code Kestrel is built on.
