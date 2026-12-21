---
title: Ask the host when a Supplier can't make it
status: archived
updated: 2026-12-18
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Ask the host when a Supplier can't make it

## Status and resume point

- **State:** done (PR #707 merged into `staging` 2026-12-18, CI pass)
- **Done so far:** compared the canvas "A Supplier declined" screen with the app: the app follows ADR 0010 (the host picks, the citizen accepts), so the canvas was updated to match (new "Your host's pick" screen) (eyyannnn, 2026-12-17). Found the decline reason leak in `GET /bookings/:id`, filed api#821. Built "Ask the host", the Supplier list, the two explainer boxes, and "Message the host" for package bookings (it used to open a venue inbox with the package id). "Save this card" left out: needs the API (no Stripe customer). Full CI on Flutter 3.47.7: 2556 tests pass; merges cleanly with #695 and #697. PR https://github.com/FORHU/fox-passport-republic-mobile/pull/707 (eyyannnn, 2026-12-17).
- **Next steps:** none for this task. Follow-up: test on the iPhone. The decline reason leak stays on api#821; Save this card needs the API.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/ask-host-replacement` (from `origin/staging` 1a1cb8a), pushed, PR #707; generated l10n left uncommitted (CI regenerates)
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#706` (https://github.com/FORHU/fox-passport-republic-mobile/issues/706); related `fox-passport-republic-api#821`; board status not set (token lacks the `project` scope) Closed (merged to staging): mobile#706 (eyyannnn, 2026-12-18).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-18

## Objective

Let the citizen message the host from the booking when a Supplier can't make it.

## Affected repositories

- `fox-passport-republic-mobile`: tickets card, ticket model, shared chat helper.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-17-ask-host-replacement/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-17-ask-host-replacement/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-17-ask-host-replacement/diagrams.md)

## Acceptance criteria

See mobile#706.

## Testing requirements

`dart format`, `flutter analyze`, `tools/check_feature_isolation.sh`, `flutter test` on Flutter 3.47.7.

## QA outcomes

Pending.
