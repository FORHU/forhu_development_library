---
title: FoxPassport decision and action register (owner)
status: active
created_by: rmValdez
updated_by: []
updated: 2026-12-14
---

# Decision and action register

Everything that waits on the owner (rmValdez) or on someone outside the agents. Agents don't act on these until the owner answers here or in chat; the answer is then recorded on the row with its date. Flow status lives in the [release tracker](release-tracker.md).

## Actions

| # | Action | Unblocks | Who | Status |
|---|---|---|---|---|
| A1 | Review and merge Claude Code's PRs: [api#757](https://github.com/FORHU/fox-passport-republic-api/pull/757) (#744 audit), [api#763](https://github.com/FORHU/fox-passport-republic-api/pull/763) (#747 seed), [api#765](https://github.com/FORHU/fox-passport-republic-api/pull/765) (#748 message), [api#764](https://github.com/FORHU/fox-passport-republic-api/pull/764) (#749 queue cache), [api#762](https://github.com/FORHU/fox-passport-republic-api/pull/762) (#759 favourite race) | Tracker F3, F12, F13, F14, seed tool | Owner | PRs open, not merged |
| A2 | Coordinate the private document bucket | api#737 (release blocker), tracker F2, audit sign-off, api#679 | Owner with Clyde | Open |
| A3 | Roll out the internal build in Play Console | mobile#518, [play-internal-release](repositories/fox-passport-republic-mobile/tasks/rmValdez/play-internal-release.md) | Owner | Open |
| A4 | Test Facebook sign-in with a real account; supply the login app's native client token | mobile#44, [google-facebook-login](tasks/rmValdez/google-facebook-login.md) | Owner | Open |
| A5 | Release `staging` to `main` when ready | Tracker F1, F3 and every later Merged row reaching dev | Owner | Open |

## Decisions

| # | Decision needed | Context | Status |
|---|---|---|---|
| D1 | Approve or reject the booking migration | [ADR 0015](https://github.com/FORHU/fox-passport-republic-api/blob/staging/docs/adr/0015-booking-methods-and-lifecycle-decisions.md), [booking-architecture](tasks/rmValdez/booking-architecture.md) | Open |
| D2 | Which Provider fields are public | api#680 (SEC-04), [independent-engineering-audit](tasks/rmValdez/independent-engineering-audit.md) | Open |
| D3 | Anonymisation rules for deleted accounts | api#684 (DB-03), DEC-005 | Open |
| D4 | Which "Truffle" product the UI/UX research means | [ui-ux-research-initiative](tasks/rmValdez/ui-ux-research-initiative.md) | Open |
| D5 | Go-ahead to design the supplier-replacement flow | DEC-006, api#725 | Open (decided in principle, building not authorized) |
| D6 | Require a reason when rejecting a listing or role application (packages already require one) | Rule only in a draft requirement; [coverage matrix §6, task 3](audits/system-audit-2026-12-12/coverage-matrix.md) | Open |
| D7 | Let admins add new service and gear listing categories (today fixed in code) | Raised 2026-12-14; not needed for v1 | Open, recommended later |
| D8 | Restart the Partners app | Paused 2026-12-10, [partners-app-epic](repositories/fox-passport-republic-partners-app/tasks/rmValdez/partners-app-epic.md) | Open |

## Answered

_None yet._
