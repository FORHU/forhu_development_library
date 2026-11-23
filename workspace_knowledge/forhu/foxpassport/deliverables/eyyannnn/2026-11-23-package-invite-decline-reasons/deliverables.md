---
title: Package invites — accept or decline with a reason (execution plan)
status: active
updated: 2026-11-23
created_by: eyyannnn
updated_by: []
---

# Package invites: execution plan

## Steps

- [x] API: enum, columns and migration; `respond` reason rules, one-answer rule, cache
  clearing; price and reason in `incoming` / `outgoing`; tests; validate, rbac, lint and
  build (full `pnpm test` still to run).
- [x] Mobile: invites list, invite screen, decline sheet; reason shown to the Event Foxer;
  tests; gen-l10n, format, analyze, focused tests (full `flutter test` still to run).
- [ ] Web: reason picker on the Passport decline; the web app's checks.
- [ ] Code review, PRs to `staging` (API first).

## Acceptance criteria

- [ ] A decline needs a reason from the list; "Other" needs a note.
- [ ] The Event Foxer sees the reason (outgoing list, mobile package, web Passport).
- [ ] An invite can be answered once.
- [ ] Providers see pending invites with package, Event Foxer, item, date and price.
- [ ] Declining on the web keeps working.
