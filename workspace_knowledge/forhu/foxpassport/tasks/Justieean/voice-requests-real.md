---
title: Real voice comments and voice requests (api, mobile)
status: done
updated: 2026-12-18
created_by: Justieean
updated_by: [Justieean]
owner: Justieean
---

# Real voice comments and voice requests

## Status and resume point

- **State:** done. api#812 and mobile#686 merged into `staging` (2026-12-17); issues api#810 and mobile#681 closed and moved to `Merged at staging` on board 29 (2026-12-18). Real S3 upload and the 18+ server check are still not covered.
- **Done so far:** (Justieean, 2026-12-16)
  - Voice demo seed removed from the local DB and its worktree (branch `chore/voice-demo-seed` kept).
  - API built and mobile switched off the mock; the reply-window chat removed. `/ecc:code-review` run and its findings fixed.
  - API: 4,609 tests passed, `validate` and `build` clean, `lint` 0 errors (6 warnings). Mobile: 2,521 tests passed, `analyze` clean.
  - Both pushed; PRs api#812 (into `staging`, CI passed) and mobile#686 (stacked on #678, no CI until retargeted to `staging`).
  - Preview with the voice branch: 2,521 tests passed, app launched on the Pixel. Not checked: the voice flow on the phone, real S3 upload.
  - API preview worktree `fox-passport-republic-api.worktrees/preview` (branch `local/night-out-preview`, never pushed) = `staging` + `feat/voice-requests`; local-only API changes are tested there before a PR.
- **Next steps:** (Paul continues 2026-12-17) phone check of the voice flow with two accounts on the preview; then merge api#812, then #678; retarget mobile#686 to `staging`, check CI, merge (user merges).
- **Working branches:** library `docs/Justieean-foxpassport-workspace`; api `feat/voice-requests` (from `origin/staging`, clean, pushed) in `fox-passport-republic-api.worktrees/voice-requests`; mobile `feat/voice-requests` (from `feat/voice-comments-private-voice`, clean, pushed) in `fox-passport-republic-mobile.worktrees/voice-requests`. PRs api#812, mobile#678 and mobile#686 open as of 2026-12-16.
- **PR mode:** `auto`, but PRs only on Paul's explicit request.
- **Issues:** `fox-passport-republic-api#810`, `fox-passport-republic-mobile#681`, board 29 `In progress`.
- **Blockers and open questions:**
  - 18+ (identity verified) is not enforced server-side for voice requests.
  - With voice charging on, the recipient cannot reply until the sender buys a voice package and sends a note (api#658 rule).
  - eyyannnn to hear that requests reuse api#658 billing.
  - Voice notification taps do not open a screen in the app.
- **Local setup:** dev DB migrated to `staging` plus this migration; new DB `foxpassportrepublic_test`. On Windows run API tests from `E:\` (capital), or `vi.mock` fails.
- **Last verified:** 2026-12-18

## Objective

Replace the mobile mock for voice comments and private voice requests with real API endpoints.

## Affected repositories

- `fox-passport-republic-api`: schema, endpoints, expiry job
- `fox-passport-republic-mobile`: use the endpoints, remove the reply-window chat

## Deliverables & Architecture Reference

- [architecture.md](../../deliverables/Justieean/2026-12-16-voice-requests/architecture.md)
- [deliverables.md](../../deliverables/Justieean/2026-12-16-voice-requests/deliverables.md)
- [diagrams.md](../../deliverables/Justieean/2026-12-16-voice-requests/diagrams.md)

## Out of scope

Transcripts, pinning comments, voice intros, 24 h window, Extend.
