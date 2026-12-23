---
title: Voice packages and Token top-up on web (app#529)
status: active     # active until State is done, then archived
updated: 2026-12-22
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Voice packages and Token top-up on web (app#529)

## Status and resume point

- **State:** [app#537](https://github.com/FORHU/fox-passport-republic-app/pull/537) merged into `staging`; payment checked in an automated Chrome on 2026-12-15 (see below); dev and the other prices not tried.
- **Done so far:** (eyyannnn, 2026-12-11) pay bar, shop, payment return and 7 tests; type-check, eslint, validate, build pass, tests 1,940 of 1,940. Committed, pushed, PR opened.
- **Web payment check (eyyannnn, 2026-12-15, local `staging`, Stripe test mode, automated Chrome):** ₱50 package by card (balance 0 to 25, both webhooks 200); ₱50 Token top-up (0 to 250 Tokens); 250 Tokens spent on 25 messages (25 to 50, Tokens 0). The ₱100 and ₱200 items, the phone and dev were not tried.
- **Next steps:** merge after api#689; try it in a browser against a local API with charging on.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-app`: `feat/voice-shop` (clone `fox-passport-republic-app-notif`)
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-app#529` (https://github.com/FORHU/fox-passport-republic-app/issues/529), board status `Dev - Done`
- **Blockers and open questions:** none; api#689 merged on 2026-12-11.
- **Last verified:** 2026-12-11

## Deliverables & Architecture Reference

[Deliverables package](../../deliverables/eyyannnn/2026-12-11-voice-shop-web/architecture.md)
