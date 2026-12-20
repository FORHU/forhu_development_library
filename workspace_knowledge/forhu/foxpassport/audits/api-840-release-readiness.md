---
title: api#840 release readiness - audits, recovery and release plan
status: active
updated: 2026-12-20
created_by: rmValdez
updated_by: [rmValdez]
---

# api#840 release readiness

For the owner and Ian. Covers [api#841](https://github.com/FORHU/fox-passport-republic-api/pull/841), [app#606](https://github.com/FORHU/fox-passport-republic-app/pull/606) and [mobile#737](https://github.com/FORHU/fox-passport-republic-mobile/pull/737). Decisions D1 to D8 are in the [review checklist](api-840-review-checklist.md).

**Nothing here has run on a shared or release database.** The queries were tried on made-up rows in a local database. Real counts are `Pending` until the owner approves access.

## Approvals needed

| # | Approval | Recommendation |
|---|---|---|
| A1 | Run the three read-only queries below on the release database | Approve, through a read-only account |
| A2 | Delete stored package pins | Don't. It is no longer needed |
| A3 | Contact creators of Places whose name holds the address | Decide after A1 |
| A4 | Contact affected guests (D8) | Decide after A1 |
| A5 | Merge, deploy and release, each on its own | After Ian's review |

## 1. Package coordinates

A package (`event_templates`) has its own public `lat`/`lng`. At a private Place they can mark the address.

**What changed:** the API no longer deletes them. Every Prisma read returns null for a package that has a `placeId`, nested or not (`src/utils/prisma.ts`). No raw SQL in the API reads these columns. The migration only adds the `place_address_grants` table.

**Redundant or set by hand?** The table doesn't record where a pin came from, so this can only compare it with the Place:
- *same spot* or *near*: likely redundant, and revealing;
- *somewhere else*: probably set on its own, or left from an earlier location.

```sql
SELECT t.status,
       CASE WHEN t.lat IS NULL OR t.lng IS NULL THEN 'no full pin'
            WHEN abs(t.lat - p.lat) < 0.00001 AND abs(t.lng - p.lng) < 0.00001 THEN 'same spot as the Place'
            WHEN abs(t.lat - p.lat) <= 0.01 AND abs(t.lng - p.lng) <= 0.01 THEN 'near the Place (about 1 km)'
            ELSE 'somewhere else' END AS pin,
       count(*) AS packages, count(DISTINCT t."ownerId") AS owners
FROM event_templates t JOIN places p ON p.id = t."placeId"
GROUP BY 1, 2 ORDER BY 1, 2;
```

**One deletion remains, by design:** when an owner moves a package away from a Place, a stored pin within about 1 km of that Place is cleared. Otherwise it would become public again. A pin elsewhere is kept.

**If a cleanup is ever wanted (A2, not approved):**
1. Copy `id`, `placeId`, `lat`, `lng` of the affected rows to a table in a separate schema that only the database owner can read. The copy holds private coordinates, so the API's database user gets no access.
2. Check that the copy's row count matches, then clear the pins in one transaction.
3. To restore, update from the copy by `id`, only where the pin is still null and `placeId` is unchanged.
4. Delete the copy after 30 days, with the owner's approval.

## 2. Late account linking

A guest who accepted before the start can link a verified account until 24 hours after the scheduled end. After the start, nobody can accept, decline or change an answer. Pending, declined and revoked invitations stay closed, as do cancelled events.

**Added to the approved contract:** the 409 `INVITATION_CLOSED` for a started event also carries `address` and `addressStatus` for an accepted guest of a private Place. Older clients ignore it.

## 3. Existing Place names

New and edited names are checked; existing ones are not. This finds names that hold the address, with the same rule as the API, plus names with any number to check by hand. It returns no name or address.

```sql
WITH n AS (
  SELECT p.id, p."creatorId", p."archivedAt",
         ' ' || trim(regexp_replace(lower(regexp_replace(normalize(p.name, NFKD), '[\u0300-\u036f]', '', 'g')), '[^[:alnum:]]+', ' ', 'g')) || ' ' AS name,
         trim(regexp_replace(lower(regexp_replace(normalize(p."addressLine", NFKD), '[\u0300-\u036f]', '', 'g')), '[^[:alnum:]]+', ' ', 'g')) AS whole,
         trim(regexp_replace(lower(regexp_replace(normalize(split_part(p."addressLine", ',', 1), NFKD), '[\u0300-\u036f]', '', 'g')), '[^[:alnum:]]+', ' ', 'g')) AS first
  FROM places p
), hit AS (
  SELECT *, CASE
      WHEN (whole ~ '[[:alpha:]]' AND strpos(name, ' ' || whole || ' ') > 0)
        OR (first ~ '[0-9]' AND first ~ '[[:alpha:]]' AND strpos(name, ' ' || first || ' ') > 0) THEN 'holds the address'
      WHEN name ~ '[0-9]' THEN 'has a number: check by hand' END AS finding
  FROM n
)
SELECT h.id, h."creatorId", h.finding, h."archivedAt" IS NOT NULL AS archived,
       (SELECT count(*) FROM events e WHERE e."placeId" = h.id AND e."endAt" > now()) AS upcoming_events,
       (SELECT count(*) FROM event_templates t WHERE t."placeId" = h.id) AS packages
FROM hit h WHERE finding IS NOT NULL ORDER BY finding DESC, upcoming_events DESC;
```

It can't find a street without a house number ("Mabini Street hall"), a landmark or a nickname.

**Proposed remediation, with no automatic rename:**
1. Handle Places with upcoming events first.
2. Ask the creator to rename it, saying the name is public. Draft: *"The name of one of your places seems to include its street address. Everyone can see a place's name, so please change it to something like 'Our garden'."*
3. No answer before the next event: the owner decides case by case.

**Gap:** neither app can edit a Place yet, so a creator can't rename one themselves. Either support does it with the creator's agreement, or editing is built first.

## 4. Affected guests (D8)

Guests who accepted without an account see the address today. After release they have to sign in or link first. They stay accepted.

```sql
SELECT CASE WHEN e."startAt" <= now() THEN 'started, still open' WHEN e."startAt" <= now() + interval '7 days' THEN 'within 7 days' ELSE 'later' END AS starts,
       count(*) AS guests, count(DISTINCT e.id) AS events,
       count(*) FILTER (WHERE a.email IS NULL) AS without_email,
       count(*) FILTER (WHERE EXISTS (SELECT 1 FROM users u WHERE lower(u.email) = lower(a.email))) AS already_have_an_account
FROM booking_attendees a
JOIN bookings b ON b.id = a."bookingId"
JOIN events e ON e.id = b."eventId"
WHERE a."inviteStatus" = 'accepted' AND a."userId" IS NULL
  AND e."placeId" IS NOT NULL AND e."endAt" > now() - interval '24 hours'
  AND e."eventStatus" <> 'cancelled' AND b.status IN ('confirmed', 'active', 'completed')
GROUP BY 1 ORDER BY 1;
```

**Communication plan** (nothing is sent without approval):

| When | Who | What |
|---|---|---|
| 7 days before the API release | Affected guests with an email | "You're still going. To see the exact address, open your invitation and sign in or create an account" |
| Same day | Their bookers | The same, naming nobody, so they can help guests without an email |
| 24 hours before each event | Guests still not linked | One reminder |

No message contains the address, and each says the guest doesn't have to accept again. Only hashes of invitation links are stored, so a new message can't repeat the old link. Resending creates a new one and stops the old one, so either the message points to the original email or a resend is approved. If the count is small, support can contact them directly.

## 5. Independent review

Ian reviews api#841. The decision matrix, contract, test results and risks are in the PR. Questions for him:
1. Anyone signed in with a verified account who holds an unclaimed invitation link can claim it, even with another email than the invited one. This rule is from 2026-12-04. With private addresses, is holding the link still enough?
2. Is hiding the pin in the database client enough, knowing that raw SQL bypasses it?
3. Are 24 hours, 7 days and 60 minutes applied correctly at their edges?

## 6. Release plan

Each step needs the owner's approval. Both apps work with today's API, so they go first.

| Step | Action | Check before the next step |
|---|---|---|
| 1 | Ian reviews api#841 | No open findings |
| 2 | Run the queries (A1), decide A3 and A4 | Counts recorded here |
| 3 | Merge app#606 and mobile#737 to `staging` | CI passes |
| 4 | Release Web (app#584) | Invitations and bookings behave as before |
| 5 | Release Android (mobile#709, **on hold**) | New version available, and enough people updated |
| 6 | Send the approved messages | Delivery checked |
| 7 | Merge api#841 to `staging`, then at once add `places:reveal-address` to Web's `src/shared/constants/permissions.ts` | Web CI passes |
| 8 | Release the API (api#826). This runs the migration | Table exists; a linked guest sees the address; a link holder doesn't |
| 9 | Watch 503 `AUDIT_UNAVAILABLE` and 409 `INVITATION_CLOSED` for 48 hours | No rise |

- **Don't merge api#841 early.** From then on, any `staging` to `main` API release includes it.
- **Web CI fails between the two halves of step 7**, because it compares its permissions with the API's `staging`.
- **Older Android versions after step 8:** they say "Exact address once you say yes" even after a yes, and tickets at a private Place fall back to a map search. Those guests can use the Web link.

**Rollback:** redeploy the previous API version. The new table can stay. Doing so shows addresses to link holders again, so fix forward if possible. The apps need no rollback.

## Remaining risks

- Until the API is released, today's behaviour continues, including public package pins at private Places.
- Emails and letters already sent keep the address they had.
- Someone who was allowed to see an address can still copy it.
- The Mobile changes were tested with mocked responses, not on a device.
- One engineer wrote the API and both apps. Ian's review covers the API only.
