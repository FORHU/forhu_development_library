---
title: Citizens post on Republic, up to 4 photos or one video a post
status: done
created: 2026-12-22
updated: 2026-12-23
created_by: eyyannnn
owner: eyyannnn
updated_by: [eyyannnn]
repositories: [fox-passport-republic-api, fox-passport-republic-mobile]
---

# Citizens post on Republic, up to 4 photos or one video a post

**Issues:** FORHU/fox-passport-republic-api#882, FORHU/fox-passport-republic-mobile#774: both closed (merged to staging). FORHU/fox-passport-republic-app#626 (planned, the website's follow-up, not started). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-22-citizen-posts](../../deliverables/eyyannnn/2026-12-22-citizen-posts/deliverables.md)

## Objective

The owner asked to let citizens post again, with a limit on photos and videos (2026-12-22). Their choices: the limit is per post; the phone app first (the website keeps hiding the post button from citizens for now); videos stay at 30 seconds, as for Foxers. So anyone without a Foxer role, Partner role or admin posts and reposts with up to 4 photos or one video; Foxers, Partners and admins keep 10. This replaces the Foxer-only rule of api#644 ([foxer-only-posting](foxer-only-posting.md)).

## Status and resume point

- **State:** done. API #883 and app #775 merged into `staging` by rmValdez on 2026-12-23; #882 and #774 closed (merged to staging). CI passed on both PRs.
- **Screen check fix (2026-12-23):** commit f81b5a04 on `feat/citizen-posts`, pushed. At large text the composer's "Photos 0 of 4" was cut off; Photos and Video now wrap. Test on a 320-point phone at x1.3 (fails on the old layout). Full suite 2,900 passed; format, analyze, isolation clean. #775's description updated. In the phone build (000a0193).
  - API: [FORHU/fox-passport-republic-api#883](https://github.com/FORHU/fox-passport-republic-api/pull/883) to `staging` (Closes #882), branch `feat/citizen-posts` at 2b863f9e (worktree `scratchpad/api-citizenposts`, clean). CI: Lint, Build & Test, Vercel passed.
  - App: [FORHU/fox-passport-republic-mobile#775](https://github.com/FORHU/fox-passport-republic-mobile/pull/775) to `staging` (Closes #774), branch `feat/citizen-posts` at 92317e09 (worktree `scratchpad/mobile-citizenposts`, clean). CI: build_and_test passed.
- **Done:**
  - API: the Foxer-only gate is gone from posting and reposting; `assertMediaAllowed` limits anyone else to 4 photos or one video, on new posts and on edits (400 `CITIZEN_MEDIA_LIMIT`). Both apps send only the text when editing, so a caption fix on an older, bigger post still works.
  - App: the + button, the composer row and Repost for everyone; the compose tray limits a citizen to 4 photos or one video and says so.
- **Checks (2026-12-22):**
  - API: prettier, `eslint src` (0 errors) and `tsc` clean; full suite 390 files, 5,029 tests passed. Test merges with #878, #881 and `staging` are clean.
  - App: format, `gen-l10n`, analyze (no issues) and feature isolation clean; full suite 2,899 tests passed. Test merges with #768, #769, #770, #773 (all touch `app_en.arb`) and `staging` are clean.
- **Local preview:** API `local/preview-reels` merged it (6b9b0ef2); the user's dev server restarted on its own and answers again. Phone `local/preview-demo` merged it (89b3deec); Homebrew `gen-l10n`, analyze 0 errors. Press ▶ in Xcode to load it.
- **Next:** none for this task. The website follow-up, FORHU/fox-passport-republic-app#626, is planned and not started.
- **Open:** the website still hides posting from citizens until [app#626](https://github.com/FORHU/fox-passport-republic-app/issues/626) (filed 2026-12-22, not started). Once it ships, app#575 (drop citizens from the Republic tour's line) isn't needed.
- **Last verified:** 2026-12-23.
