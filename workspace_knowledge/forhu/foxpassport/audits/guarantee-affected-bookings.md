---
title: Bookings made while the FoxPassport Guarantee was shown
status: awaiting owner decision
updated: 2026-12-29
created_by: rmValdez
updated_by: []
---

# Bookings made while the FoxPassport Guarantee was shown

The owner approved removing the Guarantee on 2026-12-29. It is gone from Web `staging` ([app#665](https://github.com/FORHU/fox-passport-republic-app/pull/665)) and stays on the live site until the next release.

**What customers read:** "If the vibe isn't as described, we've got your back with a full refund within 24 hours of the event."

**Where:** event and venue checkout on Web only, in the code since 2026-06-22 and on `main` since about 2026-06-24. Never on gear or service checkout, Mobile, the API or emails. No code ever carried it out, so removing it changes no booking.

**Who may rely on it:** anyone who paid for an event or venue booking on Web since then, and until the removal is released. The booking doesn't record whether Web or Mobile was used, so the list below includes both.

## List them

Read-only. Tried on a local copy only (6 test rows). **Not run on the shared dev or production database.**

```sql
SELECT b.id, b.status, b."createdAt", b."endAt",
       (b."endAt" + interval '24 hours' > now()) AS promise_window_open
FROM bookings b
WHERE b."createdAt" >= '2026-06-24'
  AND EXISTS (SELECT 1 FROM invoice_items ii
              JOIN payments p ON p."invoiceId" = ii."invoiceId"
              WHERE ii."sourceId" = b.id
                AND p.status::text IN ('paid', 'partially_refunded'))
ORDER BY b."endAt" DESC
```

## Still to do

| What | Who |
|---|---|
| Approve running the query on the real database, and run it | Owner, then whoever has database access |
| Decide how a refund request that quotes the Guarantee is handled for these bookings | Owner, Lawyer |

Until then, don't refuse such a request on the ground that the Guarantee was removed.
