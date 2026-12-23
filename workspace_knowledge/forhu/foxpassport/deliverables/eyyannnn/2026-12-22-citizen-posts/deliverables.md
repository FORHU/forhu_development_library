---
title: Citizens post on Republic, with a media limit, deliverables
created_by: eyyannnn
updated_by: []
---

# Deliverables

1. [x] Owner's choices (2026-12-22): the limit is per post; the phone app first; videos stay at 30 seconds, as for Foxers.
2. [x] Issues: api#882 and mobile#774, linked to each other, claimed.
3. [x] API: citizens post and repost; 4 photos or one video for anyone without a Foxer role, Partner role or admin; edits held to it.
4. [x] API test over HTTP: a citizen posts and reposts; 4 photos and one video pass; 5 photos, a video with a photo and two videos are refused with no post made; an edit is held to it; an organizer gets the citizen limit; each Foxer role posts 9 photos and a video; an admin posts 10 photos; a citizen still edits, deletes and comments.
5. [x] App: the + button, the composer row and Repost for everyone; the compose tray limits a citizen to 4 photos or one video and says so.
6. [x] App tests: the allowance by role; a citizen sees the composer, the + button and Repost; a citizen adds 4 photos and then no video; a Foxer adds 10 photos and a video; a citizen posts a video without photos.
7. [x] Full suites (API 5,029 tests, app 2,899), PRs to `staging`: api#883 (closes #882) and mobile#775 (closes #774). CI passed on both.
8. [x] Local preview: merged into the API's `local/preview-reels` and the phone's `local/preview-demo`.
9. [ ] Review and merge (not ours), then the checkpoint closes #882 and #774.
10. [x] Web follow-up issue: app#626 (filed 2026-12-22, not started).
