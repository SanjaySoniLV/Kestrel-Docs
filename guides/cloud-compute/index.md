---
title: "Analyze in the cloud with Cloud Compute"
checked: "8.0.0"
updated: 2026-12-29
topic: add-ons
order: 1
excerpt: "Retiring January 31, 2027. Send a big folder to fast cloud GPUs instead of tying up your computer for hours: when it helps, how to start a job, and how the results come back."
---
> **Cloud Compute is retiring on January 31, 2027.** Backlog packs and subscriptions are no longer for sale. If you have credits, use them and download your results by then. [Read why](/notes/cloud-compute-retiring/)

Cloud Compute is an optional add-on. It runs the same analysis Kestrel runs on your computer, on fast cloud graphics cards, several at once. You get the same results, and your computer is free while it works.

Kestrel never needs it. Local analysis is free and always will be.

## When it helps

- You're back from a big trip with thousands of photos and want the keepers today.
- You have a months-long backlog to clear.
- Your laptop is slow, or you'd rather not leave it busy for hours.

As a rough guide, 2,000 photos take about 15 minutes with Cloud Compute. On a recent laptop with GPU acceleration they take a little over half an hour, and without a GPU they can take hours. How fast it is for you depends mostly on your upload speed.

## Start a job

1. Click **Analyze folders…**, tick your folders and check the settings, as for [local analysis](/docs/analyze-a-folder/).
2. In step **3 Run**, choose **Cloud Compute**. It shows an estimated time beside the one for **This computer**. **Test my upload speed** uploads 10 sample photos to make the estimate more accurate.
3. Sign in if you aren't already. See [Cloud Compute credits and your photos](/docs/cloud-compute-plans/).
4. Click **Analyze folders**.

## While it runs

The **Cloud Analysis** panel at the bottom of the window shows the upload and the analysis, which run at the same time. Kestrel tells you when all photos are uploaded and only analysis is left.

**Keep Kestrel open until every photo has uploaded.** If you close it mid-upload, the job can't finish, and you'll need to send the folder again. Once the upload is done, you can close Kestrel; the analysis carries on without it.

**Cancel** stops the job and deletes the photos already uploaded.

## Getting the results

With **Auto-download results as they finish** on, Kestrel downloads each part of the results as soon as it's ready and adds it to the folder's `.kestrel` folder, exactly as local analysis would. Then browse and cull the folder as usual.

If Kestrel was closed when a job finished, it tells you results are waiting the next time you open it. Results are kept for 30 days.

If you have moved or renamed the folder since you sent it, Kestrel asks you to point it at the folder before downloading.

## If a job fails

Any part of the results that finished is still available to download. Download it, then send the folder again: photos that are already done are skipped. If it keeps failing, [send a bug report](/docs/troubleshooting/).
