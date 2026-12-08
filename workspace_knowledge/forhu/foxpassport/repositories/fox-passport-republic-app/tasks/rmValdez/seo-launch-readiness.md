---
title: SEO launch readiness (app#483)
status: active
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# SEO launch readiness (app#483)

## Status and resume point

- **State:** in progress (taken over from `Luwijiiiiiiii` on 2026-12-08; PR `app#489` open with CI green)
- **Done so far:**
  - Segments 1–4 implemented, tested, and opened in [PR app#489](https://github.com/FORHU/fox-passport-republic-app/pull/489) (`fix/483-seo-launch-readiness` → `staging`, CI `Lint, Build & Test` passed 2026-12-07). Full implementation history in [Luwijiiiiiiii/seo-launch-readiness.md](../Luwijiiiiiiii/seo-launch-readiness.md). (Luwijiiiiiiii, 2026-12-07)
  - Task taken over by `rmValdez` to complete review/merge and Segment 5 post-deploy verification. (rmValdez, 2026-12-08)
- **Next steps:**
  1. Review and merge [PR app#489](https://github.com/FORHU/fox-passport-republic-app/pull/489) into `staging` (once GitHub HTTPS access is restored) and update `app#483` board status.
  2. After deployment to `dev.foxpassport.com`, run Segment 5 verification: inspect a real event and venue `/opengraph-image` route and run Google Rich Results Test (code mode) on home, event, venue, and Foxer pages.
  3. Mark task done once dev verification passes (Facebook Sharing Debugger waits for the launch domain).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/483-seo-launch-readiness` (pushed by `Luwijiiiiiiii`, PR `app#489` open; local clone clean on `staging`).
- **PR mode:** `auto` (visibility: `ready`, from project README)
- **Issues:** `fox-passport-republic-app#483` (https://github.com/FORHU/fox-passport-republic-app/issues/483), board status `Dev - Done` (PR `#489` open).
- **Blockers and open questions:** GitHub HTTPS currently blocked on this machine by `schannel: SEC_E_UNTRUSTED_ROOT`.
- **Last verified:** 2026-12-08

## Objective

Complete merge and post-deploy verification for the SEO launch readiness fixes in `fox-passport-republic-app` (`app#483`).

## Affected repositories

- `fox-passport-republic-app`: SEO metadata, JSON-LD, share images, on-page fixes.

## Deliverables & Architecture Reference

- **Prior Task Record:** [Luwijiiiiiiii/seo-launch-readiness.md](../Luwijiiiiiiii/seo-launch-readiness.md)

## Requirements

- **In scope:** Merge PR `app#489` and complete Segment 5 verification on `dev.foxpassport.com`.
- **Out of scope:** DevOps launch domain setup and Facebook Sharing Debugger before launch domain is live.

## Acceptance criteria

PR `app#489` merged to `staging`, deployed to `dev.foxpassport.com`, `/opengraph-image` verified on real event/venue pages, and Rich Results Test clean on home, event, venue, and Foxer pages.

## Testing requirements

CI `Lint, Build & Test` on `app#489` (already passing 2026-12-07) plus post-deploy browser/Rich Results checks on `dev.foxpassport.com`.
