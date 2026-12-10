---
title: SEO launch readiness (app#483)
status: archived
updated: 2026-12-10
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii, rmValdez]
owner: Luwijiiiiiiii
---

# SEO launch readiness (app#483)

## Status and resume point

- **State:** done (PR `fox-passport-republic-app#489` merged into `staging` 2026-12-09; issue `app#483` closed; handed over to `rmValdez` and completed 2026-12-10; archived by rmValdez, 2026-12-10)
- **Done so far:**
  - SEO audit of `origin/staging` and live dev/prod HTML; plan shared as a Claude Doc ([FoxPassport app: SEO hardening plan](https://claude.ai/artifact/TGej8R3FKBPwjNGmj2rgJ9), private until shared). (Luwijiiiiiiii, 2026-12-04)
  - Issue app#483 created, board In progress; branch created from `origin/staging` (efb5f65f); no open PR touches these files. (Luwijiiiiiiii, 2026-12-04)
  - **Segment 1 done (items 10 + 4):** `siteUrl` in `src/shared/lib/seo.ts` is the only place the origin is built; `layout.tsx`, `robots.ts`, `sitemap.ts` and the 4 JSON-LD components import it; legal pages use relative `og:url`. New `src/shared/components/seo/JsonLd.tsx` (`serializeJsonLd` escapes `<` as `<`) renders all JSON-LD. New `src/__tests__/seo/siteUrl.test.ts` (5 tests; the 2 XSS tests fail when the escape is removed). (Luwijiiiiiiii, 2026-12-04)
  - **Segment 2 done (items 5 + 9), option A chosen by the user:** templates have no date column (API `origin/staging` schema: only `publicOpenAt`; dates live on `Event`, which has no public page), so `EventJsonLd` now always emits `Product` + `Offer` (price from `estimatedTotal`, PHP; `SoldOut` when full; organizer as `offers.seller`) and nothing for an unpriced template. The old component read `eventDate`/`price`/`venueName`, which templates never carry, and used `publicOpenAt` as `startDate`. `toMetaDescription()` in `seo.ts` (markdown stripped, whole word, <=156, "…") replaces `slice(0, 160)` on the event and venue pages. New `src/__tests__/seo/packageMarkup.test.ts` (10 tests). SEO tests 29/29, `tsc` and ESLint on touched files clean. (Luwijiiiiiiii, 2026-12-07)
  - Noted for the PR, not changed (user's call): the event page's date row reads `template.date`, which the API never sends, so it never shows. (Luwijiiiiiiii, 2026-12-07)
  - **Segment 3 done (item 6), code-drawn chosen by the user:** `src/shared/lib/og/shareImage.tsx` draws the 1200x630 card with `next/og` (brand fonts Space Grotesk 700 + Plus Jakarta Sans 500 as Fontsource 5.3.0 woff, latin + latin-ext, OFL, in `public/fonts/og/`; fox SVG in lime). `opengraph-image.tsx` + `twitter-image.tsx` (re-export) for root, `event/[eventId]` (photo, place, "From PHP x") and `venues/[id]` (photo, location, capacity). Photo only when PNG/JPEG (WebP, errors, 4 s timeout -> branded card); unknown id -> branded card. Prices as "PHP 25,000": the brand fonts have no "₱" glyph (rendered as tofu, and the renderer tried a network font). Logo fallbacks removed from layout, home, event, venue, category and Foxer (Foxer keeps its avatar). The build showed the four legal pages (static `openGraph`) lost `og:image`, so they list `DEFAULT_SHARE_IMAGE` (`seo.ts`). Verified on a local `next build` + `next start`: every checked page has `og:image`/`twitter:image`, image routes return 1200x630 PNG; previews checked by eye. New `src/__tests__/seo/shareImage.test.ts` (5 tests). (Luwijiiiiiiii, 2026-12-07)
  - **Segment 4, items 7 + 11 done:** the landing feature tiles (desktop and mobile, `JourneyHero.tsx`) render `feature.photo.alt` instead of `alt=""` (the data already had alt text; backgrounds and the callout thumbnail stay decorative). `verificationMetadata()` in `seo.ts` feeds the root `metadata.verification` from `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` (`msvalidate.01`), only when set; both documented in `.env.example` (DevOps adds the tokens to the production build env at launch). New `src/__tests__/seo/onPage.test.ts` (3 tests); SEO tests 37/37. (Luwijiiiiiiii, 2026-12-07)
  - **Item 8 resolved without a code change (user's decision):** the event page's two `<h1>`s are never shown together (`MobileEventDetail` below `lg`, `EventDetailView` at `lg`+; the other is `display: none`), so exactly one is visible and read at any width. Demoting the mobile one would leave phones (Google mobile-first indexing, screen readers) without a visible `<h1>`. To be stated in the PR. Segment 4 done. (Luwijiiiiiiii, 2026-12-07)
  - **Segment 5 started (not done):** committed (429dcfbc), merged `origin/staging` (e6486328; one `.env.example` conflict, both blocks kept), local CI mirror on the merged branch all pass (lint 0 errors, validate, type-check, build, 1681 tests with the API staging permissions file). Pushed; [PR #489](https://github.com/FORHU/fox-passport-republic-app/pull/489) to `staging`, mergeable. Handoff (segments 1-4 done, 5 not) sent to the two other library sessions. (Luwijiiiiiiii, 2026-12-07)
- **Next steps:** PR #489 CI passed and app#483 is Dev - Done (2026-12-07); never merge it. When it is merged to `staging`, move the ticket to Merged at staging. After it reaches dev: open a real event and venue `/opengraph-image`, Rich Results Test (code mode) on home, event, venue, Foxer. (The local API was down, so locally only the not-found fallback card was rendered through the server.) Facebook Sharing Debugger waits for the launch domain.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pushed at the 2026-12-07 checkpoint; no open library PR, [#191](https://github.com/FORHU/forhu_development_library/pull/191) merged to `staging` 2026-12-04); `fox-passport-republic-app`: `fix/483-seo-launch-readiness`, clean and pushed, [PR #489](https://github.com/FORHU/fox-passport-republic-app/pull/489) to `staging` (CI `Lint, Build & Test` passed 2026-12-07)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-app#483` (https://github.com/FORHU/fox-passport-republic-app/issues/483), board status `Dev - Done` (PR #489 open, CI green, 2026-12-07)
- **Blockers and open questions:** DevOps launch domain and 522/525 errors (not blocking this PR). Answered: templates never carry `eventDate`; default share image is code-drawn.
- **Last verified:** 2026-12-10

## Objective

Make the app search-ready on whatever domain it launches with, and fix six SEO gaps on public pages, one of them a stored XSS through JSON-LD.

## Affected repositories

- `fox-passport-republic-app`: SEO metadata, JSON-LD, share images, on-page fixes.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-12-04-seo-launch-readiness/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-12-04-seo-launch-readiness/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-12-04-seo-launch-readiness/diagrams.md)

## Requirements

- **In scope:** items 4-11 of the plan: safe JSON-LD, Event vs Product markup, 1200x630 share images, alt text, one `<h1>` on the event page, meta descriptions, one `siteUrl`, Search Console/Bing verification from env.
- **Out of scope:** hosting/Cloudflare and Search Console setup (DevOps, at launch); city x category landing pages, slug URLs, Core Web Vitals, sitemap split (later). Dev stays `noindex`.

## Acceptance criteria

See the issue and [deliverables.md](../../deliverables/Luwijiiiiiiii/2026-12-04-seo-launch-readiness/deliverables.md#acceptance-checklist).

## Testing requirements

`pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`; unit tests in `src/__tests__/seo/`; on dev: Rich Results Test (code mode) and `/opengraph-image` opened directly.

## Dependencies and open questions

See Status. Dev's canonical/og URLs point to `foxpassport.com` (from `NEXT_PUBLIC_APP_URL`), so the Facebook Sharing Debugger waits for launch.

## Implementation notes

See [architecture.md](../../deliverables/Luwijiiiiiiii/2026-12-04-seo-launch-readiness/architecture.md).

## QA outcomes

Segment 1, 2026-12-04 (run from the uppercase `C:` path):

- `pnpm validate`: passed
- ESLint on changed files: passed
- `pnpm type-check`: passed
- `pnpm vitest run src/__tests__/seo`: passed (19 tests: 5 new, 14 existing)
- Full `pnpm test` and `pnpm build`: skipped until segment 5 (CI mirror before the PR)

## Known limitations

## Permanent documentation updated
