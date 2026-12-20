---
title: One price from quote to payment, plan and tests
status: active
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-21
---

# One price from quote to payment, plan and tests

Design and decisions: [architecture.md](architecture.md).

| PR (to `staging`) | Issue | Commit | Depends on | State |
|---|---|---|---|---|
| [api#852](https://github.com/FORHU/fox-passport-republic-api/pull/852) | api#850 | `59497ff2` | Nothing | PR open. CI: passed |
| [app#616](https://github.com/FORHU/fox-passport-republic-app/pull/616) | app#615 | `15c1bef5` | api PR above | PR open. CI: passed |

Nothing is merged, deployed or released. Both wait for Ian's review and Codex's QA.

## Phases

1. **Correct what Web shows (done, in review).** Both PRs above: quotes for every booking type, no sums in the pages, correct units, the new price shown if it changed, a retry if a quote fails, and gear rates kept when editing.
2. **Mobile on the package quote (later).** Replace the one-day price × days, and send `quotedTotal`. Older versions keep working.
3. **Changing a booking (needs B5).** [api#851](https://github.com/FORHU/fox-passport-republic-api/issues/851), with a migration that only adds columns.
4. **New billing rules (need the other decisions).** Package billing, separate days, hourly gear, flat rate.

## Tests run

- **API:** 17 new tests compare each quote with the stored booking. Full suite: 4,857 passed, 24 skipped.
- **Web:** 10 new tests on the four booking pages, and 6 for gear rates in the editor. Full suite: 2,283 passed, 1 skipped.
- **Chrome, both branches together, test database:** every row marked "Live" below was booked, and the total on the page, in the booking and at checkout was the same.

No card payment was made: the test setup has no Stripe webhook key.

## Regression tests for Codex

| # | Flow | Expect | Checked by Claude |
|---|---|---|---|
| T1 | Package, 1 day | One-day price | Quote only |
| T2 | **QA-001** Package, 2 days or more | Price for each day, same at checkout | Live (2 days) |
| T3 | Package without an optional item | The total drops by the amount shown | Live |
| T4 | **QA-002** One-time service | One price, "/ booking" | Live |
| T5 | Hourly service, one day | Rate × hours | Live |
| T6 | Service on two separate days | A note that the time between counts, and that total | Live |
| T7 | Daily service | Rate × days | Live |
| T8 | Weekly service | Started weeks | API test |
| T9 | **Gear** one-time, hourly, daily, quantity 2 | Own unit, × 2 | Live |
| T10 | Venue, several days | Rate × days | Live |
| T11 | Venue over capacity | Extra guests line, request to the owner | API test |
| T12 | Price raised while the page is open | Old and new price, nothing booked, then booked at the new one | Live |
| T13 | The quote fails | No total, can't book, Try again | Web test |
| T14 | Voucher applied, then it no longer holds | The reason, and the price without it | Web test |
| T15 | Dates taken while booking gear | Stays on the page with the reason | Web test |
| T16 | Edit hourly or weekly gear | The rate is kept | Web test |
| T17 | Today's Android app against the new API | Books as before | Not run |
| T18 | Pay, then refund, for each type | Amounts match the booking | Not run |
| T19 | Listing price changed after booking | Booking, checkout and refund don't move | Read in code |

QA-001, QA-002 and the gear finding stay open until Codex has repeated T2, T4 and T9.
