---
title: Paws leaderboard seeder and Top rated order fix
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Paws leaderboard seeder and Top rated order fix

Saved in `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/eyyannnn/paws-leaderboard-seeder-and-order.md`.

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **Update 2026-11-16 (board):** api#340 and api#343 are merged into `staging`, so the notes below saying 'not merged' are out of date. Issues #339 and #342 moved to To QA on the board and closed.
- **State:** both pieces built and in review. Not merged.
  - Seeder: [api#340](https://github.com/FORHU/fox-passport-republic-api/pull/340) (`Closes #339`), CI `Lint, Build & Test` passed.
  - Order fix: [api#343](https://github.com/FORHU/fox-passport-republic-api/pull/343) (`Closes #342`), CI `Lint, Build & Test` passed.
- **Issues:** [api#339](https://github.com/FORHU/fox-passport-republic-api/issues/339) (seeder) and [api#342](https://github.com/FORHU/fox-passport-republic-api/issues/342) (bug), both board In progress, Size S.
- **Branches:** api `chore/seed-paws-leaderboard` and `fix/leaderboard-new-foxers-last`, each from `origin/staging`, pushed. Library: `docs/eyyannnn-foxpassport-workspace`.
- **PR mode:** auto (PR to `staging`, never merged by me).
- **Built:**
  - `pnpm seed:paws` (`prisma/seeder/paws-leaderboard.seeder.ts`): ten Foxers (four Venues, three Events, three Providers) in Manila, Cebu City and Davao City, each with a listing and completed bookings that carry a review (131 in all), Paws from 4.3 to 4.9, one Venue with four reviews ("New"), newer accounts for Rising, Provider specialties. Local database only (refuses otherwise), additive, rows prefixed `paws-` and `paws.*@example.com` accounts, password `Password123!`; re-running resets only its own rows.
  - Order fix: a Foxer with fewer than five reviews (Paws null, "New") ranked above Foxers with Paws on Top rated, because the Bayesian score is computed for everyone. `leaderboard.service.ts` now sorts Foxers with Paws first, then by the score and completed bookings, then the New ones; a regression test failed before and passes after. The profile's "#N place" reads the same board.
- **Checks:** seeder run twice on the 5433 developer database at the owner's request (10 Foxers, 131 bookings each time, no duplicates) and the board read back for the three roles; order fix: related specs 23 pass, `tsc`, lint, `validate`, `validate:rbac` pass. Full suite and `build` not run locally. The board is cached for five minutes.
- **Not decided:** top rated is ordered by the Bayesian score, not the raw average shown (4.9 from 21 reviews beats 5.0 from five, per the spec); a strict "highest shown Paws first" would be a different rule for the owner.
- **Next steps:** review and merge #340 and #343.
- **Last verified:** 2026-11-12.
