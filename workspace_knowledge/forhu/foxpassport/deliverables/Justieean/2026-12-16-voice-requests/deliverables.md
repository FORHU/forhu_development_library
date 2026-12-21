---
title: Voice comments and voice requests: deliverables
status: active
updated: 2026-12-16
created_by: Justieean
updated_by: []
---

# Deliverables

1. **Schema (api):** migration for voice comment fields, `VoiceRequest`, request setting.
2. **API:** voice comments and counts; voice card and settings; request list, send, accept, decline; expiry job; block hook; `openedByVoiceRequest`; tests.
3. **Mobile:** real endpoints; `VOICE_REQUESTS` flag; remove window chat, Extend, Heard; mock matches the contract.
4. **Verify:** api `validate`, `validate:rbac`, `lint`, `test`, `build`; mobile `dart format`, `flutter analyze`, `flutter test`, feature isolation; two-account run on a phone.
5. **Review:** `/ecc:code-review` on both branches; PRs to `staging` only on request.

## Acceptance

- [ ] A voice comment posts and plays against the real API
- [ ] Request, accept, decline and expiry move Tokens exactly once
- [ ] An accepted request opens the voice chat with the package bar
