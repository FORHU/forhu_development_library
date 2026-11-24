---
title: Checkout Stripe payment form follows the theme — architecture
created_by: As3l
updated_by: []
updated: 2026-11-18
---

# Checkout Stripe payment form follows the theme — architecture

Task: [checkout-stripe-light-theme](../../../tasks/As3l/checkout-stripe-light-theme.md) · Issue: fox-passport-republic-app#316

## Cause

The Stripe Elements `appearance` is a hard-coded dark literal in all three checkouts. The same block appears in `features/booking/components/VenueCheckoutClient.tsx`, `CheckoutClient.tsx` and `ItemCheckoutClient.tsx`:

```ts
appearance: { theme: "night", variables: { colorPrimary: "#C4E85A", colorBackground: "#14161B", colorText: "#ffffff" } }
```

Stripe renders the Payment Element in its own iframe and takes literal colours, not CSS variables. So the `.light` token swap in `globals.css` never reaches it. `shared/lib/theme.ts` already has `stripeAppearanceColors(theme)` for this, but only the Stripe Connect pages (`StripeOnboardClient`, `StripeDashboardClient`) use it.

## Design

- **New `stripeElementsAppearance(theme = currentTheme())` in `shared/lib/theme.ts`**, next to `stripeAppearanceColors`, so the three checkouts can't drift apart:
  - **Dark:** `theme: "night"`, `stripeAppearanceColors("dark")`, background overridden to the surface `#14161B`. This is identical to today's literal.
  - **Light:** `theme: "stripe"`, `stripeAppearanceColors("light")` (primary `#4A6B10`, text `#15171C`, background `#ffffff`), with explicit `colorTextPlaceholder` and `colorDanger` that pass WCAG AA on white.
- **Why the dark background is overridden:** the helper's dark background is the canvas, `#0B0C0F`. The checkout fields sit inside a `.glass-panel`, which uses the surface colour `#14161B`, as they do today. The acceptance criteria require that Dark mode looks the same.
- **In each checkout,** `useThemeStore((s) => s.theme)` feeds a `useMemo`'d `elementsOptions`.
- **Live theme switch:** `@stripe/react-stripe-js` 6.2's `<Elements>` diffs `options` and calls `elements.update()` for every change except `clientSecret` and `fonts`. Changing the theme restyles the mounted form in place, with no remount, so typed card details survive. `key={clientSecret}` is unchanged.

```mermaid
sequenceDiagram
  participant U as User
  participant S as useThemeStore
  participant C as Checkout client
  participant E as Elements (react-stripe-js)
  participant I as Stripe iframe
  U->>S: theme switcher → setTheme("light")
  S-->>C: theme = "light" (re-render)
  C->>C: useMemo → stripeElementsAppearance("light")
  C->>E: options.appearance changed
  E->>I: elements.update({ appearance })
```

## Collision analysis

- **Stripe Connect pages:** unchanged. They keep using `stripeAppearanceColors()` directly.
- **SSR and hydration:** `<Elements>` renders only after the client fetches a `clientSecret`. The store's initial `theme` comes from `<html>`, which the pre-paint script has already set.
- **Existing guard:** the `#0B0C0F` literal guard in `__tests__/ui/lightThemeContrast.test.ts` scans `.tsx` only. `theme.ts` is unaffected.
- **No other impact:** no API, routing, caching or auth changes.
