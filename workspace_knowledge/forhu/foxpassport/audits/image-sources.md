---
title: Image sources and licences, Web
status: active
updated: 2026-12-29
created_by: rmValdez
updated_by: []
---

# Image sources and licences, Web

Supports [item 18](legal-readiness-checklist.md#18-image-copyright) of the legal checklist. Read from Web `c5ffb56b`: file details, code and git history. Nobody was asked yet, and no licence page was opened. "Unused" means that no page names the file; it can still be opened by its address.

## Images on the site

| Image | Where it shows | Source and licence | Left to do |
|---|---|---|---|
| `public/features` (20 landing photos) | Home page | Unsplash; author and link recorded in `data.ts`, credit shown | None |
| `herobackground.jpg` | Shown when a venue or event has no photo | File says "Edited with Google AI", 2025-12-12, added by ClydeAntonio. The original photo is unknown | Clyde: where did the original come from? Otherwise replace it |
| 16 Unsplash photos loaded by link | Category pages, and as stand-ins for missing photos | Unsplash; author not recorded | Dev: record them, or use our own copies |
| `foxonlylogo.png`, `.svg` | Logo everywhere | Added by ClydeAntonio, 2026-01-09. The related `foxonly.png` and `foxpassportlogo.png` carry Google AI marks | Lawyer: can a logo made with AI be registered and protected? |
| `public/badges` (9 drawings) | Passport ranks | No source recorded | Team: who drew them? |
| NASA night lights | Home page globe | NASA; named on the map | None |
| Cesium's own images | 3D map | Come with Cesium | None known |

## Unused images

| Image | Source and licence | Suggestion |
|---|---|---|
| `herosec3.jpg` | File says **Shutterstock Create**. No licence found | Delete, or show the licence |
| `herosec1`, `2`, `4` to `7`, `foxbg.avif` | Unknown; added by ClydeAntonio, 2025-12 | Delete |
| `public/destinations` (21 photos) | Wikimedia Commons; authors, links and licences were in the first version of `data.ts` (commit `0ec25f4d`). 18 need credit (CC BY or CC BY-SA), which no page gives now. Some show performers at concerts | Delete. One test uses `manila-1.jpg` and needs another photo |
| `foxonly.png`, `foxpassportlogo.png`, `foxpasslogo.png`, `logofox.png`, `logofoxpassport.png`, `logologo.png` | Our logos; two made with Google AI, `logologo.png` made in Canva | Keep one master copy elsewhere, delete here |

**Owner approved deleting them, 2026-12-29:** [app#659](https://github.com/FORHU/fox-passport-republic-app/pull/659) removes them from `public/` and `static-assets/`, waiting for review. Copies may still be in the AWS bucket under `static/`; Clyde, or whoever has AWS access, removes those after the merge.

## Not covered yet

- Anything users upload.

## Mobile and sample listings

Read from Mobile and API `staging`, 2026-12-29.

| Files | Source and licence | Left to do |
|---|---|---|
| 9 badge drawings and the logo (`assets/badges`, `assets/images`) | Added by Ian Julius Visperas, 2026-10 and 2026-11. No source recorded | Same questions as the Web badges and logo |
| 5 font families (`assets/google_fonts`) | SIL Open Font License; licence files are stored with them | None |
| 1 Unsplash photo | Only in the mock data used for development | None |
| Sample-listing photos | Unsplash links, authors not recorded | Keep sample listings off the public site (checklist item 15) |
