---
title: Store a Supplier's decline reason and note (execution plan)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Execution plan

- [ ] Schema, migration (checked by hand), `prisma generate`; apply to the local test DB.
- [ ] Controller validation; service and transition pass and store reason and note.
- [ ] Conflict service returns them; notification names the reason.
- [ ] Tests: validation, storage on reject and decline, responses, notification.
- [ ] `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`; code review; PR to `staging` (`Closes #476`).
- [ ] Follow-up: mobile sends the reason and note, and shows them on the booked event.

## Acceptance criteria

- [ ] A decline or reject with a reason (and a note for Other) is stored.
- [ ] The Event Foxer gets the reason and note in the booked-event and needs-attention responses, and in the notification.
- [ ] Calls without a reason work as before.
