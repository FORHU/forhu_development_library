---
title: Republic feed layout — larger media, full-bleed gallery, wider feed
status: archived     # active until State is done, then archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Republic feed layout — larger media, full-bleed gallery, wider feed

## Status and resume point

- **State:** done (merged into `staging`: `library#132` (2026-11-11), `app#281` (2026-11-11); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Inspected the feed layout, wrote the plan and a before/after preview (https://claude.ai/artifact/Mr8yMSFU981poB6NrMHEA8, private). (As3l, 2026-11-11)
  - Created app #280 and the task branch. (As3l, 2026-11-11)
  - Implemented the layout in `page.tsx`, `RepublicMobileControlBar.tsx`, `PostCard.tsx`, `ReactionButton.tsx`; added `PostCard.media.test.tsx`. (As3l, 2026-11-11)
  - Verified with checks and Playwright at 375–1440px, light and dark; `/code-reviewer` passed. (As3l, 2026-11-11)
- **Next steps:**
  1. Owner reviews and merges app PR #281 into `staging` (closes #280).
  2. After it reaches dev: check the feed on a real phone.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: https://github.com/FORHU/forhu_development_library/pull/132, merged to staging 2026-11-11); `fox-passport-republic-app`: `fix/republic-feed-layout` (commit 6459347d, pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/281, open, awaiting review); working tree clean
- **Issues:** `fox-passport-republic-app#280` (https://github.com/FORHU/fox-passport-republic-app/issues/280), board status `Dev - Done`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Photos and videos in the `/republic` feed are cropped into fixed 160px-tall cells, and the
320px sidebars squeeze the feed on tablets and 1280–1400px screens. Make the feed more
spacious and Facebook-like with layout, sizing and spacing changes only.

## Affected repositories

- `fox-passport-republic-app`: feed page columns, post card media gallery and action bar.

## Requirements

- **In scope:**
  - Single photo or video keeps its natural aspect ratio, capped at `min(80vh, 720px)`, letterboxed rather than cropped.
  - Media is full-bleed inside the card; 2 items are squares, 3 items are one 16:9 tile over two squares, 4+ items are a 2×2 grid with "+N" on the 4th.
  - Action buttons spread evenly; caption 15px.
  - Left sidebar from 1024px (`lg`), right sidebar from 1408px; mobile tabs/Post bar shows below 1024px.
- **Out of scope:** upload logic, lightbox, media tags, video playback (still muted, no autoplay), theme tokens and colours, profile post thumbnails, and the `xs:inline` "Post" label bug in `RepublicMobileControlBar.tsx` (no `xs` breakpoint is defined).

Decisions (user, 2026-11-11): sidebar from 1024px; 4 tiles + "+N" for 5+ items; keep rounded cards with the 16px gutter on phones.

## Acceptance criteria

See app #280.

## Testing requirements

`pnpm type-check`, `pnpm lint`, `pnpm validate`, `pnpm test`; a gallery test for the 4-tile/"+N" layout; browser check at the widths above.

## Dependencies and open questions

The feed needs the local API to show real posts with media.

## Implementation notes

- `PostCard` is also used by `PostDetailModal` and `src/app/republic/saved/page.tsx`, which get the same media layout.
- Single images use `next/image` with `width`/`height` placeholders and `w-full h-auto`, so the loaded image's natural ratio wins.

## QA outcomes

Run on 2026-11-11 against `fix/republic-feed-layout`:

- `pnpm type-check`: passed. `pnpm validate`: passed. `pnpm lint`: passed (0 errors; 90 warnings, none in changed files).
- `pnpm test`: passed, 120 files / 847 tests, including the new `PostCard.media.test.tsx` (4 tests).
- `pnpm build`: skipped. Localized styling change (repo rule allows targeted checks), and the dev server was running from the same clone.
- Browser (Playwright, local dev server + API, seven test posts injected into the feed response):
  - Feed card 343px at 375; 664px at 768, 1280, 1366, 1440; 624px at 1024. Left sidebar from 1024, right sidebar at 1440. No horizontal scroll at any width, including 640/720 (200% zoom on 1280).
  - Single landscape photo 662×414 (natural ratio); tall photo and vertical video capped at 720px, letterboxed. 2 items 330×330; 3 items 662×372 + two squares; 6 items show 4 tiles with "+2". Same in light theme.
  - "+2" opens the lightbox with all 6 items; the post pop-up shows the tall photo whole.
  - Tabs bar at sm+ was hidden under the 104px header (`top-16`); fixed with `sm:top-28`, now 8px below the header at 640–1023px. This also fixes the 640–767px overlap that existed before.

## Known limitations

- A single video shows at 2:1 for a moment until its metadata loads, then takes its real shape.
- Next.js dev mode suggests `loading="eager"` when a large feed photo is the page's largest image (LCP hint, dev only); not changed, as loading behaviour is out of scope.
- `RepublicMobileControlBar.tsx` "Post" label uses `xs:inline` but no `xs` breakpoint exists, so the label never shows (pre-existing, out of scope).

## Permanent documentation updated

None yet.
