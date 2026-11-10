---
title: System Architecture — Authentication and Identity
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# Feature Architecture: Authentication and Identity

Saved in `workspace_knowledge/forhu/mapanytime/repositories/systemarchitecture/Authentication and Identity.md`.  
Covers identity management, session verification, permission gates, and staff onboarding invitations across `mapanytime-api`, `mapanytime-market-web`, and `mapanytime-market-app`.

---

## 1. Architectural Overview

MapAnytime utilizes a unified authentication architecture backed by Better Auth with database-persisted sessions and JWT verification:

```mermaid
sequenceDiagram
  autonumber
  actor User as User / Admin
  participant Web as Web / Mobile Client
  participant API as mapanytime-api Gateway
  participant DB as PostgreSQL (User & Session)
  participant Mail as Transactional Email

  User->>Web: Input Credentials / OAuth
  Web->>API: POST /api/auth/sign-in
  API->>DB: Validate credentials & check status
  DB-->>API: User record (role, status)
  API->>DB: Store session & issue JWT tokens
  API-->>Web: Session Cookie / Bearer Token
  Web-->>User: Authenticated Dashboard / App Shell

  Note over User,API: Staff Invitation Flow (ID-5)
  User->>Web: Admin creates invite (role, email)
  Web->>API: POST /api/v1/admin/invites
  API->>DB: Persist invite token (expires in 1-30d)
  API->>Mail: Send invitation link with token
  Mail-->>User: Invite Email (/accept-invite?token=xyz)
  User->>Web: Opens accept invite page
  Web->>API: POST /api/v1/admin/invites/accept
  API->>DB: Create user, mark invite accepted, log audit
  API-->>Web: Account activated, sign-in ready
```

---

## 2. Role Hierarchy & Permission Gates

The platform enforces strict role-based access control (RBAC):

| Platform Role | Scope | Permitted Access |
| :--- | :--- | :--- |
| `SUPER_ADMIN` | Platform-wide | Full access: system configurations, financial payouts, developer invitations, audit logs. |
| `ADMIN` | Organization / Ops | Store management, product approvals, seller payouts, staff invitations (`ADMIN`, `SUPPORT_AGENT`). |
| `SUPPORT_AGENT` | Customer Support | User disputes, refund inspections, store inquiries, read-only audit access. |
| `DEVELOPER` | Technical Engineering | Webhook debugging, integration keys, health checks, read-only system metrics. |
| `MERCHANT` | Storefront Owner | Product listing, order fulfillment, store hours, settlement overview, payout requests. |
| `BUYER` | Consumer | Product browsing, geolocation pin search, orders, product and store reviews. |

---

## 3. Administrative Staff Invitations (`ID-5`, `MA-1`)

Staff members join via secure email invitations rather than public sign-up:

- **Token Security:** Crypto-random tokens hashed at rest, valid for a configurable window (1–30 days).
- **Public Onboarding Card:** Unauthenticated route (`/accept-invite`) validates token validity, shows recipient email and assigned role, and prompts for initial password creation.
- **Revocation Safety:** Pending invites can be revoked immediately by administrators, preventing activation even if the link was sent.
- **Audit Logging:** Every invite creation, acceptance, and revocation writes an append-only entry to `AuditLog`.
