---
title: FoxPassport full-platform independent live QA
status: in progress
updated: 2027-01-02
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Codex (owner, 2027-01-01). Claude was the only agent from 2026-12-27 to 2026-12-28; that history is kept
---

# FoxPassport full-platform independent live QA

## Status and resume point

- **2026-12-28, handed to Codex:** the refund, payout and agreement work continues in [financial-integrity-and-agreements](financial-integrity-and-agreements.md). This record keeps the live QA history; the full journeys for each role are step 7 there.

- **2026-12-28, refund and payout fixes (Claude):** api#927, #928, #929 and #930 filed and fixed; PRs open to `staging`, none merged. Merge order: api#926, then api#931 (`a6cc321f`), api#932 (`6098faa8`), api#933 (`1c5d1ba1`); api#925, app#636 and mobile#818 any time. CI passed on all of them. Combined API suite: 5,344 passed, 1 skipped. Next: a person reviews api#926 and #931 to #933; then merge on rmValdez's word. Owner decision: all transactions are made in the FoxPassport application. Worktrees `_wt-cl-924-*`, `_wt-cl-927-*`, `_wt-cl-928-*`, `_wt-cl-930-*`, `_wt-cl-api928-*`; locks held for each. Details, risks and pre-deploy steps: [2026-12-28 report](../../report_summary/rmValdez/2026-12-28.md).
- **2026-12-28, api#924 and api#921 (Claude):** Both coded, PRs open to API `staging` for approval, not merged: [api#926](https://github.com/FORHU/fox-passport-republic-api/pull/926) (closes #924; branch `fix/924-admin-refund-replaced-line`, `0588ecc8`, adds a migration) and [api#925](https://github.com/FORHU/fox-passport-republic-api/pull/925) (closes #921; `79b86e9e`, CI passed). They merge together without conflicts. Next: read #926's CI, then wait for a person to review; #926 moves money and has only had AI review. Locks held until then: api#924, api#921. Open problems found by the review and not yet filed are in the [report](../../report_summary/rmValdez/2026-12-28.md).
- **2026-12-28 checkpoint (Claude):** All ten PRs are on `staging`: API `6b213d82` (its CI was still running at this save; the same tree passed 5,259 tests locally), Web `31b4d194` and Mobile `eaa3069c` (CI passed). Library PR #224 merged, with the team note `library_updates/2026-12-28-staging-package-pricing-sessions.md`. Issues api#858, #892, #910, #914, #916, #922, app#634 and mobile#810 closed. **In progress, on rmValdez's instruction:** api#924 (branch `fix/924-admin-refund-replaced-line`, worktree `_wt-cl-924-admin-refund-replaced-line`), then api#921 (`fix/921-replacement-search-limit`, worktree `_wt-cl-921-replacement-search-limit`). Both start from API `staging` `6b213d82`; no code yet. Locks held: api#924, api#921. The QA API is stopped; the emulator is still running.
- **2026-12-28 (Claude):** Merged to `staging` on rmValdez's instruction: api#907, #918, #919, #920, #923 and #893, app#633 and #635, mobile#807 and #812. Checks, evidence and SHAs are in the [2026-12-28 report](../../report_summary/rmValdez/2026-12-28.md). Real Stripe test payments and refunds passed for packages; mobile#812 passed on the emulator. Next: api#924 (admin refund of a replaced line), then api#921, then relax the per-event replacement limit from #907. Waiting on people: review of the money changes, api#917, #794 part 3, #796 (real phone). Locks for the merged work are released.
- **2026-12-27 latest (Claude):** Open PRs for review: api#918 (#910), api#919 (#916), api#920 (#914), app#635 (#634), mobile#812 (#810); CI green on all but the newest. Live QA of Web sessions and API session changes passed (see report). Next: #858 once the owner answers the selling-price question (api#907, app#633, mobile#807); the emulator check for mobile#812; a review agent on api#920. Blocked: api#917 (owner checks), #794, Stripe keys, a real phone (#796). The QA API (6002, `_wt-cl-910-session-changes`) and Web (6021, `_wt-cl-634-web-sessions`) are left running. Locks held: api#910, api#914, api#916, app#634, mobile#810, and #858 in all three repos. Leave PRs open; no merges.
- **2026-12-27 late (Claude):** Open PRs for review: api#918 (#910), app#635 (#634), mobile#812 (#810). api#916 branch `feat/916-group-session-periods` (worktree `_wt-cl-916-group-periods`): full pipeline running, then open its PR. Next: #858 once the owner answers the selling-price question (api#907, app#633, mobile#807); live QA of sessions on Web and the emulator; api#914. Done this round: api#537 audit (keep open, api#917 filed), api#766 finding posted. Locks held: api#910, app#634, mobile#810, api#916, and #858 in all three repos. Leave PRs open; no merges.
- **2026-12-27 evening (Claude):** api#911 (PR #913) and api#912 (PR #915) merged to staging and closed; In progress column cleaned (11 delivered issues closed). Next actionable: api#910 (change a booking that has several sessions), then app#634 and mobile#810 (book and show sessions), then api#914. Held for the owner: #858 (api#907, app#633, mobile#807), the #909 per-session rounding question, api#707's close. Locks held: #858 in all three repos only. Run tests only after `cd "C:/Users/..."` (see report).

- **2026-12-27 checkpoint after merges (Claude):** All of today's merges are in staging, plus mobile#811 (`010d5b12`); staging CI is green in all three repos. In progress: api#913 (#911 replacement pricing; next: read the full local pipeline log `full-911.log`, CI and the review agent's findings, fix anything confirmed, then merge if every gate passes) and api#912 (claimed; worktree set up; finish install, then make the change-request controller send an `AppError`'s status and code, and check that Web and Mobile still show the message). Held for the owner: #858 (api#907, app#633, mobile#807) and the #909 per-session rounding question. Partners App deferred. Locks held: api#911, api#912, and #858 in all three repos.

- **2026-12-27 review, live QA and staging merges (Claude):** see the report summary section "Review, live QA and staging merges". Merged to staging: api#905, #906, #908, #909, app#632, mobile#806, #809; issues api#873, #859, #860, #857 and mobile#808 closed. Open: mobile#811 (#796 review fix, merge when CI passes; #796 stays open for a real phone); api#907, app#633, mobile#807 held for the owner's #858 decision. New issues api#910, #911, #912, app#634, mobile#810. Partners App deferred by the owner. Next: merge mobile#811 after CI, confirm staging CI on api `2f80cf7b`, app `69befd00`, mobile `999dcbb7`, then the next actionable To-Do issue.

- **2026-12-27 To-Do pass (Claude), done:** see the report summary section "To-Do board pass". Open for review: api#905 (#873); api#906 + app#632 + mobile#806 (#859); api#907 + app#633 + mobile#807 (#858); api#908 (#860, after #906); api#909 (#857); mobile#809 (#808, test flake). All CIs pass. Every other To-Do issue is closed or blocked (owner decisions, credentials, devices, teammates, uncloned partners repo). Next: independent review of the open PRs.

- **2026-12-27 checkpoint (Claude):** api#900 merged to `staging` (`be719a8d`), #899 closed. Next: read the #903/#904 full API runs and `staging` CI. Open for review: api#903, api#904, mobile#803 (needs a real phone for #796), mobile#805.

- **2026-12-27 late night (Claude):** see the report summary section "Late night": api#900 extended, new PRs api#903, api#904, mobile#805 for defects api#901, api#902, mobile#804 found in the #794 audit; mobile#803 formatting fixed.

- **2026-12-27 night (Claude):** the 10 fixes from today are merged to `staging`. Live checks on the QA API at `23349da6` (#894, #897, cross-role authorization) pass; the sweep found api#899 (low), fixed in an open PR. See the [staging integration audit](../../audits/staging-integration-2026-12-27.md). Still pending: Stripe test keys, a real phone for #796, a verified-ID test user with a microphone for voice hellos, AWS/CDN/Mapbox access, and independent security and financial review.

- **2026-12-27 afternoon (Claude):** fixes and live checks are recorded in the [QA audit](../../audits/full-platform-live-qa-2026-12-21.md) ("Live checks of the 12-27 fixes"). New defects api#897 and app#628 are fixed in PRs api#898 and app#629. Still open: Stripe acceptance (keys), mobile#800 on a real phone, the #779 hello (ID-verified user plus microphone), and an independent re-check of #781/#788.

- **2026-12-27 (Claude, at rmValdez's request):** results are in the [audit section](../../audits/full-platform-live-qa-2026-12-21.md) "Continued live QA: reviews, event chat, Foxer spaces, notifications (2026-12-27)".
  - **Passed:**
    - item reviews: API 9/9, plus the Mobile UI Rate it → Reviewed flow saved to the DB;
    - event chat tools: 13 API cases, plus the Citizen and host UI, including the admins-only toggle written to the DB;
    - the Foxer header and More settings (#768) in the Event, Venue, Services and Gear spaces;
    - notification navigation, which works as designed.
  - **Defects filed (To-Do on the board):**
    - [api#894](https://github.com/FORHU/fox-passport-republic-api/issues/894): an ended gear or service booking can still be cancelled;
    - [mobile#797](https://github.com/FORHU/fox-passport-republic-mobile/issues/797): studio Continue ignores empty required fields.
  - **#796** was not reproduced, because the emulator geocoder returned no address today. It stays open.
  - **Blocked:** voice notes (#779), because the API needs ffmpeg and it isn't installed on this PC; Stripe flows.
  - **Independence caveat:** Claude merged #788 and resolved #781's conflicts on 2026-12-23. Claude's QA of those two PRs is therefore not independent; Codex or a human should confirm them.
  - **Runtime:** see the audit. QA passwords for the seeded accounts exist in the isolated QA DB and the session scratchpad only.
- **State:** in progress; combined verdict PENDING, PARTIALLY VERIFIED.
- **Done so far:** Earlier: revisions and isolated runtime, Private Place/invitation privacy journeys, pricing discrepancies retested, unpaid cancellation, Republic post/comment/delete, Citizen Passport/wallet read-only views (Codex, 2026-12-21). 2026-12-23 (Claude, owner-directed): Mobile PRs #768, #770, #773, #775, #776, #778, #779, #793 and #795 were merged to `staging` by the team; rmValdez then had Claude merge #788 and resolve staging conflicts in #769, #777, #781, #784, #786, #789 and #791 (imports, the wallet saved-cards section, the booking-detail Rate and Message buttons, and regenerated l10n), each with `flutter analyze` clean, the full `flutter test` suite passing and PR CI passing, then merged in order. Final Mobile `staging` `d7149021`: analyze clean, 3,034 tests passed, staging CI passed. Emulator smoke test (Pixel 7 API 36, 4 GB) of that build against API `staging` `5b1331c5` on the isolated QA DB: sign-in and onboarding, home listings, the Events chip, the 3-step gear booking (dates, price ₱36,000 + ₱1,800 fee, delivery, field errors, location fill, review), wallet top-up/redeem, and the Republic/Bookings/Messages tabs all passed. Bug filed: fox-passport-republic-mobile#796 (location-filled delivery address shows a Plus Code, the region as province, and a repeated address in Review).
- **Next steps:** 1. Run payment, saved cards (#777) and top-up once real Stripe test keys are configured locally. 2. Test item reviews (#781) on a completed paid booking. 3. Test event chat tools (#788), the Foxer spaces screens (#768/#776/#778) and voice notes (#779) with Foxer/Provider accounts and two devices. 4. Retest #796 once fixed. 5. Continue the earlier list: notification-center navigation, invitation export authorization, Mobile ticket/QR check-in, cross-role flows; update the coverage matrix.
- **Working branches:** Library `docs/rmValdez-foxpassport-workspace`; no QA PR. Mobile conflict-merge worktrees `active_workspace/_wt-cl-merge-{769,777,781,784,786,789,791}` (local branches `merge/<n>-staging`, already pushed and merged; `_wt-cl-merge-791` is detached at `staging` `d7149021` and holds the emulator build). API QA worktree `active_workspace/_wt-cl-qa-api-staging` (detached at `5b1331c5`, ignored `.env` copied from `_wt-cdx-qa-api-841`, QA DB `foxpassportrepublic_codex_qa` migrated to staging). Codex QA worktrees `_wt-cdx-qa-pr-768/769/770` are kept unchanged. QA account `qa.claude.citizen@example.com` (local QA DB only; password not recorded here).
- **Locks:** Claude's locks for mobile #769/#777/#781/#784/#786/#789/#791 were released after merging (Codex's #769 lock was handed to Claude, authorized by rmValdez). On 2026-12-27, Codex's #768 and #770 locks were handed off and released, authorized by rmValdez. Both PRs were merged, and their worktrees were clean and pushed. See the [worktree and lock audit](../../audits/worktree-lock-audit-2026-12-27.md).
- **PR mode:** manual; QA only.
- **Issues:** fox-passport-republic-mobile#796, fox-passport-republic-api#894 and fox-passport-republic-mobile#797 (all To-Do).
- **Blockers and open questions:** No real Stripe test keys locally (the API key is a placeholder, the app has no publishable key), so payment, saved cards and paid flows stay untested. Mapbox token absent. Object storage blocks confidential-document tests. The emulator needs `-memory 4096` (the app refuses devices under 3 GB).
- **Protocol note:** One git pull --ff-only was run outside the Library lock during the previous resume. It reported already up to date and did not change branch content; this was a process error. Later Library writes used the fail-closed lock. Do not repeat an unlocked sync.
- **Last verified:** 2026-12-27.

## Objective

Independently verify FoxPassport business flows across exact local API, Web and Mobile revisions using synthetic accounts and isolated runtime data. Record UI, API, database and test evidence; distinguish confirmed defects from risks and blockers. Codex owns implementation and fixes, and Claude reviews them (owner, 2027-01-01).

## Affected repositories

- fox-passport-republic-api: API #841 security, booking and pricing review.
- fox-passport-republic-app: Web #606 live UI and integration review.
- fox-passport-republic-mobile: Mobile #737 emulator and integration review.

## Deliverables & Architecture Reference

- Architecture: [QA boundaries](../../deliverables/rmValdez/2026-12-21-full-platform-live-qa/architecture.md)
- Execution plan: [Coverage plan](../../deliverables/rmValdez/2026-12-21-full-platform-live-qa/deliverables.md)
- Visual guide: [QA journey](../../deliverables/rmValdez/2026-12-21-full-platform-live-qa/diagrams.md)
- Evidence: [Full-platform QA report](../../audits/full-platform-live-qa-2026-12-21.md)

## Acceptance criteria and limits

Every executable scenario has a status and exact revision evidence. Blocked/not-tested scenarios remain explicit. Confirmed defects include reproducible evidence. No implementation, business-rule change, real transaction, production/shared DB write, merge or deployment is in scope. UI smoke is not a complete journey, and open-PR results are not staging verification.

## QA outcomes

Private Place and invitation authorization have positive/negative live evidence; one documented isolated booking fixture is not checkout evidence. Original Web pricing discrepancies were reproduced and exact API #852/Web #616 quote comparisons passed for tested package/service/gear cases; no booking or payment was submitted on those PR snapshots. Republic post/comment/delete returned 201/201/200 and DB confirmed cleanup. Passport, wallet, achievements, badges, leaderboard and Match Status read-only views passed. Targeted private-place suite was previously recorded 103/103; API quote integration 17 passed; Web quote tests 10 passed. Full API/Web/Mobile suites are not claimed as passed. Payment, paid refund, successful check-in, investor financial, full match quote, document workflow and many booking fulfillment scenarios remain pending or blocked.

## Testing requirements

Use live UI for live-app claims; inspect API and isolated DB state where relevant. Use synthetic accounts and Codex QA runtime only. Do not call payment providers or submit financial mutations without usable approved sandbox credentials.

## Dependencies

Working Stripe sandbox and Web key; QA Mapbox token; isolated S3-compatible storage. Owner pricing decisions B1â€“B9 remain pending; QA approves no business rule.

## Permanent documentation

- [Canonical audit report](../../audits/full-platform-live-qa-2026-12-21.md)
- [QA deliverable package](../../deliverables/rmValdez/2026-12-21-full-platform-live-qa/)
