---
title: Enforce image alt text and fix generic gallery alts
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Enforce image alt text and fix generic gallery alts

## Status and resume point

- **State:** done (merged into `staging`: `app#236` (2026-11-06), `library#110` (2026-11-06); archived by rmValdez, 2026-12-10)
- **Done so far:** (As3l, 2026-11-06)
  - Investigated the QA failure. None of the 71 homepage images is missing `alt`: all 71 set a decorative `alt=""` on purpose, and the QA query `!i.alt` counts `""` as missing. Decision: keep the decorative alts.
  - Created issue app#235 and branch `fix/image-alt-text` from `staging` (`54e88f4e`).
  - Implemented the fix:
    - `jsx-a11y/alt-text` and `jsx-a11y/img-redundant-alt` are errors.
    - `alt` is required on `AvatarImage` and `Photo`.
    - Event gallery and `/search` venue and portfolio alts use the name plus "(n of N)".
    - Added test `src/__tests__/ui/eventGalleryAlt.test.tsx`.
  - All checks passed, along with the browser audit and Lighthouse. `/code-reviewer` passed. (As3l, 2026-11-06)
  - Committed `f3e67c77`, pushed, and opened PR #236 to `staging` (https://github.com/FORHU/fox-passport-republic-app/pull/236, Closes #235). (As3l, 2026-11-06)
- **Next steps:**
  1. Ask the team lead to review PR #236; never merge it yourself.
  2. Once it is merged into `staging`, close #235.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: https://github.com/FORHU/forhu_development_library/pull/110, merged to `staging`); `fox-passport-republic-app`: `fix/image-alt-text`, pushed, clean. PR #236 is open and awaiting review; CI `Lint, Build & Test` passed.
- **Issues:** `fox-passport-republic-app#235` (https://github.com/FORHU/fox-passport-republic-app/issues/235), board status `Dev - Done`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Resolve QA's "Images have alt text" failure. Every meaningful image gets descriptive alt text and decorative images get `alt=""`, and a missing alt now fails CI.

## Affected repositories

- `fox-passport-republic-app`: lint config, image prop types, event gallery alt text.

## Requirements

- **In scope:**
  - `jsx-a11y/alt-text` and `jsx-a11y/img-redundant-alt` as errors.
  - `alt` required on `AvatarImage` and the landing `Photo` type.
  - Event gallery alt text built from the event name.
- **Out of scope:** decorative homepage images, which already have the correct `alt=""`.

## Acceptance criteria

See app#235.

## Testing requirements

- `pnpm lint`, `type-check`, `test`, `validate` and `build`.
- A bare `<img>` fails lint.
- The browser check `getAttribute('alt')===null` returns 0 on `/`, `/venues/map`, `/event/[id]`, `/search` and the profile page.
- Lighthouse `image-alt` on `/`.

## Dependencies and open questions

None.

## Implementation notes

The 71 decorative images on the homepage (WebGL hero, signed out):

| Category | Source | Count | Why `alt=""` |
|---|---|---|---|
| Hero desktop feature tiles | `JourneyHero.tsx` StopCard | 20 | Label rendered alongside |
| Hero carousel, inactive slides | `JourneyHero.tsx` StopCard | 15 | Hidden; the active slide uses `Photo.alt` (5 real alts) |
| Hero mobile thumbnails | `JourneyHero.tsx` StopCard | 20 | Label rendered alongside |
| Loading cover | `JourneyHero.tsx` | 1 | Inside an `aria-hidden` wrapper |
| Event or example cards | `booking.tsx` EventSheet / ExampleSheet | 5 | Inside a link that shows the name and city |
| Event-type bands and crossfade | `booking.tsx` | 10 | Label shown in the link; the crossfade is `aria-hidden` |

- **Not decorative:** the logo, `alt="FoxPassport Logo"`.
- **Not present on the homepage:** avatars (signed-in only), footer images, and `<img>` icons (icons are Material Symbols text).
- **Extra images that vary:** globe callouts (0–4, `alt=""`) and the StaticHero background (non-WebGL browsers only).
- **Not counted by `document.images`:** CSS backgrounds, inline SVG, and the SVG `<image>` in Mapbox pins.
- **Corrected QA query:** `[...document.images].filter(i=>!i.hasAttribute('alt')).length`.

Alt-text rules:
- Event: the event name; add "(n of N)" in a gallery.
- Venue: the venue name.
- Person or business: their name.
- Logo: "FoxPassport Logo".
- Decorative image, or one next to a text label: `alt=""`.
- Never a filename, "image", "photo" or "picture". Keep it under about 125 characters.

## QA outcomes

Run on 2026-11-06 against a local production build (`next start`) with the local API.

- **Checks:**
  - `pnpm lint`: passed.
  - `pnpm type-check`: passed (it first caught 2 test fixtures without `alt`; fixed).
  - `pnpm test --run`: passed, 96 files and 700 tests, plus the 3 new gallery tests.
  - `pnpm validate`: passed.
  - `pnpm build`: passed.
- **Lint gate:** a probe file with a bare `<img>` and with `alt="photo of a venue"` failed `pnpm lint` with 2 errors (exit 1). The probe was then removed.
- **Browser audit** (Playwright with Chrome, 1440px, plus the homepage at 390px). "Missing" means `getAttribute('alt')===null`.

| Page | Images | Missing alt | `alt=""` | Sample alts |
|---|---|---|---|---|
| `/` (desktop and mobile) | 77 | 0 | 71 | "Round tables set with flowers and gold chairs for an event", "FoxPassport Logo" |
| `/venues/map` | 13 | 0 | 0 | "Partner Tagaytay Villa" |
| `/search` | 17 | 0 | 10 | "Fox Partner's venue (1 of 3)", "Work by Rafael Gonzales (1 of 3)" |
| `/?location=Manila` | 9 | 0 | 0 | "Reyes Manila Hall" |
| `/event/seed-template-bulk-wedding-cebu-4` | 4 | 0 | 0 | "Beach Wedding Cebu" |
| `/user/<id>` | 1 | 0 | 0 | "Fox Partner" |
| `/packages` | 26 | 0 | 24 | — |
| `/republic` | 7 | 0 | 5 | "Regular User" |

- **Lighthouse 12.6.1** (accessibility, `/`): `image-alt` passed with 0 items; the accessibility score was 100.

## Known limitations

- `img-redundant-alt` only checks string literals. A template string such as `` `photo ${n}` `` gets past it; the browser audit caught one such case in `/search`, now fixed.
- `/foxer/<id>` redirects signed-out visitors, so the audit couldn't reach it. Its images are not covered.
- The seeded event has a single image, so the browser audit didn't reach the multi-image gallery. Unit tests cover it.
- Lighthouse flagged `label-content-name-mismatch` (weight 0) on the hero "Date" picker button. It is unrelated to images and left as a follow-up.

## Permanent documentation updated

None yet.
