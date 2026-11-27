---
title: Venue price input, architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Venue price input: architecture (mobile#503)

## Cause

`StudioField` keeps its own `TextEditingController` and copies the draft's value into it when the value changes. The price fields passed `d.price?.toString()`, a Dart double, so typing `1` stored `1.0` and the field rewrote its text to `1.0`; the next digit landed after the point.

## Change

- `StudioField.didUpdateWidget`: for `number` fields, skip the copy when the text already parses to the same number (`15`, `15.`, `15.0`).
- `plainNumber(num?)` in `studio_fields.dart`: `15000`, not `15000.0`. Used by the venue price, venue extra guest fee and listing price.

## Collisions

None: only the spaces studio widgets; no API or l10n change. The event studio already formats with its own `_plain`.
