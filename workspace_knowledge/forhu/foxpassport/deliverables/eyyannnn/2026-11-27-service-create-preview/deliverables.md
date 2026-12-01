---
title: Preview during service creation (mobile), deliverables
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Preview during service creation (mobile): deliverables

1. **Shared header:** move the photo and title block from `ItemBookingPage` into `lib/shared/catalog/listing_header.dart`. The booking page must look unchanged, and its tests must pass.
2. **Preview page:** add `ListingPreviewPage` (banner, header, About, Where, gear details, photos, disabled Book). Put its copy in the ARB files.
3. **Entry point:** add a Preview action to the `ListingStudioPage` app bar. It shows once loading finishes, for new and existing listings.
4. **Tests:** a full draft shows every field; an empty draft shows placeholders; Book is disabled; Back keeps the form; gear shows quantity and condition.
5. **Checks:** gen-l10n, format, analyze, feature isolation scan and the full `flutter test`. Then a PR to `staging` (`Closes #539`) and the card moved to Dev - Done.

**Acceptance:** the checklist on mobile#539.
