---
title: Scaffold mirror-app-v3 from flutter_template_v1 Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-16
created_by: rmValdez
updated_by: [rmValdez]
---

# Scaffold mirror-app-v3 from flutter_template_v1 Feature Architecture

Issue: [mirror-app-v3#1](https://github.com/FORHU/mirror-app-v3/issues/1). Branch: `chore/scaffold-from-template` (base `staging`).

## 1. Feature Overview & Objectives

Give `mirror-app-v3` a working Flutter base, copied from `rmValdez/flutter_template_v1`, that builds Android, iOS and mobile web from one codebase. It is the base for v3's features, which v3 planning decides (separate tasks). This task adds no product features.

## 2. How The New Feature Works

The template's structure is kept as it is:

- `lib/core/`: config (`AppConfig`, environments), `ApiService` (dio with auth, mock, and retry interceptors), `SocketService` (`socket_io_client` with reconnect handling), `StorageService` (secure storage for tokens, `shared_preferences` for flags), theming, logging, and validators.
- `lib/core/services/adapter_config/`: a conditional import that turns on `withCredentials` for dio on web and does nothing on native.
- `lib/features/<feature>/data|domain|presentation`: feature-first clean architecture with Riverpod controllers and fpdart `Either` failures. Features may not import each other, except `auth`; CI enforces this.
- `lib/routes/`: go_router (`app_routes.dart`, `route_names.dart`).
- `lib/l10n/`: ARB files and generated localizations (`flutter gen-l10n`).
- Entry points: `main_dev.dart` and `main_prod.dart`, which pass `env/*.json` through `--dart-define-from-file`. Pending: verify the exact flag while scaffolding.

Adaptations in this task:

| Area | Change |
|---|---|
| Package | `flutter_template` → `mirror_app` in `pubspec.yaml`, every `package:` import, and the CI isolation check |
| App IDs | Android `applicationId`/namespace and the Kotlin package path; iOS `PRODUCT_BUNDLE_IDENTIFIER`. Set to `com.forhu.mirror` |
| Sample features | Remove `home`, `quiz`, `worldMap` and their tests; keep `auth`; keep `profile` only if it's needed. Leave one placeholder home route so the app still launches |
| CI | Triggers on push/PR for `staging` and `main`; add `flutter build web --release` |
| Camera | Add `camera` (live preview on web and native) and/or `image_picker` (one-shot capture). Add the Android `CAMERA` permission and the iOS `NSCameraUsageDescription` |
| Config | `env/dev.example.json` keys for the `mirror-api-v2` REST and Socket.IO URLs (`NEXT_PUBLIC_API_URL`/`NEXT_PUBLIC_SOCKET_URL` in v2) |
| IDE files | Drop the committed `.idea/workspace.xml` and the `*.iml` files with old names (they're machine-specific) |

## 3. How It Collides & Integrates With The Project

- **mirror-api-v2:** no API changes. Login differs: the template assumes register/login over REST with tokens (cookies on web), while v2 sends tokens over a Socket.IO room after QR pairing (ADR 0002) or uses manual login (ADR 0001). This task leaves the template's `auth` feature as it is. How v3 signs users in is decided in v3 planning (v2 is a reference for ideas only).
- **mirror-app-v2 (Next.js):** no shared code. v3 is a separate client.
- **Web-specific constraints:** camera access needs HTTPS (or `localhost`); browser uploads straight to S3 need CORS rules on the bucket; on web, `flutter_secure_storage` keeps data in browser storage encrypted with WebCrypto, which is weaker than the phone's keychain/keystore.
- **History:** the template is copied as files, not merged with its git history, so v3 starts with a clean history.

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart TB
  subgraph App["mirror-app-v3 (Flutter)"]
    R[go_router] --> F[features/*]
    F --> C[core/services]
    C --> API[ApiService · dio]
    C --> SOCK[SocketService]
    C --> ST[StorageService]
  end
  API -->|REST| V2[(mirror-api-v2)]
  SOCK -->|Socket.IO| V2
  App -->|build| A[Android] & I[iOS] & W[Web]
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant M as main_dev/main_prod
  participant B as bootstrap
  participant P as ProviderScope
  participant R as go_router
  M->>B: load AppConfig (env json)
  B->>P: init SharedPreferences, StorageService
  P->>R: build MaterialApp.router
  R-->>P: initial route (placeholder home / auth)
```

## 5. Data Contracts & Interfaces

None new. Environment keys: the template's existing `BASE_URL` (REST and Socket.IO share it), `APP_NAME`, `ENVIRONMENT`, `ENABLE_LOGGING`, `USE_MOCK`, in `env/dev.example.json` and `.env.example` (examples only, never real secrets). Dev default: `http://localhost:3001/api` (`mirror-api-v2`).

## 6. Security, Permissions & Access Control

- No secrets are committed: only `env/*.example.json` and `.env.example`.
- The camera permission strings are added now; no screen uses the camera yet.
- Tokens stay in `StorageService` secure storage; see the web caveat in section 3.
