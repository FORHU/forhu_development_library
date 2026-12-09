---
title: One fox stamp design for every passport stamp
status: archived     # active until State is done, then archived
updated: 2026-12-09
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# One fox stamp design for every passport stamp

## Status and resume point

- **State:** done (merged to `staging`: api#580, app#458, mobile#574 on 2026-12-02; issues api#579, app#457, mobile#572 closed 2026-12-03; released to `main` 2026-12-07; web and phone checked on dev 2026-12-09)
- **Done so far:**
  - rmValdez supplied the design (`fox-passport-stamp.svg`: oval, "FOX PASSPORT", two stars, fox, ink `#D6246E`) and decided: every stamp uses it with the Venue or Place name and date in the band; venue stamp icons are no longer used; the guest's A4 invitation letter is stamped with it after their QR is scanned, as proof of attendance (api#573) (rmValdez, 2026-12-02).
  - API: new stamps store no `imageUrl` (no venue icon, no `api.dicebear.com` identicon); migration `20261202120000_stamp_image_cleared` clears the dicebear links (data only). Checks: validate, rbac, build pass; lint 0 errors; `pnpm test` 3760/3760. [PR api#580](https://github.com/FORHU/fox-passport-republic-api/pull/580), CI passing (rmValdez, 2026-12-02).
  - Web: `FoxStamp` (`src/shared/components/FoxStamp/`, inline SVG, band as real text that fits long names, own filter id per stamp) in the passport grid, mobile-width passport, stamps page and public profile; someone else's profile shows the city instead of the date (privacy as before). Checks: validate, type-check, build pass; lint 0 errors; tests pass except the pre-existing `permissions.test.ts` (skipped in CI). [PR app#458](https://github.com/FORHU/fox-passport-republic-app/pull/458), CI passing (rmValdez, 2026-12-02).
  - Mobile: `FoxStamp` widget (`lib/shared/fox_stamp/`, `flutter_svg` plus Flutter text in the band; `AppColors.stampInk`; `foxStampLabel`) on the citizen profile's stamps tab, the only stamp picture in the app; no ink texture (filters unsupported). Checks: `flutter analyze` clean for changed files; `flutter test` 2188/2188. [PR mobile#574](https://github.com/FORHU/fox-passport-republic-mobile/pull/574), CI passing (rmValdez, 2026-12-02).
  - Released to `main` on 2026-12-07 ([api#620](https://github.com/FORHU/fox-passport-republic-api/pull/620), [app#493](https://github.com/FORHU/fox-passport-republic-app/pull/493), [mobile#588](https://github.com/FORHU/fox-passport-republic-mobile/pull/588)); the API `Deploy Dev` run (47795266961) passed and `prisma migrate deploy` applied 17 migrations, including `20261202120000_stamp_image_cleared` (rmValdez, 2026-12-07).
  - Dev-site check (2026-12-08, headless Chromium, `dev.foxpassport.com/user/regular`, signed out, desktop 1366 px): the fox stamp renders on all 4 venue stamps with name and city; no venue icons. **Bug:** long names overflow the band and are clipped at both ends ("CASA VERANDA TAGAYTAY", "ORCHID HERITAGE GARDEN"); short ones fit ("THE LOFT BGC"). Cause: `fitFontSize` in `src/shared/components/FoxStamp/FoxStamp.tsx` assumes 0.62 em per capital (Arial Narrow / Roboto Condensed) and ignores `letterSpacing={1}`; without the narrow font the browser falls back to Arial, so `textLength` (applied only when that estimate says "too long") never kicks in for 18–22-letter names. Mobile not affected: its `FoxStamp` band uses `FittedBox(fit: BoxFit.scaleDown)`, which measures the real text (rmValdez, 2026-12-08).
  - Found with it: public profiles send others only `{ id, venueId, venue }` per stamp (`UsersService.getPublicProfile` allow-list, 2026-10-26), so a stamp at a Place (no venue) would show no name to others; `locationName`/`locationCity` (name and city only, already public for Places) are not on the list. No Place stamps on dev yet (rmValdez, 2026-12-08).
  - Both follow-ups were already fixed on 2026-12-08 and are on `main`: band overflow in [app#495](https://github.com/FORHU/fox-passport-republic-app/issues/495) (commit `721f0bb`, sizes names for Arial Black and counts letter spacing); Place stamp name and city on public profiles in [api#622](https://github.com/FORHU/fox-passport-republic-api/issues/622) (commit `e7070c9`, test in `tests/users.public-profile.spec.ts`). Duplicates app#513 and api#638, opened by mistake on 2026-12-09, closed as not planned (rmValdez, 2026-12-09).
  - Dev re-check (2026-12-09, headless Chromium, `dev.foxpassport.com/user/regular`, Venue Stamps tab, signed out, 1366 px and 390 px): all 4 names inside the 306-unit band (THE LOFT BGC 186.5, GRAND PALACE HALL 269.1, CASA VERANDA TAGAYTAY 270.4, ORCHID HERITAGE GARDENS 276.8); city on the second line (rmValdez, 2026-12-09).
- **Next steps:**
  1. Done. Phone check (2026-12-09, Realme RMX3231, debug build of `main` @ `4797c20` with `lib/main_prod.dart` against dev, package `com.forhu.foxpassport`): signed in as `user@example.com`, Passport → Stamps (4): all 4 show the fox stamp (oval, "FOX PASSPORT", stars, fox, pink ink); every name fits inside the band, including CASA VERANDA TAGAYTAY and ORCHID HERITAGE GARDENS; date on the second line (30 JUL 2026, 10 JUN 2026, 20 MAY 2026, 07 MAY 2026) (rmValdez, 2026-12-09).
  2. Moved to the [experiences task](experiences-venue-or-place.md): once phase 7 earns a Place stamp on dev, check another user's public profile shows it with the Place name and city (api#622).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`: `feat/fox-stamp`, pushed, merged to `staging` (api clone now on `fix/payment-settlement`).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#579` (https://github.com/FORHU/fox-passport-republic-api/issues/579), `fox-passport-republic-app#457` (https://github.com/FORHU/fox-passport-republic-app/issues/457), `fox-passport-republic-mobile#572` (https://github.com/FORHU/fox-passport-republic-mobile/issues/572); all `Dev - Done`, closed (merged to staging, 2026-12-03).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-09

## Objective

One recognizable FoxPassport stamp everywhere a passport stamp appears, showing where and when it was earned, drawn from the stamp's own data instead of stored images from venues or an outside service.

## Affected repositories

- `fox-passport-republic-api`: stop storing stamp images.
- `fox-passport-republic-app`: draw the fox stamp.
- `fox-passport-republic-mobile`: draw the fox stamp.

## Deliverables & Architecture Reference

A small, contained change; the design and decisions are recorded here and in the three issues. The stamped A4 invitation letter that reuses it is planned in the [Guest Management plan](../../deliverables/rmValdez/2026-12-02-guest-management/architecture.md) (api#573).
