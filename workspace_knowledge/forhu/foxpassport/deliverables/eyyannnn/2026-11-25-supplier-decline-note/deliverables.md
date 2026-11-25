---
title: Send and show a Supplier's decline reason and note (execution plan)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Execution plan

- [x] Model: reason API spelling, note, request body; booked Supplier reads reason and note.
- [x] Sheet: note field, required for Something else.
- [x] Both decline paths send reason and note.
- [x] Booked event shows the reason and note.
- [x] Tests (model, sheet, booked event); gen-l10n, format, analyze, feature isolation, `flutter test`.
- [x] PR to `staging` (`Closes #513`), stacked on #512; merge after api#488 is deployed.

## Acceptance criteria

- Something else can't be sent without a note; a blank note is never sent.
- The Event Foxer sees the Supplier's reason, and note when given, on the booked event.
- With an older API (no reason in the response), the booked event looks as before.
