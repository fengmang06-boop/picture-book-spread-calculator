# Picture book spread calculator for KDP paperbacks

A free, dependency-free Python calculator for artists who already have a trim size and need to set up a full-bleed canvas. It doesn't open or upload your art.

[Check a JPG or PNG in the browser](https://foldleaf-studio.comet-mink-8698.chatgpt.site/kdp-spread-calculator?utm_source=github#calculator) · [Official KDP trim and bleed guide](https://kdp.amazon.com/en_US/help/topic/GVBQ3CMEQW3W2VL6)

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
