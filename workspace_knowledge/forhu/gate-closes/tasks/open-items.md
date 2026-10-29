---
title: Gate Closes open items and operational readiness
status: active
updated: 2026-10-29
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Gate Closes open items and operational readiness

Saved as `workspace_knowledge/forhu/gate-closes/tasks/open-items.md`. Tracks immediate open work items, environment quirks, and known issues across the Gate Closes ecosystem.

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Onboarded project `gate-closes` and registered repositories `gate-closes-app-v2`, `gate-closes-api-v2`, and `gate-closes-landing` (rmValdez, 2026-10-29).
  - Recorded operational guidelines, standing constraints, and retired v1 repository statuses (rmValdez, 2026-10-29).
  - Documented physical device testing procedures (`adb reverse` for API :3006 and MinIO :9200) (rmValdez, 2026-10-29).
- **Next steps:**
  1. Inspect and verify the Admin Terminal / On-map columns in a browser via `gate-closes-landing` admin area (log in as `developer@example.com` or `superadmin@example.com`).
  2. Verify map render guard on cold start + login on low-end device (GC-64).
  3. Coordinate GCP OAuth client package update for Google sign-in (`com.reeethepuffer.gateclosesapp`, GC-09).
  4. Plan production AWS infrastructure configuration (`infra/README.md` in API).
- **Working branches:**
  - Library: `docs/gate-closes-workspace` (pull request: https://github.com/FORHU/forhu_development_library/pull/36)
  - `gate-closes-app-v2`: `main` (clean)
  - `gate-closes-api-v2`: `main` (clean)
  - `gate-closes-landing`: `main` (clean)
- **Issues:**
  - Tracked on FORHU Project 30 (Gate Closes)
- **Blockers and open questions:**
  - GCP access required to update Android OAuth client for Google sign-in (GC-09).
  - Boarding-pass scanning/upload flow is frozen until 20+ real ticket test fixtures are available.
  - Decisions pending: GC-22 (Flutter template review repository) and GC-23 (v1 local Redis).
- **Last verified:** 2026-10-29

## Objective

Consolidate operational readiness, ongoing issues, and verification rules across Gate Closes repositories so development can proceed seamlessly from `staging`.

## Affected repositories

- `gate-closes-app-v2`: Mobile frontend, radar map, voice note playback, location gating
- `gate-closes-api-v2`: Backend API, PostGIS spatial queries, MinIO voice storage, Better Auth
- `gate-closes-landing`: Marketing portal and staff admin panel

## Key operational gotchas & rules

- **Prohibited terminology:** Never use the word "Chumme" in branch names or commit messages.
- **Physical device testing:**
  - USB testing requires port reverse: `adb reverse tcp:3006 tcp:3006` (API) and `adb reverse tcp:9200 tcp:9200` (MinIO voice storage).
  - A disconnected or loose USB cable wipes `adb reverse`; verify with `adb reverse --list`.
- **Location testing:**
  - Posting and replying require the device to be physically inside an airport radius. Away from an airport, log in as `developer@example.com` and use Settings → Developer → Simulated airport (e.g., MNL). Turn off simulation before logging out.
- **Map rendering:**
  - 2D lite map is default. 3D map is opt-in and restricted to 64-bit devices with 6 GB+ RAM.
- **Design ownership:**
  - Do not modify landing or admin colors, themes, or layouts without explicit request; design is owned by Jahzel.
- **Windows line-endings:**
  - `format:check` in `gate-closes-api-v2` may flag CRLF differences on Windows; CI enforces standard line endings.

## Permanent documentation updated

- [`workspace_knowledge/forhu/gate-closes/README.md`](../README.md)
- [`repositories/gate-closes-app-v2/README.md`](../repositories/gate-closes-app-v2/README.md)
- [`repositories/gate-closes-api-v2/README.md`](../repositories/gate-closes-api-v2/README.md)
- [`repositories/gate-closes-landing/README.md`](../repositories/gate-closes-landing/README.md)
