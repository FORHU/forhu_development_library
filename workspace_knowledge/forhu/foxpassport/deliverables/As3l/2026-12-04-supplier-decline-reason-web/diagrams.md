---
title: Supplier decline on web (reason, note, block the day) Visual Diagrams & Plain-Language Guide
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Supplier decline on web (reason, note, block the day) Visual Diagrams & Plain-Language Guide

## 1. In plain English

When a venue or a Supplier can't take an event, the website now asks why, the way the phone app already does: already booked, closed (or not available), doesn't suit the event, or something else, with an optional short note. A venue can also block that day on its calendar in the same step, so nobody else books it. The person who organised the event sees the reason and the note next to the Supplier who said no, so they know what to look for in a replacement.

## 2. Saying no

```mermaid
flowchart TD
  D[Supplier clicks Decline] --> S[Why can't this host it? Pick a reason, add a note]
  S -->|Something else with no note| E[Asks for a note]
  S -->|Send| A[Decline saved with reason and note]
  A -->|venue ticked Also block the day| B{Day blocked?}
  B -->|yes| OK[Done: host and citizen are told]
  B -->|no| W[Done, but block the day from your calendar]
  A -->|not a venue, or box unticked| OK
  OK --> H[Host's booked-event page shows the reason and note]
```
