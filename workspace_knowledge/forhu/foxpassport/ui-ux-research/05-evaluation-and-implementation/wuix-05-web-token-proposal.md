---
title: WUIX-05 Web responsive token proposal
status: decided    # owner decided A and B on 2026-12-19; applied in PRs under app#596
created_by: rmValdez
updated_by: [rmValdez]
created: 2026-12-19
---

# WUIX-05: Web token proposal (for owner decision)

> **Owner decisions (2026-12-19):** **A:** in light mode the floating bottom bars follow the light theme. **B:** 12 px is the minimum text size everywhere, uppercase micro-labels included (no 11 px exception). Tracked in [app#596](https://github.com/FORHU/fox-passport-republic-app/issues/596); PR 1 (shell) is [app#597](https://github.com/FORHU/fox-passport-republic-app/pull/597), stacked on app#589.

Agent: Claude (Web UI/UX). The roadmap makes owner agreement on visual direction a precondition, so **no code has changed for WUIX-05**. This document records the baseline and proposes the token rules. After a decision, they are applied surface by surface in small PRs.

## Scope (named shared surfaces only)
- Shell: `LandingHeader`, `MobileBottomNav`, `DashboardHeader`, `CreatorNavMoreSheet`
- Discovery: `/search` (SearchClient, EventFoxersSection, ProviderList), `/packages` (PackageResults), Provider profile
- Map: `/venues/map` (VenuesMapPageClient)
- Scanner: `/scanner` and the shared scanner components

No other page, no routes, no API, no Mobile styling.

## Baseline (2026-12-19)
Screenshots were taken at **390, 768 and 1440 px**, dark theme, from the local preview on `localhost:6011` with synthetic seed data: search, packages, venue map, Provider profile and scanner. They are kept with the WUIX-05 PR when it opens, not in this repo.
- **No horizontal overflow** on any captured surface at any width.
- The Mapbox tiles don't render locally (no token), so map screenshots show the list and pins only.
- `/creator-dashboard/check-in` redirected the seed account to `/search`, so a creator-role capture is still needed.

## What the code uses today

| Area | Finding |
|---|---|
| Semantic colour tokens | They exist and are used for surfaces: `canvas`, `surface`, `surface-raised`, `listing(-hover/-edge)`, `accent(-hover)`, `destructive`, `gold`, `xp`, with a full `.light` theme. |
| Hard-coded colours | 17 raw values in `MobileBottomNav` and `DashboardHeader` inline styles: `#C4E85A` (accent) ×9, `#14161B` (= surface), `#1C1F26` (= surface-raised), `#111317`, `rgba(...)` backgrounds. **These don't follow the light theme.** |
| Status colours | No semantic tokens. Raw Tailwind `emerald` / `amber` / `rose` / `yellow` are used directly (about 25 uses). |
| Text size | 25 uses of `text-[9px]`, `text-[10px]` and `text-[11px]` for real text: map legend, "Live Viewport", "BOOK NOW", bottom-nav labels. 9 px is below a legible floor. |
| Muted text | 13 different white-opacity steps (`/5` to `/90`). On `canvas` and `listing`, **`/30` (2.6:1) and `/40` (3.8:1) fail WCAG AA** for text. They're used for copy 11 times on these surfaces. `/50` = 5.1 to 5.4:1, `/60` = 6.7 to 7.3:1. |
| Radius | Mostly consistent already: `rounded-full` for controls and pills (76), `2xl` for cards and panels (18), `xl` for inner media and inputs (15), plus a few strays (`lg`, `3xl`, plain `rounded`). |
| Focus | No shared focus style. Only 3 `focus-visible` rules across these surfaces; the rest rely on the browser default, which is weak on dark pills. |
| Breakpoints | Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280). Shells switch at `lg` (main) and `md` (creator). |

## Proposal
1. **Colour:** use only existing tokens in the named surfaces. Replace the nav bars' hard-coded hex and `rgba` with `surface`, `surface-raised` and `accent` (via CSS variables), so the bars follow light mode. *Owner decision A:* in light mode, should the floating bottom bar stay a dark capsule (current behaviour, by accident), or follow the light surface?
2. **Status:** add three semantic tokens, `--success`, `--warning` and `--danger` (the last aliases `destructive`), each with an ink, a tint and an edge, mapped to today's emerald, amber and rose, so nothing looks different on day one. Scanner results and map banners use them.
3. **Type scale:** a minimum of **12 px for text** (`text-xs`); 11 px only for uppercase tracked labels, if decision B allows it. Icon sizes stay as they are. *Owner decision B:* is 11 px allowed for uppercase micro-labels, such as "BOOK NOW" and category badges, or is 12 px the floor everywhere?
4. **Muted text:** three text steps. **Primary** `white/90` (or `text-white`), **secondary** `white/70`, **tertiary** `white/60` (the floor for any copy). `/30` to `/50` are for decoration, borders and disabled states only. This changes 11 copy uses, slightly brighter.
5. **Radius:** codify `full` for controls and pills, `2xl` for cards and panels, `xl` for inputs and inner media. Fold the strays into those three.
6. **Elevation:** keep `shadow-sm` for cards and `shadow-2xl` for floating bars and sheets only.
7. **Focus:** one shared `focus-visible` ring: a 2 px `accent` outline with 2 px offset, on every interactive element in the named surfaces, checked for contrast in both themes.
8. **Breakpoints:** no change. Verify at 390, 768 and 1440 px.

## Delivery (after owner direction)
Small PRs, one surface group each: shell, then discovery, then map, then scanner. Each comes with before and after screenshots at the three widths, a keyboard-focus pass, and a regression test for any changed class or logic. No layout, content-hierarchy, route or API change.
