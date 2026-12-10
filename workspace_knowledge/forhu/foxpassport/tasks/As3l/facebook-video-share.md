---
title: Share FoxPassport video posts to a Facebook Page
status: archived     # active until State is done, then archived
updated: 2026-12-10
created_by: As3l   # who created this task record
updated_by: [rmValdez]     # everyone who changed it after it was created; add yourself, never remove anyone
owner: As3l        # who is working on it now; change it when someone takes over
---

# Share FoxPassport video posts to a Facebook Page

## Status and resume point

- **State:** done (merged into `staging`: `api#327` (2026-11-12), `app#293` (2026-11-12); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Analysis and plan approved: existing upload and storage, Meta API requirements, a design for the API and web. (As3l, 2026-11-11)
  - Issues created and on board #29 as In progress; branches created from `origin/staging`. (As3l, 2026-11-11)
  - API built (uncommitted on `feat/facebook-video-share`):
    - module `src/modules/facebook/`, `utils/token-crypto.ts`, S3 helpers, config;
    - schema `facebook.prisma` and migration `20261111150000_add_facebook_page_sharing`;
    - RBAC allow-list, `.env.example` and `deploy-dev.yml`;
    - specs `tests/facebook-share.{unit,http}.spec.ts`.
    (As3l, 2026-11-11)
  - Web built (uncommitted on `feat/facebook-video-share`): `shared/api/facebook.ts`, `FacebookIcon`, `FacebookConnectionSection` (Settings → Connections), `ShareToFacebookButton` in PostCard, privacy and data-deletion wording, 3 test files. (As3l, 2026-11-11)
  - Deliverable docs: [architecture.md](../../deliverables/2026-11-11-facebook-video-share/architecture.md), [deliverables.md](../../deliverables/2026-11-11-facebook-video-share/deliverables.md). (As3l, 2026-11-11)
  - Second Meta app created for Page sharing (boss option (a)), with the "Manage everything on your Page" use case. Its keys are in the local API `.env` as `FACEBOOK_PAGES_APP_ID`/`_SECRET`. Connecting a real Page locally works: Settings → Connections shows "Connected", sharing to the test Page. (As3l, 2026-11-12)
  - Web: the post card's **Share** button is now a menu with "Copy link" and, on the viewer's own public video posts, "Share to Facebook Page". The separate Facebook button was removed because testers pressed Share and only got a copied link. New `PostShareMenu.tsx` and hook `features/republic/hooks/useShareToFacebook.ts`; `ShareToFacebookButton` and its test removed; tests moved to `PostShareMenu.test.tsx` (11) and `PostCard.facebook.test.tsx` updated. (As3l, 2026-11-12)
  - `/code-reviewer` on both repos: no blockers. Fixed three small issues: Page list paging now sends `appsecret_proof`, `videoKeyFromUrl` returns null on a malformed %-escape (new unit test), and a joined line in `deploy-dev.yml` was split. (As3l, 2026-11-12)
  - Committed (API `b77976c` without the seeder files; web `d38198c9`), merged the latest `origin/staging` into both (no conflicts), pushed, and opened PRs to `staging`: api #327 (https://github.com/FORHU/fox-passport-republic-api/pull/327), app #293 (https://github.com/FORHU/fox-passport-republic-app/pull/293). Ready for review, not merged. CI passed on both (api: Lint, Build & Test, Vercel; app: Lint, Build & Test). Local AWS video storage isn't allowed for this developer, so the real share is tested on dev after deployment. (As3l, 2026-11-12)
  - Locally applied staging's migration `20261111130000_add_voucher_return_lifecycle_type` to `foxpassportrepublic` and `foxpassportrepublic_test`; the API suite needed it after the merge. (As3l, 2026-11-12)
  - api #327 and app #293 merged into `staging` (05:19 UTC). Issues #320 and #285 closed, board `Dev - Done`. (As3l, 2026-11-12)
  - Checked whether an apex domain is needed: no (see Dependencies). (As3l, 2026-11-12)
- **Next steps:**
  1. Owner: deliver `staging` → `main` so dev deploys (manual).
  2. Owner/repo admin: set dev var `FACEBOOK_PAGES_APP_ID` and secrets `FACEBOOK_PAGES_APP_SECRET`, `FACEBOOK_TOKEN_ENCRYPTION_KEY`; confirm the dev `BETTER_AUTH_URL` and add exactly `<that>/api/v1/integrations/facebook/callback` to Valid OAuth Redirect URIs on the Page-sharing Meta app, with `dev.foxpassport.com` in its App Domains.
  3. On dev: connect a Page, upload a public video post, Share → Share to Facebook Page, check the Page; then the edge checks (double click, disconnect/reconnect, removed app → Reconnect). Record results here, then mark done.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: none for this task).
  - `fox-passport-republic-api`: `feat/facebook-video-share`, PR #327 merged into `staging`. The clone is now on `fix/otp-send-rate-limits` and still carries the uncommitted [republic-media-seeder](../../repositories/fox-passport-republic-api/tasks/As3l/republic-media-seeder.md) files (`package.json` script line, `prisma/seeder/republic-media.seeder.ts`). Never commit them with this task.
  - `fox-passport-republic-app`: `feat/facebook-video-share`, PR #293 merged into `staging`. Clean.
- **PR mode:** `auto` (visibility: `ready`; project default, nothing recorded)
- **Issues:**
  - `fox-passport-republic-api#320` (https://github.com/FORHU/fox-passport-republic-api/issues/320), closed (merged to staging), board status `Dev - Done`
  - `fox-passport-republic-app#285` (https://github.com/FORHU/fox-passport-republic-app/issues/285), closed (merged to staging), board status `Dev - Done`
- **Blockers and open questions:**
  - Resolved 2026-11-12: no apex domain is needed. Meta needs exact HTTPS redirect URIs (Strict Mode) and public privacy and data-deletion URLs; subdomains such as `dev.foxpassport.com` work. Business domain verification isn't needed because the API uploads video bytes instead of sharing links.
  - Resolved 2026-11-12: the Page-sharing Meta app uses the "Manage everything on your Page" use case, not Login for Business, so `FACEBOOK_LOGIN_CONFIG_ID` stays empty.
  - Pending: the privacy and data-deletion wording needs product/legal sign-off.
  - Blocked (2026-11-11): Meta's dialog answers "Invalid Scopes: pages_show_list, pages_read_engagement, pages_manage_posts".
    - The dev Meta app is use-case based and only has the Facebook Login use case.
    - Fix in the App Dashboard: add the Pages use case ("Manage everything on your Page") and its three permissions. If it shows Facebook Login for Business configurations instead, create one and set `FACEBOOK_LOGIN_CONFIG_ID`.
    - Update (2026-11-11): the dashboard said "All available use cases have been added to this app", so Meta won't add the Pages use case to the sign-in app.
    - Fallback built: Page sharing can run as its own Meta app through `FACEBOOK_PAGES_APP_ID`/`FACEBOOK_PAGES_APP_SECRET` (`sharingApp()` in `facebook-graph.service.ts`). Without them it falls back to the sign-in app. Added to `.env.example` and `deploy-dev.yml`, with tests (45 Facebook tests pass).
    - Confirmed 2026-11-11 (screenshots, developer is an app admin): on the main FoxPassport Meta app, the Facebook Login use case lists only `email`, `public_profile` and `user_*` permissions; "Add more to this use case" offers only extensions such as App Events; and no further use cases can be added. **The main app cannot request `pages_*` permissions.** This is a Meta app-type limit, not a role or code issue.
    - Resolved 2026-11-12: option (a) chosen; a second Meta app is used for Page sharing, and connecting works locally.
    - Options that were on the table:
      - (a) a second Meta app branded "FoxPassport" just for Page sharing (already supported by the code through `FACEBOOK_PAGES_APP_*`);
      - (b) a new main app with both use cases, moving sign-in to it;
      - (c) the Share Dialog (shares a link, not the video).
  - Done locally: `FACEBOOK_TOKEN_ENCRYPTION_KEY` was added to the API `.env`, and migration `20261111150000` was applied to the local dev DB.
  - Blocked: the real end-to-end share. Connecting works (2026-11-12). Still needed locally: a real AWS video bucket. The local `.env` uses MinIO with no `AWS_S3_VIDEO_BUCKET`, so local video uploads answer 503 and no shareable video post exists. Ask the AWS owner for `AWS_S3_VIDEO_BUCKET`, `AWS_VIDEO_REGION`, `AWS_VIDEO_ACCESS_KEY`, `AWS_VIDEO_SECRET_ACCESS_KEY` (+ `VIDEO_CDN_URL` for the dev bucket).
  - Pending: dev repo variables and secrets could not be listed with this account. Needed for dev (owner/repo admin): var `FACEBOOK_PAGES_APP_ID`, secrets `FACEBOOK_PAGES_APP_SECRET` and `FACEBOOK_TOKEN_ENCRYPTION_KEY` (a new key, not the local one); `BETTER_AUTH_URL` must be set for the callback.
- **Last verified:** 2026-12-10

## Objective

A Foxer publishes a video post on FoxPassport, then clicks **Facebook** on it. FoxPassport then posts the same stored video and caption to the Foxer's connected Facebook Page, so the video is only uploaded once. Sharing is optional and happens only when the user clicks.

## Affected repositories

- `fox-passport-republic-api`: Meta OAuth, Page selection, encrypted tokens, Graph video publishing, share tracking.
- `fox-passport-republic-app`: Settings → Connections section, Share to Facebook button on PostCard.

## Requirements

- **In scope:**
  - Connect, reconnect and disconnect Facebook, and choose a Page.
  - Share the author's own public video post (first video and caption) to the selected Page.
  - Status tracking, retry, and duplicate prevention.
- **Out of scope:**
  - The mobile app (it can reuse the same endpoints later).
  - Personal timelines (Meta doesn't allow apps to post there).
  - Automatic sharing.
  - Removing a video from Facebook when its post is deleted.

## Acceptance criteria

See the issues above.
- A real test Page shows the correct video and caption.
- These cases are handled: not connected, no Pages, rejected video, missing or unreadable video source, token 190, Graph unavailable, duplicate clicks, disconnect, and publishing without sharing.

## Testing requirements

- API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm build`, `pnpm test`.
- Web: `pnpm lint`, `pnpm type-check`, `pnpm validate`, `pnpm test`.
- A real end-to-end run against the dev Meta app. Mocked tests are not proof of the integration.

## Dependencies and open questions

- Dev Meta app: an app role (admin, developer or tester) for each person testing, a test Page, and the redirect URIs added.
- Production: App Review for `pages_show_list`, `pages_read_engagement` and `pages_manage_posts`, plus Business Verification.
- Domain (checked 2026-11-12): no apex domain needed. Any HTTPS host works. Per environment, register the exact callback URL in Valid OAuth Redirect URIs, list the host in App Domains, and give public HTTPS Privacy Policy and Data Deletion URLs (web `/privacy`, `/data-deletion`). Business domain verification is only for link previews and ads; if it's ever needed, it is done on `foxpassport.com` with a DNS TXT record and doesn't need the site served there. Sources: [Login security](https://developers.facebook.com/docs/facebook-login/security), [manual flow](https://developers.facebook.com/documentation/facebook-login/guides/advanced/manual-flow), [strict URI matching](https://developers.facebook.com/blog/post/2017/12/18/strict-uri-matching/).

## Implementation notes

- **Custom OAuth flow, not Better Auth `linkSocial`.** Connecting a Page grants permission to publish; it is not a sign-in.
  - `linkSocial` would add Facebook as a login method.
  - It would store the token in plaintext in `accounts`.
  - Disconnect would remove that login.
  - No sessions or JWTs are created.
- **The API uploads the video bytes itself (`source` multipart) instead of passing Meta a `file_url`.** The bucket is private, some stored URLs answer 403 (see [dev-video-cdn-url](../../repositories/fox-passport-republic-api/tasks/As3l/dev-video-cdn-url.md)), and this way no user-supplied URL is ever fetched.
- Graph API version: v26.0 is on the changelog (2026-07-29), and Meta's docs show v27.0. Set by `FACEBOOK_GRAPH_VERSION`.

## QA outcomes

Run on 2026-11-11, locally.

**API** (`feat/facebook-video-share`):
- `pnpm validate`: passed.
- `pnpm validate:rbac`: passed (178 unguarded routes, baseline unchanged).
- `pnpm lint`: pre-existing failure.
  - Only `␍` (CRLF) errors, in 4 files checked out with CRLF here: `booking.controller.ts`, `cancellation-policy.controller.ts`, `venue.controller.ts` and `routes/index.ts`. They are CRLF on `origin/staging` too, and CI was green on the base `ced0c0d`.
  - The new files have no lint errors.
- `pnpm test`: passed. 155 files, 2005 passed, 5 skipped, including the new `facebook-share.unit.spec.ts` and `facebook-share.http.spec.ts` (43 tests).
- `pnpm build`: passed.

**Web** (`feat/facebook-video-share`):
- `pnpm lint`: passed (0 errors; 89 warnings, none in new files).
- `pnpm type-check`: passed.
- `pnpm validate`: passed.
- `pnpm test`: passed (123 files, including the 3 new ones, 20 tests).
- `pnpm build`: passed.

**Web, after the Share menu change** (2026-11-12, `feat/facebook-video-share`):
- `pnpm validate`: passed.
- `pnpm lint`: passed (0 errors; 89 warnings, none in changed files).
- `pnpm type-check`: passed.
- `pnpm test`: passed (123 files, 870 tests).
- `pnpm build`: passed.

**Real end-to-end against Meta:** connecting a real Page works locally (2026-11-12). The video share itself is still blocked on local video storage (see Blockers). Mocked tests only prove FoxPassport's side.

## Known limitations

Pending.

## Permanent documentation updated

Pending.
