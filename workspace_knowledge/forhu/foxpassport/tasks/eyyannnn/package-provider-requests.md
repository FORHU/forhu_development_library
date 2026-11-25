---
title: Every Provider added to a package gets a request
status: done
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Every Provider added to a package gets a request

## Status and resume point

- **State:** done (in review, not merged). PRs api#466 (`Closes #459`, stacked on api#453) and mobile#504 (`Closes #493`, stacked on mobile#500), both to `staging`; issues on Dev - Done (eyyannnn, 2026-11-24).
- **Done so far:**
  - Issues created on the board (parent api#458; this task api#459 and mobile#493, In progress); design in the deliverables package (eyyannnn, 2026-11-24).
  - API branch created, stacked on `feat/package-invite-decline-reasons` (eyyannnn, 2026-11-24).
  - API built (uncommitted): `template-partners.ts` (`acceptedMatchListings`, shared with `EventEditSvc`); attach of an asset/service/venue makes a matched line, `pending` unless own listing, venue, or partner (`accepted`); `PATCH /event-templates/:id/{assets|services|venues}/:itemId` `{ isOptional }`; `tests/package-provider-requests.spec.ts` (9). Dropped the idempotent re-attach (the web may attach the same gear twice on purpose; mobile now edits in place) (eyyannnn, 2026-11-24).
  - mobile#491 committed and opened as mobile#500 (stacked base for this task); api#447 and mobile#491 moved to Dev - Done (eyyannnn, 2026-11-24).
  - Mobile built (uncommitted): `syncEventPackage` PATCHes a kept item whose optional flag changed, no remove and re-add (a price change sends nothing, #264 C6); the studio re-reads answers after a save (`_reloadInvites`), replacing `keptInvites`; tests updated and added (eyyannnn, 2026-11-24).
  - Full suites: API 3033 passed; mobile 1923 passed (eyyannnn, 2026-11-24).
  - Code review found: booking read `matched` as "agreed", and every added line is now `matched` while waiting. Added `hasAgreed` (matched and accepted/secured) in `template-partners.ts`; `bookFromTemplate` (ADR 0010 ask-first and venue `approved`) and `event-transaction.service` use it; `booking.matched-only.spec.ts` fixture given `accepted`, plus a test that a waiting or declined line is asked first (eyyannnn, 2026-11-24).
  - API suite after the booking fix: 3034 passed (eyyannnn, 2026-11-24).
  - Developer decided: venues work like Providers (any live venue can be invited; an approved affiliation only makes a partner), and applications (api#460) are blocked when the spot is taken (one venue; same category for gear and services; declined or removed frees it). Issues api#459, api#460, mobile#494 updated. API: affiliation gate removed from `attachVenue` (another Mayor's venue must be `available`), `newLineRequest(partner)`; mobile: any venue can be added, picker tags "Joins at once" / "Sends a request", submit needs a venue chosen; tests updated (eyyannnn, 2026-11-24).
  - Final checks: API 3035/3036 (`better-auth.brute.spec.ts` timed out under load, passes alone 22/22); mobile 1922/1922; analyze clean. Committed, pushed, PRs opened (eyyannnn, 2026-11-24).
  - Designs for the whole flow added to the canvas "Supplier Booking Requests", page "Open packages" (eyyannnn, 2026-11-24).
- **Next steps:**
  1. Wait for review; merge order api#453 → api#466, mobile#500 → mobile#504.
  2. Next task: api#460 + mobile#494 (open packages and applications), stacked on this branch.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api` and `fox-passport-republic-mobile`: `feat/package-provider-requests`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`; inherited from the project README).
- **Issues:** `fox-passport-republic-api#459` (https://github.com/FORHU/fox-passport-republic-api/issues/459), `fox-passport-republic-mobile#493` (https://github.com/FORHU/fox-passport-republic-mobile/issues/493), board `In progress`; parent `fox-passport-republic-api#458`.
- **Blockers and open questions:** None. Note for api#462: "Offer a new price" conflicts with #264 C6 (price is always the listing's own).
- **Last verified:** 2026-11-24

## Objective

Every Provider added to a package is asked to join (or joins at once when it is the Event Foxer's own listing or a partner), so a package's team is made of people who agreed. First slice of api#458 (package team building): packages are open to Providers and Foxers, Providers apply or are invited, and a package goes live once its required Providers accept and the admin approves (developer, 2026-11-24).

## Affected repositories

- `fox-passport-republic-api`: attach creates requests, partner rule, edit a line's optional flag.
- `fox-passport-republic-mobile`: studio edits lines in place and shows the answers.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-11-24-package-provider-requests/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-11-24-package-provider-requests/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-11-24-package-provider-requests/diagrams.md)

## Requirements

- **In scope:** attach = request; partner auto-accept (own listing, approved venue affiliation, listing that accepted this Event Foxer before); edit the optional flag in place; mobile studio uses it.
- **Out of scope:** open packages and applications (api#460, mobile#494), the submit/live rule (api#461), the builder screen (mobile#495), swap, new price, expiry and notifications (api#462). Price stays the listing's (#264 C6), which also affects api#462's "Offer a new price".
