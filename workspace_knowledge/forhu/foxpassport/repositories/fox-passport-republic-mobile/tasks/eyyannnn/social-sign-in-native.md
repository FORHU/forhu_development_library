---
title: Google and Facebook sign-in on mobile (mobile#657, api#766)
status: done
updated: 2026-12-15
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Google and Facebook sign-in on mobile (mobile#657, api#766)

## Status and resume point

- **State:** done: PR mobile#661 merged into `staging`, issue mobile#657 closed, card Merged at staging (2026-12-15)
- **Done so far:** (eyyannnn, 2026-12-14)
  - Built a browser-based sign-in instead of the native SDKs: API [api#767](https://github.com/FORHU/fox-passport-republic-api/pull/767) (start, complete, one-time-code exchange; also allows Flutter web on localhost) and mobile [mobile#659](https://github.com/FORHU/fox-passport-republic-mobile/pull/659). Tested by code and API probes only.
  - Decided to go back to the native SDKs (browser sheet felt like leaving the app). Native code was already on staging; what was missing was Android setup: Facebook App ID, Client Token and manifest entries. PR [mobile#661](https://github.com/FORHU/fox-passport-republic-mobile/pull/661).
  - Registered the debug key in Google Cloud (Android OAuth client, package `com.forhu.foxpassport`, SHA-1 `90:6C:36:9E:14:B0:7E:5F:AC:3E:D7:13:FB:A8:77:3C:43:AC:9B:2D`) and in the Facebook app (Android platform, key hash `kGw2nhSwfl+sPtcT+6h3PEOsmy0=`).
  - Tested on a realme RMX3231 (Android 11) with the API reached over `adb reverse tcp:6002 tcp:6002`: Google and Facebook both sign in.
- **Next steps:**
  1. Review and merge mobile#661.
  2. Decide whether to close the browser-flow PRs (mobile#659, api#767); they are not needed for native sign-in.
  3. Before a release build: add the release key's SHA-1 to the Google Android client and its key hash to the Facebook app; move the Facebook app out of Development mode (or add testers).
- **Working branches:** `fox-passport-republic-mobile`: `feat/native-social-android-setup` (clone `fox-passport-republic-mobile-notif`, pushed); `feat/social-browser-sign-in` (mobile and api, pushed)
- **PR mode:** `auto` (ready)
- **Issues:** `fox-passport-republic-mobile#657`, `fox-passport-republic-api#766`, board `Dev - Done`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-14
