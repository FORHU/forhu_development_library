---
title: Rewards revision (Tokens, Paws, milestones, Provider specialties, no XP)
status: active
updated: 2026-11-12
created_by: rmValdez
updated_by: [rmValdez]
owner: eyyannnn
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
  - **Handed over to eyyannnn (Ian), 2026-11-12:** rmValdez decided that all remaining rewards-revision work is Ian's. api#301 (RR-6), #302 (RR-7) and #303 (RR-8) reassigned to eyyannnn; RR-5 was already his. RR-6 findings and a suggested design are on [api#301](https://github.com/FORHU/fox-passport-republic-api/issues/301#issuecomment-6812527422) and in [rr-6-milestones-challenges](../../repositories/fox-passport-republic-api/tasks/rmValdez/rr-6-milestones-challenges.md). Library update [2026-11-12-rewards-revision-handed-to-ian](../../../../../library_updates/2026-11-12-rewards-revision-handed-to-ian.md) asks Ian to acknowledge. rmValdez keeps the FP-9 report. (rmValdez, 2026-11-12)
  - Stage 1 status (checked 2026-11-12): RR-1 (api#298), RR-2 (api#299), RR-3 (api#300) closed; RR-4 (app#279) closed 2026-11-12 after app #290 and #291 merged. Only RR-5 (mobile#373, Ian) is open: E1 merged, E2 (Paws, Foxer card, specialties) in progress. (rmValdez, 2026-11-12)
- **Next steps:**
  1. FP-9 weekly report (api #293) drafted 2026-11-12 in [report_summary/rmValdez/2026-11-13.md](../../report_summary/rmValdez/2026-11-13.md) (`status: draft`), with the rewards revision section. On Friday: add Friday's progress, set `status: active`, submit to the owner, close api #293.
  2. Ian: finish RR-5 E2 (mobile #400 to #403), then Stage 2 (RR-6 api#301, RR-7 api#302) and Stage 3 (RR-8 api#303).
  3. Ian (with the owner): the open questions: the section 12 questions in `xp-and-coins.md`, what happens to level-based perks, and RR-6's four questions on api#301.
  4. Before the next `staging` → `main` release: check the Stage 1 web on a browser, and with Ian on a phone.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (handover in PR [#150](https://github.com/FORHU/forhu_development_library/pull/150), merged to `staging` 2026-11-12; earlier PRs [#134](https://github.com/FORHU/forhu_development_library/pull/134) and [#135](https://github.com/FORHU/forhu_development_library/pull/135) merged to `staging` 2026-11-11); `fox-passport-republic-api`: `feat/rr-1-tokens-only-grants` (RR-1, task record [rr-1-tokens-only-grants](../../repositories/fox-passport-republic-api/tasks/rmValdez/rr-1-tokens-only-grants.md))
- **Issues:** all on board #29, `To-Do`, label `enhancement` (created 2026-11-10):
  - RR-1 `fox-passport-republic-api#298` (https://github.com/FORHU/fox-passport-republic-api/issues/298), rmValdez and eyyannnn, L, `In progress`. D0 contract note posted 2026-11-11.
  - RR-2 `fox-passport-republic-api#299` (https://github.com/FORHU/fox-passport-republic-api/issues/299), rmValdez (was averie-gaspar; reassigned on GitHub 2026-11-11), M. Paws.
  - RR-3 `fox-passport-republic-api#300` (https://github.com/FORHU/fox-passport-republic-api/issues/300), eyyannnn, M. Specialties.
  - RR-4 `fox-passport-republic-app#279` (https://github.com/FORHU/fox-passport-republic-app/issues/279), rmValdez (was As3l; reassigned on GitHub 2026-11-11), L. Web Stage 1.
  - RR-5 `fox-passport-republic-mobile#373` (https://github.com/FORHU/fox-passport-republic-mobile/issues/373), eyyannnn, L. Mobile Stage 1.
  - RR-6 `fox-passport-republic-api#301` (https://github.com/FORHU/fox-passport-republic-api/issues/301), eyyannnn (from rmValdez 2026-11-12), XL. Stage 2.
  - RR-7 `fox-passport-republic-api#302` (https://github.com/FORHU/fox-passport-republic-api/issues/302), eyyannnn (was averie-gaspar, then rmValdez; reassigned 2026-11-12), L. Stage 2.
  - RR-8 `fox-passport-republic-api#303` (https://github.com/FORHU/fox-passport-republic-api/issues/303), eyyannnn (was averie-gaspar, then rmValdez; reassigned 2026-11-12), L. Stage 3.
- **Blockers and open questions:** none blocking. Default amounts are placeholders that admins can change. The two section 12 questions are open.
- **Last verified:** 2026-11-11

`done` means the acceptance criteria are met and the required verification was performed.

## Deliverables

Moved on 2026-11-11 to [deliverables/2026-11-11-rewards-revision/deliverables.md](../../deliverables/2026-11-11-rewards-revision/deliverables.md) (owners, dates, progress), with the technical design in [architecture.md](../../deliverables/2026-11-11-rewards-revision/architecture.md).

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

Historical: this section and the plan above it were written on 2026-11-10, with Averie and Jahz on the team. The current owners are in **Issues** above and in the [deliverables](../../deliverables/2026-11-11-rewards-revision/deliverables.md).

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
