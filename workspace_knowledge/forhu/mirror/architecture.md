---
title: Mirror Architecture & Stack
status: active
updated: 2026-12-16
created_by: rmValdez
updated_by: [rmValdez]
---

# Mirror Architecture & Technical Specifications

The current architecture of the Mirror project, as of 2026-12-16: what exists, what is a reference only, and what is still to be planned. Verified facts only; anything not yet decided is marked Pending. Routing and team details are in the project [README](README.md).

## 1. At a glance

| Part | Repository | State |
|---|---|---|
| **v3 app** (Android, iOS, mobile web) | `mirror-app-v3` | Flutter scaffold delivered to `staging` and `main`. No product features: template sign-in screens and a placeholder home. Simple UI; design and scope Pending (v3 planning). |
| **v3 backend API** | Pending; planning will decide whether to create a new repository | Not started. |
| **v2 API** (reference) | `mirror-api-v2` | Working Express + Socket.IO + Prisma API. Used by v3 for local dev only, until the v3 API exists. |
| **v2 Mirror display** (reference) | `mirror-app-v2` | Next.js display app with QR pairing. Ideas only; v3 does not inherit its flow. |
| **v1** (reference, not registered) | `mirror-api`, `mirror-app` | Earlier full app (including the cosmetics flow). Ideas only. |

**Direction** (developer, 2026-12-16): v3 is a new app with a simple UI. Earlier versions are references for ideas; v3 does not inherit their flows. Planning will decide whether to reuse visual design from an earlier version. See [Open decisions for v3](README.md#open-decisions-for-v3).

## 2. System context

### 2.1 Now

```mermaid
flowchart LR
  subgraph v3["v3 (new)"]
    APP3["mirror-app-v3<br/>Flutter: Android · iOS · web"]
  end
  subgraph v2["v2 (reference)"]
    APP2["mirror-app-v2<br/>Next.js display"]
    API2["mirror-api-v2<br/>Express · Socket.IO · Prisma"]
    DB2[("PostgreSQL")]
    S3[("AWS S3")]
  end
  API3["v3 API<br/>(Pending)"]
  APP2 -->|REST + Socket.IO| API2
  API2 --> DB2
  API2 --> S3
  APP3 -.->|dev only: BASE_URL| API2
  APP3 -.->|planned| API3
```

### 2.2 Target (v3)

```mermaid
flowchart LR
  U["User's phone or browser"] --> APP3["mirror-app-v3<br/>(simple UI)"]
  APP3 -->|Connection: Pending| API3["v3 API (Pending)"]
  API3 --> DATA[("Data store: Pending")]
```

Everything right of the app is Pending until v3 planning decides the backend.

## 3. mirror-app-v3 (Flutter)

### 3.1 Stack

Flutter 3.44.2 / Dart 3.12.2 (CI pinned to 3.44.2), Riverpod 3, go_router 17, dio (with a web adapter that sends cookies), `socket_io_client`, `flutter_secure_storage` + `shared_preferences`, fpdart (`Either` errors), l10n (ARB: en, es), `camera` 0.12.2. Package `mirror_app`, app ID `com.forhu.mirror`. Targets: Android, iOS, web (Linux/macOS/Windows removed).

### 3.2 Structure

Feature-first clean architecture, inherited from the FORHU Flutter template:

```
lib/
├── main.dart, main_dev.dart, main_prod.dart, bootstrap.dart, app.dart
├── core/        config (AppConfig, env), services (ApiService, SocketService,
│                StorageService, CookieService, theme), interceptors (auth, mock),
│                errors, utils, constants (api_endpoints)
├── features/
│   └── auth/    data · domain · presentation   (template login/register/onboarding)
├── shared/      widgets (glass UI kit, nav), pages/placeholder_home_page.dart
├── routes/      app_routes.dart (go_router + auth redirect), route_names.dart
├── theme/       tokens (colors, spacing, radius, typography, effects), light/dark
└── l10n/        ARB files + generated localizations
```

```mermaid
flowchart TB
  R[routes: go_router] --> P[features/*/presentation<br/>Riverpod controllers + pages]
  P --> D[features/*/domain<br/>entities · use cases]
  D --> DA[features/*/data<br/>repositories · datasources · models]
  DA --> C[core/services<br/>ApiService · SocketService · StorageService]
  C -->|HTTP / Socket.IO| B[(BASE_URL)]
  S[shared/widgets · theme · l10n] -.-> P
```

Rules (from the repository's `AGENTS.md` and CI): features don't import each other (except `auth`, the shared session feature); user-facing strings go through l10n; errors are returned as `Either<Failure, T>`, not thrown.

### 3.3 Runtime flow today

```mermaid
sequenceDiagram
  participant Main as main_dev / main_prod
  participant Boot as bootstrap
  participant Router as go_router
  Main->>Boot: AppConfig from --dart-define-from-file (env/*.json)
  Boot->>Router: ProviderScope + MaterialApp.router
  Router-->>Router: not signed in → /login (template screens)
  Router-->>Router: signed in, onboarding not seen → /onboarding
  Router-->>Router: else → / (placeholder home with logout)
```

### 3.4 Configuration

`env/dev.example.json` / `.env.example`: `ENVIRONMENT`, `APP_NAME`, `BASE_URL` (REST and Socket.IO share it), `ENABLE_LOGGING`, `USE_MOCK`. Dev default: `http://localhost:3001/api` (`mirror-api-v2`); on an Android emulator use `http://10.0.2.2:3001/api`. Real env files are git-ignored.

### 3.5 Platform notes

- Camera on web needs HTTPS (or `localhost`); iOS Safari support is weaker.
- Uploading straight to S3 from the browser needs CORS rules on the bucket.
- On web, `flutter_secure_storage` uses browser storage (weaker than the phone's keychain/keystore).
- iOS builds need a Mac; iOS has not been built yet.

## 4. v2 reference (ideas only)

Kept as background for v3 planning; not a spec for v3.

### 4.1 mirror-api-v2

- **Stack:** Node.js, TypeScript, Express 4, Socket.IO 4, Prisma 7 on PostgreSQL, Redis client, AWS S3 (presigned uploads), `openai` dependency. Port 3001, routes under `/api`.
- **Routes:** `/users`, `/pairing`, `/all-in-one`, `/garments` (garments plus StyleOS garment import/crawler).
- **Socket events:** `pairing:join` (the Mirror joins a room keyed by the pairing code), `pairing:error`, plus an organization namespace.
- **Data models:** `User`, `User_Auth`, `Role`, `User_Role`, `Device_Login_Session` (Pairing Session), `File`, `Garment`, `Outfit`, `GarmentInOutfit`, `CosmeticProduct`, `CosmeticRecommendation`, `SkinAnalysis`. The cosmetics models are schema only, with no routes.
- **Decisions:** `docs/adr/` 0001 passwordless manual login, 0002 pairing session transport, 0003 passthrough file storage, 0004 scalar fitting slot, 0005 presigned upload over backend proxy. Domain language in `CONTEXT.md`.

### 4.2 v2 sign-in idea (QR pairing)

```mermaid
sequenceDiagram
  participant M as Mirror (mirror-app-v2)
  participant A as mirror-api-v2
  participant C as Companion (phone)
  M->>A: request Pairing Session
  A-->>M: code (shown as QR)
  M->>A: socket pairing:join {code}
  C->>A: scan code → SCANNED
  C->>A: manual login (email + username) → AUTHORIZED
  A-->>M: tokens over the socket room
```

Whether v3 keeps, changes, or drops this is an open decision.

### 4.3 Cosmetics idea (from v1)

v1 captured a face photo, ran a skin analysis (YouCam), and recommended products from a catalog (rules and an AI chat service). Weaknesses noted: catalog writes without login, a long synchronous wait for analysis, mock results shown as real, and two competing recommendation engines. Background only; v3 scope is decided in planning.

## 5. Delivery and environments

| Repository | Branches | CI |
|---|---|---|
| `mirror-app-v3` | task branches from `staging` → PR to `staging` → PR `staging` → `main` (merged by the developer) | Flutter CI on `staging`/`main`: format, analyze, cross-feature import check, tests, web build |
| `mirror-api-v2`, `mirror-app-v2` | `main` only | none |

Board: `FORHU` project 43 (Mirror only). PR mode: `auto`. Deployment and hosting for v3: Pending.

## 6. Where the docs live

- Project routing, team, open decisions: [README.md](README.md)
- Repository guides: [mirror-app-v3](repositories/mirror-app-v3/README.md), [mirror-api-v2](repositories/mirror-api-v2/README.md), [mirror-app-v2](repositories/mirror-app-v2/README.md)
- In `mirror-app-v3`: `AGENTS.md` (rules), `README.md` (quick start + handbook), `SYSTEM_ARCHITECTURE.md`, `THEMING.md`, `DESIGN_SYSTEM_AND_INTEGRATION.md`, `docs/` (template-era guides)
- In `mirror-api-v2`: `CONTEXT.md`, `docs/adr/`

## Deliverables & Feature Architecture

| Deliverable | Date | Developer | Scope | Architecture & Roadmap |
| :--- | :--- | :--- | :--- | :--- |
| Scaffold mirror-app-v3 from flutter_template_v1 | 2026-12-16 | rmValdez | `mirror-app-v3` | [architecture.md](repositories/mirror-app-v3/deliverables/rmValdez/2026-12-16-scaffold-from-template/architecture.md) |
