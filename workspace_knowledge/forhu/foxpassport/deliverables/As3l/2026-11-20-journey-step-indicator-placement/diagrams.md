---
title: Journey card step indicator moved off the photo (app#377) — diagrams
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Journey card step indicator moved off the photo (app#377) — diagrams

## Plain-language summary

The "How it works" tour on the home page walks through five steps, one card at a time. Each card has a photo slideshow. The "Step 4 of 5" label used to sit on the photo, right next to the slideshow's dots, so it looked like part of the slideshow. It now sits in its own strip above the photo, with a small five-part bar that fills in as you move through the steps. The photo only carries the slideshow controls and the step's title.

## Before and after

```
Before                                  After
+----------------------------------+    +----------------------------------+
| [STEP 4 OF 5]        [|| - . . .]|    | STEP 4 OF 5            == == == == --|
|            (photo)               |    +----------------------------------+
| ON THE NIGHT                     |    |                      [|| - . . .]|
+----------------------------------+    |            (photo)               |
| Your booking has a QR code...    |    | ON THE NIGHT                     |
| [See packages ->]                |    +----------------------------------+
+----------------------------------+    | Your booking has a QR code...    |
                                        | [See packages ->]                |
                                        +----------------------------------+
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Step indicator | The "Step N of 5" label that shows where you are in the tour. |
| Carousel | The photo slideshow on each card, with its play/pause button and dots. |
| Progress segments | Five short bars beside the label. Each finished step is filled in. |
