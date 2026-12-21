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
| [api#861](https://github.com/FORHU/fox-passport-republic-api/pull/861) | api#856 (B9) | `d3b83520` | Built on api#852; merge after it | PR open. CI: running |
| [app#622](https://github.com/FORHU/fox-passport-republic-app/pull/622) | app#620 (B4) | `99132ffe` | Nothing | PR open. CI: passed |
| [app#623](https://github.com/FORHU/fox-passport-republic-app/pull/623) | app#621 (B6, B3 until sessions exist) | `3fb78292` | Built on app#616; merge after it | PR open. CI: passed |
| [mobile#742](https://github.com/FORHU/fox-passport-republic-mobile/pull/742) | mobile#741 | `b5a79d5a` | Works alone; new behaviour needs api#852 released | PR open. CI: passed |
| [api#867](https://github.com/FORHU/fox-passport-republic-api/pull/867) | api#851 (B5) | `3120ccfd` | Built on api#852; merge after it | PR open. CI: running |
| [app#625](https://github.com/FORHU/fox-passport-republic-app/pull/625) | app#624 (B5) | `1b6b8433` | Built on app#619; needs the PR above released first | PR open. CI: running |
| [mobile#749](https://github.com/FORHU/fox-passport-republic-mobile/pull/749) | mobile#746 (B5) | `75cb169` | Works alone; new behaviour needs the API PR released | PR open. CI: passed |
| [api#854](https://github.com/FORHU/fox-passport-republic-api/pull/854) | api#839 | `71e04ff8` | Built on api#867; merge after it | PR open. CI: running |
| [api#874](https://github.com/FORHU/fox-passport-republic-api/pull/874) | api#851 (audit) | See PR | Nothing | PR open. CI: passed |

Nothing is merged, deployed or released. Both wait for Ian's review and Codex's QA.

## Phases

1. **Correct what Web shows (done, in review).** Both PRs above: quotes for every booking type, no sums in the pages, correct units, the new price shown if it changed, a retry if a quote fails, and gear rates kept when editing.
2. **Mobile on the package quote (done, in review).** mobile#742.
3. **Owner decisions of 2026-12-21, P1 (in progress).** Done and in review: B9 required items (api#856), B4 no "Other" (app#620), B6 hourly gear times and the B3 interim rule (app#621), B5 changing a booking (api#851, app#624, mobile#746; [architecture section 7](architecture.md)).
4. **Later approved work.** B3 sessions (api#857), B1 package per day or per event (api#858), B7 flat-rate gear (api#859), B8 added items by their own rate (api#860), then Web and Mobile for each. Mobile parity for B6 and B3 after Web.

## Tests run

- **B5 (api#851):** pricing rules and full flows on a real database, with Stripe simulated. Covered: several changes in a row, partial reductions, cancellations, expired quotes, repeated Stripe events, a change and a cancellation at once, refunds that fail or get no answer. Full suites: API 4,950 passed; Web 2,281 passed; Mobile passed in CI. In CI one API test failed on the first run (a Supplier leaving while a package is booked), in code B5 doesn't touch. Not done: live Stripe (release gate), a browser, an emulator, a phone.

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
