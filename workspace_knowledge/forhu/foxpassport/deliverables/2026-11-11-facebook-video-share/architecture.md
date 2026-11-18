---
title: Share video posts to Facebook Pages Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-11-11
created_by: As3l
updated_by: []
---

# Share video posts to Facebook Pages Feature Architecture

How a Foxer shares a FoxPassport video post to a Facebook Page they manage, and how that touches the existing feed, storage and auth. The work is tracked in [facebook-video-share](../../tasks/As3l/facebook-video-share.md), with issues api#320 and app#285.

---

## 1. Feature Overview & Objectives

- **Purpose:** A Foxer uploads a video once, on FoxPassport, and can then put the same video and caption on their Facebook Page with one click. FoxPassport is the main platform and Facebook is an optional second destination. Nothing is shared automatically.
- **Scope:**
  - `fox-passport-republic-api`: Meta OAuth, Page selection, encrypted tokens, publishing to the Graph API, share records.
  - `fox-passport-republic-app`: Settings → Connections, and a Facebook button on the post card.
  - Mobile is out of scope; it can call the same endpoints later.

---

## 2. How The New Feature Works

### Domain model (API, `prisma/schema/facebook.prisma`)

- **`FacebookConnection`** (`facebook_connections`): one row per user.
  - Holds the Facebook user id and name, and the long-lived user token, encrypted (it lasts about 60 days and is only used to list Pages).
  - Holds the chosen Page's id and name, and its Page token, encrypted. Page tokens derived from a long-lived user token don't expire.
  - Also holds the granted scopes and `status` (`active` or `needs_reconnect`).
- **`FacebookShare`** (`facebook_shares`): one row per post and Page, unique on `(postId, pageId)`.
  - `status` goes `publishing` → `processing` → `published`, or ends at `failed`.
  - Also holds `facebookVideoId`, `permalinkUrl`, `errorCode`/`errorMessage` and `attempts`.
  - The row is kept when the Foxer disconnects.
- **Token encryption:** AES-256-GCM with `FACEBOOK_TOKEN_ENCRYPTION_KEY` (`src/utils/token-crypto.ts`, stored as `v1:<iv>:<tag>:<ct>`). If the key changes, the stored rows can't be decrypted, the connection is set to `needs_reconnect`, and the Foxer connects again.

### Flow

1. **Connect:**
   - `GET /v1/integrations/facebook/connect-url` issues a single-use `state` that lives 10 minutes in Redis, and returns the Meta dialog URL.
   - The dialog asks for `pages_show_list`, `pages_read_engagement` and `pages_manage_posts`. If `FACEBOOK_LOGIN_CONFIG_ID` is set, it passes `config_id` instead.
2. **Callback** (`GET /v1/integrations/facebook/callback`, with no session; the `state` identifies the Foxer):
   - exchanges the code for a short-lived token, then for a long-lived one;
   - checks that all three permissions were granted;
   - upserts the connection;
   - redirects to `FRONTEND_URL/user/settings?section=connections&facebook=connected` or `&facebook_error=<code>`.
   - When the Foxer reconnects, the chosen Page is kept with a fresh token if it is still one of theirs.
3. **Pages:**
   - `GET /pages` lists `/me/accounts` with `{ id, name, canPublish }`, where `canPublish` means the `CREATE_CONTENT` task. No tokens are returned.
   - `PUT /page` saves one Page and its encrypted token, and refuses a Page without `CREATE_CONTENT`.
4. **Share** (`POST /shares { postId }`):
   1. Checks that the Foxer is connected (not `needs_reconnect`), has chosen a Page, and wrote the post; that the post is public and not archived; and that its first stored video is under `users/<authorId>/`.
   2. Claims the share row.
   3. Reads the bytes from the private video bucket and uploads them as multipart `source` to `graph-video.facebook.com/<v>/<page>/videos` with `description` set to the post content.
   4. Saves the share as `processing` with the Facebook video id, or as `failed` with an error code.
5. **Status:** `GET /shares/:postId` asks Meta for `/<video-id>?fields=status,permalink_url` while the share is `processing`. `ready` becomes `published` with the permalink; `error` becomes `failed`.
6. **Disconnect:** `DELETE /` revokes the permissions with Meta (best effort) and deletes the connection. Share history stays.

### Component design (web)

- **`src/shared/api/facebook.ts`:** the API calls and types, through the existing `/api/proxy` axios client.
- **`src/shared/components/ui/FacebookIcon.tsx`:** the Facebook brand mark, the same one the sign-in button uses.
- **`src/features/user/components/FacebookConnectionSection.tsx`:** the Settings → Connections section, using React Query with `staleTime: 0`. It shows: not available, not connected, connected with a Page picker, a no-Pages empty state, `needs_reconnect`, and Disconnect behind a confirmation. It also shows a toast for the callback outcome and removes those params from the URL.
- **`src/features/republic/components/PostShareMenu.tsx`:** the PostCard's **Share** button is a menu (changed 2026-11-12; it was a copy-link button plus a separate Facebook button, which testers missed). It has "Copy link" for everyone and, only on the viewer's own public video posts, "Share to Facebook Page". The item's states are:
  - "Share to Facebook Page" (idle);
  - "Sharing to Facebook…", disabled. The Share button itself shows a spinner and "Sharing…" after the menu closes. It polls every 3 s for up to 2 minutes;
  - "Shared to Facebook", with a "View on Facebook" toast;
  - "Retry sharing to Facebook", with an error toast;
  - a toast whose action opens Settings when the Foxer isn't connected, has no Page, or must reconnect.
- **`src/features/republic/hooks/useShareToFacebook.ts`:** the share logic behind that item (request, polling, toasts). A synchronous guard means one press sends one request.

---

## 3. How It Collides & Integrates With The Project

- **Affected layers:**
  - **API:** new module `src/modules/facebook/` (routes, controller, service, repository, `facebook-graph.service.ts`, `facebook-oauth-state.service.ts`) mounted at `/v1/integrations/facebook`. Also:
    - `src/utils/s3.ts`: new `videoKeyFromUrl` and `getVideoObject`;
    - `src/config.ts`: new env vars;
    - back-relations on `User` and `Post`;
    - migration `20261111150000_add_facebook_page_sharing`, which only creates tables.
  - **Web:**
    - `PostCard`'s Share button becomes a menu (Copy link + Share to Facebook Page);
    - Settings gets a "connections" section (`SECTIONS`, `SettingsSection`, nav, ternary);
    - Privacy and Data Deletion copy mentions Page sharing.
- **Untouched:** post creation and upload (`POST /feed`, `/files/upload-direct`), the feed module, Like, Comment, Share (copy link), Send and Repost. A failed share never writes to the post.
- **Auth:**
  - The routes use the existing Better Auth `authenticate`.
  - The Meta Page grant is not a sign-in: it is a separate flow with its own encrypted table, so Better Auth's `accounts` row for "Sign in with Facebook" is never touched. `linkSocial` would have added a login method, stored the token in plaintext, and made Disconnect remove a login.
  - Page sharing runs on its own Meta app (`FACEBOOK_PAGES_APP_ID`/`SECRET`, in use since 2026-11-12), and sign-in stays on `FACEBOOK_APP_ID`/`SECRET`. Each flow has its own redirect URI (see §5).
- **RBAC:** all routes check ownership in the service and are on the `tools/validate-rbac-guards.mjs` `ALLOW_LIST`. The unguarded baseline stays at 178.
- **Storage:**
  - The video bucket is private, and stored bare-bucket links answer 403 (see the dev-video-cdn-url task).
  - So the API sends the bytes itself instead of a `file_url` Meta would have to fetch. That works with or without `VIDEO_CDN_URL`.
  - `videoKeyFromUrl` accepts only `VIDEO_CDN_URL` or the video bucket's own host, so a link typed into a post is never fetched (no SSRF).
- **Collisions and mitigations:**

  | Risk | Mitigation |
  |---|---|
  | Repeated or parallel clicks | The unique key `(postId, pageId)`, a P2002 race returns `SHARE_IN_PROGRESS`, retry is claimed with `updateMany` on status, and the client has a busy guard |
  | Server restart while publishing | A `publishing` row older than 10 minutes is shown as `failed` and can be retried |
  | Revoked token (Meta 190) | The connection becomes `needs_reconnect` and the UI asks the Foxer to reconnect |
  | Meta outage or rate limits (1, 2, 4, 17, 32, 613, 5xx, no response) | Recorded as `FACEBOOK_UNAVAILABLE`, which can be retried |
  | Video rejected (351, 352, 368, 382, 6000, 6001) | Recorded as `FACEBOOK_VIDEO_REJECTED` |
  | Someone else's video pasted into a post | Only keys under the author's own `users/<id>/` prefix are shared |
  | Upload time | A 120 s Graph timeout; videos re-encoded under ADR 0007 are about 3 MB |
  | Shared videos outliving their source | Deleting the post or disconnecting doesn't remove the video from Facebook |
- **Boundary rules:**
  - API layer suffixes follow `pnpm validate`.
  - On the web, no feature imports another: the API calls and the icon live in `shared/`.

---

## 4. Architectural Data Flow & Topology

```mermaid
sequenceDiagram
  autonumber
  actor Foxer
  participant Web as Web app (PostCard / Settings)
  participant API as API /v1/integrations/facebook
  participant Redis
  participant DB as Postgres
  participant S3 as Private video bucket
  participant Meta as Meta Graph API

  Foxer->>Web: Settings → Connect Facebook
  Web->>API: GET /connect-url
  API->>Redis: state (10 min, single use)
  API-->>Web: Meta dialog URL
  Foxer->>Meta: Allow pages_show_list, pages_read_engagement, pages_manage_posts
  Meta->>API: GET /callback?code&state
  API->>Redis: getDel(state) → userId
  API->>Meta: code → short → long-lived token, /me/permissions, /me
  API->>DB: upsert facebook_connections (token encrypted)
  API-->>Foxer: 302 /user/settings?section=connections&facebook=connected
  Web->>API: GET /pages, PUT /page
  API->>Meta: /me/accounts (Page tokens, tasks)
  API->>DB: save Page + encrypted Page token

  Foxer->>Web: Facebook (own public video post)
  Web->>API: POST /shares { postId }
  API->>DB: checks + claim facebook_shares (unique postId+pageId)
  API->>S3: GetObject users/<author>/uploads/<uuid>.mp4
  API->>Meta: POST graph-video /<page>/videos (source, description = caption)
  API->>DB: status processing + video id (or failed + code)
  loop every 3 s while processing
    Web->>API: GET /shares/:postId
    API->>Meta: /<video-id>?fields=status,permalink_url
  end
  API-->>Web: published + permalink → "View on Facebook"
```

---

## 5. Configuration and Meta app

- **Env (API):**
  - `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET` (already used for sign-in);
  - `FACEBOOK_TOKEN_ENCRYPTION_KEY` (32 bytes base64; the feature is off without it);
  - optional `FACEBOOK_GRAPH_VERSION` (default `v26.0`, the newest on Meta's changelog as of 2026-11-11), `FACEBOOK_PAGES_REDIRECT_URI` (default `<BETTER_AUTH_URL>/api/v1/integrations/facebook/callback`) and `FACEBOOK_LOGIN_CONFIG_ID`.
  - All are in `.env.example` and in `deploy-dev.yml`'s env list.
- **Separate sharing app:** the sign-in Meta app is use-case based and can't take the Pages use case ("All available use cases have been added"). So Page sharing can use a Meta app of its own through `FACEBOOK_PAGES_APP_ID`/`FACEBOOK_PAGES_APP_SECRET` (`sharingApp()`); without them it uses the sign-in app. Sign-in is unaffected either way.
- **Meta app** (whichever app shares):
  - Valid OAuth Redirect URIs for local, dev and production.
  - Permission requests for the three Page permissions, and "Require App Secret" (every call sends `appsecret_proof`).
  - Privacy policy and data deletion URLs.
  - Until App Review and Business Verification pass, only people with an app role (admin, developer, tester) can connect.
