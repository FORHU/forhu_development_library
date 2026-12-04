---
title: SEO launch readiness (app#483)
status: active
updated: 2026-12-04
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# SEO launch readiness (app#483)

## Status and resume point

- **State:** in progress
- **Done so far:**
  - SEO audit of `origin/staging` and live dev/prod HTML; plan shared as a Claude Doc ([FoxPassport app: SEO hardening plan](https://claude.ai/artifact/TGej8R3FKBPwjNGmj2rgJ9), private until shared). (Luwijiiiiiiii, 2026-12-04)
  - Issue app#483 created, board In progress; branch created from `origin/staging` (efb5f65f); no open PR touches these files. (Luwijiiiiiiii, 2026-12-04)
  - **Segment 1 done (items 10 + 4):** `siteUrl` in `src/shared/lib/seo.ts` is the only place the origin is built; `layout.tsx`, `robots.ts`, `sitemap.ts` and the 4 JSON-LD components import it; legal pages use relative `og:url`. New `src/shared/components/seo/JsonLd.tsx` (`serializeJsonLd` escapes `<` as `<`) renders all JSON-LD. New `src/__tests__/seo/siteUrl.test.ts` (5 tests; the 2 XSS tests fail when the escape is removed). (Luwijiiiiiiii, 2026-12-04)
- **Next steps:** Segment 2 (items 5 + 9: `EventJsonLd` Event-vs-Product, `toMetaDescription()` for event/venue metadata) per [deliverables.md](../../deliverables/Luwijiiiiiiii/2026-12-04-seo-launch-readiness/deliverables.md), then segments 3-5.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` ([library PR #191](https://github.com/FORHU/forhu_development_library/pull/191) to `staging`, left for the owner); `fox-passport-republic-app`: `fix/483-seo-launch-readiness`, segment 1 uncommitted (12 modified + 2 new files)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-app#483` (https://github.com/FORHU/fox-passport-republic-app/issues/483), board status `In progress`
- **Blockers and open questions:** brand asset for the 1200x630 default image (design or generated?); do production templates ever carry `eventDate`?; DevOps launch domain and 522/525 errors (not blocking this PR).
- **Last verified:** 2026-12-04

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
