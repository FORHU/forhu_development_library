---
title: Booking payments follow the total, diagrams
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Booking payments follow the total: diagrams

```
Citizen pays -> server works out: whose booking? still open? how much is left? which currency (event's country)?
             -> anything different from what the app sent: refused with a reason
Stripe says paid -> paid in full? yes: booking confirmed, suppliers approved
                                  no:  payment kept, booking stays unpaid, a person is told
```

In plain words: the server, not the app, decides what a booking costs and confirms it only when it is fully paid, in the money of the country where the event is.
