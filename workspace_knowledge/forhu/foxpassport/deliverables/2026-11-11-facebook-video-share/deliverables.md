---
title: Share video posts to Facebook Pages Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-11-11
created_by: As3l
updated_by: []
---

# Share video posts to Facebook Pages Deliverables & Implementation Plan

Deliverables and phased plan for [architecture.md](architecture.md). Progress and resume point: [facebook-video-share](../../tasks/As3l/facebook-video-share.md).

---

## 1. Deliverables Breakdown

1. **API Facebook module** (api#320):
   - OAuth connect, callback and disconnect;
   - Page list and Page selection;
   - encrypted token storage;
   - video publishing and status tracking;
   - tables `facebook_connections` and `facebook_shares`.
2. **Web UI** (app#285): Settings → Connections, the Facebook button on the author's own public video posts, and the updated privacy and data-deletion wording.
3. **Tests:**
   - API unit tests (crypto, state, error mapping, URL keys) and HTTP tests against the test database (every scenario in §3);
   - web component tests for the button, the PostCard visibility rule and the settings section.
4. **Setup and production notes:** env vars, Meta app configuration, and the App Review checklist (see [architecture.md](architecture.md) §5).

---

## 2. Step-by-Step Implementation Process

- [x] **Phase 1: Contracts & Data Schema**
  - [x] `prisma/schema/facebook.prisma`, with back-relations on `User` and `Post`.
  - [x] Migration `20261111150000_add_facebook_page_sharing` (create-only, checked by hand), then `prisma generate`.
  - [x] Config and env: `src/config.ts`, `.env.example`, `deploy-dev.yml`.

- [x] **Phase 2: Core Server Logic & API Endpoints**
  - [x] `token-crypto`, the OAuth state (Redis) and the S3 helpers `videoKeyFromUrl` and `getVideoObject`.
  - [x] `facebook-graph.service.ts` (`appsecret_proof`, error mapping), plus the service, repository, controller and routes.
  - [x] RBAC allow-list entries; unit and HTTP specs.

- [x] **Phase 3: Frontend Client & UI Components**
  - [x] `shared/api/facebook.ts` and `FacebookIcon`.
  - [x] `FacebookConnectionSection` and the `connections` settings section.
  - [x] `ShareToFacebookButton` in the PostCard action bar.
  - [x] Privacy and data-deletion wording (needs product/legal sign-off).
  - [x] Component tests.

- [ ] **Phase 4: Automated Verification & Quality Gates**
  - [x] API: `validate`, `validate:rbac`, `test` (full suite), `build`.
  - [ ] Web: `lint`, `type-check`, `validate`, `test`, `build` (results go in the task record).
  - [ ] Real end-to-end run: the dev Meta app with a tester who is admin of a test Page. Confirm the video and caption on the Page, then try a double click, disconnecting and reconnecting, and a revoked token.

- [ ] **Phase 5: Staging Review & Delivery Gate**
  - [ ] `/code-reviewer` on both repositories.
  - [ ] PRs to `staging` (`Closes #320`, `Closes #285`), with CI green.
  - [ ] On dev: set `FACEBOOK_TOKEN_ENCRYPTION_KEY` (secret) and check `FACEBOOK_APP_ID`/`SECRET` and `BETTER_AUTH_URL`.
  - [ ] On the Meta app: register the dev redirect URI.
  - [ ] Production: App Review for the three permissions, Business Verification, app set to Live.

---

## 3. Acceptance Criteria

| # | Scenario | How it is covered |
|---|---|---|
| 1 | Share succeeds with the right video and caption | HTTP spec (bytes and `description`) and the real run |
| 2 | Not connected | 409 `FACEBOOK_NOT_CONNECTED` → toast that opens Settings |
| 3 | No managed Pages | Empty list → empty state with "Create a Page" |
| 4 | Facebook rejects the video | `failed` / `FACEBOOK_VIDEO_REJECTED`; the post is unchanged |
| 5 | Video not reachable | No `file_url` is used; a missing object gives `VIDEO_SOURCE_MISSING`; a foreign or someone else's link gives `POST_HAS_NO_VIDEO` |
| 6 | Token expired or revoked | Meta 190 (or an unreadable token) → `needs_reconnect` → Reconnect |
| 7 | Facebook API unavailable | `FACEBOOK_UNAVAILABLE`, which can be retried; Retry then succeeds |
| 8 | Repeated clicks | Exactly one upload (parallel HTTP test and button guard); 409 `ALREADY_SHARED` returns the link |
| 9 | Disconnect | Connection deleted, Meta grant revoked (best effort), history kept, sharing refused |
| 10 | Publishing without sharing | `POST /feed` with a video makes no Graph call and no share row |
