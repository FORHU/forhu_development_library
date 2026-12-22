---
title: Event chat on confirmation, deliverables
created_by: eyyannnn
updated_by: []
---

# Deliverables

1. [x] Booked bookings get their chat with the host alone (api#877).
2. [x] Confirmation makes it at once; the sweep covers older bookings.
3. [x] Tests: host alone on a confirmed booking; none while unpaid, then the sweep; a ₱0 booking settled has it.
4. [x] App: an empty event chat explains itself (mobile#766).
5. [x] Full API suite (390 files, after migrating the local test database), PR #878 to `staging`, local preview for the phone.
6. [x] CI on #878 (Lint, Build & Test; Vercel).
