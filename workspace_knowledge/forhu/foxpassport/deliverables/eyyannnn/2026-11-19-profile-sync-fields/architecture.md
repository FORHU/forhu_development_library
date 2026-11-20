---
title: Profile sync fields, architecture
created_by: eyyannnn
updated_by: []
updated: 2026-11-19
---

# Profile sync fields: architecture

## Problem

The web app's Sync Account calls `GET /api/v1/profile` through its proxy and replaces its stored user with the response. `ProfileRepo.findProfileById` reads `isEmailVerified`, `identityVerifiedAt`, `state`, `country` and `district`, but leaves them out of the object it returns. A sync therefore wipes the email-verified flag, which the booking pages and KYC check, and the Verified badge.

Every 401 also looked the same as any other failure. The web app shows "log out and back in" for all of them.

## Design

- `findProfileById` returns those five fields. Location prefers the `profile` row over the legacy `User` columns, matching `city`.
- `authenticate` adds `code: "REAUTH_REQUIRED"` to its two 401 bodies. The change is additive: `success` and `message` stay the same.

## Collision analysis

- Additive response fields: no client breaks. The mobile app and the web app read these fields as optional.
- Tests that assert the 401 `message` (`tests/rbac.http.spec.ts`) still pass.
- `requirePermission`'s 401, for a guard used without `authenticate`, is unchanged on purpose.
