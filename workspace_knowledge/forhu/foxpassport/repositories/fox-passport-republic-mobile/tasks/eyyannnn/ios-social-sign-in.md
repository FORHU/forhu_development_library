---
title: Google and Facebook sign-in on iOS
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Google and Facebook sign-in on iOS

## Status and resume point

- **State:** in progress (PR #703 open, CI pass; waiting for a manual merge)
- **Done so far:** `ios/Runner/Info.plist`: Google iOS client URL scheme, Facebook App ID, client token, display name and query schemes; `.env.example` and `app_config.dart` comments corrected (no browser fallback). Google iOS OAuth client and the Meta iOS platform (bundle `com.foxpassport.app`) set up by the developer. PR CI pass (eyyannnn, 2026-12-17).
- **Next steps:** confirm Google and Facebook sign-in on the iPhone; owner merges #703; close #702 once merged into `staging`.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/ios-social-sign-in` (from `origin/staging`), pushed, PR https://github.com/FORHU/fox-passport-republic-mobile/pull/703
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#702` (https://github.com/FORHU/fox-passport-republic-mobile/issues/702); board status not set (token lacks the `project` scope)
- **Blockers and open questions:** The local API needs `GOOGLE_CLIENT_ID` set to the web client (the phone's server client id); no paid Apple developer account (free personal team).
- **Last verified:** 2026-12-17

## Objective

Let people sign in with Google and Facebook on iPhone, as on Android and the web.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-17-ios-social-sign-in/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-17-ios-social-sign-in/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-17-ios-social-sign-in/diagrams.md)

## QA outcomes

Pending (iPhone test).
