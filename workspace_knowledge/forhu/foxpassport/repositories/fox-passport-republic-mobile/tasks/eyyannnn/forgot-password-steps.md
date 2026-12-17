---
title: Forgot password: check the code before the new password
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Forgot password: check the code before the new password

## Status and resume point

- **State:** in progress (PR #705 open, CI pass; waiting for a manual merge)
- **Done so far:** Three steps: email, code checked with `POST /auth/email-otp/check-verification-otp` (no API change), then the new password; a failed reset for an expired or wrong code goes back to the code step. Canvas Forgot password row updated (new ResetCode screen). Full CI on Flutter 3.47.7: 2550 tests pass; PR CI pass (eyyannnn, 2026-12-17).
- **Next steps:** test on the iPhone; owner merges #690 then #705; close #704 once merged into `staging`.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/forgot-password-steps` (stacked on `feat/auth-flow-polish` #690), pushed, PR https://github.com/FORHU/fox-passport-republic-mobile/pull/705
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#704` (https://github.com/FORHU/fox-passport-republic-mobile/issues/704); board status not set (token lacks the `project` scope)
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-17

## Objective

Check the emailed code before asking for the new password, as its own step.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-17-forgot-password-steps/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-17-forgot-password-steps/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-17-forgot-password-steps/diagrams.md)

## QA outcomes

Pending (iPhone test).
