---
title: Uploaded service images not displaying in the overview (api#443)
status: done
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Uploaded service images not displaying in the overview (api#443)

## Status and resume point

- **State:** done
- **Done so far:** issue `fox-passport-republic-api#443` confirmed (assigned Luwijiiiiiiii and As3l; the owner confirmed it is theirs) and moved to board `In progress`; branches `fix/service-image-display` created from `origin/staging` in app (`c3a05ba4`) and api (`06b1906`); upload, URL, linking and rendering traced on `staging` (see [architecture](../../deliverables/Luwijiiiiiiii/2026-11-25-service-image-display/architecture.md)); deliverables package written (Luwijiiiiiiii, 2026-11-25)
- **Done so far (cont.):** local repro (Luwijiiiiiiii, 2026-11-25): local uploads failed because the API `.env` uses MinIO bucket `fox-passport-uploads`, which did not exist (PUT answered 404 `NoSuchBucket`; only `fox-passport-dev` and `fox-passport-private` existed). Created it with anonymous download. After that, both an API-level run (create, pause, list, edit) and a headless-Chrome run of the real Studio (pick photo, Publish, dashboard) show the image (`naturalWidth` 1080; every dashboard image loads). Unrelated: dashboard calls `/api/proxy/v1/foxer-score/me` and gets 404 (doubled `v1`).
- **Done so far (cont.):** owner chose (1) app fallback and (2) API creates the local MinIO media bucket on first upload. App: `ListingImage` used by `ServicesSection` and `PerformersSection` (category placeholder on error, incl. pre-hydration errors), 6 tests. API: `ensureMediaBucket` in `utils/s3.ts` (only with `S3_ENDPOINT`; creates missing bucket with anonymous GetObject; existing bucket untouched), 4 tests, `.env.example` note. All checks run (see QA outcomes); browser check of the fallback passed. Commits app `77e802e2`, api `8aa1fff`; PRs opened to `staging`, not merged: app#432 (`Refs`), api#490 (`Closes #443`) (Luwijiiiiiiii, 2026-11-25)
- **Done so far (cont.):** CI `Lint, Build & Test` passed on app#432 (3m32s) and api#490 (3m42s, plus Vercel preview); both mergeable; api#443 moved to `Dev - Done` (Luwijiiiiiiii, 2026-11-25)
- **Done so far (cont.):** the owner merged app#432 and api#490 into `staging`; api#443 closed (completed) and moved to `Merged at staging` (Luwijiiiiiiii, 2026-11-25)
- **Next steps:** after `staging` reaches `main`, move api#443 to `To QA`; QA retests on dev with a new service and, if it still breaks, the stored URL gives the dev cause
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: [library#177](https://github.com/FORHU/forhu_development_library/pull/177), synced into `staging` by the sync-workspace-knowledge workflow); `fox-passport-republic-app`: `fix/service-image-display`, pushed, clean, merged into `staging` via app#432; `fox-passport-republic-api`: `fix/service-image-display`, pushed, merged into `staging` via api#490 (clone now on `fix/stripe-webhook-booking-states`)
- **PR mode:** `auto` (visibility: `ready`; project README default). Never merge (owner rule).
- **Issues:** `fox-passport-republic-api#443` (https://github.com/FORHU/fox-passport-republic-api/issues/443), closed (merged to staging), board status `Merged at staging`
- **Blockers and open questions:** root cause unconfirmed: the stored URL of the QA service "Serbicio y Polio" (paused) is needed; not on public endpoints, owner id unknown. Since about 05:00 UTC 2026-11-25 the `foxpassport.com` domain has expired (owner confirmed): dev is unreachable for everyone (TLS handshake fails; no other host for the API). CloudFront images still load (200). Dev deploys from `main`, which contains all of `staging`.
- **Last verified:** 2026-11-25

## Objective

Images uploaded on Service creation must show in the creator dashboard Services overview, survive a refresh and reopening, and fall back to a placeholder when they cannot load.

## Affected repositories

- `fox-passport-republic-app`: dashboard rendering (fallback) and any client-side cause.
- `fox-passport-republic-api`: URL building or storage, if the cause is server-side.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-service-image-display/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-service-image-display/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-service-image-display/diagrams.md)

## Requirements

- **In scope:** new and edited services; dashboard Services overview (desktop and mobile view); graceful fallback.
- **Out of scope:** Gear, Venue and Event images unless the same cause applies; mobile app UI.

## Acceptance criteria

See [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-service-image-display/deliverables.md) section 3 (AC-1 to AC-5) and the issue.

## Testing requirements

App: `pnpm validate`, `lint`, `type-check`, `test`, `build`. API if touched: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`. Browser: create, refresh, reopen, edit.

## Dependencies and open questions

The stored image URL (or service id) from QA decides the backend work.

## Implementation notes

Ruled out on 2026-11-25: dev CDN missing (CloudFront set and serving), unrenderable formats, deleted objects, CSP (Stripe pages only), wrong create/publish/edit payloads.

## QA outcomes

Run 2026-11-25 on the committed changes. App vitest must run from an uppercase `C:\` path (lowercase `c:/` loads React twice and fails every hook test).

**App (`fox-passport-republic-app`)**

| Check | Result |
|---|---|
| `pnpm lint` | Passed (0 errors, 86 existing warnings) |
| `pnpm validate` | Passed |
| `pnpm type-check` | Passed |
| `pnpm build` | Passed |
| `pnpm test` | 1225 of 1226 passed. **Pre-existing failure**: `permissions.test.ts` "same names, same order" (`rewards:manage`), unrelated |
| Browser (headless Chrome) | Studio create with photo shows on the dashboard; with the file deleted, Services row shows the category icon and the Performer card its placeholder |

**API (`fox-passport-republic-api`)**

| Check | Result |
|---|---|
| `pnpm lint` | Passed (0 errors, 6 existing warnings) |
| `pnpm validate` | Passed |
| `pnpm validate:rbac` | Passed (0 banned guards) |
| `pnpm build` | Passed |
| `pnpm test` | Passed (229 files, 3155 tests, 5 skipped) |
| Local MinIO | First upload to a new bucket name created it; stored link 200 without a signature; test bucket removed |

## Known limitations

- The broken picture on dev is not root-caused: dev's domain expired before the stored URL could be read. Locally the whole flow works.
- The fallback hides a broken picture; it does not repair a bad stored URL.

## Permanent documentation updated

None yet.
