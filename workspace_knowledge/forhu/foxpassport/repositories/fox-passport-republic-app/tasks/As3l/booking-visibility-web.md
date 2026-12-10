---
title: Who can come? (private or public) when booking on the web
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Who can come? (private or public) when booking on the web

## Status and resume point

- **State:** done (merged into `staging`: `app#484` (2026-12-04); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Confirmed that the web is missing the feature, the API on `staging` supports it (api#547, #577, #578) and mobile has it (mobile#561) (see architecture §2) (As3l, 2026-12-04).
  - Plan approved. Decisions: both the package and venue booking pages get the section; Public sends a request instead of paying, as current mobile does (As3l, 2026-12-04).
  - Created the branch from the latest `origin/staging` (`62ce5346`) (As3l, 2026-12-04).
  - Implemented the work, uncommitted (As3l, 2026-12-04):
    - `lib/visibility.ts` and `lib/publicEvents.ts`.
    - `fetchBookingVisibility` and `saveBookingVisibility`.
    - `WhoCanCome` and `VisibilitySummaryRow`, on the package page (`BookingConfigurationClient`) and the venue page (`VenueBookingClient`), with Send request for Public.
    - `BookingVisibilityCard` and `useBookingVisibility` on the booking page.
    - `AWAITING_AGREEMENT` and `PAY_DEADLINE_PASSED` made final in `lib/payment.ts`, so checkout shows View booking.
    - `NEXT_PUBLIC_PUBLIC_EVENTS` in `.env.example`.
  - Ran the five checks (see QA outcomes). `/code-reviewer` found no blockers; the booking page note was reworded so it's true before and after the owner agrees (As3l, 2026-12-04).
  - Committed `02c91686`, pushed, and opened [app#484](https://github.com/FORHU/fox-passport-republic-app/pull/484) to `staging` on request, before the browser check. CI "Lint, Build & Test" passed (3m19s) (As3l, 2026-12-04).
- **Next steps:**
  1. Manual browser check: [deliverables §4](../../../../deliverables/As3l/2026-12-04-booking-visibility-web/deliverables.md#4-manual-browser-test).
  2. Lead review and merge of app#484 (manual).
  3. Mark done once it is merged into `staging`.
- **Working branches:**
  - Library: `docs/As3l-foxpassport-workspace` (no pull request).
  - `fox-passport-republic-app`: `feat/booking-visibility` (pushed), clean.
- **Pull request:** [app#484](https://github.com/FORHU/fox-passport-republic-app/pull/484), Open (awaiting review). CI "Lint, Build & Test" passed (3m19s).
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README.
- **Issues:** none; the developer chose not to create one. The mobile side was mobile#561.
- **Blockers and open questions:** the web setting must be on only where the API has `PUBLIC_EVENTS=true` (architecture §2). Paying after the owner agrees needs the web agreement page, which is a separate item.
- **Last verified:** 2026-12-10

## Objective

Web parity with mobile#561. While booking, the citizen picks Private (the default) or Public. Public needs a name, a description and the number of open spots. The section is shown only behind `NEXT_PUBLIC_PUBLIC_EVENTS`.

## Affected repositories

- `fox-passport-republic-app`: all the work. The API needs no change.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-12-04-booking-visibility-web/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-12-04-booking-visibility-web/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-12-04-booking-visibility-web/diagrams.md)

## Requirements

- **In scope:**
  - The setting.
  - The "Who can come?" section on the package and venue booking pages, with the summary row and Edit.
  - Send request for Public.
  - The choice shown on the booking page, to the booker.
  - Checkout messages while the booking waits on the owner's agreement.
- **Out of scope:**
  - The agreement page, and paying after the owner agrees.
  - Changing the choice after booking.
  - Public event listings and joining.

## Acceptance criteria

See [deliverables §3](../../../../deliverables/As3l/2026-12-04-booking-visibility-web/deliverables.md#3-acceptance-criteria).

## Testing requirements

- `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test` and `pnpm build`, run from an uppercase `C:\` working directory.
- Unit tests for `lib/visibility.ts`, and a component test for `WhoCanCome`.
- The manual browser check in deliverables §4.

## QA outcomes

Run on 2026-12-04 from `C:\` (uppercase):
- `pnpm validate`: passed.
- `pnpm type-check`: passed.
- `pnpm lint`: passed (0 errors; 86 warnings, none in touched files).
- `pnpm test`: passed (220 files, 1609 tests, 16 of them new).
- `pnpm build`: passed.
- Manual browser check: pending.

## Known limitations

- A public booking can't be paid on the web until the agreement page exists.
