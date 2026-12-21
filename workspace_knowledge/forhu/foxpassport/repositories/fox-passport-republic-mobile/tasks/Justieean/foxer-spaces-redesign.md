---
title: Foxer spaces redesign (Venue, Event, Gear, Services, profiles)
status: active
created: 2026-12-21
updated: 2026-12-21
created_by: Justieean
updated_by: []
owner: Justieean
---

# Foxer spaces redesign (Venue, Event, Gear, Services, profiles)

## Status and resume point

- **State:** in progress. Sections 1 to 5 have PRs open; sections 6 and 7 not started.
- **Done so far:**
  - Plan approved; "Night out" name removed from repo and handoffs (Justieean, 2026-12-21).
  - PRs open against `staging`: mobile#759 naming, #760 shared pieces, #761 Venue, #762 Event, #763 Gear and Services dashboard (Justieean, 2026-12-21).
  - Local seed for `multirole@example.com`, upcoming package and bookings; API branch `feat/calendar-venue-status` (local, not pushed) sends `venueStatus` so the Venue "Upcoming" tile fills (Justieean, 2026-12-21).
  - Checks on #763: format, analyze, feature isolation and full `flutter test` (2784) pass. CI was pending at 2026-12-21.
- **Next steps:**
  1. Watch CI on #759 to #763. Paul merges, in this order: #759, #760, then #761, #762, #763.
  2. Push the unpushed Event commits (`114dac15`, `7cbefc36`) and Venue commit (`b28aa1bf`) only after Paul says so; they update #762 and #761.
  3. Ask Paul about pushing `feat/calendar-venue-status` and opening an API PR (overlaps Ian's `feat/calendar-venue-holds-and-blocks`).
  4. On Paul's go: section 6 Services (#757, branch `feat/foxer-spaces-services`), then section 7 Foxer profiles (#758).
  5. Mockup-fidelity pass for Venue and Gear/Services (`SpaceHeaderBar`, new card styling); Event is done.
  6. Correct `UI-UX/HANDOFF.md` and `UI-UX/Foxer Spaces/HANDOFF-foxer-spaces.md` (local files).
- **Working branches:** library: `docs/Justieean-foxpassport-workspace` (no PR). Mobile: `docs/foxer-handoff-and-naming`, `feat/foxer-spaces-shared`, `-venue`, `-event`, `-gear` (worktrees under `fox-passport-republic-mobile.worktrees/`), preview on `local/night-out-preview` (never pushed). API: `feat/calendar-venue-status`, worktree `calendar-venue-status`, local only.
- **PR mode:** `auto`, but each PR opens only after Paul approves the section on his device.
- **Issues:** `fox-passport-republic-mobile#751` epic, `#752` to `#756` (PRs open), `#757`, `#758` (To-Do); `fox-passport-republic-api#870` follow-up. Board FORHU 29. Not moved this checkpoint.
- **Blockers and open questions:** the three API follow-ups in api#870 (per-month commission, events held, per-listing price and capacity). Task locks for #752 to #756 and `api#venue-status` are still held.
- **Last verified:** 2026-12-21

## Objective

Build the new Foxer space designs (`UI-UX/Foxer Spaces/`) on mobile, one issue and one PR per section, each checked on Paul's Pixel first.

## Affected repositories

- `fox-passport-republic-mobile`: all sections.
- `fox-passport-republic-api`: one calendar change (`venueStatus`), local only so far.

## Deliverables & Architecture Reference

Not scaffolded yet. The approved plan is `C:\Users\Paul\.claude\plans\pasted-content-id-2c0b-i-need-temporal-snowflake-of-3ffea36c-785f-43e7-a24f-4135db15ef32.md`.

## Requirements

- **In scope:** restyle and re-layout of the Venue, Event, Gear and Services spaces and the Foxer profile; pause switch on services and gear.
- **Out of scope:** new API work (gaps go to api#870), studios and pages with no board.
