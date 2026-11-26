---
title: Applicants can withdraw a pending role application (api#367), architecture
status: active
updated: 2026-11-26
created_by: Luwijiiiiiiii
updated_by: []
---

# Architecture: withdraw a role application (api#367)

## How it works today

- `POST /role-requests/apply` creates a `RoleRequest` (`status: pending`) plus a per-role application row.
- Only `PATCH /role-requests/review/:id` (admin, `roles:manage`) moves it on: `approved`, `rejected`, or `revision_requested`. `PATCH /role-requests/:id/resubmit-documents` brings a `revision_requested` request back to `pending`.
- `RoleRequestService.submitApplication` refuses a second application for a role while `RoleRequestRepo.findPendingRequest` finds one, and that check reads `status: pending` only.

## Change

### API (`fox-passport-republic-api`)

- **Schema:** `RequestStatus` gains `withdrawn` (`prisma/schema/common.prisma`), with an `ALTER TYPE "RequestStatus" ADD VALUE 'withdrawn'` migration (same shape as `20260914065818_role_request_revision`). The name follows `BookingEditRequestStatus.withdrawn`, the existing word for a request its author pulls back. Nothing else sets the value.
- **Endpoint:** `PATCH /role-requests/:id/withdraw`, `authenticate` only, ownership checked in the service. It is added to the RBAC allow-list in `tools/validate-rbac-guards.mjs` with its reason.
- **Service `withdrawApplication(requestId, userId)`:**
  - Not found, or another person's request → `404 Application not found`, so nobody can probe for other people's request ids.
  - Status not `pending` or `revision_requested` → `400` ("already approved / rejected / withdrawn").
  - The update is conditional (`updateMany where { id, userId, status in open }`); a count of 0 means an admin decided it in between, which also answers `400`. An admin review and a withdrawal can't both win.
  - Clears `flaggedDocuments` and `revisionNote`. `reviewedBy`/`reviewedAt` stay null, because the applicant ended it, not an admin.
- **Controller:** answers `200 { success, message, data }` and calls `announceAdminQueueChanged()` so the admin Role Applications list refreshes live.
- **Duplicate-application check (extra scope, same PR):** `findPendingRequest` → open statuses (`pending`, `revision_requested`). Before, an applicant with a `revision_requested` request could apply again and hold two open requests for one role.
- **Admin review (extra scope, same PR):** `reviewApplication` read the status and then updated without a condition. A withdrawal landing between the two could have been overwritten by an approval that grants the role. `RoleRequestRepo.updateRequestStatus` now updates only `where { id, status: pending }` and answers null on Prisma `P2025`; the service then throws "This application has already been processed" before granting anything. Reviewing an already withdrawn request was refused before too.

### App (`fox-passport-republic-app`)

- `OnboardingClient.tsx`: the "Under Review" role card gets a **Withdraw application** button, confirmed with `useConfirm` (danger tone). On success the request leaves `pendingRoles`, and the card goes back to "Learn more & apply".
- `ResubmitDocumentsClient.tsx`: a request sent back for revision can be withdrawn too.
- `AdminSubmissionsTable.tsx`: `RoleStatus` gains `withdrawn`, with a style, icon and "Withdrawn" label, so the badge isn't empty, and it gets a filter tab.

### Mobile (`fox-passport-republic-mobile`)

- `ApiEndpoints.roleRequestWithdraw(id)`.
- Become a Foxer (`roles_page.dart`): the sheet for a role under review offers **Withdraw application**, confirmed in a dialog, through `RoleApplicationRepository.withdraw`. It then invalidates `myRoleRequestsProvider`.
- Onboarding roles step: the "Under review" card opens the same confirmation, through the onboarding datasource/repository/controller, and reloads the requests.
- `RoleRequestSummary` keeps the status as a string, so `withdrawn` parses safely. It adds an `isWithdrawn` getter.
- New copy in `app_en.arb`, then `flutter gen-l10n`.

## Collision analysis

- `RequestStatus` is shared with `IdentityVerification.status` and `EventRequest.requestStatus`. Adding a value doesn't change their rows. TypeScript `Record<RequestStatus, …>` maps would fail to compile, and `pnpm build` checks for that.
- Open PR api#507 edits `common.prisma` (the `AssetCategory` enum at the top). This change is about 30 lines lower, so the risk is low. The migration timestamp sorts after `20261126100000_add_event_reschedule_proposals`.
- `ALTER TYPE … ADD VALUE` can't run inside a transaction block on old Postgres; Prisma runs it as its own statement, the same as the earlier `revision_requested` migration.
- Mobile features stay isolated: the roles and onboarding features each call the endpoint through their own data layer, and only `lib/core` and `lib/shared` are shared.

```mermaid
sequenceDiagram
  participant U as Applicant (app / mobile)
  participant API as PATCH /role-requests/:id/withdraw
  participant S as RoleRequestService
  participant DB as RoleRequest
  participant A as Admin list (socket)
  U->>API: withdraw(id)
  API->>S: withdrawApplication(id, userId)
  S->>DB: findRequestById
  alt missing or not own
    S-->>U: 404
  else decided
    S-->>U: 400
  else open
    S->>DB: updateMany(id, userId, status in open) → withdrawn
    alt count 0 (admin won the race)
      S-->>U: 400
    else
      API->>A: announceAdminQueueChanged
      API-->>U: 200
    end
  end
```
