---
title: Mobile UX polish after the XP and Coins rollout (Home, Bookings, space More and top bar)
status: archived
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Mobile UX polish after the XP and Coins rollout (Home, Bookings, space More and top bar)

## Status and resume point

- **Closed 2026-12-03 (eyyannnn):** done: all polish PRs through mobile#411 are merged into `staging`. Not done: the QA APK still points at `localhost` and needs a reachable `BASE_URL`. Nothing was seen on a phone.
- **State:** in progress. Everything submitted through 2026-11-10 is merged into `staging` (#354 to #364, #368, #370). A QA build is waiting on an API address (see Blockers).
- **2026-11-10, merged since the list below:** ticket card gap above Request change, Review and Book again [#359](https://github.com/FORHU/fox-passport-republic-mobile/pull/359), ticket-card state tests; layout stress tests and 8 overflow fixes on Wallet, Rewards, Leaderboard [#360](https://github.com/FORHU/fox-passport-republic-mobile/pull/360), Home and Foxer Passport [#361](https://github.com/FORHU/fox-passport-republic-mobile/pull/361); Bookings Calendar as a List | Calendar toggle [#362](https://github.com/FORHU/fox-passport-republic-mobile/pull/362); calendar role chips only with 2+ roles [#363](https://github.com/FORHU/fox-passport-republic-mobile/pull/363); Directions opens the phone's maps app, exact spot when the ticket has coordinates, else name and town search [#364](https://github.com/FORHU/fox-passport-republic-mobile/pull/364); room under the Posts | Reels top bar [#368](https://github.com/FORHU/fox-passport-republic-mobile/pull/368); the "Add to wallet" placeholder removed [#370](https://github.com/FORHU/fox-passport-republic-mobile/pull/370). (eyyannnn, 2026-11-10)
- **QA build:** built a release APK from `origin/staging` 544db14 in a separate checkout (`active_workspace/qa-build-mobile`, not committed); it needed the Stripe release lint step skipped locally (`stripe_android` wants `play-services-tapandpay`, not on public Maven). Not installed or run; `BASE_URL` is `http://localhost:6002`, which a phone cannot use. Analyze clean, 1608 tests pass on that commit. (eyyannnn, 2026-11-10)
- **2026-11-11, why the APK shows "No internet connection" on login (code trace; the APK was not run):** `BASE_URL` is `http://localhost:6002/api/v1` in `.env.dev`, `.env.prod` and `.env.example` (and the fallback in `app_config.dart`, and `AppConfig.prod()`), so on a phone every call goes to the phone itself. `api_service.dart` maps timeouts and connection errors to `NetworkException`, whose message is "No internet connection", so a wrong host looks like being offline. The CI workflow copies `.env.example` into both env files, so CI builds get localhost too. Fix: a reachable `https` `BASE_URL` in the build's env file (LAN IP only for a local test over Wi-Fi; plain `http` also needs cleartext allowed on Android release), inject it from a secret in CI, and word the error as "can't reach the server" apart from "offline". No code changed; waiting on the API address. (eyyannnn, 2026-11-11)
- **2026-11-12, started:** issue [mobile#405](https://github.com/FORHU/fox-passport-republic-mobile/issues/405) (board 29, In progress), branch `feat/empty-states-message-requests` from `origin/staging`, PR mode `auto`. Edited 2026-11-12, merged as [#407](https://github.com/FORHU/fox-passport-republic-mobile/pull/407): Bookings empty states in `tickets_page.dart` (icon per tab, Browse events button to `/search` on Upcoming), copy says bookings not tickets, `messageRequestPending` now "Wants to message you" (the name is already the row title, so no Dart change in `messages_page.dart`), one new and one updated test. Format and analyze clean, messages and tickets suites pass (Messages-row test added), not seen on a device. Issue #405 closed (merged to staging), board Dev - Done. Library: [PR #151](https://github.com/FORHU/forhu_development_library/pull/151) merged to staging 2026-11-12, check passed. Scope: Bookings empty states (icon, copy, action per tab) and the Messages "Message request" fallback becomes "<name> wants to message you". Found in a screenshot review; next step is editing `tickets_page.dart` (`_empty`) and `messages_page.dart` (~line 382) plus l10n and tests. (eyyannnn)
- **2026-11-12, started navigation:** issue [mobile#410](https://github.com/FORHU/fox-passport-republic-mobile/issues/410) (board 29, In progress, related #385), branch `feat/navigation-go-push-rule` from `origin/staging`, PR mode `auto`. Design: "Navigation: first slice" boards in the blueprint canvas (https://claude.ai/artifact/QxymgADs2Tq6eB9noKkRgd). Search as a header icon (assumed; the sixth-tab option was not chosen). Built and submitted as [PR #411](https://github.com/FORHU/fox-passport-republic-mobile/pull/411): Search is a root-level page pushed over the opening tab (tab bar hidden, like detail pages), 12 call sites now push, search icon on Bookings, 2 Back tests; format, analyze, full suite (1558) clean, not seen on a device. Dropped: icons on Messages and Passport, 96px bottom space (not needed). Next: review, a phone check of Browse events, Home search and Back. (eyyannnn)
- **2026-11-12, blueprint alignment:** issue [mobile#412](https://github.com/FORHU/fox-passport-republic-mobile/issues/412) (board 29, In progress), branch `feat/blueprint-screens-alignment`, [PR #413](https://github.com/FORHU/fox-passport-republic-mobile/pull/413) (Part of #412): Settings regrouped into Account, Social, Spaces and roles, Help; leaderboard You row on top and a ranking note. Full suite 1556, format and analyze clean, not seen on a device. Foxer since and Specialties on the Foxer profile were already served by the API (users/foxers/:id and the public reputation), so they were built in the same PR; full suite 1560. #412 will close with the PR. (eyyannnn)
- **Done so far:**
  - Layout stress test (320 and 360 px, 1x to 2x text) found overflows in the reward sheet, rank-up sheet and leaderboard row; fixed. PR [#354](https://github.com/FORHU/fox-passport-republic-mobile/pull/354). (eyyannnn, 2026-11-09)
  - Home: search and chips first, Getting started collapsed to one short card, empty "+ Coins" chip removed. PR [#355](https://github.com/FORHU/fox-passport-republic-mobile/pull/355). (eyyannnn, 2026-11-09)
  - Bookings: Cancel booking is an outlined 48 px button with a gap. PR [#356](https://github.com/FORHU/fox-passport-republic-mobile/pull/356). (eyyannnn, 2026-11-09)
  - Venue More tab grouped (Check-in, Requests, Messages as tiles; Grow, You, Account), a lone tile spans the row, section labels lighter. PR [#357](https://github.com/FORHU/fox-passport-republic-mobile/pull/357). (eyyannnn, 2026-11-09)
  - Local database was behind `staging` (six migrations, sign-in returned 500): dumped it first, then ran `prisma migrate deploy`; sign-in answers 401 for a wrong password again. (eyyannnn, 2026-11-09)
- **Submitted** as PR [#358](https://github.com/FORHU/fox-passport-republic-mobile/pull/358) (branch `feat/space-header-cleanup`, stacked on #357, merge #357 first): Coins chip beside the photo in every space's top bar; the space switcher only on the More pages (Venue, Event, Provider, Organizer); rank and level moved from the Dashboard greeting to the Passport row in More; Leaderboard joins the Grow grid. Analyze clean, full test 1534 pass.
- **Next steps:**
  1. Get an `https` QA API address from the team, rebuild the APK with it, and hand QA a checklist (bookings, messaging, customization, listing an event, rewards, Calendar, Republic feed). QA runs it; none of it has been seen on a phone.
  2. Rename Coins to Tokens in user-facing text (the whiteboard decision: Tokens for Citizens, Paws a separate Foxer reputation score). Reword "Coins are your wallet"; add a no-"coin" test.
  3. Gap audit of the whiteboard list (referrals, cascading milestones, bookings per day/week/month, Big Spender, joined date on the Foxer card) against the API and app, then issues.
  4. Ask rmValdez or the spaces owner before changing the bottom bar (Check-in and Requests as tabs, Earnings into the Dashboard).
  5. Messages tile has no unread badge: the space screens have no unread count.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: all task branches merged; clone is on `fix/remove-wallet-placeholder` (merged, clean); scratch checkout `active_workspace/qa-build-mobile` at staging 544db14 (detached, one uncommitted Gradle edit, delete when done).
- **Issues:** none linked (small polish; no issue created).
- **Blockers and open questions:** a QA API address (`https`; both env files point to localhost); Google and Facebook sign-in cannot be tried on the test phone; bottom bar change needs a product decision; Messages unread count needs API or provider work; the Stripe lint failure affects anyone building a release APK from `staging` (small repo fix possible, not done).
- **Last verified:** 2026-11-10 (analyze clean; full `flutter test` 1608 pass on `origin/staging` 544db14; release APK compiled; not seen or run on a phone).

## Objective

Fix the layout and navigation problems found when looking at the citizen and Foxer screens after the XP and Coins work, so the first screens are clear and the main actions are close.

## Affected repositories

- `fox-passport-republic-mobile` only.

## Requirements

- **In scope:** Home, Bookings, the Venue More tab and the space top bar, as above.
- **Out of scope:** the web app, the other spaces' More tabs (they can reuse `more_layout.dart` later), the bottom bar.
