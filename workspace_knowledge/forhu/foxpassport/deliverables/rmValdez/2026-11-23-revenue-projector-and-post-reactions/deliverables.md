---
title: Revenue Projector Placeholders & Reacted Posts Visual Distinction Deliverables
status: done
updated: 2026-11-23
created_by: rmValdez
updated_by: []
---

# Revenue Projector Placeholders & Reacted Posts Visual Distinction Deliverables

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-23-revenue-projector-and-post-reactions/deliverables.md`.

## 1. Deliverables Breakdown

1. **Deliverable 1 (`api#430`, `app#395`, `mobile#485`):**
   - Left-align inputs and placeholders in `RevenueProjector.tsx` (`text-left`).
   - Default `baseRate` to `0` in `useVenueBuilderStore.ts` and display `"e.g. 15000"` as a placeholder in Web `RevenueProjector.tsx` and Mobile `venue_studio_page.dart`.
2. **Deliverable 2 (`app#392`, `mobile#484`):**
   - Enhance `ReactionButton.tsx` (Web) and `_LikeButton` in `post_card.dart` (Mobile) so reacted posts have a clear tinted fill, border, bold count/label, and visual contrast against un-reacted posts.

## 2. Step-by-Step Implementation Process

- [x] **Phase 1:** Update `useVenueBuilderStore.ts` and `RevenueProjector.tsx` in Web App, plus `venue_studio_page.dart` and `studio_fields.dart` in Mobile.
- [x] **Phase 2:** Update `ReactionButton.tsx` in Web App and `post_card.dart` in Mobile.
- [x] **Phase 3:** Add/update unit tests and run quality gates across Web App and Mobile.
- [x] **Phase 4:** Commit, push, and open PRs targeting `staging`.
