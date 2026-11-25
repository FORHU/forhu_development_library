---
title: Provider application: one field per link (mobile#519)
status: done
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Provider application: one field per link (mobile#519)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Issue mobile#519; branch `feat/provider-work-links` from `staging` (eyyannnn, 2026-11-25)
  - `WorkLinkKind` and checks (`work_links.dart`); `ProviderApplicationDraft.links` replaces the comma-separated `portfolio`; step 1 has a field per Facebook, Instagram, TikTok, YouTube, Website with icons (eyyannnn, 2026-11-25)
  - PR [mobile#521](https://github.com/FORHU/fox-passport-republic-mobile/pull/521) → `staging`, linked to #519, card in Dev - Done, CI passed (eyyannnn, 2026-11-25)
- **Next steps:**
  1. Review of mobile#521; on merge, move #519 to To QA.
  2. Optional: the same fields in the other role applications (Venue, Event, Organizer).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/provider-work-links` (pushed), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#519` (https://github.com/FORHU/fox-passport-republic-mobile/issues/519), board status `Dev - Done`
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-25

## Objective

Replace the comma-separated "Links to your work" box in the Provider application with one field per place, each with its icon.

## Affected repositories

- `fox-passport-republic-mobile`: roles domain and the Provider application page.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-25-provider-work-links/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-25-provider-work-links/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-25-provider-work-links/diagrams.md)

## QA outcomes

Run 2026-11-25: gen-l10n, format, `flutter analyze` (no issues), feature isolation (no new imports), `flutter test` (all passed), CI `build_and_test` passed. Not tested on a phone.
