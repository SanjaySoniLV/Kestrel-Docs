# Writing a guide

The reference for writers: folder layout, frontmatter, links, screenshots, and how pages move into
Field Notes on projectkestrel.org. Read the [style guide](STYLE_GUIDE.md) for wording, and the
[README](README.md) for the contents and how to contribute.

## Folder layout

```
README.md            contents and contribution guidelines
WRITING.md           this file
STYLE_GUIDE.md       voice, wording, screenshots
CONTRIBUTING.md      the short version of the contribution guidelines
templates/
  guide.md           a blank page to copy
guides/
  <slug>/
    index.md         one guide page
    *.png            its screenshots, beside it
tools/
  screenshots/       the script that renders the screenshots from the app's own HTML
```

## How to write a page

1. Copy `templates/guide.md` to `guides/<slug>/index.md`. The folder name is the page's address:
   `guides/bird-regions/index.md` becomes `projectkestrel.org/notes/bird-regions/`. Use short,
   lowercase words joined by hyphens, and check the slug isn't already used on Field Notes (see
   [Existing Field Notes guides](#existing-field-notes-guides)).
2. Fill in the frontmatter (below) and write the page. Read [STYLE_GUIDE.md](STYLE_GUIDE.md) first.
3. Put screenshots in the same folder and reference them by file name: `![What it shows](file.png)`.
4. Add the page to the contents in [README.md](README.md).
5. Add `draft: true` to the frontmatter while the page is unfinished, and take it out once the page
   has been checked against the app.

### Frontmatter reference

Every page starts with a YAML block. The first group of fields is exactly what the Field Notes
build reads; the build stops with an error if a required field is missing or a value isn't allowed.

```yaml
---
title: "Choose Your Bird Region"   # required. Title Case, as on the existing guides.
date: 2026-11-26                    # required. YYYY-MM-DD. The date the page was written or last
                                    #   substantially rewritten.
section: guides                     # required. Always "guides" in this repo.
tags: [Desktop]                     # required, at least one. Allowed: Desktop, Perch, Cloud Compute,
                                    #   Milestone, News. (Field Notes rejects any other tag.)
excerpt: "One or two sentences."    # required. Shown on the index card, in search results and in
                                    #   link previews. Plain text, no Markdown.
draft: true                         # optional. true = not published yet. Leave it out when the
                                    #   page is ready.
hero: hero.png                      # optional. An image beside the page used as the card picture.
                                    #   The current guides don't use one.
slug: some-other-slug               # optional. Overrides the folder name as the address. Avoid.

# Fields used only by this repo (the Field Notes build ignores them):
topic: species-and-regions          # which group the page belongs to in the README contents
order: 40                           # sort order within the whole guide, lowest first
---
```

`topic` is one of: `getting-started`, `analyzing`, `reviewing-and-culling`, `species-and-regions`,
`perch`, `cloud-compute`, `account`, `troubleshooting`, `faq`.

Field Notes also supports `banner:` (an orange notice at the top of a post) and `comments:`. Guides
don't normally need either.

### Links

Link to other pages by their **site address**, not their file path, so links keep working after
the merge:

- another guide in this repo or on Field Notes: `[Choose your bird region](/notes/bird-regions/)`
- other parts of the website: `[Download page](/download)`, `[Perch](/perch)`, `[contact form](/contact)`

These links don't resolve when you browse this repo on GitHub. That's expected.

## Screenshots

- **Rendered, not captured.** The screenshots are made by
  [`tools/screenshots/render-screenshots.cjs`](tools/screenshots/render-screenshots.cjs). It loads
  the desktop app's real HTML, CSS and JavaScript in a headless browser and replaces the app's
  connection to its Python side with invented data. The interface is genuine; the content is not.
- **Placeholder photos.** The "bird photos" in the screenshots are drawn cartoon birds labelled
  *placeholder image*. The folder names, file names, times and scores are invented. Species names
  are ordinary common birds, chosen so the screens read naturally. No real photos, user data or
  personal paths appear.
- **File names** are lowercase and hyphenated, and describe the screen: `change-settings-dialog.png`.
- **Format and size:** PNG, 1440 × 900 window at 1× scale, cropped to the part that matters. Keep each
  file under 800 KB (the current ones are 35–280 KB).
- **Alt text** describes what the reader needs to see, not just "screenshot".

To regenerate after the app changes:

```bash
# needs Node 18+ and Playwright with a Chromium build available
node tools/screenshots/render-screenshots.cjs --app /path/to/ProjectKestrel/analyzer
node tools/screenshots/render-screenshots.cjs --app /path/to/ProjectKestrel/analyzer --only culling-assistant
```

The script copies the app's front end into a temporary folder (it never changes the app checkout),
serves it on `127.0.0.1`, and writes PNGs into `guides/<slug>/`. Each screenshot is a short entry in
[`tools/screenshots/shots.cjs`](tools/screenshots/shots.cjs); if a button moves or is renamed in
the app, update the selector there. After regenerating, look at every image before committing.

## How this merges into Field Notes

The website's Field Notes build compiles Markdown files under `content/notes/<section>/` into
`/notes/<slug>/`. This repo mirrors that layout for the `guides` section:

| This repo | Website |
|---|---|
| `guides/<slug>/index.md` | `content/notes/guides/<slug>/index.md` |
| `guides/<slug>/*.png` | copied by the build to `/notes/<slug>/*.png` |
| frontmatter `title`, `date`, `section`, `tags`, `excerpt`, `draft`, `hero` | used as-is |
| frontmatter `topic`, `order` | ignored by the build today |

So merging a finished page is a copy: move its folder into `content/notes/guides/`, run the site's `npm run build:notes:check`, then `npm run build:notes`.

Things to know about that pipeline:

- **One flat list.** Field Notes has no sub-sections inside Guides: every guide becomes
  `/notes/<slug>/`, and slugs must be unique across *all* Field Notes posts (changelogs and essays
  included). The topic grouping in this repo lives in the `topic`/`order` fields and in
  the README contents. A future change to the site could use those fields to group the Guides tab.
- **Drafts are skipped.** `draft: true` pages produce no HTML and don't appear in the index.
- **Plain Markdown works best.** Raw HTML passes through, but avoid it. No Obsidian syntax:
  no `[[wikilinks]]`, `![[embeds]]` or `> [!callout]` blocks.
- **Headings have no anchors** in the current build, so don't link to `#a-heading`.
- The first paragraph of each page is shown larger, as a lead. Make it count.

### Existing Field Notes guides

The site already has eight guides. This repo does not copy them. The plan for each:

| Existing guide | Plan |
|---|---|
| `getting-started` | **Replace** with `install-and-first-run` (here). Then redirect the old address. |
| `troubleshooting` | **Migrate and rewrite.** Parts are out of date (it says there's no GPU support). New troubleshooting pages will live here, starting with `send-feedback`. |
| `settings` | **Migrate and rewrite.** Out of date: analysis options such as wildlife detection and detection confidence moved from Settings to the Analyze Folders window. |
| `data-and-storage` | **Migrate with small fixes.** "Clear Kestrel Data" is now **Folder Actions → Clear Kestrel Analysis Data**. Linked from the new pages meanwhile. |
| `metadata-help` | **Link, keep the address.** Shipped versions of the app link to `/help/metadata-help`, which redirects to it. If it moves here, keep the slug `metadata-help`. |
| `nikon-unsupported-raws` | **Link, keep the address.** The app links straight to `/notes/nikon-unsupported-raws`. |
| `app-store-release`, `windows-installer-retirement` | **Leave on Field Notes.** They're announcements more than guides. Linked from here. |

