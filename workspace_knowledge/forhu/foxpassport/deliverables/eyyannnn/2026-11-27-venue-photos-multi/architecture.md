---
title: Several venue photos at once, architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Several venue photos at once: architecture (mobile#499)

## Before

The venue studio's photos step picked one photo (`PhotoPicker.pick`) and uploaded it (`addPhoto`), with one spinner in the add tile. Up to five.

## Change

- Page: `_add` uses `MultiPhotoPicker.pickMany(limit: room)` when the picker supports it (as chat does), else one photo.
- Controller: `addPhotos(list)` takes as many as `photoRoom` allows (5 minus photos and pending), marks them `pendingPhotos`, uploads one after another in order (the first stays the cover), adds each as it lands, and counts failures (`failedPhotos`, `errorDetail` from the first failure). `uploading` is now `pendingPhotos.isNotEmpty`. `addPhoto` calls `addPhotos([photo])`.
- UI: a preview tile (`Image.memory`, dimmed, spinner, semantics "Uploading photo") per pending photo; the add tile dims while uploading; "N photos didn't upload" when more than one fails.
- l10n: `studioAddPhotos`, `studioPhotoUploading`, `studioPhotosFailed`, `studioPhotosFailedWhy`; hint mentions picking several.

## Collisions

- API: none; venues already accept up to 5 `imgIds`.
- mobile#546 (price input) touches the same page and test file in other places; checked with `git merge-tree`: no conflict.
