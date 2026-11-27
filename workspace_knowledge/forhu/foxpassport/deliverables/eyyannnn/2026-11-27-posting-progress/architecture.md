---
title: Posting progress bar, architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Posting progress bar: architecture (mobile#497)

## Before

`ComposePostPage._post` uploaded photos with a plain `post` (no progress) and the video with `ApiService.upload` (progress shown on the video row only); the Post button read "Posting…".

## Change

- `RepublicRepository.uploadMedia`: uses `upload` (progress, long timeout) for a video or whenever `onProgress` is given; plain `post` otherwise.
- `_post`: the total bytes of all media; each file's `sent / total` is scaled by its size; the bar is `0.95 × bytes sent / total bytes`, and the last 5% is `createPost`. Text alone: indeterminate. On success: 1.0 and "Posted." for 600 ms, then pop. On failure: an error state, Post re-enabled; the toast remains.
- `_PostingBar`: full-width panel, `Key('posting-progress')`, live-region semantics.
- l10n: `republicPostingPercent`; reuses `republicPosting`, `republicPosted`, `republicPostFailed`.

## Collisions

None found: merges cleanly on top of mobile#540, #542, #543 and #544.
