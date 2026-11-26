---
title: "Send Feedback, a Bug Report or Your Logs"
date: 2026-11-26
section: guides
tags: [Desktop]
excerpt: "The quickest way to get help, report a problem or suggest an idea is the Feedback button inside Kestrel. Here's what to include and what gets sent."
draft: true
topic: troubleshooting
order: 80
---
Project Kestrel is made by one person, and every message gets read. The **Feedback** button inside the app is the fastest way to reach me, because it can attach the logs that show what went wrong.

## Send feedback from the app

1. Click **Feedback** at the bottom left of the main window.
2. Pick a **Type**: **🐛 Bug Report**, **💡 Suggestion**, **❤️ Something I Liked** or **📝 General Feedback**.
3. Write a **Description**. This is the only required field.
4. Add a **Contact email** if you'd like a reply and you're not signed in.
5. Click **Send anonymously** (or **Send as** your account; see below).

![The Send Feedback window with Bug Report selected, a description filled in, and "Include recent analysis logs" ticked](feedback-dialog.png)

### What makes a good bug report

You don't need to be technical. A few plain sentences help most:

- What you were trying to do.
- What you expected to happen.
- What happened instead, including any message on screen.
- The kind of files (RAW or JPEG, and which camera), and roughly how many photos.

### The options

- **Include recent analysis logs (last 3 runtime sessions)** attaches Kestrel's own log files from your last three times using the app. It's ticked for you when you choose **Bug Report**, and it's the single most useful thing for tracking down a problem. Before the logs leave your computer, Kestrel replaces your computer user name in any file paths with `[REDACTED]`. Folder and file names further along a path can still appear, so untick the box if those are private.
- **Attach screenshot** lets you pick an image file to include: a PNG, JPEG or WebP under 10 MB. A screenshot of an error message or of something that looks wrong is very helpful.
- **Case reference (if we gave you one)**: if you've already been in touch and got a reference like **K-1042**, add it so your new message is matched with the earlier one.
- **Send as my account** sends the report from your Project Kestrel account, so I can reply to you and keep your logs and screenshot together with your report. You need to be [signed in](/notes/perch-introduction/) to use it. Otherwise the report is anonymous, and the only way I can reply is the email address you typed, if any.

After sending, Kestrel shows a short confirmation. If it gives you a case reference, note it down.

## Crash reports

If Kestrel crashed the last time you used it, it notices when you open it again and asks whether to send a crash report. Saying yes helps a lot. The **Send crash reports** option in **⚙ Settings → Analytics & Privacy** controls whether Kestrel sends crash reports at all.

## GPU problems during analysis

If analysis has trouble with your graphics card, a strip appears in the **Analysis Queue** panel with a **Report a problem** button. Clicking it opens the feedback form with the right details already filled in.

## If you can't use the app's Feedback button

If Kestrel won't open at all, use the [contact form](/contact) on this website instead. It helps to include:

- your operating system (Windows or macOS, and the version),
- how you installed Kestrel (Microsoft Store, Apple App Store or direct download),
- what happens when you try to open it.

If I ask for log files, they're in a hidden folder called `.kestrel`, inside a `logs` folder, in your user's home folder. Each run of the app writes one file whose name starts with `kestrel_runtime_`.

## What happens next

I read everything. Bug reports with logs usually get looked at first, because they can be investigated straight away. Fixes go into the next release, and the [Changelog](/notes/?cat=changelog) lists what each release changed.
