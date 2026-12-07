---
title: Landing Page Redesign Deliverables & Execution Plan
status: active
updated: 2026-12-03
created_by: Luwijiiiiiiii
updated_by: []
---

# Landing Page Redesign Deliverables & Implementation Plan

Design: [architecture.md](architecture.md). Plain-language view: [diagrams.md](diagrams.md). One repository (`fox-passport-republic-app`), one branch `feat/landing-redesign` from `staging`, one PR to `staging`.

---

## 1. Deliverables Breakdown

1. Home page (`/`) rebuilt in the mockup's section order, with global copy and live data.
2. New public **For businesses** page (`/earn`).
3. Header, footer, metadata and sitemap updated for the new pages and anchors.
4. Tests for the new sections and helpers; existing landing tests updated.
5. `DESIGN.md` section list updated.

---

## 2. Step-by-Step Implementation Process

### Phase 0: Start (no code)

- [ ] Ticket: none exists on board 29. Get one from QA or the owner (devs don't create issues), or proceed without and add `Closes #` later.
- [ ] Decisions in section 4 answered.
- [ ] Switch the app clone (clean, on `feat/527-coordinator-provider-specialty`) to `staging`, pull, create `feat/landing-redesign`. Conflict check done 2026-12-03: no open app PR touches `src/features/landing`, `src/app/page.tsx` or `src/app/earn`.

### Phase 1: Contracts & data helpers (no API change)

- [ ] `data.ts`: `lowestPriceByKind(events)` → `{ [kind]: number | undefined }` from `estimatedTotal`.
- [ ] `data.ts`: `topCities(locations, n)` → cities sorted by package count, with country; fallback to `DESTINATIONS`.
- [ ] Unit tests for both (empty list, missing prices, duplicate city names in different countries).

### Phase 2: Server logic

- [ ] None. The landing's existing prefetches (`foxer-total`, `venues 80`, `events 40`, `events 300`) already feed every new block. Confirm no extra request is added.

### Phase 3: Frontend

**Home**
- [x] `JourneyHero`: unchanged (decision D2).
- [ ] `home-sections.tsx`: Proof strip (counts > 0 only; Foxer count behind a threshold), Occasions, Cities, How it works, Comparison, Trust (Promise and support cards behind a flag until confirmed), FAQ (answerable items only).
- [ ] `booking.tsx`: `EventGrid` cards in the mockup layout (keeps `Money`, "Price on request", example sheets). `EventTypes` replaced by Occasions.
- [ ] `FloorPlan` kept as "What's in every package", placed inside How it works.
- [ ] `sections.tsx`: `EarnBlock` → business teaser band linking to `/earn`; `ClosingCta` → "Plan your next event" with Find a package + List your business. No waitlist form.
- [ ] `JourneyLanding.tsx`: new order (hero, proof, occasions, cities, featured, how + zones, comparison, trust, teaser, FAQ, CTA).

**For businesses**
- [ ] `app/earn/page.tsx` + `features/landing/business/`: hero with zone plan, four steps, three role cards (`ROLES`, links `/earn/<slug>`), What you get, Documents (role catalog), Fees (Free to list; commission hidden), FAQ (answerable only), lime CTA.
- [ ] Metadata: title "FoxPassport for event businesses", global description.

**Shared**
- [ ] `LandingHeader`: Find events, How it works, For businesses (active state on `/earn`), Help; Sign in, Sign up.
- [ ] `JourneyFooter`: global tagline; real fine-print routes.
- [ ] `app/sitemap.ts`: add `/earn`.
- [ ] Copy pass against the global rules (architecture.md 3.4): no `₱`, GCash, Maya, Viber, "Philippines", PH-only cities or documents in landing source.

### Phase 4: Automated verification (mirror `ci.yml`)

- [ ] `pnpm lint`
- [ ] `pnpm validate`
- [ ] `pnpm build`
- [ ] `pnpm test --run` (from an uppercase `C:` path)
- [ ] Update `journey.test.tsx`, `earnBlock.test.tsx`, `landingHeader.test.tsx`, `eventLinks.test.tsx`; add tests for Occasions, Cities, Proof strip (hides zero counts), `/earn` role links, and a guard test that landing files contain no `₱`.
- [ ] Browser check: dark and light theme, 390 px and 1440 px, keyboard only, reduced motion, empty catalogue.

### Phase 5: Staging review & delivery gate

- [ ] `/code-reviewer`, then PR to `staging` (PR mode auto) with the extra scope listed for QA.
- [ ] CI green, no conflicts → ticket to Dev - Done. Never merge.

---

## 3. Acceptance Criteria

- [ ] `/` shows the sections in the mockup's order, minus Real nights, with every price, count and city from live data.
- [ ] No Philippine-only content anywhere on `/` or `/earn` (architecture.md 3.4); the globe tour stays global.
- [ ] No placeholder text ships; blocks without confirmed facts are hidden.
- [ ] `/earn` is public, linked from the header, teaser, CTA and footer, and each role card opens its `/earn/<slug>` page.
- [ ] Signed-in visitors to `/` are still redirected; search mode (`/?location=`) unchanged.
- [ ] Theme switch works on every new block; text contrast ≥ 4.5:1 in both themes.
- [ ] Works at 390 px wide; all controls reachable by keyboard with a visible focus ring.
- [ ] lint, validate, build and tests pass locally and in CI.

---

## 4. Open decisions (need the user or the owner)

| # | Question | Recommendation |
|---|---|---|
| D1 | Visual system: mockup's fonts and colours, or the app's `DESIGN.md` tokens? | **Decided 2026-12-03:** keep the app's theme, fonts and colours |
| D2 | Hero: keep the scroll-driven globe tour, or the mockup's static globe? | **Decided 2026-12-03:** keep the current hero as is |
| D3 | Business page route | **Decided 2026-12-03:** `/earn` |
| D4 | Facts for hidden blocks: booker payment methods, Promise name and terms, cancellation default (mockup says 48 h full refund), support channels and hours, commission, review time, payout timing, Foxer count threshold | Pending; ship hidden, turn on as each is confirmed |
| D5 | Waitlist form in the final CTA | **Decided 2026-12-03:** left out |
| D6 | Ticket | **Decided 2026-12-03:** proceed without one; add `Closes #` if QA creates it |
