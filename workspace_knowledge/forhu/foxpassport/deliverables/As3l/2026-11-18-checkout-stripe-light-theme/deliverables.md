---
title: Checkout Stripe payment form follows the theme — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-18
---

# Checkout Stripe payment form follows the theme — deliverables

1. [x] Create `fix/checkout-stripe-light-theme` from `origin/staging` and move #316 to In progress.
2. [x] `shared/lib/theme.ts`: add `stripeElementsAppearance(theme)`.
   - Dark: `night`, with the surface background, identical to today.
   - Light: `stripe`, with the light colours plus AA placeholder and danger colours.
3. [x] Use it in `VenueCheckoutClient`, `CheckoutClient` and `ItemCheckoutClient`: `useThemeStore` theme → `useMemo` options, and remove the literals.
4. [x] Add tests in `__tests__/ui/lightThemeContrast.test.ts`:
   - dark equals the old literal
   - light uses `stripe` and the light colours
   - AA contrast (≥ 4.5:1) for text, placeholder, danger and primary
   - no `theme: "night"` in `features/booking/**/*.tsx`
5. [x] Run `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test` and `pnpm build`. This is a shared-lib change, so all 5 checks apply.
6. [ ] Visual check on all three checkouts:
   - light and dark
   - invalid-card error text
   - theme switch while the form is open (it restyles without a reload, and typed details stay)
7. [ ] Run `/code-reviewer`, then commit, push and open the PR to `staging` (`Closes #316`). Run `gh pr checks`.
