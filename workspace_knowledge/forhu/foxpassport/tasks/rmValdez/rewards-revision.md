---
title: Rewards revision (Tokens, Paws, milestones, Provider specialties, no XP)
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Rewards revision (Tokens, Paws, milestones, Provider specialties, no XP)

## Status and resume point

- **State:** blocked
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
- **Next steps (2026-11-11, Wednesday):**
  1. Send the approval summary to the product owner. Use the version with the corrected daily-login cap line.
  2. Tell Averie (RR-2), Ian (RR-3, then RR-5) and Jahz (RR-4) to start. The issues are created and assigned (see Issues). RR-1 waits for the owner's approval.
  3. Once approved: set the spec to `approved` and rewrite `xp-and-coins.md` to match. Then mark the revision `deprecated` and add a `library_updates/` entry.
  4. On Friday (2026-11-13), add a "Rewards revision" section to the FP-9 report (api #293). It covers the approval, Stage 1 progress, and the Stage 2 and 3 plan.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (synced to `staging` by the workflow, no PR); no code branches yet
- **Issues:** all on board #29, `To-Do`, label `enhancement` (created 2026-11-10):
  - RR-1 `fox-passport-republic-api#298` (https://github.com/FORHU/fox-passport-republic-api/issues/298), rmValdez, L. Starts after approval.
  - RR-2 `fox-passport-republic-api#299` (https://github.com/FORHU/fox-passport-republic-api/issues/299), averie-gaspar, M. Paws.
  - RR-3 `fox-passport-republic-api#300` (https://github.com/FORHU/fox-passport-republic-api/issues/300), eyyannnn, M. Specialties.
  - RR-4 `fox-passport-republic-app#279` (https://github.com/FORHU/fox-passport-republic-app/issues/279), As3l, L. Web Stage 1.
  - RR-5 `fox-passport-republic-mobile#373` (https://github.com/FORHU/fox-passport-republic-mobile/issues/373), eyyannnn, L. Mobile Stage 1.
  - RR-6 `fox-passport-republic-api#301` (https://github.com/FORHU/fox-passport-republic-api/issues/301), rmValdez, XL. Stage 2.
  - RR-7 `fox-passport-republic-api#302` (https://github.com/FORHU/fox-passport-republic-api/issues/302), averie-gaspar, L. Stage 2.
  - RR-8 `fox-passport-republic-api#303` (https://github.com/FORHU/fox-passport-republic-api/issues/303), averie-gaspar, L. Stage 3.
- **Blockers and open questions:** waiting on the product owner's approval. Default amounts are placeholders that admins can change.
- **Last verified:** 2026-11-10

`done` means the acceptance criteria are met and the required verification was performed.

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
