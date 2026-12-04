---
title: Landing Page Redesign Feature Architecture
status: active
updated: 2026-12-03
created_by: Luwijiiiiiiii
updated_by: []
---

# Landing Page Redesign Feature Architecture

Source design: the "FoxPassport Landing Page Mockup" canvas (claude.ai artifact `Uai8uQgUttfas1bonGhW6K`), two artboards: **Home · for bookers** and **For businesses**. Repository: `fox-passport-republic-app` only. Ticket: none yet (Pending, QA creates issues).

---

## 1. Feature Overview & Objectives

- Restructure the public landing (`/`) around the booker's questions, in the mockup's order: what is it, what can I book, where, how, why trust it, what does it cost, how do I start.
- Add a **For businesses** page (`/earn`) that sells listing on FoxPassport and routes to the existing role pages (`/earn/event`, `/earn/venue`, `/earn/provider`).
- **Global, not Philippines.** The mockup copy is written for the Philippines. FoxPassport launches globally, so every place, price, payment method and document in the mockup is replaced by live data or neutral wording (section 3.4).
- No invented facts. The mockup's amber `[placeholders]` (Foxer count, payment methods, Promise terms, support hours, reviews, commission, review time, payout timing) are not shipped as text. A block whose fact is unknown is hidden until the fact is confirmed.

---

## 2. How The New Feature Works

### 2.1 Home (`/`, signed-out only; signed-in visitors are still redirected)

| # | Mockup section | Implementation | Data |
|---|---|---|---|
| 0 | Nav | `LandingHeader`: Find events (`/packages`), How it works (`#how`), For businesses (`/earn`), Help (`#faq`), Sign in, Sign up. Theme switch stays. | static |
| 1 | Hero | **Kept exactly as it is** (decision D2, 2026-12-03): the `JourneyHero` globe tour (Washington D.C., Paris, Malé, Manila, Tokyo), its headline "Book the night, anywhere." and `HeroSearch`. It is already global; only the mockup's Philippines centring differed. | `useEvents`, `DESTINATIONS` |
| 2 | Proof strip | Live counts: packages, venues, cities, countries. Foxer count only above a threshold (Pending: the number). Payment chips hidden until the booker payment methods are confirmed. | `useEvents`, `useVenueCount`, `mergeLocationsByCity`, `useFoxerTotal` |
| 3 | Occasions | The app's own `EVENT_TYPES` (Wedding, Birthday, Corporate, Social, Other), not the mockup's list ("Debuts" is a Philippine term). "From" price = lowest `estimatedTotal` of that kind via `Money`; no event of that kind → "See packages". Replaces the current `EventTypes` index. | `useEvents(300)` |
| 4 | Cities | Top cities by live package count, with country, from `mergeLocationsByCity`. Each links to the package results (`/packages?city=<city>`), as the hero search does. Hidden while no city has a bookable event. | `useEvents`, `useVenues` |
| 5 | Featured packages | Current `EventGrid` data and links, re-laid out as the mockup's cards (photo, kind · city, name, zones, built by, from price, View). Keeps "Price on request" and the example sheets for an empty catalogue. | `useEvents` |
| 6 | How it works + five zones | New three-step block. "What's in every package" = the existing `FloorPlan` (it already draws the five zones and links each one). | static |
| 7 | Comparison | New "One booking beats ten group chats". "Messenger threads" → "chat threads". | static |
| 8 | Trust | New three cards. Wording kept to what the platform does (documents reviewed before a listing goes live). Promise card and support card hidden until name, terms and channels are confirmed (Pending). | static |
| 9 | Real nights | **Not built** until real reviews exist (the mockup has only placeholders). | – |
| 10 | Business teaser | Lime band linking to `/earn`. Replaces the current `EarnBlock` on the home page. | static |
| 11 | FAQ | Native `<details>`. Ship only the answers we can back (change a package, stamps and the Republic, which cities: answered from live data). Fee, payment and cancellation answers Pending. | static + live cities |
| 12 | Final CTA | Find a package + List your business. **No waitlist form** (no API endpoint exists); `InstallAppButton` stays where it is today. | static |
| 13 | Footer | `JourneyFooter`, tagline "Book the venue, the gear and the people for any event, anywhere." Fine-print links to the real `/privacy`, `/terms`, `/cookies`, `/data-deletion`. | static |

### 2.1b How it works (`/how-it-works`, new, public; user's request 2026-12-03)

The home page keeps three short steps and links here; the header's How it works tab and a footer link open it. Sections: h1 "From a search to the door.", six steps in detail (find a package; make it yours: date, times, guests, optional items, special requests, custom experience, message the Event Foxer; book and pay: reserving doesn't charge, estimate and service fee shown apart; the Event Foxer confirms, payment held; on the night: QR code at the entrance, confirm arrival to release payment; after: stamp, review, Republic), the `FloorPlan` (moved from home, now with its own h2), who does what, how prices work, a booking FAQ, closing CTA. The payment wording repeats the booking page's "What happens next" (user chose to include it, 2026-12-03).

### 2.2 For businesses (`/earn`, new index route, public)

Opens with the existing `EarnBlock` as the page's h1 ("Supply a zone. Get booked for the whole night.", Start my free listing, three ticks: free to list, reviewed by our team, bookings and payouts in one dashboard; the schedule of trades links each role to `/earn/<slug>`, where the documents each application asks for are listed). Then four steps (apply, list once, get bundled, get paid), "One dashboard for the business", business FAQ (answerable items only), lime closing CTA, landing footer. No separate documents or fees cards: documents differ by role and live on the role pages; commission is unconfirmed. `/earn/[role]` pages are unchanged apart from "← All roles" now opening `/earn`.

---

## 3. How It Collides & Integrates With The Project

### 3.1 Affected files (all under `src/`)

- `app/page.tsx`: landing branch unchanged except prefetches (adds nothing new; existing `landing` queries cover the new sections).
- `features/landing/journey/JourneyLanding.tsx`: new section order.
- `features/landing/journey/JourneyHero.tsx`: not touched.
- `features/landing/journey/booking.tsx`: `EventGrid` card layout; `EventTypes` replaced by the occasions grid.
- `features/landing/journey/sections.tsx`: `EarnBlock` → business teaser; `ClosingCta` new copy.
- New: `features/landing/journey/home-sections.tsx` (proof strip, cities, how it works, comparison, trust, business teaser, FAQ) and `features/landing/business/BusinessLanding.tsx` for `/earn`.
- `features/landing/journey/FloorPlan.tsx`: anchor `#how-it-works` → `#zones` (the three steps take `#how-it-works`, which the header links to).
- `features/landing/components/sections/LandingFooter.tsx`: "in the Philippines" → "anywhere in the world".
- New: `app/earn/page.tsx` (+ metadata), `app/sitemap.ts` gains `/earn`.
- `features/landing/components/sections/LandingHeader.tsx`, `journey/JourneyFooter.tsx`: links and tagline.
- `features/landing/journey/data.ts`: two pure helpers, `lowestPriceByKind(events)` and `topCities(locations, n)`.
- `DESIGN.md`: section list updated to the new structure.

### 3.2 Visual system (decision needed, see deliverables.md section 4)

The mockup uses Space Grotesk / Inter, `#C6F24E` and rounded cards on a fixed dark page. The app's landing has its own system in `DESIGN.md`: Archivo display, Space Mono annotations, lime `accent` `#C4E85A`, `var(--canvas)`, a light/dark theme switch, and a test that forbids literal canvas colours. **Recommended:** take the mockup's structure, copy and layout, and draw it with the existing tokens, so the theme switch, contrast rules and tests keep working. The mockup's colours are within a few shades of the app's, so the result reads the same.

### 3.3 Breaking changes and edge cases

- Section ids change (`#packages`, `#how`, `#faq` are new). Any deep link to old anchors falls back to the top of the page (acceptable; none are linked from the app).
- Empty catalogue (dev or a new region): occasions show "See packages", cities fall back to the tour's destinations, featured packages show the existing example sheets, proof-strip counts of 0 are hidden.
- Light theme: every new block uses theme tokens; lime fills keep black text (rule in `globals.css`).
- Reduced motion: new blocks use the existing `motion.tsx` helpers, which honour `useReducedMotion`.
- Phone width: grids use `auto-fit` minmax columns; the search bar stacks (as today).
- Bundle: new sections are server-safe where possible; only blocks that read the landing queries are client components. The Mapbox globe stays the only heavy client piece.

### 3.4 Global copy rules (replacing the mockup's Philippine content)

| Mockup | Ships as |
|---|---|
| "Events across the Philippines", "any event in the Philippines" | "Book any event, anywhere" / "wherever you are" |
| Globe centred on the Philippines, six PH city pins | Existing global tour; pins from live data |
| `₱` prices | `Money` component with each event's amount (currency handling is Pending in the [payment total task](../../../../fox-passport-republic-api/tasks/eyyannnn/booking-payment-total.md)) |
| GCash, Maya chips | Hidden until booker payment methods are confirmed |
| Six PH cities, "Manila, Makati, Cebu…" FAQ | Live top cities with country |
| ₱ prices | `<Money>` converts to the viewer's chosen currency |
| Debuts, kiddie parties | App `EVENT_TYPES` |
| Police clearance, business permit, tax ID, Viber | Documents from the role catalog; support channels Pending |
| Messenger threads | chat threads |

### 3.5 Security and permissions

No new data or endpoints. `/earn` is public like `/earn/[role]` (not in `proxy.ts` `PROTECTED_ROUTES`). Signed-in visitors to `/` keep being redirected by `getSignedInRedirect`.

---

## 4. Architectural Data Flow & Topology

```mermaid
flowchart LR
  subgraph Server["app/page.tsx (server)"]
    R{Signed in?} -->|yes| X[redirect into app]
    R -->|no| P[prefetch landing queries:<br/>foxer-total, venues 80, events 40, events 300]
  end
  P --> H[HydrationBoundary]
  H --> JL[JourneyLanding]
  JL --> Hero[JourneyHero: globe tour + HeroSearch]
  JL --> PS[Proof strip]
  JL --> OC[Occasions]
  JL --> CI[Cities]
  JL --> EG[Featured packages / EventGrid]
  JL --> HW[How it works + FloorPlan]
  JL --> CMP[Comparison, Trust, Teaser, FAQ, CTA]
  PS & OC & CI & EG -. useEvents / useVenues / useFoxerTotal .-> Q[(React Query cache)]
  CMP -->|For businesses| E["/earn (new)"]
  E -->|role cards| ER["/earn/event · venue · provider"]
```
