---
title: Guest invitation page and app screen (app#456, mobile#569)
status: active     # active until State is done, then archived
updated: 2026-12-07
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Guest invitation page and app screen (app#456, mobile#569)

## Status and resume point

- **State:** in progress
- **Done so far:** (eyyannnn, 2026-12-04)
  - Email, web and app screens designed on the [design canvas](https://claude.ai/artifact/4rYuv4gZnyLPfpioiedHVb); app screens (invitation, pass, booker's answers) approved.
  - Web page `/invite/[token]` built: envelope opens and the letter comes out into the ticket; autoplays from the email's buttons and sends the answer only when the page is watched; one stamp (Replay fixed); Creator Studio background; account holders see "Your pass is ready".
  - New guests: "You're going" over the ticket on the left; on the right the three steps in a row and a compact sign-up form on the page, with "I'll do it later". Screenshots checked at 1278×943 and 1366×768 with mocked data.
  - Booker's guest list on web: answer badges and Resend.
  - Checks: invitation + auth tests 178/178 before the last wording change, invitation tests 10/10 after it; tsc and lint clean. All uncommitted.
  - 2026-12-07, web: the envelope is replaced by a FoxPassport passport cover that swings open, with the ticket's lines rising in one by one (designs A and F, picked on a six-option canvas); the answer stamp is now an ink entry stamp (lime for yes, grey for no, with the fox and the day). Committed `43f2af2c`, pushed to PR #490; CI green (eyyannnn, 2026-12-07).
  - 2026-12-07, mobile: the invitation screen is built. It opens from the "You're invited" notice (`/invitation/<guest id>`, read by the new API call) or the email's link (`/invite/<token>`, reachable signed out, no welcome or login), answers, changes its mind, and asks the server on open and on return to the app, keeping the ticket on screen while it reloads. The booker's guest list shows each guest's answer and has "Send again". Android accepts `foxpassport://app/invite/...`; the sign-in callback activity is narrowed to `/auth`. PR #590; full suite 2,297 passed; tried on a real phone (realme RMX3231, Android 11, 1.8 GB, 32-bit ARM, release build): the notice opens the screen, the answer is recorded, and the screen shows an answer given elsewhere, on open and after the app was in the background (eyyannnn, 2026-12-07).
- **Next steps:**
  1. Merge when approved (owner or team lead decides): api#616 first, then web PR #490 and mobile PR #590. Whichever of mobile #589 (notification tabs) and #590 merges second needs `flutter gen-l10n` rerun: both edit `app_en.arb` and its generated files.
  2. eyyannnn tries a real sign-up from an invitation (email code, log in, onboarding, return to the invitation; and Google).
  3. Mobile: check the guest's stamp shows in their passport (the issue says verify, no change expected); try "Send again" on a phone (needs a booker account with a closed guest list).
  4. App links: the production domain, the Android signing SHA-256 and `assetlinks.json` on the web domain (team); iOS Universal Links need a Mac and the Apple Team ID.
  5. Move app#456 to Dev - Done once the page is verified in a browser; close mobile#569 when its list is done.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-app`: `feat/invitation-page` (pushed `43f2af2c`, PR [app#490](https://github.com/FORHU/fox-passport-republic-app/pull/490), CI green); `fox-passport-republic-mobile`: `feat/guest-invitation-screen` (pushed `253b72a`, PR [mobile#590](https://github.com/FORHU/fox-passport-republic-mobile/pull/590), `Refs #569`, CI green); both clones clean apart from an untracked `fox-passport-stamp.svg` in the mobile clone that is not part of this task.
- **PR mode:** `auto` (visibility: `ready`; from the project README)
- **Issues:** `fox-passport-republic-app#456` (https://github.com/FORHU/fox-passport-republic-app/issues/456), board status `In progress` (page done, PR open; held until verified in a browser); `fox-passport-republic-mobile#569` (https://github.com/FORHU/fox-passport-republic-mobile/issues/569), board status `In progress`
- **Blockers and open questions:** app links need the production domain, Android signing SHA-256, Apple Team ID and store links (parked); the web QR waits for api#605; the notice route needs the API read `GET /bookings/attendees/:id/invitation` (api branch `feat/invitation-read-by-attendee`, no PR until api#616 merges).
- **Last verified:** 2026-12-07

## Objective

Give a guest one invitation to answer on the web or in the app, and turn new guests into accounts at the moment they say yes.

## Affected repositories

- `fox-passport-republic-app`: invitation page, sign-up on it, booker's guest list answers.
- `fox-passport-republic-mobile`: invitation screen, pass, guest answers.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-04-invitation-screens/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-04-invitation-screens/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-04-invitation-screens/diagrams.md)

## Requirements

- **In scope:** [guest invitation screens](../../requirements/guest-invitation-screens.md).
- **Out of scope:** app links, Google Calendar, personal QR (api#605), stamps (api#571).

## Acceptance criteria

See [app#456](https://github.com/FORHU/fox-passport-republic-app/issues/456) and [mobile#569](https://github.com/FORHU/fox-passport-republic-mobile/issues/569).

## Testing requirements

Web: validate, lint, type-check, tests, a real browser sign-up. Mobile: analyze, tests, phone check.

## Dependencies and open questions

API: api#569 (merged), api#570 (in progress).

## Implementation notes

Run web and API vitest from PowerShell on the uppercase `C:\` path.

## QA outcomes

As in the resume point.

## Known limitations

- On screens 768 px tall the sign-up card's bottom edge is cut off; phones scroll.

## Permanent documentation updated

[Guest invitation screens](../../requirements/guest-invitation-screens.md); project [architecture index](../../architecture.md).
