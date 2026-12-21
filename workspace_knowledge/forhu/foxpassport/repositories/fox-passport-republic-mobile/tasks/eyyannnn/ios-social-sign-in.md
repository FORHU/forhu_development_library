---
title: Google and Facebook sign-in on iOS
status: archived
updated: 2026-12-18
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Google and Facebook sign-in on iOS

## Status and resume point

- **State:** done (PR #703 merged into `staging` 2026-12-18, CI pass)
- **Done so far:** `ios/Runner/Info.plist`: Google iOS client URL scheme, Facebook App ID, client token, display name and query schemes; `.env.example` and `app_config.dart` comments corrected (no browser fallback). Google iOS OAuth client and the Meta iOS platform (bundle `com.foxpassport.app`) set up by the developer. PR CI pass (eyyannnn, 2026-12-17).
- **Next steps:** none for this task. Follow-up: confirm Google and Facebook sign-in on the iPhone. Android Google client (package `com.forhu.foxpassport` + SHA-1) still to register.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/ios-social-sign-in` (from `origin/staging`), pushed, PR https://github.com/FORHU/fox-passport-republic-mobile/pull/703
- **PR mode:** `auto` (visibility: `ready`)
- **Issues:** `fox-passport-republic-mobile#702` (https://github.com/FORHU/fox-passport-republic-mobile/issues/702); board status not set (token lacks the `project` scope) Closed (merged to staging): mobile#702 (eyyannnn, 2026-12-18).
- **Blockers and open questions:** The local API needs `GOOGLE_CLIENT_ID` set to the web client (the phone's server client id); no paid Apple developer account (free personal team).
- **Last verified:** 2026-12-18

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
