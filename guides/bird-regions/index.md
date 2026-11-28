---
title: "Choose your bird region"
checked: "7.3.0"
updated: 2026-11-28
topic: analyzing
order: 2
excerpt: "Tell Kestrel where you photograph birds, so its species suggestions come from the right part of the world, and fix a folder analyzed with the wrong region."
---
Kestrel can name birds from the world's roughly 11,000 species. That's a lot of look-alikes. If you photographed a gull in Ohio, you don't want Kestrel weighing up gulls that only live in Japan. Telling Kestrel **where you were** narrows the list, and that makes its suggestions noticeably more accurate.

There are three places to set this, and they work together:

1. **Your default regions**, in Settings. Used for every analysis unless you say otherwise.
2. **"Where were these photos taken?"** when you analyze. Overrides the default for that batch.
3. **Re-score species** on a folder you've already analyzed. Fixes a folder analyzed with the wrong region, without analyzing it again.

## 1. Set your default regions

Open **Settings** and choose **Species**. The first-run tutorial asks the same question, so this may already be set.

![Settings, Species section: a list of Bird regions with North America ticked, and a Show scientific names switch](settings-species.webp)

Under **Bird regions**, tick the places you usually bird. North America is ticked to start with. Tick more than one if you split your time; Kestrel uses all the species from every region you tick. Then click **Save**.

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

Back from a trip? You don't need to change your defaults. In **Analyze folders…**, step **2 Settings** asks **Where were these photos taken?**, right under the species question.

![The question "Where were these photos taken?" set to My default regions (North America)](analyze-where-taken.webp)

Pick one of:

- **My default regions**: whatever you ticked in Settings (shown in brackets).
- A single region from the **One region** list.
- **Several regions…** to tick a few, for example a trip that crossed from Mexico into Texas.
- **Global, all world birds**: no narrowing at all. Useful when you're not sure, but expect a few more mix-ups between similar species from different continents.

The choice applies to every folder in that batch, and Kestrel remembers it for each folder.

If you picked **No, skip it** for species, this question is hidden, because there's nothing to narrow down.

## 3. Re-score a folder you've already analyzed

Analyzed your Costa Rica trip with North America selected? You can fix it without starting over.

1. Load the folder, then click **Folder Actions** in its header and choose **Folder settings…**.
2. Under **Species**, **Species region** shows the region the folder was analyzed with. Pick the right one from the list (or **Several regions…**, or **Global**).
3. Click **Re-score species** and confirm.

![Folder settings for one folder: photo and scene counts at the top, then the Species region with a Re-score species button](folder-settings.webp)

Re-scoring is quick because Kestrel reuses what it saved during analysis. Your photos aren't analyzed again. When it finishes, Kestrel tells you how many names changed.

Some things are left alone on purpose:

- **Species you corrected by hand, and scenes where you clicked Confirm species**, are kept.
- **Non-bird wildlife** isn't changed.

If the button is greyed out, the note under it says why. The usual reasons are that species identification was turned off when the folder was analyzed, or that the folder was analyzed with an older version of Kestrel. In that case, choose **Folder Actions → Upgrade to Analysis Version 3.0…** first, then re-score.

## Tips

- **Pick the smallest region that's true.** If you only ever bird in Western Europe, Eurasia (Palearctic) alone will do better than ticking everything.
- **Vagrants are the exception.** A narrow region can't suggest a bird that isn't supposed to be there. If you photographed a genuine rarity, correct the tag by hand, or re-score that folder with **Global — all world birds** to see what Kestrel makes of it.
- Kestrel's species suggestion is a starting point, not a verified record. Check anything important against a field guide before you submit it anywhere.
