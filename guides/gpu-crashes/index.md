---
title: "Kestrel keeps closing while it analyzes (graphics driver crashes)"
checked: "7.7.0"
updated: 2026-12-26
topic: troubleshooting
order: 2
excerpt: "If Kestrel closes without warning during analysis on Windows, the graphics driver is usually the cause. Update the driver, try the other GPU options, or analyze on the CPU."
draft: true
---
On Windows, Kestrel uses your graphics card to analyze photos faster. If the graphics driver crashes while it does, it takes Kestrel down with it: the window just closes, with no error message. Nothing is wrong with your photos, and the analysis you'd already finished is kept.

When this happens twice in a month, Kestrel notices the next time you open it and asks what to do:

![The "Your graphics driver keeps crashing" window, with Keep using the GPU, Open the guide and Use the CPU buttons](gpu-crash-dialog.webp)

- **Use the CPU** switches analysis to your computer's main processor. It's slower, often several times slower, but it doesn't use the graphics driver at all. It's the safe choice if you just want your photos analyzed.
- **Open the guide** opens this page, so you can try to fix the driver and keep the speed of the GPU.
- **Keep using the GPU** changes nothing. If the driver crashes again, Kestrel asks again.

The steps below are in the order most likely to help. After each one, analyze a folder again to see whether it still crashes.

## 1. Update your graphics driver

Most of these crashes are bugs in the driver, and newer drivers fix them. The driver that came with Windows, or with your laptop, is often months or years old.

1. Find out which graphics hardware you have: open **Device Manager** from the Start menu and expand **Display adapters**. Many laptops list two: a built-in one (usually Intel or AMD) and a separate one (NVIDIA or AMD).
2. Get the newest driver from the maker's own website, not from Windows Update:
   - **Intel:** the Intel Driver & Support Assistant, from intel.com.
   - **NVIDIA:** the NVIDIA app, or the drivers page on nvidia.com.
   - **AMD:** AMD Software: Adrenalin Edition, from amd.com.
   - If your computer maker (Dell, HP, Lenovo and so on) offers its own driver updater, that works too.
3. Restart your computer after installing, then open Kestrel and analyze a folder again.

## 2. Try Enhanced GPU performance, or turn it off

**Enhanced GPU performance** (in **Settings → Performance**) runs part of the analysis through extra software made for your graphics hardware, instead of the standard route.

- **If you have set it up,** switch it off and try again. If Kestrel closes unexpectedly twice in a row while it's on, Kestrel switches it off for you.
- **If you haven't,** try **Set up enhanced GPU performance**. On some computers the standard route crashes in the driver while the enhanced one doesn't. Setup tests it first and only turns it on if it works and is faster.

See [Make analysis faster](/docs/faster-analysis/) for what each Performance setting does.

## 3. Analyze on the CPU

If it still crashes, use the CPU for now. Click **Use the CPU** when Kestrel asks, or turn off **Use the GPU when available** in the Analyze window, under **All settings**. Kestrel remembers the choice. Once you've updated the driver again later, turn the GPU back on the same way.

## 4. Send me a report

If none of this helps, please tell me: graphics driver crashes depend on the exact hardware and driver, and a report from your computer is the best way to find a fix or a workaround.

1. Click **Feedback** at the bottom left of the main window and pick **Something's wrong**.
2. Make sure **Include recent logs** is on. The logs record which driver file crashed and its version.
3. Switch on **Run advanced diagnostics and include the report**. Kestrel then analyzes a sample photo that comes with the app on both your CPU and your GPU before sending, which takes a minute or two.
4. Say which steps on this page you tried.
5. Click **Send anonymously**, or **Send** if **Send as my account** is on. If you're signed in, sending as your account lets me reply to you.

More about the options is on [Troubleshooting and feedback](/docs/troubleshooting/).

## What to know

- This check is Windows only.
- Only crashes inside the graphics driver count. If Kestrel closed because your computer shut down, lost power or was ended from Task Manager, it doesn't ask.
- A crash that leaves no error behind can also come from overheating or an unstable overclock. If your computer also crashes in games or other apps, look there first.
