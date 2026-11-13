---
title: FoxPassport Outdoor Games (FoxPassport Adventures) specification
status: draft      # ready for owner review; section 14 decisions unresolved; approves the spec, not the build
updated: 2026-11-12
created_by: rmValdez
updated_by: []
---

# FoxPassport Outdoor Games (FoxPassport Adventures)

**Status: draft, ready for owner review.** The decisions in section 14 are unresolved. Approving this document approves the direction and the MVP scope, not the implementation. It is next week's product deliverable (plan: [deliverables.md](deliverables.md), phase 3) and replaces the separate "Fox Hunting and Shrine ecosystem" brief of 2026-11-12, corrected against the approved rewards rules ([xp-and-coins.md](../../../requirements/xp-and-coins.md), approved 2026-11-11), the existing roles and the actual code.

## 1. Product direction

**Outdoor Games** is the product category: real-world activities that bring people to real places. **Fox Finder** is its first game. Trail challenges and friends-only group runs come in the same MVP. Later games (treasure hunts, photo missions, community adventures) plug into the same pieces without depending on collectible Foxes.

Principle: **FoxPassport builds the mechanics; the community creates the experiences.** The server decides every capture, time, result and reward.

### Identity: collecting experiences, not creatures

Outdoor Games is about exploring real places and documenting it in the Passport, not evolving creatures or gaining levels:

| Piece | Role |
|---|---|
| **Fox Finder** | Discover the Fox |
| **Trail Challenges** | Explore the place |
| **Passport stamps** | Record the achievement |
| **Badges** | Recognize accomplishments |
| **Fox Collection** | Show discoveries across places |

### Corrections to the original brief

| Original brief | This spec | Why |
|---|---|---|
| Fox Hunting | **Fox Finder** | Our name; less like other capture games |
| Fox Shrines | **Fox Dens** (proposed, owner decision) | "Shrine" carries religious meaning in the Philippines |
| XP and levels for captures | **Removed.** Badges, Passport stamps and collection progress | XP, levels and ranks were retired 2026-11-11 |
| Tokens for free play | **No** | Tokens are paid from booking fees (the 40% budget); free activity has no fee |
| Fox evolution, duplicate economy | **Not in the MVP.** Collection milestones instead | Scope, and it reads too close to existing capture games |
| Community Admin, Moderator roles | **Not introduced** | Use existing roles and admin permissions; new roles are an owner decision |
| "Community organizers" | **Existing Organizer role**, permissions to define | Organizer already exists as a vetted helper |
| "Reuse the existing Mapbox components" | Web: Mapbox GL; phone: `flutter_map` with Mapbox tiles | The two apps use different map stacks (section 7) |

## 2. MVP scope (Phase 1)

**In:**
1. Fox definitions and artwork (admin-managed).
2. Fox spawning at **one approved pilot location** (proposed: Camp John Hay, Baguio).
3. The existing maps: web Mapbox GL; phone `flutter_map` with Mapbox tiles.
4. Server-validated Fox discovery and capture.
5. Each player's Fox collection.
6. Badges, Passport stamps and collection progress.
7. Solo trail challenges: start, checkpoints, finish, times, leaderboards, personal bests.
8. Friends-only group runs on a trail.
9. Location consent, safe-area rules, abuse reporting and basic anti-cheat.

**Out of the MVP (later phases or not at all):**
- Fox Dens and any redemption or exchange economy.
- Fox evolution.
- Tokens for free activities.
- AR.
- Complex multiplayer games (quiz battles, party games).
- Spawns or locations created by the public.
- New user roles.

## 3. What exists and is reused

| Need | Existing piece | Notes |
|---|---|---|
| Sign-in, sessions | Better Auth (bearer on mobile) | No new auth |
| Permissions | RBAC `requirePermission("<resource>:<action>")` | New permissions only, e.g. `outdoor:manage` |
| Friends | `Follow` (`status: accepted`) | Friends = mutual accepted follows |
| Visibility vocabulary | `PostVisibility` (`public`, `followers`, `only_me`) | Same idea for runs |
| Badges | `Badge`, `UserBadge` (unique per passport and badge) | New badges for Fox Finder and trails |
| Passport stamps | `PassportStamp` | **Needs a change:** `bookingId` is required and unique today, so stamps exist only for bookings (section 8) |
| Places | `locations` module (PH geography), `Venue` | Pilot place is a new "Place"; a partner venue can link later |
| Reports | `reports` module | Reuse for reporting a bad spot or a cheater |
| Phone location | `geolocator` (already in `pubspec.yaml`) | Foreground only |
| Phone map | `flutter_map` with Mapbox raster tiles (e.g. `service_area_map.dart`) | Markers, polylines, circles |
| Web map | `mapbox-gl`, `react-map-gl` | Admin setup screens and public pages |
| Realtime | Existing socket layer | Only if a live group-run view is wanted (not MVP) |

Not reusable as-is: Events are paid bookings (organizer, invoice, fees), and the public events list is not on the server yet (mobile#416). Group runs are therefore **not** Events in the MVP (section 6).

## 4. Shared pieces (built once)

- **Place**: a named area (e.g. "Camp John Hay"), with an outline, status (`draft`, `live`, `paused`) and opening hours if any.
- **Spot**: a point inside a Place with a radius (metres) and an optional QR code. Trail start, finish and checkpoints are spots; so is each Fox spawn point.
- **Presence check** (server): accepts "I'm at spot X" only when:
  - the GPS fix is recent (≤ 30 s) and inside the radius;
  - the reported accuracy is good enough (e.g. ≤ 30 m);
  - the speed since the previous accepted fix is plausible for walking or running (configurable, e.g. ≤ 25 km/h);
  - Android's mock-location flag (`isMocked`, sent by the app) is not raised. This is a **risk signal only**: it can be absent on a spoofed device, and the app reports it, so it can't prove a fix is genuine;
  - or, at spots with a QR code, a valid QR token **plus** a GPS fix inside the radius (section 11). A QR scan alone is never enough.
- **What this promises:** server-side validation and risk detection (rules above, plus flags for impossible patterns in section 11). It does **not** promise perfect prevention of GPS spoofing; no app can.
- **Rewards hook**: on a counted event, the server grants badges and stamps through the passport and achievement code. No Tokens (section 8).

## 5. Fox Finder

### Fox definitions (admin)
Name, description, artwork, rarity (`common`, `uncommon`, `rare`; owner may rename), optional element or theme, active window, and the Places it can appear in.

### Spawns
- A spawn is a Fox at a Spot for a time window. Spawns are **only** on admin-approved Spots in a live Place, on public, safe paths.
- MVP: a fixed set of Spots per Place, with a schedule (e.g. a few rotate daily). No random spawns in the open.
- The map shows a **hint area** (a circle larger than the spot), never the exact point.

### Capture lifecycle
1. The phone shows available hint areas in the Place.
2. The player walks there; the app sends a presence check for that spawn.
3. The server validates presence (section 4) and that the spawn is active and not already caught by this player.
4. The server records the catch (unique per player and spawn window), adds it to the collection and evaluates badges and stamps.
5. The phone shows the result. The client never decides a catch.

### Collection
- Catches are kept permanently. Repeat catches of the same Fox count as quantity, not separate items.
- Collection progress per Place ("Camp John Hay: 7 of 10") and overall.
- Milestones give badges, e.g. "First Fox", "All foxes of Camp John Hay", "5 rare foxes".

## 6. Trail challenges and group runs

### Trails (admin in the MVP)
A Trail is a Place plus an ordered list of Spots: start, checkpoints, finish. Plus length, difficulty and a safety note. A trail is **versioned**: once anyone has attempted it, changing spots or rules creates a new version, and old results stay on the old version.

### Solo run
1. At the start spot, the player taps Start; the server opens an attempt (presence checked).
2. The phone records location only while the attempt is active (foreground service with a notification on Android).
3. At each checkpoint, the phone sends a presence check; the server checks order and timing.
4. At the finish, the server validates the whole attempt (all checkpoints, plausible speeds, total time) and marks it `verified` or `rejected`, with a reason.
5. Verified attempts go on the trail's boards (this week, this month, all time) and set personal bests.

### Group run (friends-only)
- A citizen creates a run on a trail: start time, meeting point, capacity, visibility `friends` (mutual follows), `invite` (link or code) or `public` (owner decision).
- Members join; the meeting point is shown only to members.
- **Start window:** a group run has one shared start window set by the creator (e.g. 7:00 to 7:30). Each member starts their own attempt at the start spot within that window; an attempt started outside it counts as a normal solo run, not for the group. (Proposal; owner may prefer one shared mass start.)
- Each member's attempt is a normal solo attempt linked to the run, so the same checks apply.
- Results show within the group. A friends-only result goes on the public board only if the runner allows it.
- The creator can remove a member; anyone can report.

### Safety for timed runs
- Show "fastest" boards next to "most improved" and "completed" counts, so speed isn't the only goal.
- A safety note on every trail; speed checks reject vehicle-like speeds.
- Top times can be held for review before they appear.

## 7. Maps

- **Web** (`fox-passport-republic-app`): Mapbox GL via `react-map-gl`. Used for admin setup (draw a Place, drop Spots, order trail checkpoints) and public trail and Place pages.
- **Phone** (`fox-passport-republic-mobile`): `flutter_map` with Mapbox tiles, as in `service_area_map.dart`. Used for gameplay: hint areas, trail line, checkpoints, the player's own position.
- Both read the same API; no game rule lives in either app.
- Marker categories: Fox hint area, trail start, checkpoint, finish. Show by zoom level; don't cluster hint areas away.
- Never show other players' positions.

## 8. Rewards (aligned with 2026-11-11)

- **Badges**: new rows in `Badge`, granted once per passport (`UserBadge` is unique per passport and badge).
- **Passport stamps**: one per Place completed (all foxes) and per trail first finished. **Schema change needed**: `PassportStamp.bookingId` becomes optional, with a `source` (`booking`, `outdoor`) and optional `outdoorPlaceId` / `trailId`.
  - **Uniqueness:** booking stamps keep `@@unique(bookingId)` (unchanged behavior). Outdoor stamps are unique per passport and Place (`passportId` + `outdoorPlaceId`) and per passport and trail (`passportId` + `trailId`), as partial unique indexes, so the same Place or trail can never stamp twice, even with two requests at once.
  - Existing booking stamps and the screens that show them keep working; the migration only adds nullable columns and indexes.
- **Collection progress and leaderboards**: as above.
- **No Tokens and no XP.** Exception to decide: a partner-funded voucher at a partner venue (owner decision; would come with Partner experiences, not the MVP).
- Nothing purchasable affects catches, times or boards.

## 9. Data (proposal; check against Prisma conventions before building)

- `OutdoorPlace` (name, outline, status, city).
- `OutdoorSpot` (placeId, lat, lng, radiusM, kind `fox` | `trail`, qrSecret?, status).
- `FoxDefinition` (name, description, artwork, rarity, theme?, active window).
- `FoxSpawn` (foxId, spotId, startsAt, endsAt).
- `FoxCatch` (userId, spawnId, foxId, caughtAt, method `gps` | `qr`; unique userId + spawnId).
- `Trail` + `TrailVersion` (placeId, ordered spot ids, length, rules, status).
- `TrailAttempt` (userId, trailVersionId, groupRunId?, startedAt, finishedAt, status `active` | `verified` | `rejected`, rejectReason, durationMs).
- `TrailCheckpointHit` (attemptId, spotId, at, lat, lng, accuracyM).
- `GroupRun` + `GroupRunMember` (creatorId, trailVersionId, startsAt, meetingPoint, capacity, visibility).
- `PassportStamp` change (section 8).
- Raw GPS fixes are kept only as long as needed for the check, then reduced to the checkpoint hits.

## 10. API (proposal)

Player:
- `GET /outdoor/places`, `GET /outdoor/places/:id` (hint areas, trails, my progress)
- `POST /outdoor/spawns/:id/catch` (fix or QR token) → result
- `GET /outdoor/me/collection`
- `POST /outdoor/trails/:id/attempts` (start) → attempt
- `POST /outdoor/attempts/:id/checkpoints` (spot, fix)
- `POST /outdoor/attempts/:id/finish` → verified or rejected
- `GET /outdoor/trails/:id/leaderboard?period=week|month|all`
- `POST /outdoor/group-runs`, `POST /outdoor/group-runs/:id/join`, `GET /outdoor/group-runs/:id`

Admin (`outdoor:manage`): CRUD for places, spots, Fox definitions, spawns and trails; pause a place; review held results.

Every write is authenticated; catches and finishes are idempotent (same request twice = one result).

## 11. Anti-cheat, safety and privacy

- Location only with explicit consent, only while a catch or run is active; no background tracking otherwise.
- Spots only on public, safe paths; none on roads, private land or closed areas; the pilot place's permission first.
- Presence checks as in section 4. A printed, static QR can be photographed and shared, so QR codes are never trusted alone:
  - **Rotating signed tokens** where the spot has a screen (partner venue tablet): the code changes every short interval (e.g. 60 s) and is signed by the server, which accepts each token once per player.
  - **Static printed codes** (e.g. on a trail sign) only together with a GPS fix inside the spot's radius, and once per player per spawn window.
- Outdoor stamps and badges are granted in a transaction against unique constraints (section 8), so duplicate or simultaneous requests grant once.
- Rate limits on catch and checkpoint calls; flag accounts with impossible patterns for review.
- Players' locations and routes are never shown to anyone; boards show times and names only.
- Report flow through the existing `reports` module.

## 12. Screens

**Phone (Flutter), new feature `lib/features/outdoor_games/`:**
1. Outdoor tab or entry from Home: Places near me.
2. Place map: hint areas, trails, my progress.
3. Catch screen: approach, catch, result.
4. My Foxes: collection and milestones.
5. Trail page: map, details, safety note, board, Start.
6. Run in progress: timer, next checkpoint, distance.
7. Run result: time, verified or rejected, personal best.
8. Group runs: create, invite, join, results.
9. Location consent explainer.

**Web (Next.js):**
1. Admin: Places, Spots, Fox definitions, spawns, trails (Mapbox GL editors); held results.
2. Public: trail and Place pages with boards (shareable).

## 13. Phases and acceptance

| Phase | Scope | Done when |
|---|---|---|
| 0. Spec (week of 2026-11-16) | This document, owner decisions, a phone prototype walked on one real route, issues on board #29 | Owner decisions recorded; prototype results written down; issues created with owners |
| 1. MVP | Sections 2 to 12 at the pilot place | See "MVP acceptance tests" below |
| 2. Partner experiences | Partner venues host spots and trails; partner-paid vouchers; Fox Dens if approved | Owner decisions on monetization and Dens |
| 3. Community-created | Organizer-created trails and hunts with review; public challenges | Organizer permissions defined; moderation in place |
| 4. Advanced | Seasonal hunts, more games (photo, quiz), live group view, AR if ever | Later |

### MVP acceptance tests

Server integration tests, plus a walk of the pilot route on a real phone:

1. **Capture location:** a catch succeeds inside the spot's radius and fails from 200 m away.
2. **Mock location:** a fix flagged as mock is rejected or held for review (risk signal, section 4).
3. **Duplicate capture:** the same catch sent twice, or twice at the same moment, records one catch.
4. **Replayed QR:** a rotating token used a second time, or after it expired, is refused; a static code without a GPS fix inside the radius is refused.
5. **Skipped checkpoint:** a run missing a checkpoint, or in the wrong order, is rejected with a reason.
6. **Vehicle speed:** a run with car-like speed between checkpoints is rejected.
7. **Interrupted run:** a run abandoned or cut off (app closed, no signal) stays `active` until a timeout, then ends as not finished; it never becomes `verified`, and the player can start a new attempt.
8. **Friends-only visibility:** a friends-only run and its results are invisible to non-friends.
9. **Stamps and badges once:** finishing all Foxes of the Place gives its badge and stamp once, including for simultaneous requests; booking stamps are unaffected.
10. **No Tokens, no XP:** no Outdoor Games action creates a reward ledger entry.
11. **Location stops:** location tracking stops when the run ends or is cancelled.
12. **Later, if redemption is introduced** (Fox Dens, Phase 2+): two simultaneous redemptions of the same item consume it once.

## 14. Owner decisions

- [ ] **Rewards:** badges, stamps and collection progress only? Any permitted role for Tokens (e.g. partner-paid vouchers later)?
- [ ] **Roles:** are any new roles needed, or do admin permissions and Organizer cover it?
- [ ] **Naming:** approve or reject "Fox Dens" (instead of "Shrines"); confirm "Fox Finder" and "Outdoor Games".
- [ ] **Monetization:** partner-funded spots, vouchers and sponsored trails: when and how.
- [ ] **Pilot location:** Camp John Hay or another.
- [ ] **Permission:** written permission from the pilot location's operator.
- [ ] **Organizer:** what Organizers may create (trails, hunts) and what needs review.
- [ ] **Group run visibility:** allow `public` group runs in the MVP, or friends and invite only?
- [ ] **Group run start:** one shared start window with individual starts (proposed), or a single mass start?

## 15. Risks and dependencies

- **Look and feel too close to existing capture games:** keep FoxPassport's own identity (trails, passport stamps, keyhole fox), no evolution in the MVP.
- **GPS spoofing on Android:** cannot be fully prevented. Checks and risk flags reduce it; QR plus GPS at key spots is stronger; top results can be held for review.
- **Battery and background limits:** foreground service only during a run.
- **Stamps schema change** (section 8) touches the passport; needs care with the existing booking stamps.
- **Capacity:** the team is booked until 2026-11-20; the MVP needs owners after that.
- **Events dependency** only if group runs later become free Events (needs ₱0 bookings end to end and the public events list, mobile#416).
