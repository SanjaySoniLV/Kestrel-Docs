---
title: "Choose Your Bird Region"
date: 2026-11-26
section: guides
tags: [Desktop]
excerpt: "Tell Kestrel where you go birding so it picks species from the right part of the world, and re-score a folder if you shot it somewhere else."
draft: true
topic: species-and-regions
order: 40
---
Kestrel can name birds from the world's roughly 11,000 species. That's a lot of look-alikes. If you photographed a gull in Ohio, you don't want Kestrel weighing up gulls that only live in Japan. Telling Kestrel **where you were** narrows the list, and that makes its suggestions noticeably more accurate.

There are three places to set this, and they work together:

1. **Your default regions**, in Settings. Used for every analysis unless you say otherwise.
2. **"Where were these photos taken?"** when you analyze. Overrides the default for that batch.
3. **Re-score species** on a folder you've already analyzed. Fixes a folder analyzed with the wrong region, without analyzing it again.

## 1. Set your default regions

Open **⚙ Settings** and scroll to **Species & Region**.

![Settings, Species & Region section: a list of Bird Regions with North America ticked, and a Show scientific names option](settings-species-and-region.png)

Under **Bird Regions**, tick the places you usually bird. North America is ticked to start with. Tick more than one if you split your time; Kestrel uses all the species from every region you tick. Then click **Save**.

The regions follow the broad zones bird checklists use:

- **North America**
- **Middle America & Caribbean**
- **South America**
- **Africa**
- **Eurasia (Palearctic)**
- **South & SE Asia (Oriental)**
- **Australasia**
- **Antarctic**
- **Atlantic Ocean**, **Pacific Ocean**, **Indian Ocean**, **Southern Ocean** and **Tropical Oceans**, for seabirds. Add one if you photograph birds out at sea.
- **Worldwide (cosmopolitan species)**: birds found almost everywhere. They're always included, whichever regions you pick.

These defaults also decide which species appear when you type a species name to correct a tag.

While you're here, **Show scientific names** adds the Latin name under each species, in the scene viewer and on timeline cards.

## 2. Choose a region for one batch

Back from a trip? You don't need to change your defaults. In **🔬 Analyze Folders…**, the question **Where were these photos taken?** sits right under the species question.

![The Analyze Folders questions, including "Where were these photos taken?" set to My default regions](analyze-where-taken.png)

Pick one of:

- **My default regions**: whatever you ticked in Settings (shown in brackets).
- A single region from the **One region** list.
- **Several regions…** to tick a few, for example a trip that crossed from Mexico into Texas.
- **Global — all world birds**: no narrowing at all. Useful when you're not sure, but expect a few more mix-ups between similar species from different continents.

The choice applies to every folder in that batch, and Kestrel remembers it for each folder.

If you picked **No, skip species identification**, this question is hidden, because there's nothing to narrow down.

## 3. Re-score a folder you've already analyzed

Analyzed your Costa Rica trip with North America selected? You can fix it without starting over.

1. Load the folder, then click **⋯ Folder Actions** in its header and choose **Change Settings…**.

   ![The Folder Actions menu, open, listing Open in File Explorer, Write Photo Metadata, Change Settings… and Clear Kestrel Analysis Data](folder-actions-menu.png)

2. Under **Species detection region**, you'll see the region the folder was analyzed with. Pick the right one from the list (or **Several regions…**, or **Global — all world birds**).
3. Click **Re-score species** and confirm.

![The Change Settings window for one folder, showing folder info, the Species detection region list and a Re-score species button](change-settings-dialog.png)

Re-scoring is quick because Kestrel reuses what it saved during analysis. Your photos aren't analyzed again. When it finishes, Kestrel tells you how many names changed.

Some things are left alone on purpose:

- **Species you corrected by hand, and tags on scenes you've marked as reviewed**, are kept.
- **Non-bird wildlife** isn't changed.

If the button is greyed out, the note under it says why. The usual reasons are that species identification was turned off when the folder was analyzed, or that the folder was analyzed with an older version of Kestrel. In that case, use **✨ Upgrade to 3.0** in the folder's header first, then re-score.

## Tips

- **Pick the smallest region that's true.** If you only ever bird in Western Europe, Eurasia (Palearctic) alone will do better than ticking everything.
- **Vagrants are the exception.** A narrow region can't suggest a bird that isn't supposed to be there. If you photographed a genuine rarity, correct the tag by hand, or re-score that folder with **Global — all world birds** to see what Kestrel makes of it.
- Kestrel's species suggestion is a starting point, not a verified record. Check anything important against a field guide before you submit it anywhere.
