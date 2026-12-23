---
title: Search free events row, architecture
status: done
created_by: eyyannnn
updated_by: []
---

# Architecture

- The static Recommended list (`searchRecommendations`, awaiting a suggestions endpoint) gets one more row, only while public events are on.
- A suggestion can carry a `route`. Search's `_pick` pushes it instead of running a search and skips Recent. The route comes from `lib/routes`, so no feature imports another.
