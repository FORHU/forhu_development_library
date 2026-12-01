---
title: Venue drafts and leaving, architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Venue drafts and leaving: architecture (mobile#501)

## Before

`createVenue(submit: false)` already saved a server draft, but only from the review step's "Save as draft". Leaving the studio dropped everything. My venues already had a Drafts filter and the Overview a draft count; opening a draft loaded it into the studio by id.

## Change

- `VenueStudioState.dirty`: set by `copyWith` whenever the draft changes; `false` after loading a venue and after a save. `canSaveDraft`: the name is filled in (the API's only draft requirement, `nameJoi().required()`).
- Page: `PopScope(canPop: !dirty || saving)`; a blocked pop asks Save as draft (Save changes on a live venue) / Discard / Keep editing. Discard uses `Navigator.pop`, which the PopScope doesn't hold back. A "Save draft" action in the app bar on every step but the review (not on live venues).
- l10n: `studioSaveDraftShort`, `studioDraftNeedsName`, `studioLeaveTitle`, `studioLeaveBody`, `studioLeaveKeep`, `studioLeaveDiscard`.

## Not done

No local autosave: a system kill mid-edit loses unsaved typing. Server autosave on every change was left for the team to decide.

## Collisions

- API: none.
- mobile#546 and #547 touch the same page, controller and test file; all three merge together cleanly (checked in a throwaway worktree).
