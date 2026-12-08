---
title: Public Place Stamps Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Public Place Stamps Feature Architecture

## 1. Feature Overview & Objectives

api#622: other viewers of a public profile must see a Place stamp's name and city.

## 2. How The New Feature Works

`UsersService.getPublicProfile` builds others' stamps from an allow-list (2026-10-26, so stamps never show *when* someone was somewhere). The list gains the location snapshot written at stamping (api#522): `locationType`, `locationName`, `locationCity`.

## 3. How It Collides & Integrates With The Project

- Repository select already returns these fields (`users.repository.ts`); only the service's allow-list changes.
- Web (`PublicCitizenProfileView`) and mobile (`citizen_profile.dart`) already read `locationName`/`locationCity` first: no client change.
- The profile cache holds the full row; the allow-list is applied after it, per viewer, as before.

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  R[findPublicCitizenProfile: full stamps] --> S{viewer is owner?}
  S -- yes --> F[full stamps]
  S -- no --> A[allow-list: id, venueId, venue, locationType, locationName, locationCity]
```

### 4.2 Runtime Sequence Diagram

Unchanged request flow.

## 5. Data Contracts & Interfaces

Public stamp shape gains three fields; nothing removed.

## 6. Security, Permissions & Access Control

Still private to others: dates (`createdAt`, `eventDate`), event (`eventName`, `eventId`), free-text `location`, `imageUrl`, `placeId`, any address.
