---
title: Listing status picked from the badge isn't saved (app#328) — diagrams
status: active
updated: 2026-11-19
created_by: As3l
updated_by: []
---

# Listing status picked from the badge isn't saved (app#328) — diagrams

## Plain-language summary

Each listing card on My Assets, Services and Performers has a status badge with a menu. Picking a new status (for example Paused) changed the badge, but nothing was saved. After a reload the listing was back to Available, and customers could still book it. Now picking a status saves it. If the save fails, the badge stays as it was and a message says why. Listings that are still a draft or waiting for review show their status with no menu, because review decides their status.

## Before and after

```
Before:  pick "Paused" -> badge says Paused -> reload -> Available again (still bookable)
After:   pick "Paused" -> saved -> badge says Paused -> reload -> still Paused (not bookable)
```

## What happens when a status is picked

```mermaid
flowchart LR
  A[Owner picks a status] --> B[Saved to the server]
  B -- worked --> C[Badge shows the new status]
  B -- refused --> D[Badge unchanged + message why]
  E[Draft / Pending / Rejected listing] --> F[Badge is a label, no menu]
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Status badge | The coloured pill on a listing card that shows its status. |
| Reserved / Paused | The listing stays up but can't be booked for now. |
| Unavailable | The listing is taken down. The server stores this as "archived". |
| Review | Admins check new listings (draft or pending) before they go live. |
