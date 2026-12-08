---
title: Event Package Contents Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Event Package Contents Feature Architecture

## 1. Feature Overview & Objectives

app#466 (part of app#465): the Citizen's event page lists what a package includes, each line saying what it is and who supplies it, built only from the package.

## 2. How The New Feature Works

- **API (PR api#624):** `EventTemplateRepo.findTemplateById` (and `updateTemplate`'s matching include) adds each gear and service owner as `{ id, name, username }` (`ITEM_PROVIDER`).
- **Web (PR app#501):** `packageContents(template)` (`src/app/event/[eventId]/_hooks/packageContents.ts`) builds the lines: Event Foxer (template owner), venue(s) with city, the host's Place with city, services (`Service · <category>`), gear (`<category> × qty`), with provider and `isOptional`. `EventInclusions` shows kind, name, "by <provider>", optional tag, description; heading "What's in this package".

## 3. How It Collides & Integrates With The Project

- `findTemplateById` also feeds the price breakdown and the owner's builder; the added `owner` objects don't change pricing (140 template/package/pricing tests pass).
- The draft preview still uses the builder store's items (unchanged).
- Works without api#624 (no "by …" line).
- Siblings: app#467 (Design Custom Experience; open decision on who chooses providers), app#468 (header, PR app#500), app#469 (package builder).

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  A[GET /event-templates/browse/:id] --> B[template + items + item owners]
  B --> C[packageContents]
  C --> D[EventInclusions: What's in this package]
```

### 4.2 Runtime Sequence Diagram

Unchanged: server-rendered initial template, client hook derives the lines.

## 5. Data Contracts & Interfaces

`TemplateResource.owner?: { id, name, username }`; template items gain optional `quantity`, `isOptional` in the web type.

## 6. Security, Permissions & Access Control

Provider name and username only (already public on Foxer profiles); the existing test asserts no owner email appears in any public listing response.
