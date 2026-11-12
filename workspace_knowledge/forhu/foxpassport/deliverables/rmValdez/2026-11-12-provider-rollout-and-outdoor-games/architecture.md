---
title: Provider Rollout Close-out and Outdoor Games Plan Feature Architecture
status: active
updated: 2026-11-12
created_by: rmValdez
updated_by: []
---

# Provider Rollout Close-out and Outdoor Games Plan Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-12-provider-rollout-and-outdoor-games/architecture.md`.
The Provider close-out is verification and bug fixing with no new design. This file is mainly the **proposed** design for the Outdoor Games. It is a starting point for the spec, not approved.

---

## 1. Feature Overview & Objectives

- **Purpose:** give citizens reasons to visit real places: run a trail and beat a time, run with friends, and find foxes hidden around a place (e.g. the Yellow Trail and Camp John Hay in Baguio).
- **Scope:**
  - `fox-passport-republic-mobile`: game screens, GPS and QR.
  - `fox-passport-republic-api`: places, runs, catches, checks and leaderboards.
  - `fox-passport-republic-app`: admin screens to set up trails and foxes.

## 2. How The New Feature Works

**Shared pieces (built once):**
- **Place:** a named area with a map position, e.g. "Camp John Hay".
- **Spot:** a point within a place, with a radius and an optional QR code. Trail start, finish and checkpoints are spots; so is each fox.
- **Presence check:** the server accepts "I'm at spot X" only with a recent GPS fix inside the radius (or a valid QR scan), a plausible speed since the last fix, and no mock-location flag from Android.
- **Rewards hook:** badges and Passport stamps through the existing achievements and passport code; Tokens only if the owner decides otherwise (deliverables section 4).

**Trail runs:**
- `Trail` (place, start spot, finish spot, ordered checkpoints, length) and `TrailRun` (user, trail, startedAt, finishedAt, status, route summary).
- The phone records GPS only while a run is active and sends checkpoints as it passes them.
- The server validates the order, timing and speed, then sets the run `verified` or `rejected`.
- Leaderboards per trail: fastest this week, this month and all time, plus personal bests.

**Group runs:**
- `GroupRun` (creator, trail, startsAt, meeting point, capacity, visibility `public | friends | invite`) and `GroupRunMember`.
- "Friends" = mutual `Follow` with `status: accepted` (the `Follow` model already exists).
- The visibility values follow `PostVisibility` (`public`, `followers`, `only_me`).
- Each member's run is a normal `TrailRun` linked to the group, so results come from the same checks.

**Fox Finder:**
- `Hunt` (place, active window, optional partner) with `Fox` spots (rarity, hint area) and `FoxCatch` (user, fox, caughtAt; unique per user and fox).
- The map shows a rough hint circle, not the exact spot. Catching runs the presence check.
- Finding every fox in a hunt gives a badge and a stamp.

## 3. How It Collides & Integrates With The Project

- **Events and bookings:**
  - `Event` is a paid booking flow: organizer, invoice, platform and processing fees, approval.
  - The rewards code already handles ₱0-fee bookings: 0 Tokens, and they don't release Pending Tokens (`reward.service.ts`).
  - Not verified: whether checkout completes a ₱0 booking without Stripe.
  - If it does, a group run could be a free Event with a new visibility field. If not, `GroupRun` stays separate (the design above).
- **Rewards budget:** free activity has no platform fee, so paying Tokens would break the "40% of the fee" budget in [xp-and-coins.md](../../../requirements/xp-and-coins.md). Hence badges and stamps by default.
- **Milestones (RR-6, Ian):** count bookings and attendance. Outdoor Games add their own badges and don't feed the booking milestones, so the two don't collide.
- **Location data:** routes are personal data. Store a summary (checkpoints and times), not the full trace. Keep raw fixes only briefly for checks, and show nobody else a route.
- **Mobile:** `geolocator` and `flutter_map` are already in `pubspec.yaml`. Adding QR needs a scanner package (new dependency; ask first per the mobile rules). Background location needs Android permissions and a foreground notification while a run is active.
- **Boundaries:** game logic in a new mobile feature folder (`lib/features/outdoor_games/`), no imports from other features (mobile rule). Server logic in its own API module, with checks on the server and never trusted from the phone.

## 4. Architectural Data Flow & Topology

```mermaid
sequenceDiagram
  participant P as Phone app
  participant A as API
  participant D as Database
  P->>A: Start run (trail, first GPS fix)
  A->>D: TrailRun status active
  loop each checkpoint
    P->>A: At spot (GPS fix or QR)
    A->>A: Presence check (radius, speed, mock flag, order)
  end
  P->>A: Finish
  A->>A: Validate total time and path
  A->>D: TrailRun verified / rejected; personal best; leaderboard
  A->>D: Badge and stamp (no Tokens by default)
  A-->>P: Result, time, place on the board
```

## 5. Provider close-out (no new design)

- Mobile #415 replaces the leaderboard's Gear, Services and Performers roles with one Providers role (`providerFoxer`), the only role the API has for them, and makes the role bar fixed.
- `GET /events/browse` (mobile home) doesn't exist in the API. Fix either by pointing mobile at an existing endpoint or by adding it to the API; decide under FP-7.
