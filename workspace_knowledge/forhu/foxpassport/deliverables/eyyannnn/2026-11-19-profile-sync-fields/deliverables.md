---
title: Profile sync fields, deliverables
created_by: eyyannnn
updated_by: []
updated: 2026-11-19
---

# Profile sync fields: deliverables

1. [x] Live test of `GET /profile` on local `staging`: cookie and Bearer both answer 200, and the fields are missing.
2. [x] Return the five dropped fields from `findProfileById`.
3. [x] Add `code: "REAUTH_REQUIRED"` to the `authenticate` 401s.
4. [x] `tests/profile.sync.spec.ts`: covers the fields, the profile-over-legacy rule, an unverified account, and the 401 code.
5. [ ] Full suite and `/code-reviewer`.
6. [ ] PR to `staging`, `Closes #158`.
7. [ ] A web-app issue: show "sign in again" only on a 401 `REAUTH_REQUIRED`.
