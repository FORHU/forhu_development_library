---
title: Provider Rollout Close-out and Outdoor Games Plan Deliverables & Execution Plan
status: active
updated: 2026-11-20
created_by: rmValdez
updated_by: [rmValdez]
---

# Provider Rollout Close-out and Outdoor Games Plan: Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-12-provider-rollout-and-outdoor-games/deliverables.md`.
rmValdez's deliverables for **Thu 12 to Fri 20 November 2026**:

- **This week:** close the single Provider role rollout (FP-4c to FP-9).
- **Next week:** plan the Outdoor Games (trail runs, friends-only group runs, Fox Finder) up to a tested phone prototype and issues on the board.

Building the Outdoor Games is out of scope; it starts after this plan. Design: [architecture.md](architecture.md). Plain-language guide: [diagrams.md](diagrams.md). Rewards rules: [xp-and-coins.md](../../../requirements/xp-and-coins.md).

## Team context (same dates)

| Who            | Work                                                                                   | Plan                                                                                                   |
| -------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| eyyannnn (Ian) | Rewards revision completion: RR-5 to RR-8, phone screens, phone test                   | [2026-11-12-rewards-revision-completion](../../2026-11-12-rewards-revision-completion/deliverables.md) |
| Luigi          | Google and Facebook Login (Thu 12 to Fri 13), then Stripe payment webhooks (next week) | —                                                                                                      |
| As3l (Jahz)    | Facebook Page sharing (Thu 12 to Sat 14), then Yza's reported bugs (next week)         | —                                                                                                      |

---

## 1. Deliverables Breakdown

1. **Provider role verified on a phone** (FP-4c mobile#365, FP-6c mobile#366): former Gear, Talent and Performer Foxers show as Providers; sign-up and the Provider application work.
2. **Provider bugs fixed** (FP-7 api#291): each bug found is filed in its repo, linked to FP-7, then fixed or deferred with a reason.
3. **Terms approved and closed** (FP-8, app#277, mobile#367).
4. **Weekly reports** (FP-9 api#293): sent Fri 13 and Fri 20.
5. **Release to the test site:** `staging` → `main` for api, app and mobile when the team agrees.
6. **Outdoor Games spec and owner decisions.**
7. **Outdoor Games phone prototype**, tested on one real route.
8. **Outdoor Games build plan:** issues on board #29, owners, order.

---

## 2. Step-by-Step Implementation Process

- [x] **Phase 1: Provider rollout close-out (Thu 12 to Mon 16)**
  - [x] FP-4c mobile#365 closed 2026-11-12.
  - [x] Build the phone app from mobile `staging` against the test server and install it on the Realme test phone (RMX3231, Android 11). (rmValdez, 2026-11-12)
  - [x] FP-6c checklist on the phone (2026-11-12, results on [mobile#366](https://github.com/FORHU/fox-passport-republic-mobile/issues/366)): former Gear, Talent and Performer accounts all show "Provider Foxer" with no XP, level or rank; Become a Foxer shows one Provider card; no old role names. Sign-up works up to the email code (test address on `@example.com` couldn't receive it; unverified account `rmvaldez.fp6c.test@example.com` left on dev). The phone sends the Provider application to the web ("Continue on the web").
    - [x] Leaderboard [mobile#414](https://github.com/FORHU/fox-passport-republic-mobile/issues/414), fixed in [mobile PR #415](https://github.com/FORHU/fox-passport-republic-mobile/pull/415), merged to `staging` 2026-11-12:
      - one Providers tab instead of Gear, Services and Performers; old links open Providers;
      - **top header fixed:** the role bar (Venues · Events · Providers) and the board tabs (Top rated · Most booked · Rising) are each one fixed row sharing the full width, with no sideways scrolling and no stacking. Checked on the phone.
    - [x] Events list always empty: fixed on mobile in [mobile#434](https://github.com/FORHU/fox-passport-republic-mobile/pull/434) (reads published packages via `GET /event-templates/browse`), device-checked on Android emulator (`Pixel_7_API_36`), merged to `staging` (`0514480`) and released to `main` ([mobile#471](https://github.com/FORHU/fox-passport-republic-mobile/pull/471)); [mobile#416](https://github.com/FORHU/fox-passport-republic-mobile/issues/416) closed 2026-11-16.
    - [x] New-Provider check (2026-11-12): sign-up, emailed code, verify, log in, first-time setup, Provider form with 13 catalog specialties and no "Other". Found [mobile#426](https://github.com/FORHU/fox-passport-republic-mobile/issues/426) (setup couldn't open the application), fixed in mobile #427 and released.
    - [x] Test server sent no email ([api#332](https://github.com/FORHU/fox-passport-republic-api/issues/332)): fixed in api #333 and #337 and the `staging` environment; code emails redesigned ([api#335](https://github.com/FORHU/fox-passport-republic-api/issues/335), api #336, #345). Released.
    - [x] FP-6c mobile#366 closed 2026-11-12.
  - [x] FP-7: all linked bugs ([mobile#414](https://github.com/FORHU/fox-passport-republic-mobile/issues/414), [mobile#426](https://github.com/FORHU/fox-passport-republic-mobile/issues/426), [mobile#416](https://github.com/FORHU/fox-passport-republic-mobile/issues/416)) fixed, re-tested, and merged; [summary posted on api#291](https://github.com/FORHU/fox-passport-republic-api/issues/291#issuecomment-6909167907) and api#291 closed, `Dev - Done` (rmValdez, 2026-11-16).
  - [x] FP-8: owner approved the Terms wording 2026-11-13 ([recorded on api#292](https://github.com/FORHU/fox-passport-republic-api/issues/292#issuecomment-6841449827)); api#292, app#277 and mobile#367 closed (the phone opens the web `/terms`; no mobile change). [App PR #296](https://github.com/FORHU/fox-passport-republic-app/pull/296) (XP and levels → Tokens in Terms and Privacy) was merged and released 2026-11-12, ahead of approval.
  - [x] FP-9: [report_summary/rmValdez/2026-11-13.md](../../../report_summary/rmValdez/2026-11-13.md) finalized 2026-11-12 (`status: active`).
  - [x] FP-9: report posted on [api#293](https://github.com/FORHU/fox-passport-republic-api/issues/293#issuecomment-6840951095) and api#293 closed, `Dev - Done` (rmValdez, 2026-11-13); reminder for open owner decisions 2–5 [posted on api#293](https://github.com/FORHU/fox-passport-republic-api/issues/293#issuecomment-6909092964) (2026-11-16).
  - [x] Ian merged mobile #408, #409 and #415 (2026-11-12).

- [x] **Phase 2: Release to the test site**
  - [x] Release PRs opened 2026-11-12, CI pass, not merged: [api #331](https://github.com/FORHU/fox-passport-republic-api/pull/331), [app #295](https://github.com/FORHU/fox-passport-republic-app/pull/295), [mobile #418](https://github.com/FORHU/fox-passport-republic-mobile/pull/418).
  - [x] Merged and deployed 2026-11-12: api #331, #334, #338, #347; app #295, #298; mobile #418, #428. All three `staging` = `main`.
  - [x] Re-checked the specialty step on the phone (13 catalog specialties, no "Other").
  - [x] Follow-up cross-repo integration & release (2026-11-18 to 2026-11-19): merged queued team PRs across all three repos (`staging` → `main` via [api#405](https://github.com/FORHU/fox-passport-republic-api/pull/405), [app#350](https://github.com/FORHU/fox-passport-republic-app/pull/350), [mobile#471](https://github.com/FORHU/fox-passport-republic-mobile/pull/471)), removed dead Supabase code ([app#319](https://github.com/FORHU/fox-passport-republic-app/pull/319)), applied Prisma migrations (`147` total) and repaired listing images in `foxpassport_dev`, restored `dev.foxpassport.com` static assets ([app#357](https://github.com/FORHU/fox-passport-republic-app/pull/357)) and API startup config, and upgraded web Next.js to `16.4.6` ([app#358](https://github.com/FORHU/fox-passport-republic-app/pull/358), [app#359](https://github.com/FORHU/fox-passport-republic-app/pull/359), deployed to `dev.foxpassport.com`).

- [ ] **Phase 3: Outdoor Games spec and decisions (deferred — waiting on owner review)**
  - [x] Draft spec written 2026-11-12: [outdoor-games-foxpassport-adventures-spec.md](outdoor-games-foxpassport-adventures-spec.md) (`status: draft`, pending owner decisions). It folds in the "FoxPassport Adventures" brief, corrected to the 2026-11-11 rewards rules (no XP, no Tokens for free play), existing roles and the real map stacks; MVP is Fox Finder at one pilot place plus solo trails and friends-only group runs.
  - [ ] Owner review of the spec and its section 14 decisions (carried in [open-items.md](../../../tasks/open-items.md)).
  - [ ] Check whether a free (₱0) booking completes from start to finish. Only needed if group runs later become free Events (spec section 15); not needed for the MVP.

- [ ] **Phase 4: Phone prototype (deferred — starts after owner review of Phase 3)**
  - [ ] Mobile prototype branch from `staging`: trail map (`flutter_map`), location (`geolocator`), catch a fox within range, Start/Finish timing on a trail. Local data only; no API.
  - [ ] Walk one real route; record GPS accuracy, battery use and anything that breaks.

- [ ] **Phase 5: Build plan (deferred — starts after Phase 4)**
  - [ ] Server design: tables, endpoints and checks (from [architecture.md](architecture.md)).
  - [ ] Issues on board #29 for api, mobile and app (admin screens), with owners and the build order: shared places and check-in → Fox Finder → solo trail runs → group runs.
  - [ ] FP-9-style weekly report (Fri 20).

---

## 3. Acceptance Criteria

- [x] AC-1: three former Foxer accounts are Providers on the phone, and a new Provider can apply. No old role names, XP, level or rank on any screen.
- [x] AC-2: every FP-7 bug is fixed and re-tested, or deferred with a reason on api#291 (closed 2026-11-16).
- [x] AC-3: Terms approved; FP-8 items closed (2026-11-13).
- [ ] AC-4: reports sent Fri 13 and Fri 20. (Fri 13 sent on api#293, 2026-11-13; Fri 20 pending.)
- [ ] AC-5: the Outdoor Games spec is written, and the owner has answered every decision in section 4. (Spec written 2026-11-12; awaiting owner decisions.)
- [ ] AC-6: the prototype was walked on a real route, and its results are written down. (Deferred pending AC-5.)
- [ ] AC-7: the build issues are on board #29 with owners. (Deferred pending AC-5/AC-6.)

---

## 4. Owner decisions (Outdoor Games)

1. **Rewards:** badges, Passport stamps and leaderboards only, no Tokens? Free activity brings in no booking fee, and the rewards code already pays 0 Tokens for ₱0-fee bookings (`reward.service.ts`). Exception to decide: a fox at a partner venue that unlocks a partner-paid voucher.
2. **Anti-cheat:** GPS checkpoints and a speed limit for trail runs; QR signs or GPS for foxes; review of top times?
3. **Safety:** rank personal improvement as well as the fastest time; foxes only on public, safe paths; meeting point visible only to people who joined.
4. **Places:** Camp John Hay's permission before placing trails or foxes there.
5. **Group runs:** visibility Public, Friends only (mutual follows) or Invite only; results of a friends-only run stay in the group unless the runner shares them.

## 5. Risks

- Fake-GPS apps on Android: checkpoints and server checks reduce this but don't stop it; QR signs are stronger.
- Battery and background location on Android 11+: recording only while a run is active.
- Ian's week is full, and Jahz's and Luigi's are too. Building the Outdoor Games needs an owner after Nov 20.
