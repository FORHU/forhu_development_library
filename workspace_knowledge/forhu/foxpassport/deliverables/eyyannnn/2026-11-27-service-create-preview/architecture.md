---
title: Preview during service creation (mobile), architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Preview during service creation (mobile): architecture

Task: [service-create-preview](../../../repositories/fox-passport-republic-mobile/tasks/eyyannnn/service-create-preview.md) · Issue: fox-passport-republic-mobile#539 · Web: fox-passport-republic-app#405 ([As3l's design](../../As3l/2026-11-25-service-create-preview/architecture.md))

## How it works

The service and gear form (`ListingStudioPage`) gets a **Preview** action in its top bar. Tapping it opens `ListingPreviewPage` with `Navigator.push`. The page is built from the current `ListingDraft`, so it makes no API calls. The form stays on the stack underneath and its state stays in `listingStudioProvider`. Back returns to the form with nothing lost.

- **`ListingHeader`** (new, `lib/shared/catalog/`): the booking page's photo with its back button, then the category, title and "city · rate" line. It's moved out of `ItemBookingPage`, not redesigned. The booking page and the preview both use it, so they look the same. It takes ready-made strings, so it doesn't depend on any feature's labels.
- **`ListingPreviewPage`** (new, `features/spaces/presentation/pages/`) shows:
  - a "Preview, not yet published" banner
  - `ListingHeader`, using a `CatalogItem` made from the draft so `catalogPriceLabel` formats the rate as it does for guests
  - **About:** the description
  - **Where:** city, region and country, plus "Willing to travel" for services
  - for gear, the quantity and condition
  - the other photos
  - a Book button that's always disabled

  Empty fields show placeholders.

## Where it touches the project

- **Booking page:** the header block is replaced by `ListingHeader`. It must look exactly as before; a widget test checks the title, category and rate.
- **Feature isolation:** `spaces` must not import `booking` or `home`, which is why the header goes to `lib/shared`. Category names come from the studio's own labels (catalog names first).
- **API / auth:** none. No new endpoints and no network calls from the preview.
- **Gear:** it shares the form, so it gets the preview too, as the issue says.
- **Venues:** unchanged. Their preview is the saved public page (`?preview=1`).

```mermaid
flowchart LR
  S[ListingStudioPage<br/>listingStudioProvider draft] -->|Preview| P[ListingPreviewPage]
  P -->|Back| S
  H[ListingHeader<br/>lib/shared/catalog] --> P
  H --> B[ItemBookingPage /book/item]
```
