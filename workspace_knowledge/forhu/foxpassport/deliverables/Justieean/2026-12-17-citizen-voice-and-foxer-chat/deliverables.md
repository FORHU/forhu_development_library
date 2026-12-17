---
title: Citizen voice requests and Foxer chat: deliverables
status: active
updated: 2026-12-17
created_by: Justieean
updated_by: []
---

# Deliverables

1. **API:** free request send (keep the daily-count lock); `conversationId` on the card; `startConversation` rules; tests.
2. **Mobile:** price-0 card and record screen; citizen profile, post actions and start-chat route to the Voice card; `VOICE_REQUEST_REQUIRED` handling; mock matches the contract; strings.
3. **Verify:** api `validate`, `lint`, `test`, `build`; mobile `dart format`, `flutter analyze`, `flutter test`; two-account run on the Pixel.
4. **Preview:** merge both branches into the preview worktrees and test there before any PR.
5. **Review:** `/ecc:code-review` on both branches; PRs to `staging` only on request.

## Acceptance

- [ ] A request sends with 0 Tokens
- [ ] Accept opens the voice chat for both people
- [ ] A citizen profile opens the Voice card, or the existing chat
- [ ] A citizen to citizen `POST /conversations` without a chat is 403
- [ ] A citizen to Foxer chat is typed at once
