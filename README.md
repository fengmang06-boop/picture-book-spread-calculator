# Picture book spread calculator for KDP paperbacks

**Planning a short book?** [Download the 24, 32 and 72-page maps](page-plans.md) or [build a custom page plan](https://foldleaf-studio.comet-mink-8698.chatgpt.site/picture-book-page-planner?utm_source=github). See how a separate dedication can move a spread and add two pages.

A free, dependency-free Python calculator for artists who already have a trim size and need to set up a full-bleed canvas. It doesn't open or upload your art.

[Check a JPG or PNG in the browser](https://foldleaf-studio.comet-mink-8698.chatgpt.site/kdp-spread-calculator?utm_source=github#calculator) · [Official KDP trim and bleed guide](https://kdp.amazon.com/en_US/help/topic/GVBQ3CMEQW3W2VL6)

## Does your phone spread turn or flip?

[Download the original camera test JPEG](Foldleaf-turn.jpg) · [Compare the two-page proof](Foldleaf-turn.pdf) · [Open the orientation check](https://foldleaf-studio.comet-mink-8698.chatgpt.site/?utm_source=github#orientation)

This synthetic image has a 90° EXIF orientation instruction (tag 6). The encoded frame is 2,625 × 5,175 pixels. An orientation-aware viewer should show a wide, upright spread of 5,175 × 2,625 pixels. Save the original file instead of a screenshot. Some editors rotate the pixels and remove the tag on save.

1. Open the JPEG in your viewer. The top blocks should be coral and green. Blue and yellow belong below them. Read **LEFT** on navy and **RIGHT** on cream. The letters run A → B, then C → D. The dots sit near the fold. Sideways lettering suggests an ignored or repeated rotation. Backwards lettering suggests an extra reflection.
2. In Foldleaf, choose **Try my spread**. At 8.5 × 8.5 inches with bleed, the whole canvas measures 17.25 × 8.75 inches. Both pixel dimensions give 300 ppi. The illustration is deliberately asymmetric so a swapped half is easy to see.
3. Save the free labelled proof and compare both pages to the PDF above. Its pages are 621 × 630 points each. The screen proof uses reduced images. The 300 ppi reading describes the source at the chosen crop. A correct page size cannot certify print quality.
4. If your original has an invalid tag, check the intended direction in an editor, then export a new still with upright pixels. Without a tag, software cannot recover the photographer’s intent.

The examples and browser checks are free. The $4.99 one-time download exports a whole interior. **The ZIP contains Foldleaf 1.0.** Before importing phone JPEGs, extract the ZIP and [open the free 1.0.1 update](https://foldleaf-studio.comet-mink-8698.chatgpt.site/?utm_source=github#update) online in desktop Chrome. Select the original `Foldleaf.html` to create a separate copy locally. Keep the original. Check Downloads for `Foldleaf-1.0.1.html`. If it is missing, allow downloads for this site and select the original again. Open the new file offline and confirm **Foldleaf Studio 1.0.1**. The separate CSV page map lists source filenames, so review it before sharing.

## Verify a split with a one-inch ruler

[Open the free ruler demo](https://foldleaf-studio.comet-mink-8698.chatgpt.site/?utm_source=github#tryRuler) · [Download the original PNG](foldleaf-ruler.png) · [Check the two-page proof](Foldleaf-ruler.pdf)

1. Tap **Split a ruler sample** or open the downloaded PNG with **Try my spread**. Leave trim at 8.5 × 8.5 inches. The source is 5,175 × 2,625 pixels. Expect 300 ppi and 0.0% cropped.
2. In **Book view**, the green page (02, left) and the gold page (03, right) meet at the fold. In **Print pages**, the arrows face inward. The coral line is ⅛ inch from the outside, top and bottom edges. There is no extra bleed at the spine. The dashed rectangles show the ⅜-inch reference inset for this example.
3. Tap **Save ruler proof PDF**. Read the measured size below the button, then **Recheck the downloaded file**. Select the saved PDF. Expect two individual pages of 621 × 630 points (8.625 × 8.75 in) and no size issues. An independent check with Poppler is `pdfinfo -f 1 -l 2 -box Foldleaf-ruler.pdf`.
4. Major ticks should be 72 points apart. Measure the distance from 1 to 8 on either page for a seven-inch span. The first tick labelled 1 is one inch from the outer trim line. Zoom on a phone does not show physical inches. Rounding and JPEG compression can blur a tick slightly.
5. As a control, select **no bleed** in the PDF checker. Both pages should now be flagged. Restore full bleed. Use **Reset** on the spread preview and try a different image. Different trim sizes change the crop and invalidate the printed ruler scale.

These reduced, labelled pages are for checking layout only. A correct page box does not verify ink coverage, binding or print acceptance.

## From preview to PDF

Why does the second illustration land on pages 4 and 5? [Follow one spread through a 24-page export](preview-to-export.md). Compare the preview, the two printed-page views and the actual CSV page map from *The Quiet Voyage*.

## Check a two-page PDF proof

[Open the sample proof](Foldleaf-sample.pdf) from *The Quiet Voyage*. Choose two-page view and turn off “show cover” for this short exercise. The whale's head should be on the left and the lighthouse on the right. In a whole book with a right-hand title page, these would be pages 2 and 3.

- Inspect the two pages individually. Both measure 621 × 630 points (8.625 × 8.75 inches), including bleed for an 8.5-inch square trim. With Poppler, run `pdfinfo -f 1 -l 2 -box Foldleaf-sample.pdf`.
- Compare [the three-page exercise](size-drill.pdf). Its last page is twice as wide. A single wide PDF page and a pair of facing pages can look identical on screen. [KDP's paperback requirements](https://kdp.amazon.com/en_US/help/topic/G201857950) call for individual pages.
- [Make a proof with your own JPG or PNG](https://foldleaf-studio.comet-mink-8698.chatgpt.site/?utm_source=github#tryArt). Choose **Try my spread**, set the trim, adjust the crop if needed and use **Save my proof PDF**. The browser creates a low-resolution copy on your device. Review labels stay on the pages. Do not upload it as a manuscript.

## Where will the fold cut my illustration?

[Try a JPG or PNG on a facing-page preview](https://foldleaf-studio.comet-mink-8698.chatgpt.site/?utm_source=github#tryArt). Choose **Try my spread**. Adjust the crop, then toggle the pages apart. This free preview stays in your browser. It does not export a book.

For a blank canvas, open a trim size below, then download the raw SVG. These overlays are for full-bleed, left-to-right paperback interiors with 24–150 pages. They are independent of the app.

|Trim per page (in)|Whole canvas with bleed (in)|Whole canvas at 300 ppi (px)|
|---|---|---|
|[8.5 × 8.5](guides/8.5x8.5.svg)|17.25 × 8.75|5175 × 2625|
|[8.25 × 8.25](guides/8.25x8.25.svg)|16.75 × 8.5|5025 × 2550|
|[8 × 10](guides/8x10.svg)|16.25 × 10.25|4875 × 3075|
|[8.5 × 11](guides/8.5x11.svg)|17.25 × 11.25|5175 × 3375|
|[7 × 10](guides/7x10.svg)|14.25 × 10.25|4275 × 3075|
|[6 × 9](guides/6x9.svg)|12.25 × 9.25|3675 × 2775|

1. Make a canvas at the **whole** size. Place the SVG on its own layer and align all four canvas edges. Some editors ignore inch units. Check both dimensions before drawing.
2. Extend the background past the orange trim line to the edge. Purple marks the split. Green marks a 0.375 in inset from each file edge on each page. Keep words and faces well inside the green boxes. Binding may hide more of the image.
3. **Delete the overlay before export.** Export individual pages at the intended physical size and inspect a proof. For example, an 8.5 in square book has an 8.625 × 8.75 in page with bleed. The 300 ppi midpoint is 2587.5 px. Avoid rounding both halves down.

[Check the current KDP margin rules](https://kdp.amazon.com/en_US/help/topic/G201857950). The guide cannot predict print approval.

## Which page is the wrong size?

[Check a PDF locally in your browser](https://foldleaf-studio.comet-mink-8698.chatgpt.site/kdp-pdf-page-size-checker?utm_source=github) or [download a three-page exercise](size-drill.pdf). Choose 8.5 × 8.5 in and full bleed. You can also inspect the file with the free Poppler command `pdfinfo -f 1 -l 3 -box size-drill.pdf`. One inch is 72 points.

|Page|MediaBox size in points|What to do|
|---|---|---|
|1|621 × 630|The size matches. Inspect the artwork separately.|
|2|612 × 612|The page stops at trim. Extend the artwork at the top, bottom and outside edge.|
|3|1242 × 630|A complete spread. Check the fold and export the two halves as individual pages.|

The sample contains deliberate errors and reduced artwork. Do not send it to print. A useful control is to switch to no bleed. Page 2 should then match while page 1 should be flagged. See the [paperback submission guidelines](https://kdp.amazon.com/en_US/help/topic/G201857950).

The browser reads unencrypted PDFs of up to 50 MB and 150 pages, shows a filtered list and saves a plain-text report. It does not upload the file. The geometry function in [page-size.js](page-size.js) accepts MediaBox and CropBox coordinates, rotation in degrees and the PDF UserUnit. The comparison allows 0.01 point per dimension. It cannot verify artwork coverage or predict print approval. To reproduce the geometry checks, run `node test-page-size.js`. The sample artwork is from my book demo, *The Quiet Voyage*.

## The 1-pixel trap

For an 8.5 × 8.5 inch book, one page with bleed measures 8.625 × 8.75 inches. At 300 ppi the width works out to 2,587.5 pixels. Rounding each page up gives 2,588 pixels. Doubling that gives 5,176.

Calculate the whole spread in inches first. The correct canvas is 17.25 × 8.75 inches or **5,175 × 2,625 pixels** at 300 ppi. A painting can have an odd pixel width. Export the halves to the exact PDF page dimensions so rounding doesn't change the trim size.

## Cheat sheet

|Finished trim in inches|One PDF page with bleed|Full spread at 300 ppi|
|---|---|---|
|6 × 9|6.125 × 9.25|3675 × 2775|
|7 × 10|7.125 × 10.25|4275 × 3075|
|8 × 10|8.125 × 10.25|4875 × 3075|
|8.25 × 8.25|8.375 × 8.5|5025 × 2550|
|8.5 × 8.5|8.625 × 8.75|5175 × 2625|
|8.5 × 11|8.625 × 11.25|5175 × 3375|

## Run locally

```sh
python spread.py 8.5 8.5
python spread.py 8 10 --ppi 600
python -m unittest -v
```

For left-to-right books, page 1 is on the right. Put the first two-page illustration on pages 2 and 3. Add ⅛ inch at the top, bottom and outside edges. Keep important text away from the fold. Set your PDF viewer to show the title page on its own when checking pairs.

This calculator assumes full bleed on the entire interior. It doesn't check eligibility, color settings, margins, fonts, minimum page count or print approval. Use the printer's previewer and check a proof.

## Optional desktop tool

I also publish [Foldleaf Studio](https://foldleaf-studio.comet-mink-8698.chatgpt.site/?utm_source=github), a $4.99 one-time offline download for splitting artwork, sequencing pages and exporting the interior PDF. The calculator here works independently and is free to use.
