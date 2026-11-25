---
title: Release to Google Play internal testing (mobile#518)
status: active     # active until State is done, then archived
updated: 2026-11-25
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Release to Google Play internal testing (mobile#518)

## Status and resume point

- **State:** blocked (upload key)
- **Done so far:**
  - mobile#520 merged to `staging`; environment and one secret created; bundle 1.0.0 (10) built and refused by Play for its signing key (rmValdez, 2026-11-25).
- **Next steps:**
  1. Joel (Play Console admin) provides the original keystore, or resets the upload key; see [playstore-release-configuration.md](playstore-release-configuration.md).
  2. Add the five secrets; replace the pasted service-account key; deliver to `main`; run the workflow.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `chore/play-internal-release` (merged, kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#518`, open, board status `In progress`.
- **Blockers and open questions:** the upload key; the expired domain. No secrets in this file.
- **Last verified:** 2026-11-25

## Objective

Release the Android app to Play internal testing from GitHub Actions.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-25-play-internal-release/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-25-play-internal-release/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-25-play-internal-release/diagrams.md)

## Acceptance criteria

As on mobile#518.

## QA outcomes

Local `flutter build appbundle` with the signing check: passed. The workflow is **not tested**: it only runs from `main`.
