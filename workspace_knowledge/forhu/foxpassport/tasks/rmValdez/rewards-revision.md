---
title: Rewards revision (Tokens, Paws, milestones, Provider specialties, no XP)
status: active
updated: 2026-11-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Rewards revision (Tokens, Paws, milestones, Provider specialties, no XP)

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Reviewed the 2026-11-10 whiteboard against API `staging` and the approved [xp-and-coins.md](../../requirements/xp-and-coins.md). (rmValdez, 2026-11-10)
  - Wrote the draft spec [rewards-revision-2026-11.md](../../requirements/rewards-revision-2026-11.md) (`status: draft`). It records rmValdez's decisions and two outside reviews (commits `7c27e63`, `ee21fd9`, synced to library `staging`). (rmValdez, 2026-11-10)
    - Decisions: XP, levels, ranks and the citizen leaderboard retired, with the data kept hidden.
    - Tokens are today's Coins. They never expire and only the system creates them.
    - Vouchers return their Tokens if they expire unused.
    - Referral Tokens are booking-backed. The ₱20 monthly cap covers daily login only.
    - Paws (the star rating) rank the Foxer leaderboard.
    - Milestones are cumulative, at 1/5/10/25/50. Big Spender runs from ₱20k to ₱1M. Challenges run by day, week and month.
    - Foxers earn Tokens only as citizens.
    - Providers can have many specialties, at least one, and take one booking at a time.
    - Every amount and limit is set by an admin.
    - The rollout has three stages.
  - Wrote the owner approval summary, with six decisions to approve. (rmValdez, 2026-11-10)
  - Created the 8 issues RR-1 to RR-8 on board #29, assigned per the plan to Friday. (rmValdez, 2026-11-10)
  - Owner approval confirmed by rmValdez. Rewrote the canonical [xp-and-coins.md](../../requirements/xp-and-coins.md) (`status: approved`) to match the revision. Marked the draft `deprecated`. Added [library_updates/2026-11-11-rewards-revision-approved.md](../../../../../library_updates/2026-11-11-rewards-revision-approved.md). (rmValdez, 2026-11-11)
    - Left open in the spec (section 12): whether the introduction, profile and social rewards still pay Tokens, and whether onboarding keeps its design.
  - Only rmValdez and Ian work on the revision: RR-2, RR-4, RR-7 and RR-8 reassigned to rmValdez on GitHub. RR-1 started; D0 posted on api#298; D1 and D3 implemented and checked, uncommitted (see [rr-1-tokens-only-grants](../../repositories/fox-passport-republic-api/tasks/rmValdez/rr-1-tokens-only-grants.md)). (rmValdez, 2026-11-11)
- **Next steps:**
  1. RR-1: commit D1 and D3, merge API `origin/staging` (6 commits; `admin.service.ts` overlaps), rerun the checks, then D2, D4 and D5 by Friday.
  2. Make sure Ian has his deliverables (RR-1 D6 to D8, RR-3, RR-5) and has acknowledged the library update.
  3. Ask the owner the open questions: the section 12 questions in `xp-and-coins.md`, and what happens to level-based perks now that levels are gone.
  4. On Friday (2026-11-13), add a "Rewards revision" section to the FP-9 report (api #293). It covers the approval, Stage 1 progress, and the Stage 2 and 3 plan.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (PR [#134](https://github.com/FORHU/forhu_development_library/pull/134) merged to `staging` 2026-11-11); `fox-passport-republic-api`: `feat/rr-1-tokens-only-grants` (RR-1, task record [rr-1-tokens-only-grants](../../repositories/fox-passport-republic-api/tasks/rmValdez/rr-1-tokens-only-grants.md))
- **Issues:** all on board #29, `To-Do`, label `enhancement` (created 2026-11-10):
  - RR-1 `fox-passport-republic-api#298` (https://github.com/FORHU/fox-passport-republic-api/issues/298), rmValdez and eyyannnn, L, `In progress`. D0 contract note posted 2026-11-11.
  - RR-2 `fox-passport-republic-api#299` (https://github.com/FORHU/fox-passport-republic-api/issues/299), rmValdez (was averie-gaspar; reassigned on GitHub 2026-11-11), M. Paws.
  - RR-3 `fox-passport-republic-api#300` (https://github.com/FORHU/fox-passport-republic-api/issues/300), eyyannnn, M. Specialties.
  - RR-4 `fox-passport-republic-app#279` (https://github.com/FORHU/fox-passport-republic-app/issues/279), rmValdez (was As3l; reassigned on GitHub 2026-11-11), L. Web Stage 1.
  - RR-5 `fox-passport-republic-mobile#373` (https://github.com/FORHU/fox-passport-republic-mobile/issues/373), eyyannnn, L. Mobile Stage 1.
  - RR-6 `fox-passport-republic-api#301` (https://github.com/FORHU/fox-passport-republic-api/issues/301), rmValdez, XL. Stage 2.
  - RR-7 `fox-passport-republic-api#302` (https://github.com/FORHU/fox-passport-republic-api/issues/302), rmValdez (was averie-gaspar; reassigned on GitHub 2026-11-11), L. Stage 2.
  - RR-8 `fox-passport-republic-api#303` (https://github.com/FORHU/fox-passport-republic-api/issues/303), rmValdez (was averie-gaspar; reassigned on GitHub 2026-11-11), L. Stage 3.
- **Blockers and open questions:** none blocking. Default amounts are placeholders that admins can change. The two section 12 questions are open.
- **Last verified:** 2026-11-11

`done` means the acceptance criteria are met and the required verification was performed.

## RR-1 deliverables (rmValdez + eyyannnn, 2026-11-11 to 2026-11-13)

RR-1 (api#298) is shared by rmValdez and Ian (eyyannnn). It ships as two pull requests to `staging`, each split so the two don't touch the same files. Each PR says `Part of #298`, and whichever merges second says `Closes #298`. Ian still owns RR-3 (api#300) and then RR-5 (mobile#373), so his part of RR-1 is kept to read paths only. Mapped on API `staging` `9f742f3` (2026-11-11).

| # | Deliverable | Owner | Files (API) | Done when | Due |
|---|---|---|---|---|---|
| D0 | **Contract note** for web and mobile: every response field removed (`xp`, `xpAwarded`, `level`, `newLevel`, `rank`, `newRank`, `totalXP`) and the endpoints removed. Posted on api#298, linked from app#279 and mobile#373 | rmValdez | none | As3l and eyyannnn can start RR-4 and RR-5 against it | Wed 11 |
| D1 | **Tokens-only grants.** `RewardService.grant` pays Tokens only; `GrantResult` drops XP, level and rank; every action endpoint that returned them stops (booking, review, venue, asset-booking, service-booking, event-request, investment, admin approvals, appointment/organizer, onboarding, achievement payouts) | rmValdez | `reward/reward.service.ts`, `reward.types.ts`, `reward.repository.ts`, the listed modules' services, `appointment/organizer-xp.service.ts` | No action grants XP; no action response has XP, level or rank; `PassportPath` data untouched | Thu 12 |
| D2 | **Foxers earn as citizens only.** A migration sets the Foxer-only `RewardRule` rows `active = false` (not deleted) | rmValdez | `prisma/` migration | Foxer-only actions pay nothing; citizen actions by a Foxer still pay | Thu 12 |
| D3 | **No level lock.** Drop the `CoinReward.minLevel` check in catalog and redeem (column stays in the database) | rmValdez | `reward/` | Any user redeems what they can afford | Thu 12 |
| D4 | **Voucher return.** Add `VOUCHER_RETURN` to `RewardLifecycleType` (reason `VOUCHER_EXPIRED`), plus a nightly `src/jobs/voucher-return.job.ts` that returns the full Token price of a `CoinRedemption` voucher that expired unused, once per voucher | rmValdez | `prisma/schema/reward.prisma`, migration, `src/jobs/`, `reward/` | Re-running the job pays nothing more; the redemption row is unchanged | Fri 13 |
| D5 | **Token history and no manual grants.** A history endpoint (earned, pending, released, redeemed, returned, reversed, each with its cause), and a check that no route, admin action or script adds or edits a balance | rmValdez | `reward/reward.routes.ts`, controller, repository | Endpoint covered by tests; search finds no manual grant path | Fri 13 |
| D6 | **Read paths without XP.** Remove level, rank and XP from passport, profile and feed responses (`GET /passport/me`, `/passport/:userId`, user and author payloads). Stop using `rank.service.ts` and `level-recompute.ts` (leave the files unreferenced, or remove them once nothing imports them) | eyyannnn | `passport/passport.service.ts`, `passport.repository.ts`, `rank.service.ts`, `level-recompute.ts`, `users/users.repository.ts`, `feed/feed.repository.ts` | No read response has XP, level or rank | Thu 12 |
| D7 | **Citizen leaderboard gone.** Remove `GET /leaderboard/citizens` and the legacy XP `GET /passport/leaderboard`; `GET /leaderboard/foxers` still works | eyyannnn | `leaderboard/leaderboard.routes.ts`, controller, repository; `passport/passport.routes.ts`, controller | Both routes return 404; Foxer leaderboard tests pass | Thu 12 |
| D8 | **Foxer Score Trust without rank.** `calculateTrustScore` and `getTrustFactors` use verified identity only (no `foxerLevel`) | eyyannnn | `foxer-score/foxer-score.service.ts`, `foxer-score.repository.ts` | Trust is 5 for verified, 0 otherwise; Score tests updated | Thu 12 |
| D9 | **Verification and PRs.** Each PR passes `pnpm validate`, `validate:rbac`, `lint`, `test` and `build`; `/code-reviewer` run; CI green on the `staging` PR | both | | Both PRs open to `staging`, checks reported | Fri 13 |

**Branches:** rmValdez `feat/rr-1-tokens-only-grants` (D1 to D5); eyyannnn `feat/rr-1-retire-xp-reads` (D6 to D8). Both start from `origin/staging`.
**Order:** D0 first, today. D6 to D8 don't depend on D1, so both branches run in parallel. Both PRs touch `passport/passport.service.ts`: rmValdez owns `awardXP` (line 164 on `9f742f3`) and its callers, and Ian edits only the read methods in that file. rmValdez's PR merges first and Ian rebases.
**Friday report:** D0 to D9 status goes into the "Rewards revision" section of the FP-9 report (api #293).

## Stage 1 deliverables for RR-2 to RR-5 (2026-11-11)

Only rmValdez and Ian (eyyannnn) work on the revision (rmValdez, 2026-11-11), so RR-2 and RR-4 moved to rmValdez and their dates moved back. Ian's items are unchanged. Mapped on `staging`: api `9f742f3`, plus the app and mobile `staging` heads fetched on 2026-11-11. Each PR targets `staging` and says `Closes #<issue>`.

| # | Issue | Owner | Deliverable | Where (from the code) | Depends on | Target |
|---|---|---|---|---|---|---|
| A1 | RR-2 api#299 | rmValdez | Top rated ranks by Bayesian Paws `(v×R + p×C)/(v+p)` instead of `foxerScore`, ties broken on completed bookings, minimum completed bookings from settings (default 3) | `leaderboard/leaderboard.service.ts` (sorts by `foxerScore` at lines 143 and 154; hard-coded `>= 3` at 142) | none | Mon 16 |
| A2 | RR-2 | rmValdez | `paws`, `reviewCount`, `completedBookings`, `foxerSince` on leaderboard rows and Foxer profile responses; "New" (null `paws`) under 5 reviews | leaderboard repository, Foxer profile responses | none | Mon 16 |
| A3 | RR-2 | rmValdez | `specialty` filter on `GET /leaderboard/foxers` | leaderboard routes and repository | I1 | Tue 17 |
| I1 | RR-3 api#300 | eyyannnn | Specialties checked against the `Category` catalog (Provider groups only), at least one required in the Provider application | `identity.prisma` (`FoxerSpecialization`: `userId`, `roleType`, `category`, `source` declared or earned; `ProviderFoxerApplication.specializations String[]`, unchecked today), role-request apply | none | Fri 13 |
| I2 | RR-3 | eyyannnn | Add and remove specialties in profile settings: can't remove the last one or one with upcoming bookings | new profile endpoints | I1 | Mon 16 |
| I3 | RR-3 | eyyannnn | Specialty filter in search; each specialty searchable on its own | `search/` | I1 | Mon 16 |
| J1 | RR-4 app#279 | rmValdez | Remove XP bars, level chips, `RankBadge`, rank-up and the citizen leaderboard tab; drop `newRank`/`newLevel` handling | `features/gamification/` (`RankBadge.tsx`, `ProgressDashboard.tsx`, `PassportClient.tsx`, `PassportBookletCard.tsx`, `passport/*Tab.tsx`, `leaderboard/LeaderboardView.tsx`, `lib/` and `types/gamification.ts`), `shared/api/leaderboard.ts`, `shared/api/citizen.ts`, `app/passport/` | D0 note | Tue 17 |
| J2 | RR-4 | rmValdez | Coins → **Tokens** in every string; wallet and store show no level lock | `rewards/RewardsWalletView.tsx`, `RewardsStoreModal.tsx`, `shared/api/rewards.ts`, `app/passport/rewards/` | D0 note | Tue 17 |
| J3 | RR-4 | rmValdez | Paws and the Foxer card (Foxer since, Paws with review count, bookings, Verified); specialties in the apply form, profile and search | Foxer card and profile components, role-application forms | A2, I1 to I3 | Thu 19 |
| E1 | RR-5 mobile#373 | eyyannnn | Remove XP, level, rank and the citizen board; Coins → Tokens | `core/utils/rank_info.dart`, `rank_ladder.dart`, `features/gamification/` (`citizen_board.dart`, `leaderboard_page.dart`, `board_row.dart`, `how_it_works_page.dart`, `achievement_card.dart`), `shared/citizens/citizen_hero.dart`, `features/rewards/`, `home_page.dart`, `l10n/app_en.arb`, `api_endpoints.dart` | D0 note, after I1 | Tue 17 |
| E2 | RR-5 | eyyannnn | Paws, the Foxer card and specialties | `shared/foxers/foxer_reputation.dart`, profile pages | A2, I1 to I3 | Wed 18 |

**Stage 2 and 3 (after Stage 1 merges):** rmValdez takes RR-6 api#301 (milestones, challenges, Big Spender), RR-7 api#302 (First Booking and Verified badges, daily login, referrals) and RR-8 api#303 (admin settings endpoints and audit log). Ian builds the mobile screens for them. Deliverables get written when Stage 1 is in review.

**Dependencies:** E1 needs the D0 contract note and I1. J3 and E2 wait on A2 and RR-3. If RR-3 slips, Ian's RR-5 slips with it. rmValdez's order is RR-1 (to Fri 13), then RR-2, then RR-4.

**Leaderboard split:** both D7 (Ian) and A1/A2 (rmValdez) edit `leaderboard.service.ts`. D7 only removes the citizen route; A2 removes `rankTitle` and `level` from the Foxer rows. `RewardService.calculateRank` stays until the leaderboard no longer calls it.

## Objective

Turn the whiteboard rewards plan into an approved spec that replaces the XP-based design, and then into issues for the API, web and mobile.

## Affected repositories

- `fox-passport-republic-api`: rewards, milestones, challenges, referrals, Paws, Provider specialties, admin settings
- `fox-passport-republic-app`: user screens and admin settings screens
- `fox-passport-republic-mobile`: user screens

## Requirements

See [rewards-revision-2026-11.md](../../requirements/rewards-revision-2026-11.md).

- **In scope:** the spec, owner approval, folding it into `xp-and-coins.md`, and the issues.
- **Out of scope:** implementation, which is tracked by the issues once they're created.

## Acceptance criteria

- The owner approves the spec, `xp-and-coins.md` is rewritten to match, the library update is published, and the issues are created on board #29.

## Testing requirements

Documentation only. Links resolve and `git diff --check` is clean.

## Plan to Friday (agreed 2026-11-10)

Goal: **Stage 1 (Foundation)** delivered or in review by Friday 2026-11-13. Work is split by who already works in each part of the code. Since 2026-10-27, the API has been mostly Ian and Jahz, then rmValdez and Averie; web almost all Jahz; mobile almost all Ian.

| Day | Target |
|---|---|
| Wed 11 | Owner approval. Issues created and assigned. Averie and Ian start Paws and specialties (these don't depend on the XP decision) |
| Wed 11–Thu 12 | API PRs to `staging`. Web and mobile build against the response fields named in each API issue, without waiting for the merge |
| Fri 13 | API on `staging`/dev; web and mobile PRs open or merged. The FP-9 report includes the rewards revision |

Stage 2 (Engagement) and Stage 3 (Administration) start the week of 2026-11-16. Stage 2: rmValdez and Averie on the API, Jahz and Ian on screens. Stage 3: Jahz and Averie.

## Issue drafts (created 2026-11-10 as RR-1 to RR-8)

Historical: this section and the plan above it were written on 2026-11-10, with Averie and Jahz on the team. The current owners are in **Issues** and the deliverables sections above.

Board #29 (FORHU). Status `To-Do` (`In progress` once someone starts). Size from `XS | S | M | L | XL`. Every body links the spec by name (`rewards-revision-2026-11.md`, private library), and lists its acceptance criteria as a checklist taken from the spec section given.

| # | Repo | Title | Assignee | Size | Stage | Spec | Start |
|---|---|---|---|---|---|---|---|
| A | api | `[api] Retire XP, levels, ranks and the citizen leaderboard` | rmValdez | L | 1 | §2, §10 #1 | After approval |
| B | api | `[api] Paws: rank Top rated by star rating and add Foxer card fields` | averie-gaspar | M | 1 | §6, §10 #4 | Now |
| C | api | `[api] Provider specialties from the category catalog` | eyyannnn | M | 1 | §7, §10 #5 | Now |
| D | app | `[app] Rewards revision Stage 1: Tokens, Paws, Foxer card, specialties, no XP` | As3l | L | 1 | §2, §6, §7, §10 #7 | Now (against B and C fields) |
| E | mobile | `[mobile] Rewards revision Stage 1: Tokens, Paws, Foxer card, specialties, no XP` | eyyannnn | L | 1 | §2, §6, §7, §10 #8 | After C |
| F | api | `[api] Milestones and challenges in the database, Big Spender` | rmValdez | XL | 2 | §3.2, §4, §5, §10 #2 | Week of 16 |
| G | api | `[api] First Booking and Verified badges, daily login, referrals` | averie-gaspar | L | 2 | §3, §3.1, §10 #3 | Week of 16 |
| H | api | `[api] Admin settings endpoints and audit log for rewards` | averie-gaspar | L | 3 | §8, §10 #6 | After G |

**Response fields to name in B and C** (so D and E can build without waiting for the API):

- B: the leaderboard and Foxer profile responses carry `paws` (number, 1 decimal, `null` under 5 reviews), `reviewCount`, `completedBookings`, `foxerSince` (ISO date) and `isVerified`.
- C: Provider responses carry `specialties: [{ slug, name }]`; the apply and profile endpoints accept `specialties: string[]` (catalog slugs, at least one); search and the leaderboard accept `specialty=<slug>`.

**Labels:** use only existing ones (check `gh label list` per repo, e.g. `enhancement`). Priority: the board has no Priority field, so leave it.
