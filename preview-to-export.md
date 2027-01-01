# From preview to PDF

In *The Quiet Voyage*, the moon belongs on the right. You can check that before printing, even when a PDF viewer pairs the wrong pages. This exercise uses the built-in sample in Foldleaf Studio 1.0.1. All the examples here are free to inspect.

## 1. Find the scene

Start with [the 24-page plan](plan-24.csv). The title takes page 1 on the right. The first scene takes pages 2 and 3. The **second scene** takes pages **4 and 5**. The cover is separate.

![Foldleaf preview of pages 4 and 5 with the chapter title and whale on the left, a lighthouse and moon on the right, and guides visible](voyage-preview.png)

The heading and the whale's eye sit inside the left safe area. The whale crosses the fold. Its tail and the lighthouse belong on the right. Check the placement of faces and text before turning off the simulated fold.

## 2. Read the exported pages

These are reduced views rendered from two individual pages of the exported PDF. The dashed guides and simulated gutter shadow only appear in the preview.

| Page 4 · left | Page 5 · right |
| --- | --- |
| ![Chapter 02 and whale's head](voyage-04.png) | ![Tail, lighthouse and moon](voyage-05.png) |

Open the [exported CSV](voyage-map.csv) and look up pages 4 and 5. Both rows say **The Quiet Voyage · 03** because the title is source 01. The layouts are **left** and **right**. Both report 300 ppi and 0.00% crop.

**Quick error check.** If your viewer puts pages 3 and 4 together, switch to two-page view with page 1 alone on the right. Check pages 4 and 5 individually before reordering anything. The [separate two-page proof](Foldleaf-sample.pdf) shows the *first* scene, so view that short file with both pages together.

## 3. Check the size

[Try the free PDF checker](https://foldleaf-studio.comet-mink-8698.chatgpt.site/kdp-pdf-page-size-checker?utm_source=github) with the two-page proof. Choose 8.5 × 8.5 in and full bleed. Each page should measure **8.625 × 8.75 in** (621 × 630 pt). Switch to no bleed to see why the same pages fail that setting. The images above are for comparison only. Check a physical proof for binding loss and color.

## Repeat with the desktop app

We make Foldleaf Studio. The optional single-user app costs US$4.99 once. The ZIP includes version 1.0. To use the same version as this example, [create the free 1.0.1 copy locally](https://foldleaf-studio.comet-mink-8698.chatgpt.site/?utm_source=github#update) in desktop Chrome, keep the original and confirm the version in the new copy.

Open the sample in English. From pages 2–3, advance once to pages 4–5. Choose **Page map CSV**, then **Export PDF**. Read the page-count warning before confirming. This sample has 24 pages, 11 spreads and no automatic blanks. Check your printer's ink and page-count requirements. When sharing your own CSV, review the source filenames first. The free browser preview exports a marked two-page proof. Whole-book export uses the desktop app.

