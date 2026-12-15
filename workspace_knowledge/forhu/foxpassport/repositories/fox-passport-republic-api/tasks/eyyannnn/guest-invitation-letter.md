---
title: Guest's A4 invitation letter, stamped once they attend (api#573)
status: done
updated: 2026-12-15
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Guest's A4 invitation letter (api#573)

## Status and resume point

- **State:** done: PR api#756 merged into `staging`, issue api#573 closed, card Merged at staging (2026-12-15)
- **Done so far:** letter renderer, service, two routes, 5 tests plus the 28 invitation tests pass; tsc, eslint, validate:rbac clean (eyyannnn, 2026-12-14)
- **Next steps:** review of [api#756](https://github.com/FORHU/fox-passport-republic-api/pull/756); web/mobile screens and the email link are separate issues.
- **Working branches:** `fox-passport-republic-api-letter` worktree: `feat/guest-invitation-letter`
- **PR mode:** `auto` (ready)
- **Issues:** `fox-passport-republic-api#573`, board `Dev - Done`
- **Blockers and open questions:** the fox head is not drawn on the PDF stamp (ring, band, place and date only); not looked at visually yet.
- **Last verified:** 2026-12-14

## Objective

A guest can open or download a one-page A4 invitation letter; stamped once they attend.

## Deliverables & Architecture Reference

[deliverables/eyyannnn/2026-12-14-guest-invitation-letter](../../../../deliverables/eyyannnn/2026-12-14-guest-invitation-letter/architecture.md)
