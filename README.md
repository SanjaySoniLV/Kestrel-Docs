# Project Kestrel user docs

The user documentation for [Project Kestrel](https://projectkestrel.org), the free, open-source desktop
app that finds the birds in your photos, groups bursts into scenes, scores how sharp each bird is and
suggests species, plus its optional add-ons, Cloud Compute and Perch.

These pages are written for birders and photographers, not developers. They describe what the app
does **today**, using the exact button and menu names you see on screen. They are published in the
**Docs** section of the website, at `projectkestrel.org/docs/<slug>/`.

Everything here is plain Markdown.

## What's here

```
README.md            this file
CONTENTS.md          every page, grouped as on the website, with the version each was checked against
STYLE_GUIDE.md       how to write a page: voice, wording, screenshots
CONTRIBUTING.md      how to suggest a change
templates/
  guide.md           a blank page to copy
guides/
  <slug>/
    index.md         one page
    *.webp           its screenshots, beside it
tools/
  check-links.mjs    checks links between pages, and that every image is present and used
  screenshots/       the script that renders the screenshots from the app's own HTML
```

Start with [CONTENTS.md](CONTENTS.md) to see the pages and how they're grouped.

## How to write a page

1. Copy `templates/guide.md` to `guides/<slug>/index.md`. The folder name is the page's address:
   `guides/bird-regions/index.md` becomes `projectkestrel.org/docs/bird-regions/`. Use short,
   lowercase words joined by hyphens.
2. Fill in the frontmatter (below) and write the page. Read [STYLE_GUIDE.md](STYLE_GUIDE.md) first.
3. Put screenshots in the same folder and reference them by file name: `![What it shows](file.webp)`.
4. Add the page to [CONTENTS.md](CONTENTS.md).

### Frontmatter

```yaml
---
title: "Choose your bird region"   # required. Sentence case.
checked: "7.3.0"                    # the app version the page was last checked against
updated: 2026-11-28                 # required. YYYY-MM-DD. The date the page last changed.
topic: analyzing                    # required. Which sidebar group (list below).
order: 2                            # required. Position within its group, lowest first.
excerpt: "One or two sentences."    # required. Shown on the docs index, in search results and in
                                    #   link previews. Plain text, no Markdown.
draft: true                         # optional. true = not published.
---
```

`topic` is one of: `getting-started`, `analyzing`, `reviewing`, `culling`, `settings-and-data`,
`add-ons`, `troubleshooting`, `faq`. The website's `content/docs/docs.config.mjs` holds the same list
with the group names readers see.

**When you check a page against a new release**, set `checked` to that version even if nothing needed
to change, and bump `updated` only when the text changed.

### Links

Link to other pages by their **site address**, not their file path, so links keep working on the
website:

- another page here: `[Choose your bird region](/docs/bird-regions/)`
- other parts of the website: `[Download page](/download)`, `[Perch](/perch)`, `[contact form](/contact)`

These links don't resolve when you browse this repo on GitHub. That's expected. Don't link to heading
anchors; the site doesn't make them.

Check links and images before committing. With `--site`, links to other parts of the website are
checked against a website checkout too:

```bash
node tools/check-links.mjs --site /path/to/kestrel-website
```

## Screenshots

- **Rendered from the real app.** [`tools/screenshots/render-screenshots.cjs`](tools/screenshots/render-screenshots.cjs)
  loads the desktop app's own HTML, CSS and JavaScript in a headless browser and replaces the app's
  connection to its Python side with a stand-in. With `--samples`, it shows the app's bundled demo
  photo sets: real birds, photographed by the app's developer, and already analyzed. Without it, it
  draws cartoon placeholder birds instead.
- **Cull mode** needs more of the app's Python side than the stand-in provides, so its screenshots
  are captured from the running app.
- **Format:** WebP, from a 1440 × 900 window, cropped to the part that matters. Keep each file under
  300 KB.
- **No personal data:** no real user names, home-folder paths, email addresses or exact locations.
  The renderer's library lives at `/Volumes/Photos/Birding`.
- **Alt text** says what the reader needs to see, not just "screenshot".

To regenerate after the app changes:

```bash
# needs Node 18+ and Playwright with a Chromium build available
APP=/path/to/ProjectKestrel/analyzer
node tools/screenshots/render-screenshots.cjs --app $APP --samples $APP/sample_sets
node tools/screenshots/render-screenshots.cjs --app $APP --samples $APP/sample_sets --only settings
```

The script copies the app's front end into a temporary folder (it never changes the app checkout),
serves it on `127.0.0.1`, and writes images into `guides/<slug>/`. Each screenshot is a short entry
in [`tools/screenshots/shots.cjs`](tools/screenshots/shots.cjs); if a button moves or is renamed in
the app, update the selector there. After regenerating, look at every image before committing.

## Publishing

The website keeps a copy of each page at `content/docs/<slug>.md` and its images under
`assets/docs/<slug>/`, and builds them with `npm run build:notes`. To publish a change, copy the
page and its images across, rewrite image paths to `/assets/docs/<slug>/<file>`, rebuild, and open
a pull request on the website. Pages with `draft: true` are skipped by the build.

## License

The text of these pages is licensed under
[Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
The screenshot script is licensed like the app, under AGPLv3. The screenshots show the app's
interface and the app developer's own photos.

## Related

- [Project Kestrel website](https://projectkestrel.org) and its [docs](https://projectkestrel.org/docs/)
- [Project Kestrel app on GitHub](https://github.com/SanjaySoniLV/ProjectKestrel)
