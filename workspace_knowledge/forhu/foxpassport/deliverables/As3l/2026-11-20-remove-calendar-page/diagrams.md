---
title: Remove the Calendar page (api#418) — diagrams
status: active
updated: 2026-11-20
created_by: As3l
updated_by: []
---

# Remove the Calendar page (api#418) — diagrams

## Plain-language summary

The app had two places to see your bookings: the Bookings page and a separate Calendar page. The Calendar didn't always show the same bookings, which was confusing. The Calendar page and the small calendar on your dashboard are gone, so the Bookings page is the one place to check. Old Calendar links open Bookings instead. Hosts keep their own calendar in the creator dashboard.

## Before and after

```
Before:  Menu -> Calendar -> calendar view (could disagree with Bookings)
         Dashboard -> Next up | mini calendar -> "Open calendar"
After:   Menu -> (no Calendar)   Bookings tab -> My bookings / Received
         Dashboard -> Next up (full width)
         Old /calendar link -> Bookings
```

## Glossary

| Term | Plain meaning |
| :--- | :--- |
| Bookings page | The page under "Bookings" in the top bar: what you booked, and what others booked from you. |
| Redirect | An old address that now sends you to the new page automatically. |
| Creator dashboard calendar | The host's own calendar of jobs. It isn't affected by this change. |
