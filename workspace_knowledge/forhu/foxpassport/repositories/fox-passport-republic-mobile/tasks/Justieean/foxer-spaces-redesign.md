---
title: Foxer spaces redesign (Venue, Event, Gear, Services, profiles)
status: active
created: 2026-12-21
updated: 2026-12-23
created_by: Justieean
updated_by: [Justieean]
owner: Justieean
---

# Foxer spaces redesign (Venue, Event, Gear, Services, profiles)

## Status and resume point

- **On hold (Paul, 2026-12-23):** paused to work on Citizen chat; Paul resumes it another day. Task locks kept; PRs #768, #776 and #778 stay open as they are. Next step 1 is done: `c854e433` moved the media picker to `lib/shared`, and CI passes on #776 and #778 (checked 2026-12-23).
- **State:** in progress. First build (#759 to #763) merged to `staging` on 2026-12-22. Restyle to the `UI-UX/Foxer Spaces` boards running in 5 sections (plan: `~/.claude/plans/dapper-riding-kettle-of-cdfeac85-dd5c-4981-b95a-fa226eeebcfe.md`); section 1 has a PR, sections 2 to 5 not started.
- **Done so far:**
  - #759 to #763 merged to `staging` 2026-12-22; issues #752 to #756 closed and moved to `Dev - Done` (Justieean, 2026-12-22).
  - mobile#768: one space header on every Foxer tab, greeting by time of day. Open, waits for rmValdez's review (Justieean, 2026-12-22).
  - Studio flow with a video: api#884 (`feat/listing-video`, `videoFileId` on venue, event template, asset and service; migration `20261222100000_listing_video` applied to the local DB) and mobile#776 (`feat/foxer-studio-flow`, one shared stepper for all four studios, one video plus photos). Checked on the Pixel (Justieean, 2026-12-22).
  - Restyle section 1, studios on the Add gear / Add service board look: mobile#778 (`feat/foxer-studio-look`, `5cd719f9`). Local `flutter analyze` clean, `flutter test` 2913 passed (Justieean, 2026-12-22).
- **Next steps:**
  1. Fix CI on #776 (carried into #778): `tools/check_feature_isolation.sh` fails because 5 `spaces` files import `features/republic/data/media_picker.dart` (`spaces_repository.dart`, the venue, event and listing studio controllers, `studio_media_step.dart`). Move the picker to `lib/shared/` or pass it in; also drop the stale `photo_picker` lines from `tools/feature_isolation_baseline/spaces.txt`. Commit on `feat/foxer-studio-flow`, then rebase `feat/foxer-studio-look` on it. Needs Justieean's go to push.
  2. Merge order for review: #768, #776 (with api#884), #778.
  3. Restyle section 2, Services (#757): open slots, offer sheet, request screen. Then 3 (Venue calendar, Venue requests list, Event one package), 4 (screens without a board, sheets, `PhotoBox`, `AppStateView`, `match_request_page`), 5 (profiles, #758). Each checked on the Pixel before its PR opens.
  4. Raise an API issue for service area fields (the Add service "Where you work" map and chips are skipped).
  5. Ask Justieean about pushing `feat/calendar-venue-status` and opening an API PR (overlaps Ian's `feat/calendar-venue-holds-and-blocks`).
  6. Correct `UI-UX/HANDOFF.md` and `UI-UX/Foxer Spaces/HANDOFF-foxer-spaces.md` (local files).
- **Working branches:** library: `docs/Justieean-foxpassport-workspace` (no PR). Mobile: `feat/foxer-dashboard-header` (#768), `feat/foxer-studio-flow` (#776), `feat/foxer-studio-look` (#778), worktrees under `fox-passport-republic-mobile.worktrees/`, all clean. API: `feat/listing-video` (#884, worktree `listing-video`); `feat/calendar-venue-status`, worktree `calendar-venue-status`, local only.
- **CI:** api#884 passes. mobile#776 and #778 fail feature isolation (step 1). #768 passes.
- **PR mode:** `auto`, but each PR opens only after Justieean approves the section on his device. Never merged by the agent.
- **Issues:** `fox-passport-republic-mobile#751` epic (open), `#752` to `#756` closed (merged to staging), `#757`, `#758` (To-Do); `fox-passport-republic-api#870` follow-up. Board FORHU 29.
- **Blockers and open questions:** the three API follow-ups in api#870 (per-month commission, events held, per-listing price and capacity); service area fields for listings. Task locks held by `claude`: `mobile#751-dashboard-header`, `mobile#foxer-studio-flow`, `mobile#foxer-studio-look`, `api#listing-video`, `api#venue-status`. Locks for #752 to #756 released 2026-12-22.
- **Last verified:** 2026-12-22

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
