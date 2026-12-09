---
title: Smooth on low-end Android phones, deliverables (mobile#585)
status: active
updated: 2026-12-07
created_by: eyyannnn
updated_by: []
---

# Deliverables (mobile#585)

- [x] Findings from the code; R8 checked (already on).
- [x] Quick-win patch written and applied in the perf worktree (fonts bundled, Stripe not awaited, poster decode size); analyze clean.
- [x] Baseline and after measured on a real low-end phone: no change in the time to the first frame (about 5.3 s vs 5.4 s).
- [ ] Trace the 4.3 s first frame and fix its cause.
- [ ] Measure memory, and the size of a release build.
- [ ] Commit the quick wins with the real numbers, once there is something to show (or as a small cleanup PR).
- [ ] Follow-up: a low-end mode (still image instead of the WebView globe; no blur or repeating animations on low-RAM phones).
