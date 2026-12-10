---
title: Rewards revision approved — Tokens and Paws replace XP; start Stage 1
status: active
updated: 2026-11-11
created_by: rmValdez
updated_by: [Luwijiiiiiiii]
applied_by: [rmValdez, Luwijiiiiiiii, eyyannnn, As3l, Justieean]
---

# Rewards revision approved — Tokens and Paws replace XP; start Stage 1

Saved as `library_updates/2026-11-11-rewards-revision-approved.md`.

## What changed

The product owner approved the rewards revision. The canonical spec [`xp-and-coins.md`](../workspace_knowledge/forhu/foxpassport/requirements/xp-and-coins.md) has been rewritten to match, and the draft [`rewards-revision-2026-11.md`](../workspace_knowledge/forhu/foxpassport/requirements/rewards-revision-2026-11.md) is now `deprecated`. The 2026-11-05 XP and Coins design is replaced:

- XP, levels, the 9 ranks, rank badges and the citizen leaderboard are removed from the product. The XP data stays in the database, hidden.
- Coins are shown to people as **Tokens** (the data stays `coins`). Tokens never expire, only the system creates them, and a voucher that expires unused returns its Tokens.
- **Paws** (the star rating) rank the Foxer leaderboard, the only leaderboard left.
- Milestones are cumulative (1/5/10/25/50), Big Spender runs from ₱20,000 to ₱1,000,000, and challenges run by day, week and month.
- Foxers earn Tokens only as citizens. Providers have at least one specialty and take one booking at a time.
- Every amount and limit is set by an admin.

## Steps for each developer

1. Run `/resume` or `/sync-library` to pull the spec from `staging`.
2. Read [`xp-and-coins.md`](../workspace_knowledge/forhu/foxpassport/requirements/xp-and-coins.md), at least the decision brief and the sections for your repository.
3. Only rmValdez and Ian (eyyannnn) work on the revision. Issues are on [board #29](https://github.com/orgs/FORHU/projects/29); the deliverables and dates are in [deliverables/2026-11-11-rewards-revision/deliverables.md](../workspace_knowledge/forhu/foxpassport/deliverables/2026-11-11-rewards-revision/deliverables.md):
   - **rmValdez:** RR-1 [api#298](https://github.com/FORHU/fox-passport-republic-api/issues/298) (grants, rewards, catalog), RR-2 [api#299](https://github.com/FORHU/fox-passport-republic-api/issues/299) (Paws), RR-4 [app#279](https://github.com/FORHU/fox-passport-republic-app/issues/279) (web); Stage 2 and 3: RR-6 [api#301](https://github.com/FORHU/fox-passport-republic-api/issues/301), RR-7 [api#302](https://github.com/FORHU/fox-passport-republic-api/issues/302), RR-8 [api#303](https://github.com/FORHU/fox-passport-republic-api/issues/303)
   - **Ian (eyyannnn):** RR-1 [api#298](https://github.com/FORHU/fox-passport-republic-api/issues/298) (passport, feed and leaderboard reads, Foxer Score Trust), RR-3 [api#300](https://github.com/FORHU/fox-passport-republic-api/issues/300) (specialties), RR-5 [mobile#373](https://github.com/FORHU/fox-passport-republic-mobile/issues/373) (mobile)
   - **Everyone else:** no rewards work. Know that XP, levels and ranks are going away, so don't build on them.
4. Dependencies: RR-1 and RR-3 start now. Mobile removal of XP, levels and ranks follows the RR-1 contract note on api#298 and RR-3's catalog check. The Paws and specialty screens wait on RR-2 and RR-3. Stage 2 (RR-6, RR-7) follows Stage 1; RR-8 is Stage 3.
5. Start each issue with `/start-task` on a branch from `origin/staging`, and move it to `In progress` on the board.
6. Add your login to `applied_by` at the top of this file.

## Done when

You've read the spec, know your issues and their dependencies, and your login is in `applied_by`.
