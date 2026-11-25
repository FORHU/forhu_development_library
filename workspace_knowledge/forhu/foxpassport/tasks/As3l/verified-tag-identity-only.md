---
title: Verified tag only for approved IDs
status: done
updated: 2026-11-25
created_by: As3l
updated_by: []
owner: As3l
---

# Verified tag only for approved IDs

## Status and resume point

- **State:** done. App #433 and API #491 merged into `staging` 2026-11-25; #382 closed.
- **Done so far:**
  - Scoped the hardcoded badges, created the branches, linked #382 and moved it to In progress (As3l, 2026-11-25).
  - API owner select; web email chip, avatar, sidebar and host card; tests. All checks run and `/code-reviewer` passed (As3l, 2026-11-25).
  - Committed and pushed. Opened app PR [#433](https://github.com/FORHU/fox-passport-republic-app/pull/433), which closes #382 (linked with GraphQL), and API PR [#491](https://github.com/FORHU/fox-passport-republic-api/pull/491). Published a before/after page: https://claude.ai/artifact/8nFQUdYxfx1mgprUFEm4Ny (As3l, 2026-11-25).
- **Done so far (cont.):** App #433 and API #491 merged into `staging` by the owner on 2026-11-25. #382 closed, board status `Merged at staging` (recorded by As3l, 2026-11-25).
- **Next steps:** follow-up only: the browser check of the four places, on the dev environment after the deploy.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: [#178](https://github.com/FORHU/forhu_development_library/pull/178), merged into `staging` 2026-11-25). `fox-passport-republic-app`: `fix/382-verified-tag-identity-only`. `fox-passport-republic-api`: `fix/382-verified-tag-identity-only`. Both merged into `staging` 2026-11-25 (app #433, API #491); branches kept.
- **PR mode:** `auto` (visibility: `ready`), from the project README.
- **Issues:** `fox-passport-republic-app#382` (https://github.com/FORHU/fox-passport-republic-app/issues/382), closed (merged to staging), board status `Merged at staging`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-25

## Objective

Show the "Verified" tag only for users whose government ID an admin approved (`User.identityVerifiedAt`). Remove the hardcoded and misleading badges.

## Affected repositories

- `fox-passport-republic-app`: the badge UI, which is where the fix itself goes.
- `fox-passport-republic-api`: returns `identityVerifiedAt` with the event template owner, for the host card.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-25-verified-tag-identity-only/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-25-verified-tag-identity-only/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-25-verified-tag-identity-only/diagrams.md)

## Requirements

- **In scope:**
  - the `/kyc` email chip label
  - `AvatarUploader`
  - `CitizenProfileSidebarCard`
  - `EventHostCard`
  - the API event owner select
- **Out of scope:**
  - mobile
  - the identity review flow itself
  - Partner Foxer and Venue Stamp "verified" icons, which are not identity marks

## Acceptance criteria

See [deliverables.md](../../deliverables/As3l/2026-11-25-verified-tag-identity-only/deliverables.md#acceptance-criteria-382).

## Testing requirements

- **App:** `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`.
- **API:** `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
- **Browser check:** the four surfaces.

## Dependencies and open questions

None.

## Implementation notes

See [architecture.md](../../deliverables/As3l/2026-11-25-verified-tag-identity-only/architecture.md).

## QA outcomes

2026-11-25, As3l:
- **app:**
  - Passed: `pnpm type-check`; `pnpm lint` (0 errors, 86 existing warnings); `pnpm validate`; targeted tests (EventHostCard, AvatarUploader, ProfileSettingsClient: 13 of 13).
  - `pnpm test`: 1225 of 1226. The one failure is pre-existing: `__tests__/data/permissions.test.ts` "same names, same order" reads the sibling api clone's permission list (32 on api `staging`, 31 in the app). It is unrelated to this change.
  - Skipped: `pnpm build` (localized change).
- **api:**
  - Passed: `pnpm validate`, `pnpm validate:rbac`, `pnpm build`, `pnpm test` (3156 of 3156).
  - `pnpm lint` failed, pre-existing: 109 prettier errors in `cancellation-policy.controller.ts` and `venue.controller.ts`, which this branch doesn't touch. The changed file lints clean.
- **CI:** app #433 passed Lint, Build & Test. API #491 passed Lint, Build & Test and the Vercel preview (2026-11-25).
- **Browser check:** pending.

## Known limitations

- The API caches `/event-templates/:id` for 120 s, so a newly approved host's badge can take up to 2 minutes to appear.
- Mobile is not covered by #382.

## Permanent documentation updated

None yet.
