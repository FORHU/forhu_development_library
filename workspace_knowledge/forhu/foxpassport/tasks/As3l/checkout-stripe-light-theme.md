---
title: Checkout Stripe payment form follows the theme (app#316)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Checkout Stripe payment form follows the theme (app#316)

## Status and resume point

- **State:** done (merged into `staging`: `app#345` (2026-11-18); archived by rmValdez, 2026-12-10)
- **Done so far:** (As3l, 2026-11-18)
  - Investigated. All three checkouts hard-code `appearance: { theme: "night", … }`. `stripeAppearanceColors()` in `shared/lib/theme.ts` exists but isn't used there.
  - Confirmed that react-stripe-js 6.2's `<Elements>` calls `elements.update()` when `options.appearance` changes, so a theme switch needs no remount.
  - Created `fix/checkout-stripe-light-theme` from `origin/staging` and moved #316 to In progress.
  - Added `stripeElementsAppearance(theme)` to `shared/lib/theme.ts` and used it in the three checkouts (`useThemeStore` theme → `useMemo` options).
  - Added 5 tests in `lightThemeContrast.test.ts`.
  - Ran `/code-reviewer`: pass.
  - Committed `b99039f8`, pushed, and opened app PR #345 to `staging` (`Closes #316`).
- **Next steps:**
  1. Confirm `gh pr checks 345` passes.
  2. Visual check on the three checkouts: light and dark, invalid-card error text, and a theme switch while the form is open.
  3. Mark done.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: none)
  - `fox-passport-republic-app`: `fix/checkout-stripe-light-theme` (from `origin/staging` at `29c0b153`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/345 (Open, awaiting review)
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#316` (https://github.com/FORHU/fox-passport-republic-app/issues/316), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

The Stripe payment form on all three checkouts (venue, event, asset/service item) follows the app theme: light in Light mode and dark in Dark mode. It updates live when the theme is switched, and Dark mode looks unchanged.

## Affected repositories

- `fox-passport-republic-app`:
  - `src/shared/lib/theme.ts`
  - `src/features/booking/components/{VenueCheckoutClient,CheckoutClient,ItemCheckoutClient}.tsx`
  - `src/__tests__/ui/lightThemeContrast.test.ts`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-18-checkout-stripe-light-theme/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-18-checkout-stripe-light-theme/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-18-checkout-stripe-light-theme/diagrams.md)

## Requirements

- **In scope:** the Stripe Elements appearance on the three checkouts, a shared helper, a live theme update, and regression and contrast tests.
- **Out of scope:**
  - The Stripe Connect pages, which already follow the theme at load.
  - Other dark-only styling on the checkout pages outside the Stripe iframe.

## Acceptance criteria

- [ ] All three checkouts build their appearance from the current theme through one shared helper:
  - Light: `stripe` with the light colours.
  - Dark: `night` with the dark colours.
- [ ] Switching theme while checkout is open updates the payment form.
- [ ] Field text, placeholders, borders, focus ring and error text are readable in both themes (WCAG AA).
- [ ] Dark mode looks the same as today.

## Testing requirements

All 5 checks apply, because this is a shared-lib change: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test` and `pnpm build`. Also do a visual check on the three checkouts in both themes.

## Implementation notes

- On Windows, run Vitest from a cwd with an uppercase `C:\`.
- Dark background stays `#14161B` (the surface). The helper's dark `colorBackground`, `#0B0C0F`, is the canvas and would change how Dark mode looks.

## QA outcomes

- `pnpm vitest run src/__tests__/ui/lightThemeContrast.test.ts`: passed, 8/8 (2026-11-18)
- `pnpm validate`: passed (2026-11-18)
- `pnpm type-check`: passed (2026-11-18)
- `pnpm lint`: passed, 0 errors (86 warnings, all in untouched files). ESLint on the 5 changed files: clean (2026-11-18)
- `pnpm test`: 975/976 passed, 140 files (2026-11-18). The one failure, `src/__tests__/data/permissions.test.ts` ("the vocabulary matches the API's"), is environmental: it reads the sibling `fox-passport-republic-api` clone, which is on `feat/post-action-counts-views`, not `staging`. Unrelated to this change.
- `pnpm build`: passed (2026-11-18). The first run stopped on Next.js's "known security vulnerability" notice; the retry succeeded.
- Prettier:
  - The test file and `theme.ts` are formatted.
  - `VenueCheckoutClient.tsx` and `CheckoutClient.tsx` already failed `prettier --check` on `staging`, so they were not reformatted (surgical edit). The new lines in them are formatted.
- `/code-reviewer`: pass, no blockers (2026-11-18)
- Visual check in the browser: pending

## Known limitations

None yet.

## Permanent documentation updated

None yet.
