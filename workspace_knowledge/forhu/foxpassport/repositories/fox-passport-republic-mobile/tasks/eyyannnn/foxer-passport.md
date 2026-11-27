---
title: Foxer Passport inside each Foxer space, and the app's level-curve copy
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Foxer Passport inside each Foxer space, and the app's level-curve copy

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** merged into `staging` (2026-11-06). Left: look at it on a phone.
- **Issues and pull requests:**
  - mobile [#339](https://github.com/FORHU/fox-passport-republic-mobile/issues/339) Foxer Passport: pull request [#340](https://github.com/FORHU/fox-passport-republic-mobile/pull/340), merged; issue closed (merged to staging).
  - mobile [#341](https://github.com/FORHU/fox-passport-republic-mobile/issues/341) Mirror the new level curve: pull request [#342](https://github.com/FORHU/fox-passport-republic-mobile/pull/342), merged; issue closed (merged to staging).
- **Done so far (eyyannnn, 2026-11-06):**
  - A Passport row first in the More tab of the Venue, Event, Organizer and Provider (gear, services) spaces, opening a Foxer Passport for that role: rank and level (the shared `RoleProgress`), an XP bar with XP to the next level, the Wallet row, perks and badges, with loading, empty and error states. No API change; it reads `/passport/me`. Stamps left out on purpose (citizen-only).
  - The app's own copy of the level curve (`PassportSummary.xpRequiredForLevel`) changed to the new curve, with tests that pin the spec table.
- **Next steps:**
  1. Try the Passport row from each space on a phone, with a Foxer who holds more than one role.
  2. Longer term: read the level from the server instead of computing it in the app (the spec says it is the server's); that would remove the duplicated curve.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; mobile: `feat/foxer-passport` and `feat/level-curve-mirror` (both merged, clean).
- **Blockers and open questions:**
  - Perk keys are shown as words ("venue_authority" becomes "Venue authority"); `/passport/me` has one perk list for the account, not per role, so a Foxer also sees citizen perks. Say if perks should be filtered per role (the API would have to say which role a perk came from).
  - The rank shows as text; the badge artwork waits on #327 and on checking that the app can render SVG.
- **Last verified:** 2026-11-06 (mobile 1347 and 1333 tests passed on the two branches; not run on a device).

## Objective

Let Foxers see their Passport: level, rank, progress, Wallet, perks and badges for each role, from that role's space. Keep the app's level maths in step with the API's new curve.

## Affected repositories

- `fox-passport-republic-mobile`: the page, repository method, route, More rows, strings, tests, and the curve copy.

## Requirements

- **In scope:** the Foxer Passport page and entry points; the curve copy.
- **Out of scope:** stamps; the web app; rank badge artwork (#327); reading the level from the server.

## Acceptance criteria

- Every Foxer space's More tab opens a Passport for that space's role.
- A new Foxer sees a sensible empty state; a failed load shows a retry.
- The app's curve matches the spec table.
- Format, analyze, the isolation check and the full test run pass.

## Testing requirements

Model, repository, page and More-row tests; the curve table; the full suite.
