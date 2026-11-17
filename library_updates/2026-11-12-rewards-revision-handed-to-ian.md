---
title: Rewards revision handed to Ian — RR-6, RR-7 and RR-8 are now his
status: active
updated: 2026-11-12
created_by: rmValdez
updated_by: []
<<<<<<< HEAD
applied_by: [rmValdez, eyyannnn]
=======
applied_by: [rmValdez, As3l]
>>>>>>> origin/staging
---

# Rewards revision handed to Ian — RR-6, RR-7 and RR-8 are now his

Saved as `library_updates/2026-11-12-rewards-revision-handed-to-ian.md`.

## What changed

rmValdez decided on 2026-11-12 that **Ian (eyyannnn) owns all remaining rewards-revision work**. This replaces the split in [2026-11-11-rewards-revision-approved](2026-11-11-rewards-revision-approved.md), step 3.

- **Stage 1 is done except mobile E2.** RR-1 [api#298](https://github.com/FORHU/fox-passport-republic-api/issues/298), RR-2 [api#299](https://github.com/FORHU/fox-passport-republic-api/issues/299), RR-3 [api#300](https://github.com/FORHU/fox-passport-republic-api/issues/300) and RR-4 [app#279](https://github.com/FORHU/fox-passport-republic-app/issues/279) are closed. RR-5 [mobile#373](https://github.com/FORHU/fox-passport-republic-mobile/issues/373) E2 (mobile #400 to #403) is open.
- **Reassigned to eyyannnn on GitHub:**
  - RR-6 [api#301](https://github.com/FORHU/fox-passport-republic-api/issues/301): milestones and challenges in the database, Big Spender. Set back to `To-Do`.
  - RR-7 [api#302](https://github.com/FORHU/fox-passport-republic-api/issues/302): First Booking and Verified badges, daily login, referrals.
  - RR-8 [api#303](https://github.com/FORHU/fox-passport-republic-api/issues/303): admin settings endpoints and audit log.
- **RR-6 has a head start.** rmValdez read the code and wrote down what it found and a suggested design: [comment on api#301](https://github.com/FORHU/fox-passport-republic-api/issues/301#issuecomment-6812527422) and the task record [rr-6-milestones-challenges](../workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-api/tasks/rmValdez/rr-6-milestones-challenges.md) (`owner: eyyannnn`). No RR-6 code was written. Two findings matter before any Stage 2 code:
  - Achievements are paid **when someone reads them** (`GET /achievements/me` and the public `GET /achievements/user/:userId`), outside `RewardService.grant`.
  - `RewardRepo.releasePendingGrants` releases **every** held grant on any paid attendance, so Pending milestone or challenge Tokens would be released by the wrong booking.
- **Unchanged:** the spec [`xp-and-coins.md`](../workspace_knowledge/forhu/foxpassport/requirements/xp-and-coins.md) and the plan in [deliverables.md](../workspace_knowledge/forhu/foxpassport/deliverables/2026-11-11-rewards-revision/deliverables.md) (owners updated). The umbrella task [rewards-revision](../workspace_knowledge/forhu/foxpassport/tasks/rmValdez/rewards-revision.md) now has `owner: eyyannnn`. rmValdez keeps the FP-9 weekly report (api#293).

## Steps for each developer

1. **Ian (eyyannnn):**
   1. Run `/resume` to pull these changes from `staging`.
   2. Read the api#301 comment and the RR-6 task record.
   3. Settle RR-6's four open questions, with the owner where needed: the fee budget, which bookings count, the old social and Foxer achievements, and badges per tier.
   4. Finish RR-5 E2, then start RR-6 with `/start-task` on a branch from `origin/staging`. RR-7 follows, and RR-8 is Stage 3.
   5. If you want the task records in your own folder, create yours in `tasks/eyyannnn/` and mark rmValdez's `deprecated` (agents don't write in a teammate's folder, so rmValdez's copies stay where they are).
2. **Everyone else:** no rewards work. Ask Ian, not rmValdez, about Stage 2 and 3.
3. Add your login to `applied_by` at the top of this file.

## Done when

Ian has read the handoff, knows RR-6 to RR-8 are his, and his login is in `applied_by`. Everyone else knows who to ask, and has added their login.
