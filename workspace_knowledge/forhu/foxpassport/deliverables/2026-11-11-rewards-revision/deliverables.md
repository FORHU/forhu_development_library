---
title: Rewards Revision Deliverables & Execution Plan
status: done
updated: 2026-11-23
created_by: rmValdez
updated_by: [rmValdez]
---

# Rewards Revision Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/2026-11-11-rewards-revision/deliverables.md`.
Every deliverable, owner and due date for the rewards revision. Rules: [xp-and-coins.md](../../requirements/xp-and-coins.md). Technical design: [architecture.md](architecture.md). Plain-language guide and diagrams: [diagrams.md](diagrams.md). Issues are on [board #29](https://github.com/orgs/FORHU/projects/29). Ian (eyyannnn) owns all remaining work from 2026-11-12 (rmValdez did Stage 1 RR-1, RR-2 and RR-4).

---

## 1. Deliverables Breakdown

1. **Stage 1, Foundation (now to Wed 18):** XP, levels, ranks and the citizen leaderboard removed; Tokens wording; Paws and the Foxer card; Provider specialties. RR-1 to RR-5.
2. **Stage 2, Engagement (after Stage 1 merges):** milestones, challenges, Big Spender, First Booking and Verified badges, daily login, referrals. RR-6 (api#301) and RR-7 (api#302), Ian; mobile screens Ian.
3. **Stage 3, Administration:** admin settings endpoints and screens, abuse report, audit log. RR-8 (api#303), Ian.

Every PR targets `staging`, says `Closes #<issue>` (RR-1's two PRs say `Part of #298`, and the second to merge says `Closes #298`), and passes its repository's checks first.

---

## 2. Step-by-Step Implementation Process

- [x] **Phase 1: Contracts & Data Schema**
  - [x] **D0** (rmValdez, Wed 11): note listing every removed response field and endpoint, [posted on api#298](https://github.com/FORHU/fox-passport-republic-api/issues/298#issuecomment-6785869318).
  - [x] **D2** (rmValdez, Thu 12): migration `20261111120000_deactivate_foxer_only_reward_rules` sets `five_star_review` (the only rule paid to Foxers) `active = false`, row kept. Merged in api PR #307.
  - [x] **D4 schema** (rmValdez, Fri 13): `VOUCHER_RETURN` in `RewardLifecycleType` (migration `20261111130000_add_voucher_return_lifecycle_type`). In [api PR #310](https://github.com/FORHU/fox-passport-republic-api/pull/310).

- [x] **Phase 2: Core Server Logic & API Endpoints**
  - RR-1 api#298, rmValdez, branch `feat/rr-1-tokens-only-grants`:
    - [x] **D1** (Thu 12): `RewardService.grant`/`reverse` Tokens only; `awardXP` and Organizer XP calls removed; no XP, level or rank in action responses. Merged to `staging` in [api PR #307](https://github.com/FORHU/fox-passport-republic-api/pull/307).
    - [x] **D3** (Thu 12): no `minLevel` check in catalog or redeem. Merged in api PR #307.
    - [x] **D4** (Fri 13): nightly `src/jobs/voucher-return.job.ts` returns the full Token price of a voucher that expired unused, once per voucher. In api PR #310, with an integration test.
    - [x] **D5** (Fri 13): `GET /rewards/me` is the Token history; release and reversal rows now show their booking. No route, admin action or script adds or edits a balance (checked). In api PR #310.
  - RR-1 api#298, Ian, branch `feat/rr-1-retire-xp-reads`:
    - [x] **D6** (Thu 12): no level, rank or XP in passport, profile and feed responses; stop using `rank.service.ts` and `level-recompute.ts`. Only the read methods of `passport.service.ts`.
    - [x] **D7** (Thu 12): remove `GET /leaderboard/citizens` and `GET /passport/leaderboard`; `GET /leaderboard/foxers` keeps working. Only the citizen route in `leaderboard.service.ts`.
    - [x] **D8** (Thu 12): Foxer Score Trust from verified identity only. D6 to D8 merged in api #308 (eyyannnn).
  - RR-3 api#300, Ian:
    - [x] **I1** (Fri 13): specialties checked against the `Category` catalog (Provider groups); at least one in the Provider application.
    - [x] **I2** (Mon 16): add and remove specialties in profile settings; not the last one, not one with upcoming bookings.
    - [x] **I3** (Mon 16): specialty filter in search; each specialty searchable on its own. I1 to I3 merged in api #315 (eyyannnn).
  - RR-2 api#299, rmValdez:
    - [x] **A1** (Mon 16): Top rated by Bayesian Paws; ties on completed bookings; minimum completed bookings from settings (default 3). In [api PR #312](https://github.com/FORHU/fox-passport-republic-api/pull/312); the prior and minimum are env settings until RR-8.
    - [x] **A2** (Mon 16): `paws`, `reviewCount`, `completedBookings`, `foxerSince`, `isVerified` on leaderboard rows and Foxer profiles, "New" under 5 reviews; `rankTitle` removed from the Foxer rows (`starRating` kept for current clients). In api PR #312.
    - [x] **A3** (Tue 17): specialty filter on `GET /leaderboard/foxers`. In [api PR #323](https://github.com/FORHU/fox-passport-republic-api/pull/323).

- [x] **Phase 3: Frontend Client & UI Components**
  - RR-4 app#279, rmValdez:
    - [x] **J1** (Tue 17): remove XP bars, level chips, `RankBadge`, rank-up and the citizen leaderboard tab. Citizen leaderboard tab removed in [app PR #283](https://github.com/FORHU/fox-passport-republic-app/pull/283); XP, levels and ranks on the passport and profiles in [app PR #287](https://github.com/FORHU/fox-passport-republic-app/pull/287) (the Progress tab becomes Badges).
    - [x] **J2** (Tue 17): Coins → **Tokens** in every string; wallet and store without a level lock. Wallet and store merged first, in [app PR #282](https://github.com/FORHU/fox-passport-republic-app/pull/282) (merges before api #307); the remaining Coins wording and the wallet history mapping are in app PR #283.
    - [x] **J3** (Thu 19): Paws and the Foxer card (Foxer since, Paws with review count, bookings, Verified); specialties in apply form, profile and search (after A2 and RR-3). All merged to `staging` 2026-11-11; app#279 closed 2026-11-12. Apply-form specialties from the catalog in [app PR #289](https://github.com/FORHU/fox-passport-republic-app/pull/289) (+ api #326); Paws, Verified, Foxer since and the specialty filter on the leaderboard in [app PR #290](https://github.com/FORHU/fox-passport-republic-app/pull/290); profile settings and search in [app PR #291](https://github.com/FORHU/fox-passport-republic-app/pull/291).
  - RR-5 mobile#373, Ian:
    - [x] **E1** (Tue 17): remove XP, level, rank and the citizen board; Coins → Tokens (after D0 and I1) Merged in mobile #395 (eyyannnn); the specialty apply form in #397..
    - [x] **E2** (Wed 18): Paws, the Foxer card and specialties (after A2 and RR-3). Completed and mobile#373 closed.

- [x] **Phase 4: Automated Verification & Quality Gates**
  - [x] **D9** (both, Fri 13), and the same for every later PR. API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`, each reported as passed, failed, pre-existing or blocked. Web and mobile: their own checks.
  - [x] `pnpm test` runs against a real `_test` database; without one, about 30 database specs fail (see the RR-1 task record for the throwaway Postgres 16 used on 2026-11-11).
  - [x] `/code-reviewer` on each branch before its PR.

- [x] **Phase 5: Staging Review & Delivery Gate**
  - [x] Commit as the human author (no AI trailer), push the task branch, open the PR to `staging`.
  - [x] `gh pr checks <num>` green; the repository owner approves the merge.
  - [x] Order: the web store fix (app PR #282) before api PR #307 (the store reads `levelQualified`/`minLevel`/`wallet.level`); rmValdez's RR-1 PR before Ian's; RR-2 before J3 and E2.
  - [x] `staging` → `main` only when the team decides to deliver.

---

## 3. Acceptance Criteria

- [x] AC-1: no action grants XP and no response exposes XP, level or rank; existing XP data is untouched (api#298).
- [x] AC-2: the citizen leaderboard is gone; the Foxer leaderboard ranks by Paws and filters by specialty (api#298, api#299).
- [x] AC-3: rewards redeem without a level check; an unused expired voucher returns its Tokens once (api#298).
- [x] AC-4: every Provider has at least one catalog specialty (api#300).
- [x] AC-5: web and mobile show Tokens, Paws and the Foxer card, with no XP, level or rank (app#279, mobile#373).
- [x] AC-6: every PR passes its quality gates and CI before merging to `staging`.

---

## 4. Open Questions (owner)

- Do the introduction, profile and social rewards still pay Tokens? (spec section 12)
- Does onboarding keep its design with the XP wording removed? (spec section 12)
- What happens to perks unlocked by level, now that levels are gone?
