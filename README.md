# Project Kestrel user guides

How-to guides for [Project Kestrel](https://projectkestrel.org), the free, open-source desktop app
that finds the birds in your photos, groups bursts into scenes, ranks photos by sharpness and
suggests species, plus its optional add-ons, Perch and Cloud Compute.

These pages are for birders and photographers, not developers. They describe what the app does
today, using the button and menu names you see on screen. Pages marked ↗ live on
[Field Notes](https://projectkestrel.org/notes/) and are linked rather than copied.

## Contents

### Getting started

- [Install Kestrel and Take a First Look](guides/install-and-first-run/index.md): get Kestrel onto
  your Windows PC or Mac, open it for the first time, and find your way around the main window.
- ↗ [Project Kestrel on the Apple App Store](https://projectkestrel.org/notes/app-store-release/)
- ↗ [Retiring the Traditional Windows Installer](https://projectkestrel.org/notes/windows-installer-retirement/)

### Analyzing photos

- [Analyze a Folder of Photos](guides/analyze-a-folder/index.md): pick the folders from your
  outing, answer a few questions about the shoot, and let Kestrel find, rank and identify the birds.
- ↗ [Nikon High Efficiency RAW Files](https://projectkestrel.org/notes/nikon-unsupported-raws/)

### Reviewing and culling

- [Scenes, Sharpness and Star Ratings](guides/scenes-and-sharpness/index.md): how Kestrel groups
  bursts into scenes, scores sharpness, and turns those scores into star ratings you can adjust.
- [Cull a Folder with the Culling Assistant](guides/culling-assistant/index.md): sort an outing
  into keepers and rejects with a few rules, adjust by hand, then hand the result to your editor.
- ↗ [Understanding XMP Metadata](https://projectkestrel.org/notes/metadata-help/)

### Species and regions

- [Choose Your Bird Region](guides/bird-regions/index.md): tell Kestrel where you go birding so it
  picks species from the right part of the world, and re-score a folder shot somewhere else.

### Perch

- [Share an Outing with Perch](guides/perch-introduction/index.md): turn an analyzed folder into a
  timeline you can share with a link.

### Troubleshooting

- [Send Feedback, a Bug Report or Your Logs](guides/send-feedback/index.md): the quickest way to
  get help, report a problem or suggest an idea, and what gets sent.
- ↗ [Data & Storage](https://projectkestrel.org/notes/data-and-storage/)
- ↗ [Troubleshooting](https://projectkestrel.org/notes/troubleshooting/)
- ↗ [Settings](https://projectkestrel.org/notes/settings/)

### Questions

- [Frequently Asked Questions](guides/kestrel-faq/index.md): cost, privacy, cameras, accuracy and
  how Kestrel fits with your photo editor.

## Contributing

Thank you for helping other birders get more out of Kestrel. Corrections, new pages and rewrites
are all welcome.

### Suggest a fix

Found a step that doesn't match the app, a broken link or something unclear? Open an issue, or send
a pull request that edits the page. Say which version of Kestrel you're using (shown at the bottom
right of the main window) and, for a mismatch, what the app actually shows.

### Write or rewrite a page

1. Check the contents above and the list below so work isn't duplicated.
2. Copy [`templates/guide.md`](templates/guide.md) to `guides/<slug>/index.md`. The folder name
   becomes the page's address on the website: `guides/bird-regions/` becomes
   `projectkestrel.org/notes/bird-regions/`.
3. Follow [WRITING.md](WRITING.md) for the frontmatter, links and screenshots, and the
   [style guide](STYLE_GUIDE.md) for wording.
4. Check every step against the current app, then add the page to the contents above.
5. For screenshots, add an entry to `tools/screenshots/shots.cjs` and render it with the script
   instead of capturing your own screen. That keeps personal data out of a public repository.

Pages that would help next:

- A tour of the main window and the timeline
- Faster analysis: GPU options and Enhanced GPU performance
- Finding other wildlife, not just birds
- Upgrading older folders to analysis version 3.0
- Smart search: find photos by species or by describing them
- Merging, splitting and regrouping scenes
- Fixing a wrong camera clock (Adjust Capture Time)
- Correcting species tags and marking scenes as reviewed
- Perch Groups, and who can see a perch
- Analyzing in the cloud with Cloud Compute
- Signing in, managing and deleting your account
- "Repair Kestrel Data": when photos and analysis no longer match

### Before you open a pull request

- Read your page through once as if you'd never used Kestrel.
- Look at every screenshot you add or change.
- Make sure nothing personal is in the text or images: names, email addresses, user names, real
  folder paths or precise locations.

### License

The proposed license for the text is CC BY 4.0, and for the screenshot script the same license as
the app (AGPLv3). This is not final yet. By contributing, you agree your contribution can be
published under whichever license the maintainer confirms.

## Related

- [Project Kestrel website](https://projectkestrel.org) and [Field Notes](https://projectkestrel.org/notes/)
- [Project Kestrel app on GitHub](https://github.com/SanjaySoniLV/ProjectKestrel)
