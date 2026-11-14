---
title: Admin Audit Log (MA-10, MA-11) Feature Architecture
status: completed
updated: 2026-11-13
created_by: rmValdez
updated_by: [rmValdez]
---

# Admin Audit Log (MA-10, MA-11) Feature Architecture

Saved in `workspace_knowledge/forhu/mapanytime/deliverables/rmValdez/2026-11-12-platform-audit-logging/architecture.md`.
Covers [mapanytime-api#190](https://github.com/FORHU/mapanytime-api/issues/190) (MA-10) and [mapanytime-market-web#111](https://github.com/FORHU/mapanytime-market-web/issues/111) (MA-11).

---

## 1. Feature Overview & Objectives

- **Purpose:** Admins can see who did what, to which record, and when, for sensitive staff and money actions.
- **Scope:** `mapanytime-api` (record more actions + one admin query route), `mapanytime-market-web` (one admin page).
- **Out of scope:** new tables, IP/user-agent display, export, retention jobs, log editing/deletion.

---

## 2. What Already Exists (reused, not rebuilt)

- Prisma `AuditLogs` table: `performedById`, `action`, `entityType`, `entityId`, `metadata` (JSON), `ipAddress`, `userAgent`, `requestId`, `createdAt`, with indexes on actor and entity.
- `src/modules/audit/audit.service.ts`: `AuditService.logAction()` and `AuditService.getLogs()` (filters: actor, entity, requestId; fixed limit; newest first).
- Today only store approval/rejection and some store changes write audit rows. No HTTP route exposes the logs.

---

## 3. How It Works

### 3.1 Coverage (MA-10, part 1)

Add one `AuditService.logAction()` call after each successful sensitive action, with the actor from `req.user`. Before/after values go into `metadata`.

| Area | Code path | `action` values | `entityType` |
| :--- | :--- | :--- | :--- |
| Staff invitations | `adminInvites/admin-invite.service.ts` (`createInvite`, `revokeInvite`, `acceptInvite`) | `ADMIN_INVITE_CREATED`, `ADMIN_INVITE_REVOKED`, `ADMIN_INVITE_ACCEPTED` | `ADMIN_INVITE` |
| Account / role management | `rbac/rbac.service.ts` (`createRole`, `updateRolePermissions`) | `ROLE_CREATED`, `ROLE_PERMISSIONS_UPDATED` (before/after permission codes) | `ROLE` |
| Fee changes | `pricing/pricing.service.ts` (update, activate, archive configuration; component add/update/delete) | `PRICING_CONFIG_UPDATED`, `PRICING_CONFIG_ACTIVATED`, `PRICING_CONFIG_ARCHIVED`, `PRICING_COMPONENT_*` (before/after) | `PRICING_CONFIG` |
| Seller payouts | `payouts/payout.service.ts` (`updatePayoutStatus`) | `PAYOUT_STATUS_UPDATED` (before/after status) | `PAYOUT` |
| Agent payouts | `agent/agent-commission.service.ts` (`approvePayout`, `rejectPayout` incl. refund) | `AGENT_PAYOUT_APPROVED`, `AGENT_PAYOUT_REJECTED` (reason, refunded amount) | `AGENT_PAYOUT` |

Rule: a failed audit write must never block or roll back the business action, except where the existing code already writes audit rows inside the same transaction (store approvals). Never put secrets, tokens or invite tokens in `metadata`.

### 3.2 Query route (MA-10, part 2)

- Extend `AuditService.getLogs()` with `action`, `from`, `to`, `page`, `limit` (max 100), and return `{ items, total }`. Include the actor's email and name.
- `GET /api/v1/admin/audit-logs?performedById=&action=&entityType=&from=&to=&page=&limit=`. Admin-only, using the same guard as the other admin routes.

### 3.3 Viewer (MA-11)

- `/admin/audit-logs` page in the existing admin layout plus a sidebar link.
- `features/adminAudit/`: API client + hook, a table (time, staff member, action, target, details), and filters for staff member, action type and date range. Before/after values are shown inline in the details cell.

---

## 4. How It Collides & Integrates With The Project

- **Affected layers:** five service files gain one extra call each; admin router gains one GET route; web admin nav gains one link.
- **Transactions:** keep audit writes outside existing transactions (no added lock time), except store approvals, which already write inside their transaction.
- **Existing caller:** `storeApproval.service.ts` uses `getLogs()` for the store review timeline, so changing its return shape must keep that caller working (add a new method or update the caller).
- **Security:** route is admin-only; non-admins get 403 and the web page is behind `AdminAuthGate`.
- **Immutability:** no update/delete endpoints.

---

## 5. Data Flow

```mermaid
sequenceDiagram
  autonumber
  actor Admin
  participant API as mapanytime-api
  participant DB as AuditLogs
  participant Web as /admin/audit-logs

  Admin->>API: Sensitive action (invite, fee change, payout)
  API->>API: Perform action
  API->>DB: AuditService.logAction(actor, action, target, before/after)
  Admin->>Web: Open audit log, set filters
  Web->>API: GET /api/v1/admin/audit-logs?filters
  API->>API: Check admin role
  API->>DB: findMany + count
  API-->>Web: items + total
```
