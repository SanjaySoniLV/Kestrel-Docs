# Style guide for writers

These guides are read by birders who want to get back to their photos. Write for someone who knows
their camera and their birds, but has never opened Kestrel.

## Voice

- **Birder first.** Use examples from the field: a heron stalking, a kingfisher hovering, a flock on
  a mudflat. Not "Image A" and "Image B".
- **Honest.** Say what the app does today. If something has limits (species suggestions on distant
  birds, JPEG sharpness scores), say so plainly. Never promise a feature that hasn't shipped.
- **Warm, not salesy.** No "unlock", "supercharge", "seamless", "effortless", "game-changing",
  "10x". No fear ("Don't lose your best shots!"). Kestrel saves time; you can just say that.
- **Plain words.** "Pick", "use", "about", "start", not "select", "utilise", "approximately",
  "initiate". Short sentences. One idea per paragraph.
- **"You"** for the reader. The existing site uses **"I"** for the developer in a few places
  (asking for feedback). Keep that for those places; elsewhere, talk about "Kestrel".

## Accuracy

- **Check every label in the app.** Write button and menu names exactly as they appear, in
  **bold**, without icons: **Analyze folders…**, **Folder Actions → Folder settings…**. The source of
  truth is the app's own interface (`visualizer.html` and `js/*.js` in the app repository), and its
  word list (`WORD_LIST.md`) for the names of things: Accept, Reject, Quality, Scene, Cull mode.
- Use **→** for a path through menus: **Settings → Species**.
- Keep the app's spelling of "analyze", "color label" and so on when quoting a label, even though
  the surrounding text can use either spelling consistently. This guide uses US spelling.
- If a feature differs between Windows and Mac, say so where it matters, with the Mac key in
  brackets: <kbd>Ctrl</kbd> (<kbd>Cmd</kbd> on a Mac).
- Don't document settings people should leave alone in detail. Mention that they exist and what to
  do if something goes wrong.
- When the app changes, update the page and its `date`.

## Shape of a page

1. **Title**: what the reader wants to do, in sentence case. "Choose your bird region", not
   "Region settings".
2. **Lead paragraph**: one or two sentences on why this matters.
3. **Steps**, numbered when order matters. Start each with the action: "Click **Save**."
4. **What to know**: limits, gotchas, what's kept and what's changed.
5. **Next steps**: two or three links, at most.

Prefer short sections with clear headings over long ones. Tables are fine for reference
information (shortcuts, options). Use a `>` blockquote for the one thing a reader must not miss;
no more than one or two per page.

## Screenshots

- Use a screenshot when it saves words: a window with several parts, or something hard to find.
  Not for a single button.
- Every screenshot needs alt text that says what it shows: "Folder settings for one folder,
  showing the Species region and a Re-score species button".
- Use the screenshot renderer with the demo photo sets (see the README). Never a screenshot of your
  own library: it can show folder names, file paths, your user name, your email address or your
  location.
- Put the screenshot right after the sentence that introduces it.

## Privacy and safety

This repository is public.

- No real names, email addresses, user names, home-folder paths, photos of people, or locations
  more precise than a region.
- Example folder and file names are invented: `2026-04-12 Lakeside Marsh`, `IMG_4100.CR3`.
- Example paths don't include a user name: `/Volumes/Photos/Birding/…`, not `C:\Users\<name>\…`.
- Don't describe servers, internal services, or how the hosted parts work behind the scenes. Say
  what the reader sees and what happens to their data.

## Markdown

- Plain Markdown only. No Obsidian syntax (`[[links]]`, `![[embeds]]`, `> [!note]`).
- Links to other pages use the site address: `/docs/<slug>/`. Don't link to heading anchors.
- Keyboard keys: `<kbd>Space</kbd>`. File and folder names: `` `.kestrel` ``.
- One `#`-level heading is added by the site from `title`, so start sections at `##`.
