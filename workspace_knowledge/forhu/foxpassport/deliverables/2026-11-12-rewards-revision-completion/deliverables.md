---
title: Rewards Revision Completion Week Deliverables & Execution Plan
status: active
updated: 2026-11-12
created_by: eyyannnn
updated_by: [eyyannnn]
---

# Rewards Revision Completion Week: Deliverables & Implementation Plan

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/2026-11-12-rewards-revision-completion/deliverables.md`.
The plan for **Mon 16 to Fri 20 November 2026**: finish every open piece of the rewards revision and prove it works. It does not redo the design. Rules: [xp-and-coins.md](../../requirements/xp-and-coins.md). Full revision plan and history: [2026-11-11-rewards-revision/deliverables.md](../2026-11-11-rewards-revision/deliverables.md). Design: [architecture.md](architecture.md). Plain-language guide: [diagrams.md](diagrams.md). Owner of everything below: eyyannnn (Ian), unless stated.

## Where we start (checked 2026-11-12)

- Merged: api RR-1, RR-2, RR-3 main PRs; app RR-4 (app#279 closed); mobile E1 (#395), the Provider apply fix (#397), mobile #400 to #403 (Paws, specialties) and #407 (empty states).
- The specialties catalog endpoint is on `staging` (api#326, rmValdez). api#324 was a duplicate and was closed on 2026-11-12, so mobile #402 and #403 work against `staging`.
- mobile#373 (RR-5) is open: leaderboard specialty filter, Foxer card extras, and stars still shown in two places are not built.
- api#301 (RR-6), #302 (RR-7), #303 (RR-8) are open, no code yet.
- Open product questions block RR-6 amounts (see Risks).

## 1. Deliverables Breakdown

1. **Stage 1 closed:** mobile#373 finished and closed, no XP, level, rank or stars left on any mobile screen.
2. **Stage 2 working:** milestones, challenges, Big Spender, First Booking and Verified badges, daily login and referrals served by the API and shown on mobile (RR-6, RR-7).
3. **Stage 3 working:** admin settings endpoints and audit log for rewards (RR-8). Admin screens on web are rmValdez's call.
4. **Proof it works:** one end-to-end run on a phone against `staging`, a written result for each acceptance item, and zero open RR issues.

## 2. Step-by-Step Implementation Process

- [ ] **Phase 1: Unblock and close Stage 1 (Mon 16)**
  - [x] **C1** Specialties catalog on `staging` (api#326); api#324 closed as superseded. Check once on a phone that the apply form lists it.
  - [ ] **C2** Ask rmValdez what the public Foxer profile now sends (`specialties`, `completedBookings`, `foxerSince`; A2 added most). Build the mobile Foxer card extras from what exists.
  - [ ] **C3** Mobile: wire the leaderboard specialty filter to api#323; remove stars from the reviews section and the owner-only Foxer score card.
  - [ ] **C4** Close mobile#373 once C1 to C3 are merged to `staging`.
- [ ] **Phase 2: Stage 2 API (Mon 16 to Wed 18)**
  - [ ] **R6** api#301: `Milestone` and `Challenge` tables, steps 1/5/10/25/50, Big Spender, a claim endpoint that grants Tokens through `RewardService.grant` only (never a direct balance edit).
  - [ ] **R7** api#302: First Booking and Verified badges, daily login, referrals; each pays once and respects the 40% fee budget.
  - [ ] Each PR: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test` (real `_test` database), `pnpm build`, each reported as passed, failed, pre-existing or blocked.
- [ ] **Phase 3: Stage 2 mobile (Wed 18 to Thu 19)**
  - [ ] **M1** Milestones and Challenges screens with Claim, reading R6 (after R6 merges; design blueprint https://claude.ai/artifact/QxymgADs2Tq6eB9noKkRgd).
  - [ ] **M2** Badges for First Booking and Verified on the Passport; daily login and referral entry points (after R7).
  - [ ] **M3** Every new string in `app_en.arb`, theme tokens only, no feature imports another feature.
- [ ] **Phase 4: Stage 3 (Thu 19)**
  - [ ] **R8** api#303: admin endpoints to read and change reward amounts, steps and the Paws prior and minimum, each change written to an audit log. Replaces the env settings from api PR #312.
- [ ] **Phase 5: Verification (Thu 19 to Fri 20)**
  - [ ] **V1** `flutter analyze`, `dart format` and the full `flutter test` clean on mobile `staging`; the full API checks on `staging`.
  - [ ] **V2** Phone run against `staging` with a throwaway account: finish onboarding, book, earn a milestone, claim Tokens, redeem a voucher, check the history. Record each step as pass or fail.
  - [ ] **V3** Negative checks: claim twice (the second pays nothing), redeem with too few Tokens, an expired voucher returns Tokens once, no XP, level or rank anywhere.
  - [ ] **V4** Fix what V2 and V3 find; `/code-reviewer` on each branch before its PR.
- [ ] **Phase 6: Delivery gate (Fri 20)**
  - [ ] Every PR to `staging` with `Closes #<issue>`, checks green, owner approval. I never merge them.
  - [ ] Close api#301 to #303 and mobile#373; tick the [revision deliverables](../2026-11-11-rewards-revision/deliverables.md); write the report in `report_summary/eyyannnn/`.
  - [ ] `staging` to `main` only if the team decides.

## 2b. Day-by-Day Detail

Branches are created with `/start-task` from `staging`, one issue each, PR to `staging` with `Closes #<issue>`. Each PR lists its checks as passed, failed, skipped or blocked.

| Day | Work | Repo and branch | Done when |
|---|---|---|---|
| **Mon 16** | **C2, C3:** Foxer card extras from what the profile endpoint sends; leaderboard specialty chip wired to the `specialty` filter (api#323); remove stars from the reviews section and the owner-only Foxer score card. Then close mobile#373. | mobile `feat/rr-5-foxer-card-finish` (issue mobile#373) | Foxer card shows Foxer since, bookings, specialties; leaderboard filters by specialty; no star icon anywhere; format, analyze, full suite pass |
| Mon 16 | Product answers: ask the owner the three open questions (introduction, profile and social rewards; level-unlocked perks; amounts). Record answers in `requirements/xp-and-coins.md` section 12. | library | answers written, or `[AMOUNT]` placeholders agreed |
| Mon 16 | **R6 start:** `/start-task` for api#301; schema for `Milestone`, `Challenge`, progress and claim state (Prisma migration). | api `feat/rr-6-milestones-challenges` | migration applies on a clean and an existing database |
| **Tue 17** | **R6:** step logic 1/5/10/25/50, Big Spender, `GET` milestones and challenges for the citizen, `POST` claim in one transaction through `RewardService.grant`. Tests: claim once, claim twice (409, no Tokens), step not reached. | api (same) | integration tests pass against a real `_test` database; `pnpm validate`, `validate:rbac`, `lint`, `test`, `build` reported |
| Tue 17 | PR for R6 to `staging`; ask for review the same morning. | api | PR open, CI green |
| **Wed 18** | **R7:** First Booking and Verified badges, daily login (once per day key), referrals (once per referred user); budget check against the 40% booking-fee rule; start `/start-task` for api#302. | api `feat/rr-7-badges-login-referrals` | each rule pays once in tests; PR open |
| Wed 18 | **M1 start:** Milestones and Challenges screens against R6 (models, repository, providers, pages, Claim button, strings). | mobile `feat/rr-6-milestones-screens` (new issue, linked to #373's successor) | screens render loading, empty, error and data states |
| **Thu 19** | **M1, M2:** finish screens; badges on the Passport; daily login and referral entry points from R7. | mobile | widget tests for each state and for claim success and failure |
| Thu 19 | **R8:** admin settings table, read and change endpoints, audit log row per change, defaults equal to the env values from api PR #312; admin role only. | api `feat/rr-8-admin-reward-settings` | change is applied on the next grant and appears in the audit log; `validate:rbac` passes |
| **Fri 20** | **V1 to V3:** full checks on `staging`; phone run with a throwaway account (onboarding, book, earn, claim, redeem, history); negative checks. Write each result as pass or fail. | mobile `staging` build, api `staging` | results file in the task record; each failure has an issue |
| Fri 20 | **V4, delivery:** fix, `/code-reviewer`, PRs, close issues, report. | all | AC-1 to AC-7 below |

**Cut order if behind (decide by Wed 18):** RR-8 first (env settings stay), then referrals, then daily login. Never cut the claim-once test or the phone run.

## 3. Acceptance Criteria

- [ ] AC-1: Provider apply form, profile and search show the catalog on `staging` (checked on a phone).
- [ ] AC-2: no mobile screen shows XP, level, rank or stars; Foxers show Paws only.
- [ ] AC-3: a citizen can see milestones and challenges, claim once, and see the Tokens in the wallet history.
- [ ] AC-4: First Booking, Verified, daily login and referral each pay once and are visible.
- [ ] AC-5: an admin change to an amount takes effect and appears in the audit log.
- [ ] AC-6: V2 and V3 results are written down and pass, or each failure has an issue.
- [ ] AC-7: all RR issues closed; all PR checks green.

## 4. Risks

- **Scope:** Stage 2 and Stage 3 in one week is tight for one developer. If R6 slips past Wed 18, cut in this order: R8 first (keep the env settings), then referrals from R7. Say so by Wed, not Fri.
- **Open questions (spec section 12) block R6 and R7 amounts:** do the introduction, profile and social rewards still pay Tokens; what happens to perks once unlocked by level; token amounts and spending steps are still `[AMOUNT]` placeholders. Get the product owner's answers on Mon 16, or R6 reads placeholder amounts from settings.
- **Review capacity:** stacked PRs wait on the owner, and earlier ones sat open. Ask for reviews at the start of each day.
- **Verification gap:** nothing in RR-5 has been seen on a device yet. V2 is the first real check; expect fixes.
- **Login crash:** the debug-mode assertion on Login from onboarding (seen 2026-11-12) is not traced. If it reproduces on the phone run, it blocks V2.
