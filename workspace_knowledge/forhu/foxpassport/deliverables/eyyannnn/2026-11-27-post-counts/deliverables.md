---
title: Republic post counts (mobile#541), deliverables
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Republic post counts (mobile): deliverables

**PR 1: share, send and repost counts**
1. `Post` reads `sharesCount`, `sendsCount` and `repostsCount`.
2. The stats line shows them in short form, on one line on a narrow phone.
3. Copy link counts a share. Repost and send raise their counts straight away.
4. Tests, then gen-l10n, format, analyze and the full suite. PR to `staging` (`Part of #541`).

**PR 2: views**
1. Add the `visibility_detector` dependency, plus a view tracker following the web's rules.
2. Show "N views", and record views from the feed, single post, saved and profile lists.
3. Tests, then the checks. PR to `staging` (`Closes #541`).
