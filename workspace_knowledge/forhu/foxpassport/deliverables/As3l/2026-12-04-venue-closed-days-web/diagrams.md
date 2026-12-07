---
title: Closed days while creating a venue on the web Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Closed days while creating a venue on the web Visual Diagrams & Plain-Language Guide

## 1. In plain English

When someone lists a new venue on the website, they can now mark the days it's closed right away, on a small calendar. Before, they had to wait until the venue was saved and then go to its edit page. The phone app already works this way. Guests can't book a closed day. After the venue is saved, the owner can still open or close days from the edit page, as before.

## 2. Picking closed days

```mermaid
flowchart LR
  O[Owner creates a venue] --> C[Availability calendar: clicks days to close them]
  C --> S[Save draft or Publish]
  S --> V[Venue is saved with its closed days]
  V --> B[Guest tries to book a closed day]
  B --> R[Booking refused]
  V --> E[Edit page calendar shows them as Blocked by you]
```

## 3. Glossary

| Term | Meaning |
|---|---|
| Closed day | A day the owner says the venue isn't open. Nobody can book it. |
| `blockedDates` | The list of closed days that is saved with the venue. |
| Draft | A venue saved before it's sent for review. It can't be booked yet. |
