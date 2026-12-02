---
title: Bookings waiting for an answer, diagrams
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# Bookings waiting for an answer: diagrams

## Before

```
Book  ->  wait for the owner (24 hours)  ->  cancelled after 30 minutes, date still taken
```

## After

```
Book  ->  wait for the owner (up to 24 hours)  ->  yes  ->  24 hours to pay
                                               ->  no, or no answer  ->  ends, date free again
Book (no waiting)  ->  30 minutes to pay  ->  not paid  ->  ends, date free again
```

In plain words: a booking waits as long as the owner is allowed to take, and a booking that ends without payment gives its date back.
