---
title: Remove "Open the full map" from the landing page (app#378), execution plan
status: active
updated: 2026-11-23
created_by: Luwijiiiiiiii
updated_by: []
---

# Execution plan (app#378)

## Deliverables

- The "Open the full map" link is removed from the landing outro card in `JourneyHero.tsx`.
- A test that the outro no longer renders the link, while the primary CTA still renders.
- (Added scope) The landing hero hydrates without a mismatch under a saved Light theme: `useHydratedTheme()` for the plane icon colour and the NASA credit, with a server-render + hydrate test.

## Steps

1. **Contracts and schema:** none.
2. **Server logic:** none. `/venues/map` stays.
3. **Client/UI:** delete the `<Link href="/venues/map">` from the outro CTA row (branch `chore/remove-landing-full-map-link`) and check that the row still centers the single button at phone and desktop widths.
4. **Verification:** the new test; `pnpm type-check`, `pnpm lint` and `pnpm test` (localized change per the repo's rules; `validate` and `build` may be skipped, with the reason recorded).
5. **Staging review:** PR to `staging` (`Closes #378`).

## Acceptance criteria

- [ ] The landing outro card shows no "Open the full map" option, signed in or out.
- [ ] The CTA row has no leftover gap; the primary button stays centered.
- [ ] `/venues/map` and its other entry points (nav, footer, tour tile) still work.
- [ ] With Light theme saved, loading `/` logs no hydration error.
- [ ] Tests pass.
