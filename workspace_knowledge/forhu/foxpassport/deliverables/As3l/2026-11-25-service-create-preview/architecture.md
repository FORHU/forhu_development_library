---
title: Preview during service creation — architecture
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Preview during service creation — architecture

Task: [service-create-preview](../../../repositories/fox-passport-republic-app/tasks/As3l/service-create-preview.md) · Issue: fox-passport-republic-app#405

## Scope

#405: the **Preview Page** button in the Service Studio (`/foxer/create-service`, and the Gig Studio at `?type=performer`) is always disabled.

**Cause:** `ListingStatusPanel` enables the button only when it gets a `previewHref`, which it opens in a new tab. The create page passes none. The service edit page passes `/booking/service/<id>`, which is the saved public page, so it ignores unsaved edits.

A URL preview can't meet #405. A new service has no id, and the public `ServiceBookingClient` loads the service and the availability and price APIs from the server. It also doesn't show the description, location or cancellation policy.

## Design

A client-side preview overlay inside the studio, rendered from the current form state.

- **`ServiceListingSummaryCard`** (new, `features/service/components`): the public booking page's summary card, moved out of `ServiceBookingClient`. It holds the image, category chip, title, Rate row and child rows. The public page and the preview both use it, so they look the same.
- **`ServicePreviewModal`** (new, `features/service/components`): a full-screen dialog that follows the public page's layout:
  - breadcrumb, badge and heading
  - left column: description, location, cancellation policy, status
  - right column: the summary card
  - a "Preview, not yet published" banner, and no booking calls

  Esc and "Back to editing" close it. It only hides itself, so the form state stays in `useServicesBuilder`.
- **`ListingStatusPanel`**: a new optional `onPreview` prop. `previewHref` keeps its current behaviour, which the asset edit page still uses.
- **Create page and `ServiceEditClient`**: hold `isPreviewOpen` and pass `onPreview`.

```mermaid
flowchart LR
  F[Studio form state<br/>useServicesBuilder] --> M[ServicePreviewModal]
  B[Preview Page button<br/>ListingStatusPanel.onPreview] -->|open| M
  M -->|Back to editing / Esc| F
  C[ServiceListingSummaryCard] --> M
  C --> P[/booking/service/:id<br/>ServiceBookingClient/]
```

## Collisions and edge cases

- **Rendering / caching:** client-only UI. There are no new fetches apart from the cached `["cancellation-policies"]` query.
- **Auth / RBAC:** none. The studio's role gate is unchanged.
- **Public page:** the summary card is moved, not redesigned, so `/booking/service/<id>` must look the same.
- **Concurrent work:** `fix/382-verified-tag-identity-only` and `feat/380-landing-theme-toggle` don't touch these files.
- **Mobile app:** out of scope (#405 is FE).
