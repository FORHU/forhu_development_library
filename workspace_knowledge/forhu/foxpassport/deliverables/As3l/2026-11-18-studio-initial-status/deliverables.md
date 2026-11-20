---
title: Studio publish saves a draft without an Initial Status (app#323) — deliverables
status: active
updated: 2026-11-18
created_by: As3l
updated_by: []
---

# Studio publish saves a draft without an Initial Status (app#323) — deliverables

1. **Shared data:** export `ASSET_STATUS_TO_API` and `SERVICE_STATUS_TO_API` from `src/shared/data/listingBuilderData.ts`.
2. **Store:** `getInitialState` defaults `status` to `available` (inventory) or `active` (service).
3. **Edit hooks:** `useHostAssetEdit` / `useHostServiceEdit` set `"draft"` for `NEEDS_REVIEW` listings, and use the shared maps.
4. **Builders:** in `handlePublish` on the create path, guard against a status outside the options ("Pick an Initial Status"). Gear sends `ASSET_STATUS_TO_API[status] ?? status`. Service adds `status: SERVICE_STATUS_TO_API[status] ?? status`.
5. **Tests:** store default test; builder publish tests (default, mapped pick, guard); edit hooks keep `draft` and publish `pending`.
6. **Verification:** `pnpm type-check`, `pnpm lint`, `pnpm validate`, targeted and full `pnpm test`. `pnpm build` is skipped as a localized hook and store change.
7. **Delivery:** PR to `staging` with `Closes #323` (PR mode `auto`). Then a browser check as a Provider.

## Acceptance criteria

- [ ] Gear Studio opens with **Available** checked. Publishing complete gear without touching it saves `status: "available"`, and the gear is not under My Drafts.
- [ ] Service Studio opens with **Active** checked. Publishing saves `available`. Paused saves `paused` and Unavailable saves `archived`.
- [ ] A Studio publish with a status outside the options is refused with "Pick an Initial Status" and nothing is sent.
- [ ] Save Draft still saves `draft`.
- [ ] The edit page of a draft, pending or rejected listing shows no status checked and publishes `pending`, as before.
