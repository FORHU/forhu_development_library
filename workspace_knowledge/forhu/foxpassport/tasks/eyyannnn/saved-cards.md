---
title: Saved cards, so citizens don't type their card every time they pay
status: done
created: 2026-12-22
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: [eyyannnn]
repositories: [fox-passport-republic-api, fox-passport-republic-mobile]
---

# Saved cards, so citizens don't type their card every time they pay

**Issues:** FORHU/fox-passport-republic-api#879 (closed, merged to staging), FORHU/fox-passport-republic-mobile#772 (in progress). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-22-saved-cards](../../deliverables/eyyannnn/2026-12-22-saved-cards/deliverables.md)

## Objective

The owner asked for "save the card for next time" and for the card to fill itself in when paying, so citizens don't type their card number every time they book (2026-12-22). They confirmed the plan the same day: Stripe keeps the card under one customer per user, the app offers "Save this card for next time" at Pay, saved cards come first at Pay, and the wallet lists them with Remove.

## Status and resume point

- **Update (2026-12-28):** done. Every PR for this task is merged into `staging` (by rmValdez, 2026-12-23); linked issues closed. Nothing left to do.
- **State:** in progress. API #885 merged into `staging` by rmValdez on 2026-12-23 (#879 closed); the app PR #777 waits for the phone try-out and review. CI passed on both PRs.
  - API: [FORHU/fox-passport-republic-api#885](https://github.com/FORHU/fox-passport-republic-api/pull/885) to `staging` (Closes #879), branch `feat/saved-cards` at f1137514 (worktree `scratchpad/api-savedcards`, clean). CI: Lint, Build & Test (6m24s) and Vercel passed.
  - App: [FORHU/fox-passport-republic-mobile#777](https://github.com/FORHU/fox-passport-republic-mobile/pull/777) to `staging` (Closes #772), branch `feat/saved-cards` at 4df6164e (worktree `scratchpad/mobile-savedcards`, clean). CI: build_and_test passed (8m53s).
- **Done:**
  - API: `SavedCardsService` makes the user's Stripe customer once (idempotency key `customer:<userId>`; only the first id is stored on `User.stripeCustomerId`). Every payment the app takes carries it: bookings (new and resumed, with `withCustomer` for older open payments), booking-change differences, event edits, checkout pages (which also offer to save), and voice-shop top-ups and packs. `GET /payments/cards` lists cards de-duplicated by fingerprint; `DELETE /payments/cards/:id` removes the card and its copies, with a 404 for someone else's or an unknown card and a 400 for a bad id. If the customer can't be read or made, the payment goes on without one. Both routes are on the RBAC allow-list (173 unguarded, unchanged).
  - App: `CardChooser` on the Pay screen and in the card sheet: saved cards first with the newest usable one picked, "Use another card" opens the card field with "Save this card for next time" (`setup_future_usage: on_session`), and expired cards show but can't be picked. A saved card pays by its id. The wallet's **Saved cards** section lists cards with Remove (asks first) and is hidden when there are none.
- **Checks (2026-12-22):**
  - API: prettier on changed files, `eslint`, `tsc` clean; RBAC 173. Full suite: 5,035 passed, 3 failed under load in `admin.dispute-rejection-reason` and `better-auth.brute` (a 15 s timeout and a rate-limit count). Neither touches payments, and both pass alone (26/26). An earlier run caught 3 unit tests whose Prisma mock has no `user`; fixed by making `customerFor` fail-soft.
  - App: format, `gen-l10n`, analyze (no issues), feature isolation clean; full suite 2,911 passed.
- **Local preview:** API `local/preview-reels` merged it (866757c9). The user's dev server restarted on its own, and `/payments/cards` answers 401 without a login. Phone `local/preview-demo` merged it (b2da438d). `wallet_page.dart` conflicted with the wallet top-up (#773) and was resolved by keeping both. Homebrew `gen-l10n`, analyze 0 errors or warnings. Press ▶ in Xcode to load it.
- **Next:**
  1. The user tries it on the iPhone with Stripe test cards: pay with 4242 4242 4242 4242 and "Save this card", see it picked next time, remove it in the wallet.
  2. Review and merge of #777 (not ours to merge). After it merges into `staging`, the checkpoint closes #772 and marks this `done`.
- **Open:** #777 and #773 both change `wallet_page.dart`, so whichever merges second needs `staging` merged in (noted on #777).
- **Last verified:** 2026-12-22.
