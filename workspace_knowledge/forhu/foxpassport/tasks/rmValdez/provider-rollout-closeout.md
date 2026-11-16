---
title: Provider rollout close-out (FP-4c to FP-9) and the fixes it found
status: active
updated: 2026-11-16
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Provider rollout close-out (FP-4c to FP-9) and the fixes it found

## Status and resume point

- **State:** in progress
- **Done so far** (rmValdez, 2026-11-12):
  - **FP-4c / FP-6c phone check** on the Realme RMX3231 (Android 11), debug APK built from mobile `staging` against `https://dev.foxpassport.com/api/v1` (`.env.dev` `BASE_URL` changed for the build and restored). Former Gear, Talent and Performer accounts (`gearfoxer@`, `servicefoxer@`, `performerfoxer@example.com`) show "Provider Foxer" with no XP, level or rank; Become a Foxer shows one Provider card. mobile#365 and #366 closed, `Dev - Done`. Results on [mobile#366](https://github.com/FORHU/fox-passport-republic-mobile/issues/366).
  - **FP-7 bugs found and fixed:**
    - [mobile#414](https://github.com/FORHU/fox-passport-republic-mobile/issues/414): leaderboard had Gear/Services/Performers tabs and no Providers tab → mobile #415 (one Providers tab; role bar and board tabs each one fixed row; old links open Providers). Closed.
    - [mobile#426](https://github.com/FORHU/fox-passport-republic-mobile/issues/426): first-time setup couldn't open a role application (router's onboarding gate sent `/roles/apply/...` back to `/onboarding`) → mobile #427, with `test/routes/onboarding_gate_test.dart`. Closed.
    - [mobile#416](https://github.com/FORHU/fox-passport-republic-mobile/issues/416): Events list empty, `GET /events/browse` only in eyyannnn's unmerged api commit `1dbfea8` (also touches Google/Facebook sign-in). Assigned to eyyannnn, `To-Do`.
  - **Test server email** ([api#332](https://github.com/FORHU/fox-passport-republic-api/issues/332), closed): `staging` environment's `MAILER_EMAIL` was an Ethereal account; `deploy-dev.yml` never passed `MAILER_TRANSPORT_HOST/PORT/SECURE` (api #333); a Resend `{ error }` was treated as sent with no SMTP fallback (api #337, test `tests/mailer.resend-fallback.unit.spec.ts`). rmValdez set the environment to Gmail SMTP (`aiforhu@gmail.com`, `smtp.gmail.com`, 587, false, new app password). Verified: a sign-up code arrived 2026-11-12 16:21.
  - **Code email design** ([api#335](https://github.com/FORHU/fox-passport-republic-api/issues/335), closed): templates rebuilt with tables and inline styles, `{{key}}` placeholders (the key `email` had replaced every "email"), current year (api #336); logo sent inline as `cid:foxpassport-logo` because Gmail showed only the ears of the hosted transparent PNG (api #345). Test `tests/email-templates.unit.spec.ts`.
  - **New-Provider check:** new account `aiforhu+fp6c@gmail.com` signed up, verified, logged in (with Luigi's verified-email rule, api #329), went through setup, and the Provider form loads 13 catalog specialties with no "Other". Not submitted (documents).
  - **Terms (FP-8):** app #296 (Tokens instead of XP and levels in Terms, signup modal and Privacy) merged and released. Wording approved by the Project Owner 2026-11-13 (relayed by rmValdez, [recorded on api#292](https://github.com/FORHU/fox-passport-republic-api/issues/292#issuecomment-6841449827)); api#292, app#277, mobile#367 closed, `Dev - Done`.
  - **Releases to `main`** (all merged by rmValdez, CI pass, Deploy Dev success): api #331, #334, #338, #347; app #295, #298; mobile #418, #428. api, app and mobile `staging` = `main`.
  - FP-9 report finalized and posted on [api#293](https://github.com/FORHU/fox-passport-republic-api/issues/293#issuecomment-6840951095) (2026-11-13; two stale lines about the "Other" fix corrected first); api#293 closed, `Dev - Done`. Report: [report_summary/rmValdez/2026-11-13.md](../../report_summary/rmValdez/2026-11-13.md).
- **Next steps:**
  1. Wait for the owner's answers to FP-9 decisions 2 to 5 (decision 1, Terms, approved 2026-11-13). Reminder [posted on api#293](https://github.com/FORHU/fox-passport-republic-api/issues/293#issuecomment-6909092964) 2026-11-16, with no @mention because the owner's GitHub login isn't recorded.
  2. FP-7 (api#291): close once mobile#434 (fixes #416) is merged. rmValdez took #416 (2026-11-13) and on 2026-11-16 fixed it on mobile instead of porting `1dbfea8`: the phone's Events reads `GET /event-templates/browse` like the web. Device check passed on the emulator 2026-11-16; #434 waits for owner review. Task: [events-catalog-browse](../../repositories/fox-passport-republic-mobile/tasks/rmValdez/events-catalog-browse.md).
  3. Week of 2026-11-16: owner review of the [Outdoor Games draft spec](../../deliverables/rmValdez/2026-11-12-provider-rollout-and-outdoor-games/outdoor-games-foxpassport-adventures-spec.md) (written 2026-11-12) and its section 14 decisions.
  4. Owner question: should Providers have to upload an ID and a selfie? Today every Foxer document is optional (only Organizers must upload ID, background clearance and selfie).
  5. Test accounts left on dev: `rmvaldez.fp6c.test@example.com` (unverified), `aiforhu+fp6c@gmail.com` / `fp6c_provider` (verified, setup unfinished).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`. Code branches merged and kept: api `fix/dev-mailer-transport`, `fix/mailer-resend-fallback`, `fix/otp-email-design`, `fix/email-logo-inline`; app `fix/terms-provider-tokens-wording`; mobile `fix/leaderboard-provider-tab`, `fix/onboarding-role-apply`; mobile `fix/events-catalog-packages` (local only, no commits, abandoned). Clones clean, on `staging` (synced 2026-11-13).
- **PR mode:** `auto` (none recorded; default) (visibility: `ready`)
- **Issues:** FP-7 `fox-passport-republic-api#291` (open; linked bugs mobile#414 closed, #426 closed, #416 rmValdez, PR mobile#434 open); mobile#365, #366, FP-8 api#292 / app#277 / mobile#367, FP-9 api#293, api#332, #335 closed (`Dev - Done`).
- **Blockers and open questions:** owner answers on api#293; owner review of mobile#434.
- **Last verified:** 2026-11-16 (api#293 reminder posted; mobile#434 CI passed)

`done` means the acceptance criteria are met and the required verification was performed.

## Objective

Close the single-Provider-role rollout: phone checks, the bugs they find, Terms approval and the weekly report. Plan: [deliverables](../../deliverables/rmValdez/2026-11-12-provider-rollout-and-outdoor-games/deliverables.md).

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`
