---
title: Voice packages for Tokens on mobile (mobile#610)
status: active     # active until State is done, then archived
updated: 2026-12-22
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Voice packages for Tokens on mobile (mobile#610)

## Status and resume point

- **State:** in progress: mobile#639 merged into `staging` on 2026-12-11 (issue #610 closed); device check left. Charging and money sales are off by default, and off on the local API (no `voice.*` reward settings, no `VOICE_*` env flags; checked 2026-12-22).
- **Done so far:** (eyyannnn, 2026-12-11) pay bar, shop sheet and tests; `staging` merged; analyze and format clean, 2,383 tests passed. Not run on a device.
- **Next steps:** merge after api#689; try on a real phone against a local API with charging on.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/voice-shop` (clone `fox-passport-republic-mobile-notif`)
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#610` (https://github.com/FORHU/fox-passport-republic-mobile/issues/610), board status `Dev - Done`
- **Blockers and open questions:** none; api#689 merged on 2026-12-11. A card payment in the app is for Stripe test mode only (`VOICE_IN_APP_CARD_ENABLED`): the stores want their own billing for what is bought in the app.
- **Last verified:** 2026-12-11

## Deliverables & Architecture Reference

[Deliverables package](../../deliverables/eyyannnn/2026-12-11-voice-shop-mobile/architecture.md)
