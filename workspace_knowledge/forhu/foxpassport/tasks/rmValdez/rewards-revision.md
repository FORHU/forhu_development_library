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
- **Next steps:**
  1. Send the approval summary to the product owner. Use the version with the corrected daily-login cap line.
  2. Once approved: set the spec to `approved` and rewrite `xp-and-coins.md` to match. Then mark the revision `deprecated` and add a `library_updates/` entry.
  3. Draft the 8 issues in spec section 10 (6 api, 1 web, 1 mobile) and show them to rmValdez before creating them on board #29.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace` (synced to `staging` by the workflow, no PR); no code branches yet
- **Issues:** none yet (drafts in spec section 10)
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
