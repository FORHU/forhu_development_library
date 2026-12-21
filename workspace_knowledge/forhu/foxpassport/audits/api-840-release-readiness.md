---
title: api#840 release readiness - audits, recovery and release plan
status: active
updated: 2026-12-20
created_by: rmValdez
updated_by: [rmValdez]
---

# api#840 release readiness

For the owner and Ian. Covers [api#841](https://github.com/FORHU/fox-passport-republic-api/pull/841), [app#606](https://github.com/FORHU/fox-passport-republic-app/pull/606) and [mobile#737](https://github.com/FORHU/fox-passport-republic-mobile/pull/737). Decisions D1 to D8 are in the [review checklist](api-840-review-checklist.md).

**Release database counted on 2026-12-20, read-only** (details below). Nothing has been merged, deployed, released, changed or sent.

## Owner decisions (2026-12-20)

| Subject | Decision |
|---|---|
| Response contract | Approved, including `address` and `addressStatus` on a started event's 409 |
| Claiming | Any active account with a verified email, from any provider. If that email is the invited one, no approval is needed |
| Forwarded links | Another verified email needs the booker's approval before the invitation is bound and the address shows. A link alone never gives access |
| The flagged Place | Not renamed without separate approval |
| Package pins | Option A: a package that leaves a private Place has no pin until its owner chooses one. No distance rule |
| Release database | Read-only counts approved. No change, migration, rename or message |
| Clients | Separate PRs with the same acceptance criteria, listed in all three |

## Release database counts

`foxpassport_dev` is the only database that a release to `main` deploys to. No production database or workflow exists yet.

| Question | Count |
|---|---|
| Packages at a private Place with a stored pin | 0 |
| Place names that hold their address | 0 |
| Place names with a number, to check by hand | 1 (1 upcoming event, 0 packages) |
| Accepted guests at a private Place without an account | 0 |

So nobody needs a message and no pin needs a cleanup today. The Place's ID is not recorded here; the owner has it in a private file on their computer. **Count again just before the release.**

## 1. Package coordinates

A package (`event_templates`) has its own public `lat`/`lng`. At a private Place they can mark the address.

**What changed:** every Prisma read returns null for a package that has a `placeId`, nested or not (`src/utils/prisma.ts`). No raw SQL in the API reads these columns. On a local copy, 808 addresses of the API were read as four kinds of viewer; an address or pin went only to people allowed to see it.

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

**When a package leaves a private Place (option A):** its stored pin is cleared in the same write, wherever it pointed, and `needsNewPin` is set. The owner has to choose a public pin, sent with `confirmPin: true`. Any other pin is ignored without an error, so older app versions can't put the old one back.

**Also closed:** a host whose access has ended no longer gets exact distances from a private Place to replacement suppliers. A few of them would be enough to work out where it is.

**If a cleanup is ever wanted (not approved, and not needed now):**
1. Copy `id`, `placeId`, `lat`, `lng` of the affected rows to a table in a separate schema that only the database owner can read. The copy holds private coordinates, so the API's database user gets no access.
2. Check that the copy's row count matches, then clear the pins in one transaction.
3. To restore, update from the copy by `id`, only where the pin is still null and `placeId` is unchanged.
4. Delete the copy after 30 days, with the owner's approval.

## 2. Late account linking

A guest who accepted before the start can link a verified account until 24 hours after the scheduled end. After the start, nobody can accept, decline or change an answer. Pending, declined and revoked invitations stay closed, as do cancelled events.

**Approved addition to the contract:** the 409 `INVITATION_CLOSED` for a started event also carries `address` and `addressStatus` for an accepted guest of a private Place. Older clients ignore it.

**When another email was invited (decided 2026-12-20):** the account asks, and the booker approves or declines in their guest list.
- A waiting request never blocks the invited guest, and the earlier yes keeps its date.
- Cancelled events, revoked invitations and the 24-hour limit apply to asking and to approving.
- Each decision is written to `audit_logs`; if that fails, it isn't made.
- A decline is final for that account until the booker sends a new link.
- The endpoints, the `accountLink` field and the error codes are in api#841.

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

Ian (`eyyannnn`) was asked to review api#841 on 2026-12-20. No review yet. The decision matrix, contract, test results and risks are in the PR. The forwarded-link question was settled by the owner and Ian was told the same day; he is asked to review `34f46514`, starting with `invitation-claim.service.ts`. Two smaller API points came out of the [design review](private-place-design-review-2026-12-20.md). Other questions for him:
1. Is hiding the pin in the database client enough, knowing that raw SQL bypasses it?
2. Are 24 hours, 7 days and 60 minutes applied correctly at their edges?

## 6. Release plan

Each step needs the owner's approval. Both apps work with today's API, so they go first.

| Step | Action | Check before the next step |
|---|---|---|
| 1 | Ian reviews api#841 | No open findings |
| 2 | Test mobile#737 on a physical phone (section 7) | Same result as on the emulator |
| 3 | Merge app#606 and mobile#737 to `staging` | CI passes |
| 4 | Release Web (app#584) | Invitations and bookings behave as before |
| 5 | Release Android (mobile#709, **on hold**) | New version available, and enough people updated |
| 6 | Run the counts again; send messages only if approved | Counts recorded here |
| 7 | Merge api#841 to `staging` | API and Web CI pass |
| 8 | Release the API (api#826). This runs three migrations | Both tables and the column exist; a linked guest sees the address; a link holder doesn't |
| 9 | Watch 503 `AUDIT_UNAVAILABLE` and 409 `INVITATION_CLOSED` for 48 hours | No rise |
| 10 | Remove the `AHEAD_OF_API` allowance from Web's permission test | Web CI passes |

- **Don't merge api#841 early.** From then on, any `staging` to `main` API release includes it.
- **Web CI** passes against the API's `staging` before and after step 7, through a named allowance for `places:reveal-address`.
- **Older Android versions after step 8:** see section 6.1. Tickets at a private Place fall back to a map search, and a pin they send for a package that left a Place is ignored.

**Rollback:** redeploy the previous API version. The new tables and column can stay; all are additive. Doing so shows addresses to link holders again, so fix forward if possible. The apps need no rollback.

### 6.1 Misleading account messages on older Android versions

Checked in the source of the last build sent to Google Play (`e560954c`, 2026-12-15) and of `main` and `staging`. They behave the same here.

| Who, on the older app | What happens on the server | What the app says |
|---|---|---|
| Signed in with the invited email, says yes | The invitation is linked and the address is sent | Correct |
| Signed in with another email, says yes | The answer is saved and the booker is asked to approve | "You're going", then "Exact address once you say yes". **Misleading:** nothing says that the host has to approve |
| Signed out, says yes | The answer is saved | The same address line. It suggests signing up only if no account holds the invitation |
| The booker, when asked to approve | The request waits | The notification arrives and its text is right, but tapping it opens nothing |

**Correction:** the "can't be linked to this account" message reported earlier exists only in earlier commits of mobile#737. No released version has it.

**No one is exposed.** The address stays hidden, the request isn't lost, and the new app and the Web show its real state.

**Resolution: release Android before the API (steps 5 to 8).** The new version works with today's API, so nobody needs to see the old text. Before step 8:

1. Confirm in Play Console which track the build is on and how many people still have an older version. The workflow uploads to the internal test track by default, so this may be testers only. **Not checked:** it needs Play Console access.
2. If older versions remain, ask those people to update, or to open the invitation link in a browser, where every state is explained. Bookers can approve on the booking page on Web.
3. If many remain, use the optional mitigation below.

**Optional mitigation, needs the owner's approval:** the API also sends the person asking a notification: "We asked the host to approve your account." Older apps show notifications, so they would read the truth there. It changes no existing response, but people on the new app would get the message twice: on screen and as a notification. Not recommended unless older versions are common.

**Not recommended:** changing existing response fields to alter the old text. An old app would show it as an address.

The `Release Android` run for `0015254b` (2026-12-17) is still waiting for approval. It doesn't contain this work; approving it would send out one more older version.

## 7. Physical phone test (mobile#737)

**Setup:** an Android phone with USB debugging on, connected to the development computer, and a debug build that uses the api#841 branch on a local test database. No real guests or addresses. `adb reverse tcp:6012 tcp:6012` lets the phone reach the local API.

| # | Do | Expect |
|---|---|---|
| 1 | Open an invitation link from another app, signed out, and say yes | The app opens; the address stays hidden, with a sign-in button |
| 2 | Sign in with the invited email and link | Back on the same invitation; the address shows |
| 3 | Open another invitation with a different account and ask the host | "We asked the host", no address |
| 4 | As the booker, tap the notification | That booking's guest list, with Approve and Decline |
| 5 | Approve while the guest's screen is open | The address appears within a minute |
| 6 | Decline another request | The guest is told; nothing to press |
| 7 | Turn on airplane mode with the address showing, then off | It goes away within a minute, then comes back |
| 8 | Remove the guest while the invitation is open | The address goes away within a minute |
| 9 | Open the ticket and its directions | The address, and a map at the right place |
| 10 | Open the ticket offline | The pass works; the location says it needs a connection |
| 11 | Lock the phone, come back after a few minutes; use large text | Nothing stale, nothing cut off |
| 12 | Choose a new pin for a package that left a private Place | The save goes through only with a new pin |
| 13 | As the booker, open the guest list of a started, then of a cancelled booking | Started: no remove button. Cancelled: nothing to change |

**Use mobile `0c9b7144` or later.** No phone was connected on 2026-12-20.

Record the phone model, Android version, mobile commit and result of each row here.

## Remaining risks

- Until the API is released, today's behaviour continues, including public package pins at private Places.
- Emails and letters already sent keep the address they had.
- Someone who was allowed to see an address can still copy it.
- **Mobile has not been tested on a physical phone.** None was connected. On an Android emulator against the api#841 branch these passed: all five statuses, sign-in and return, linking before and after the start, removal while open, the 24-hour limit, losing the connection, the ticket and directions. It found a bug the mocked tests missed (a started event stayed on a spinner, and a removed guest's address could linger); fixed in `c31c0ca5`. The approval step was tested the same way on `aca5dbba`.
- If the connection drops, both apps hide an address already on screen, within about a minute.
- One engineer wrote the API and both apps. Ian's review covers the API only.
