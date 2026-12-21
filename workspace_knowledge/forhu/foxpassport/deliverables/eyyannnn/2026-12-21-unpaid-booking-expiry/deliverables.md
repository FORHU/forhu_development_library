---
created_by: eyyannnn
updated_by: []
updated: 2026-12-21
---

# Unpaid booking expiry: deliverables

1. [x] Issue api#863.
2. [x] Scheduled job running the existing sweep every 5 minutes.
3. [x] Booker notification when the sweep cancels their booking.
4. [x] Tests: job schedule and failure logging; booker told once (fails without the change); existing waiting-bookings tests still pass.
5. [x] Full suite, tsc, validate, validate:rbac, prettier, lint.
6. [x] PR api#864 to `staging`.
7. [x] CI passes (Lint, Build & Test, Vercel).
8. [ ] Review and merge (team lead).
