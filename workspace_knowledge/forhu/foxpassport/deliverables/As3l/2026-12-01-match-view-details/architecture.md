---
title: Match page View Details dead on Provider cards Feature Architecture
status: active
updated: 2026-12-01
created_by: As3l
updated_by: []
---

# Match page View Details dead on Provider cards Feature Architecture

Bug fix in `fox-passport-republic-app` on branch `fix/match-view-details`. No issue is linked (the developer chose not to create one).

## 1. Overview and objective

From `/search?type=provider`, **Plan with <name>** opens `/match/[foxerId]` (signed in). Step 1 shows up to 3 cards, each with a **View Details** hover overlay.

- On a Provider, clicking a card does nothing.
- On an Event Foxer, the card opens a popup, but it carries little detail and never links to the full package page.

The goal: every card that offers details opens them, links to the full page, and is labelled for what it is.

## 2. How it works (cause and fix)

- `src/features/match/components/MatchConfig.tsx` builds the cards (`styles`) from:
  - an Event Foxer's first 3 public packages;
  - for an Event Foxer with no packages, their venues and gear;
  - otherwise, the first 3 services.
- `openPackageDetails` handled only packages, venues and gear. A service hit `if (!templateId && !venue && !asset) return;` and nothing happened, even though the overlay still said **View Details**.
- A Foxer with nothing listed got a made-up `"<name>'s Package"` card with the same dead overlay.
- Fix:
  1. A service opens a popup built from data already loaded, like the venue and gear stand-ins, so there is no new API call.
  2. A Provider with gear but no services shows their gear.
  3. A Foxer with nothing listed gets an empty state instead of a dead card.
  4. The popup gets a **See full details** link to the existing page for the item:
     - package → `/event/{id}`
     - service → `/booking/service/{id}`
     - gear → `/booking/asset/{id}`
     - venue → `/venues/{id}`
  5. "Past Creation" becomes Package / Service / Gear / Venue.

## 3. How it integrates with the project

| Item | Data source | Full page |
| :--- | :--- | :--- |
| Package | `GET /event-templates/:id` (signed in) | `/event/[eventId]` (public, `GET /event-templates/browse/:id`) |
| Service | `GET /users/foxers/:id` → `services` | `/booking/service/[id]` |
| Gear | `GET /users/foxers/:id` → `assets` | `/booking/asset/[id]` |
| Venue | `GET /users/foxers/:id` → `venues` | `/venues/[id]` |

`FoxerProfile.tsx` already links to these routes.

## 4. Collision analysis

The change is confined to `MatchConfig.tsx`, plus a new test. Steps 2 to 4 of the match flow are unchanged; `selectedStyle` carries a service name, as it already did for services.

Follow-up, not in scope: the API's `findTemplateById` includes venue, asset and service rows without `images`, so item thumbnails in a package popup show a placeholder.
