---
title: Citizens post on Republic, with a media limit, architecture
created_by: eyyannnn
updated_by: []
---

# Architecture

No schema change. The API's posting gate becomes a media limit, and the app shows the post button to everyone.

## The rule (owner's choice, 2026-12-22)

- Everyone signed in can post and repost on Republic again (api#644 had kept it to Foxers).
- **Foxers, Partners and admins** (`venueFoxer`, `providerFoxer`, `eventFoxer`, `investor`, or the `feed:post-for-anyone` permission, held by `admin` only) keep the full allowance: up to 10 photos or videos in a post (the request's existing Joi `max(10)`).
- **Anyone else** (citizens, organizers, admin secretaries): **up to 4 photos, or one video**, never both.
- **Videos** keep the limits everyone already has: 30 seconds (`VIDEO_MAX_SECONDS`, checked when the file is uploaded) and 100 MB (multer). Nothing new there.
- The limit is per post. It also holds for an edit, so a citizen can't add a fifth photo afterwards.

## API (api#882)

- `src/modules/feed/feed.service.ts`:
  - `assertCanPost` (403 `FOXERS_ONLY`) is gone from `createPost` and `repost`.
  - New `assertMediaAllowed(user, mediaUrls)`: returns for the full allowance; otherwise counts videos by file extension (`.mp4 .mov .webm .m4v`, query string dropped, as the feed's Videos query tells them). No video: at most `CITIZEN_MAX_PHOTOS` (4). A video: it must be the only item. Otherwise 400 `CITIZEN_MEDIA_LIMIT` "A post can have up to 4 photos, or one video."
  - Called in `createPost` after the "text or media" check, and in `editPost` when `mediaUrls` is sent.
  - A repost carries no media of its own, so it needs no limit.
- `prisma/seeder/republic-posting-scenario.seeder.ts`: only its doc comment, to the new rule. The accounts are unchanged.
- Tests: `tests/feed.foxers-only.http.spec.ts` becomes `tests/feed.who-can-post.http.spec.ts`, over HTTP with the real database.

## App (mobile#774)

- `UserEntity.canPostOnRepublic` becomes `hasFullPostAllowance` (same roles: admin, or a venue, provider or event Foxer, or a Partner).
- Republic: the header's + button and the composer row at the top of the feed show for everyone (signed out, they still ask to sign in). Repost is offered to anyone signed in.
- Compose:
  - The photo limit is 10 with the full allowance and 4 without it. The picker asks only for the room left.
  - Without it, a picked video turns Photos off, and a picked photo turns Video off. A line above the tray note says "A post can have up to 4 photos, or one video."
  - A user not loaded yet gets the full allowance in the app; the API has the last word.
- New string `republicComposeCitizenLimit` (`{count}` int).

## Not in this change

- **Web** (`fox-passport-republic-app`) still hides the post button from citizens (app#521). The owner chose the phone first; the web follows in app#626.
- An existing edge case: a Foxer's 10 photos plus a video make 11 items, which the API's `max(10)` refuses. It predates this change.

## Collisions (checked 2026-12-22)

- **API:** open PRs #878 and #881 (ours) touch no feed file.
- **App:** only `lib/l10n/app_en.arb` is shared, with #768 (Justieean), #769, #770 and #773 (ours). The new string sits beside the other `republicCompose…` strings.
