---
title: Welcome reel (auto-playing first-launch carousel)
status: active
updated: 2026-10-30
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Welcome reel (auto-playing first-launch carousel)

Saved as `workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-mobile/tasks/welcome-reel.md`.

## Status and resume point

- **State:** in progress (code and checks done and committed locally; not pushed, no pull request, not on a phone)
- **Design (latest):** "Onboarding UX Pass", version 10: https://claude.ai/artifact/752WM4bDEZCkZtKQGNpFoK. It is private, so share it from the page's Share menu before teammates can open it. The earlier "Onboarding Energy" pass, kept for comparison: https://claude.ai/artifact/WXjUfgv6HtQp5jNyhN4hxB. The FoxPassport Mobile design system: https://claude.ai/artifact/DeQDqLyJXL2Q92eUMiEGrw.
- **Done so far:**
  - Issue #282 created and put on project 29 as In progress; branch `feat/welcome-reel` created from `origin/staging` (`97f4301`) (eyyannnn, 2026-10-29).
  - Built the reel through three design passes: "Onboarding Energy" (5 scenes), then "Onboarding UX Pass" (3 scenes, calm words panel, pinned sign-up and log in, pause), then its round 2, which is what is on the branch now (eyyannnn, 2026-10-29).
  - Round 2: headlines say what you get (Plan any occasion, What's on near you, Tickets and stamps); scene 1 is four occasion tiles in their occasion colours lighting up in turn; scene 2 is the Mapbox globe held on the Philippines (neon look: city lights, a lime pin and name on Metro Manila, Baguio, Cebu and Davao, routes from Metro Manila) with an "Every Foxer is verified" pill; scene 3 is a passport page with stamps (TAG, MNL, CEB) and a ticket that works offline (eyyannnn, 2026-10-29).
  - Pause, the pause button, a held finger and the app going to the background now freeze the whole stage including the globe, without reloading it: `RotatingGlobe` got `paused`, `spin`, `still` and `onReady`; the globe page got `foxSetRunning`, a `ready` signal, route and label layers; the phone web view (`FoxGlobe` channel) and the Flutter web iframe (messages) both pass these on (eyyannnn, 2026-10-29).
  - A still picture of the same view (`ReelNightMap`, drawn in code) shows until the live globe has drawn, and whenever there is no Mapbox token or web view; the live globe fades in over it (eyyannnn, 2026-10-29).
  - Scene 2 motion: the globe turns slowly (2° of longitude a second, from 129°E so it passes over the Philippines at 122.5°E during the 6.5 s scene; with reduced motion it does not turn and sits on 122.5°E); the pins pulse and the route dashes flow; the still picture's cities ping and its routes flow, and the still is dropped once the live globe has faded in. An earlier sway ("drift") was tried and removed in favour of the turn (eyyannnn, 2026-10-29).
  - After a look at screenshots: scenes 1 and 3 now scale up to fill the stage (they stayed at their drawn size on a tall phone); scene 2 got more map detail: schematic islands with a glowing coast, Clark as a fifth city, the Luzon, Visayas and Mindanao names, and "Metro Manila" moved off the left edge; the live globe got a glowing coastline and kept the country, province and sea names. The sentence asking for "details on the globe such ..." was cut off, so this is a reading of it (eyyannnn, 2026-10-29).
  - Fixes from a screenshot (30 Oct): the still night map used islands I had invented, so it looked like random bubbles; it now draws real Natural Earth coastlines (`reel_coast_data.dart`) with the cities at their real coordinates. The live Mapbox globe never replaced it because it started at opacity 0, and a platform view that is not painted is never created; the live globe is now underneath at full opacity and the still fades out on top. The reel now pauses only when the page is hidden, not when the window merely loses focus (`inactive`). The night map is fitted to the width so labels are not cropped (eyyannnn, 2026-10-30).
  - Files: `lib/features/welcome/presentation/pages/welcome_page.dart`, `.../widgets/reel_scenes.dart`, `.../widgets/reel_night_map.dart`, `lib/theme/tokens/reel_palette.dart`, `lib/shared/widgets/rotating_globe/{rotating_globe,globe_html,globe_view_io,globe_view_web}.dart`; new copy in `lib/l10n/app_en.arb` and generated l10n; tests rewritten (22 welcome, new globe tests); `docs/mobile-design.md` section 4 rewritten (eyyannnn, 2026-10-29).
  - Slides 1 and 3 art made larger (occasion tiles taller; the passport board trimmed of its empty top and the page made taller). Then built it for web and screenshotted all three slides in headless Chrome: slide 1 and 3 fill the stage, slide 2 shows the real Philippines drawing with correctly placed cities. The live Mapbox globe did not replace the still there (headless has no real graphics), so that is still unverified (eyyannnn, 2026-10-30).
  - Committed locally on `feat/welcome-reel` as `8eeabc1` (not pushed) so the role-applications branch could be worked on (eyyannnn, 2026-10-30).
  - The design moved past round 2, in the artifact only; no code yet (eyyannnn, 2026-10-30):
    - Scene 1 is a pile of things you would hold for each occasion, one lifting at a time: a die-cut birthday sticker, a wedding invitation for Ana and Leo in Lisbon, a FoxCon conference badge on its lanyard and a VIP wristband.
    - Scene 2 is global: a split-flap departure board ("What's on · Tonight", the viewer's local time) with rows such as Tokyo · Jazz night · Live that flip to other cities every few seconds. The welcome no longer uses the Mapbox globe; Home keeps it.
    - Scene 3 is a passport page (security pattern, microtext, page number, the fox-keyhole watermark) with worn-ink stamps from Tokyo, Paris and New York, and a thermal-paper ticket for the same Lisbon wedding, dated Sun 15 Nov 2026. The earlier "Sat 15 Nov" was wrong: 15 Nov 2026 is a Sunday.
    - Headlines: Plan any occasion · What's on near you · Tickets and stamps. A light film grain sits over the pictures.
    - Checked on screen in a browser, not on a phone.
- **Next steps:**
  1. Decide whether to rebuild the three scenes on `feat/welcome-reel` to the latest design (linked above) before the pull request. The branch still has round 2: occasion tiles, the globe on the Philippines, and TAG, MNL and CEB stamps. If yes, scene 2 drops the globe (the new `RotatingGlobe` options can stay for Home), and scenes 1 and 3 become the pile of objects and the passport page. If no, the design changes wait for a follow-up.
  2. Look at it on a phone or emulator (nothing has been run on a device). Check the globe slide above all: that the live globe draws over the still picture, that the labels show (they use the `DIN Pro Medium` font from the Mapbox style), that pause and hold stop it, and that the Flutter web iframe pause and ready messages work.
  3. Check these claims against the product, and change the copy if one is wrong: tickets work offline at the door; venues can be found by the date they are free; the sample ticket ("Garden Wedding", "Sun 15 Nov", Lisbon) is an illustration. On round 2 the cities named (Metro Manila, Baguio, Cebu, Davao) must be where listings are; in the latest design the board's cities and events (Tokyo, Paris, New York and others) are sample content until they come from real listings. Once the team decides what stamps unlock (open decision, spec section 9), say it in scene 3's line.
  4. Decide whether the design spec should name the welcome as the one place with soft glows and gradients (section 2 says none; section 4 now notes the exception).
  5. Optional, not built: count how many people reach scene 3, how many sign up or log in, where they pause or leave, and how long until the first tap (the design asks for these four numbers once it ships); and test it with about five people.
  6. On the owner's say-so: push (it is committed locally), trial-merge against other open pull requests (none open on 29 Oct), push, open a pull request into `staging` (no generated footer), and ask before merging. Move the card to Done when it merges.
  7. Share the linked design with the team, since the artifact is private. Optionally save its HTML into `docs/mockups/` if the team wants it in the repository. Update issue #282's title and checklist, which still describe the 5-scene version.
- **Working branches:** library: `docs/foxpassport-workspace` (pushed; pull request: https://github.com/FORHU/forhu_development_library/pull/52); `fox-passport-republic-mobile`: `feat/welcome-reel` (from `origin/staging`, one local commit `8eeabc1`, clean, no upstream, not pushed)
- **Issues:** `fox-passport-republic-mobile#282` (https://github.com/FORHU/fox-passport-republic-mobile/issues/282), board FORHU project 29, status `In progress`.
- **Blockers and open questions:** whether to build the latest design (next step 1), the product claims (step 3) and the spec exception (step 4). The board is project 29 because project 28 is closed.
- **Last verified:** 2026-10-30

## Objective

Replace the first-launch welcome carousel with the welcome reel from the "Onboarding UX Pass" design (round 2): three self-playing scenes with the words on a still panel, a globe on the Philippines, and sign-up and log in always in reach.

The design has since moved on, as linked under Design (latest): the occasions as objects you hold, a global departure board instead of the globe, and a real passport page. Whether to build that version is next step 1.

## Affected repositories

- `fox-passport-republic-mobile`: all the work (mobile only). It also edits the shared `RotatingGlobe` (opt-in options, the Home hero is unchanged).

## Requirements

- **In scope:** reel player, three scenes, the globe options, l10n, widget tests, design doc section 4.
- **Out of scope:** the post-sign-in `OnboardingPage`; video assets; API and web; event pins on the welcome globe from live data (the welcome cannot import the Home feature's provider).
- **Decisions:** no invented figures on the scenes (labels only); the last scene stays instead of looping; the pause button is hidden when nothing moves on its own (reduced motion or a screen reader).

## Acceptance criteria

First launch plays the three scenes with story bars; tap, swipe, arrow keys, hold and the pause button work as described in `docs/mobile-design.md` section 4, and pause stops the globe too; `Create a free account` and `Log in` are on every scene and mark the welcome seen; the globe slide is never blank; reduced motion or a screen reader stops the auto-advance.

## Testing requirements

`flutter gen-l10n`, `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, `bash tools/check_feature_isolation.sh`, `flutter test`.

## Dependencies and open questions

A phone check; the product claims; `MAPBOX_ACCESS_TOKEN` (set in `.env.dev`).

## Implementation notes

- One looping 24 s controller drives all ambient motion and is stopped while the reel is frozen; every wave uses a whole number of cycles so the loop has no jump. A second controller (6.5 s) drives the story bar and the zoom.
- The words of all three scenes are stacked in one panel (only the current one shows), so the panel keeps the height of the tallest and the stage does not resize between scenes. Each scene carries its own 70px fade into the panel.
- Gestures sit on the stage and words, above the pinned footer, so the buttons keep their own taps.
- The globe is told to freeze with `foxSetRunning(false)` (phone web view) or a `{fox: 'run', on}` message (Flutter web); it reports back with the `FoxGlobe` channel or a `{fox: 'ready'}` message. The still picture sits under the live globe, and the live one fades in over it.
- Scenery colours live in `lib/theme/tokens/reel_palette.dart` because `test/theme/no_hardcoded_colors_test.dart` forbids raw colours outside `lib/theme/`.

## QA outcomes

Run on 2026-10-29 (eyyannnn), in the mobile clone on `feat/welcome-reel`, after round 2:

- `flutter gen-l10n`: passed.
- `dart format --output=none --set-exit-if-changed .`: passed (451 files, 0 changed).
- `flutter analyze`: passed, no issues.
- Feature isolation scan: passed, no new cross-feature imports.
- `flutter test`: passed, 1158 tests (new welcome and globe-page tests; the last run was on 30 Oct after the night-map and reveal fixes).
- On a phone or emulator, and against a live Mapbox map: not run. The tests have no token, so they cover the still picture and the options passed to the globe, not the live map, the web view channel or the iframe messages.

## Known limitations

- Performance on a real phone is unverified; the globe is a web view and the scenes use blurred, blended paint.
- The live globe will not match the still picture exactly: the still is a drawn night-view with a curved planet edge, the live one is the Mapbox globe at zoom 3.5.
- Routes on the live globe are straight dashed lines (not curved and not animated); the still picture has curved ones.
- Issue #282's text still describes the 5-scene version.
- The code on `feat/welcome-reel` is round 2. The linked design is newer (see next step 1).

## Permanent documentation updated

- Mobile repository `docs/mobile-design.md` section 4 (uncommitted).
