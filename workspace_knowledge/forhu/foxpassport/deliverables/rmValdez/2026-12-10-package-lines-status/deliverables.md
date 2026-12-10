---
title: Event page lists exactly the saved package lines (app#527) - deliverables
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Deliverables: saved package lines with their status

1. [x] Review the package model, API response and current event page; requirements agreed with the owner (2026-12-10).
2. [x] Sub-issue app#527 under app#465, board `In progress`.
3. [x] Shared answer rule `lineAnswer` (no second interpretation).
4. [x] `packageContents` lists every saved line with its status; labels in `EventInclusions`.
5. [x] Declined or expired venue kept out of the header, map and share image (`heldVenue`).
6. [x] Preview reads the saved package (list and price).
7. [x] Regression tests for every status, replacement, open lines, Preview.
8. [x] Repository checks; PR app#528 (`Closes #527`), CI passed.
9. [ ] Owner review and merge.
10. [ ] On dev after release: labels on a package with waiting, declined and open lines; Preview matches the Citizen page.
11. [ ] app#469: the builder's contents view uses `packageContents`.
