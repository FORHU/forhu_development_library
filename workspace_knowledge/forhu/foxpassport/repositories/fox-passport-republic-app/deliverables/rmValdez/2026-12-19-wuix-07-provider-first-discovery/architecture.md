---
title: WUIX-07 Provider-first discovery Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-19
created_by: rmValdez
updated_by: []
---

# WUIX-07 Provider-first discovery Feature Architecture

Issue: [app#586](https://github.com/FORHU/fox-passport-republic-app/issues/586) · Spec: WUIX-07 in
[implementation-roadmap.md](../../../../../ui-ux-research/05-evaluation-and-implementation/implementation-roadmap.md) ·
Agent: Claude (Web UI/UX) · Branch: `feat/wuix-07-provider-first-discovery`

---

## 1. Feature Overview & Objectives

Owner direction (2026-12-18): Providers are a primary discovery category; Services/Talent and Gear
are offerings a Provider owns. The Web must let a Citizen find a Provider, see everything that
Provider offers, and book any single offering directly, inside the existing `/search` and
`/foxer/[id]` routes.

## 2. How The New Feature Works

- **`/search`:** Providers become the home of offerings. Gear and Talent stop being peer tabs and
  become offering views inside Providers (decision D1). Existing `?type=gear` / `?type=service`
  links open those views, so no link breaks.
- **Provider card (search):** photos, tags, description and a count drawn from both Services and
  Gear (`3 services · 2 gear`), so a Gear-only Provider no longer looks empty.
- **Offering rows (search):** each row names its Provider and links to its own booking page
  (`/booking/service/[id]` or `/booking/asset/[id]`), with a secondary link to the Provider.
- **`/foxer/[id]`:** both "Services & Talent" and "Gear" sections render when present; tags,
  portfolio and counts combine. Booking links are unchanged.

## 3. How It Collides & Integrates With The Project

| Area | Impact |
|---|---|
| Routes, navigation, page structure | Unchanged. Tabs inside `/search` change (D1); URLs keep working |
| API / contracts | None. `/users/foxers` already returns up to 3 services and 3 assets per Provider (`users.repository.ts`); `/asset/browse` and `/service/browse` return item ids |
| Web data layer | `src/features/search/api/search.ts` `itemsToRows` drops the item id; adding `id` and `kind` to `ProviderRow` is needed for direct links. Codex-owned path (decision D2) |
| Booking, pricing, payment, auth | Untouched; links reach existing routes, which keep their own checks |
| Open PRs | None touch these files (2026-12-19: only release PR #584 open in app) |
| Mobile | Mobile #725 (merged) moved to "Providers with categories"; use matching names (D3). No Mobile change |
| Codex queue | Item booking-history and Mobile item cancellation remain Codex work, not part of this task |

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  SP[/search page.tsx/] --> SC[SearchClient]
  SC -->|tabs: All, Event Foxers, Providers| TS[TypeSection]
  TS --> EFL[EventFoxersSection: Provider card]
  TS --> PL[ProviderList: offering rows]
  SC -. fetch .-> API1["/users/foxers?roleType=providerFoxer"]
  SC -. fetch .-> API2["/asset/browse, /service/browse"]
  FP[/foxer/[id] page.tsx/] --> FPR[FoxerProfile]
  FPR --> SVC[Services & Talent section]
  FPR --> GR[Gear section]
  PL -->|item link| BS["/booking/service/[id]"]
  PL -->|item link| BA["/booking/asset/[id]"]
  SVC --> BS
  GR --> BA
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  actor C as Citizen
  participant S as /search (Providers)
  participant P as /foxer/[id]
  participant B as /booking/service|asset/[id]
  C->>S: opens Providers (or old ?type=gear link)
  S-->>C: Provider cards with combined offerings; offering rows by Provider
  alt picks a Provider
    C->>P: View profile
    P-->>C: Services & Talent and Gear sections
    C->>B: Book an offering
  else picks an offering row
    C->>B: Book directly (no Event, Venue or Package)
  end
```

## 5. Data Contracts & Interfaces

- No API change. Web type change only if D2 is approved: `ProviderRow` gains `id: string` and
  `kind: "asset" | "service"`, filled in `itemsToRows` from the browse item.
- URL contract kept: `type=provider|gear|service|event_foxer`, `page`, `q`, `city`, `category`,
  `specialty`, `maxPrice`.

## 6. Security, Permissions & Access Control

Public catalog data only. No new requests, no session changes. Booking routes keep their own
authorization, availability and server-side pricing. Caching of public catalog fetches unchanged.
