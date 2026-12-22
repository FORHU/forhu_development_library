---
created_by: eyyannnn
updated_by: []
updated: 2026-12-22
---

# Book a Provider's gear or service step by step: diagrams

```mermaid
flowchart LR
  W["1 of 3: When<br/>calendar, days, clash note"] -->|Next| D["2 of 3: Details<br/>how many and pick up or delivery, or where; note"]
  D -->|Next, once complete| R["3 of 3: Review<br/>tap a line to change it; price"]
  R -->|Continue to payment, signed in| P["Pay<br/>total, Secured by Stripe, terms"]
  P -->|Pay, Stripe sheet| B["You're booked"]
  R -. edit .-> W
  R -. edit .-> D
  P -. See the breakdown .-> R
```

**In plain words:** booking someone's speakers or a DJ now goes one screen at a time:
1. Pick the day.
2. Say how many and how you get them (or where the event is).
3. Check everything.
4. Pay.

The date and the total stay at the bottom the whole time.
