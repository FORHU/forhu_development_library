---
title: Voice packages for Tokens on mobile (mobile#610)
status: active
updated: 2026-12-11
created_by: eyyannnn
updated_by: []
---

# Architecture

All in `lib/features/messages`, plus `ApiService.postOnce` for requests done once per key.

| Piece | Responsibility |
|---|---|
| `domain/.../conversation.dart` (`VoiceState`) | Who pays and why nobody can send, from the chat list |
| `data/voice_shop_repository.dart` | Shop, balance, history; buying a package with Tokens |
| `presentation/widgets/voice_pay_bar.dart` | Above the record button: messages left, stop, resume, pay instead, get messages |
| `presentation/widgets/voice_shop_sheet.dart` | Packages for Tokens and past purchases |

No money in the app: store billing is mobile#611. The shop needs api#689.

**Gestalt:** common region (the pay bar), proximity (each price beside its package),
similarity (the one action that unblocks the chat is the filled button).
