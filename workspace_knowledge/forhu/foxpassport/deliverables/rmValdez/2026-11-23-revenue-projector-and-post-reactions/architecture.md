---
title: Revenue Projector Placeholders & Reacted Posts Visual Distinction Architecture
status: active
updated: 2026-11-23
created_by: rmValdez
updated_by: []
---

# Revenue Projector Placeholders & Reacted Posts Visual Distinction Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-23-revenue-projector-and-post-reactions/architecture.md`.

## 1. Feature Overview & Objectives

- **Purpose:**
  1. **Left-Align Revenue Projector Inputs & Placeholders (`api#430`):** Change the Nightly Rate and Extra Guest Rate inputs in `RevenueProjector.tsx` from `text-right` to `text-left` so placeholder text and entered numbers align consistently to the left.
  2. **Treat Base Price as a Placeholder (`app#395`, `mobile#485`):** Initialize `baseRate` to `0` (empty input) in `useVenueBuilderStore.ts` with `placeholder="e.g. 15000"` in `RevenueProjector.tsx` (and `hint: 'e.g. 15000'` in Mobile `VenueStudioPage`), rather than pre-populating `15000` as an actual rate.
  3. **Visual Distinction for Reacted Posts (`app#392`, `mobile#484`):** Give active post reactions on Web (`ReactionButton.tsx`) and Mobile (`post_card.dart`) a distinct tinted background, visible accent border/ring, and full-color active icon/emoji compared to muted grayscale/outline un-reacted buttons.
- **Scope:**
  - `fox-passport-republic-app`
  - `fox-passport-republic-mobile`

## 2. Structural & Runtime Flow

```mermaid
flowchart LR
  subgraph VenueStudio["Venue Creation / Revenue Projector"]
    Store["useVenueBuilderStore\n(baseRate: 0)"] --> Projector["RevenueProjector\n(text-left, placeholder='e.g. 15000')"]
    MobileDraft["VenueDraft (price: null)"] --> MobileField["StudioField\n(hint: 'e.g. 15000')"]
  end
  subgraph RepublicFeed["Republic Feed & Profile Posts"]
    Unreacted["Un-reacted State\n(Muted borderless button, grayscale/outline icon)"] -->|"User taps/picks reaction"| Reacted["Reacted State\n(Tinted pill fill + accent border + bold label/count)"]
  end
```
