---
title: Listing status picked from the badge isn't saved (app#328) — architecture
status: active
updated: 2026-11-19
created_by: As3l
updated_by: []
---

# Listing status picked from the badge isn't saved (app#328) — architecture

## How it works today

- `StatusBadge` (`src/features/dashboard/components/StatusBadge.tsx`) shows a menu whenever it gets `onStatusChange`, and a plain label when it doesn't.
- `InventorySection` / `ServicesSection` (`InventoryServicesSection.tsx`) and `PerformersSection` always pass a handler, whatever the listing's status.
- The list pages' `handleStatusChange` (`HostAssetsClient`, `HostServicesClient`, `HostPerformersClient`) only rewrites the page's local copy of the list. No request is sent.
- On the overview (`src/app/creator-dashboard/_components/HostDashboardClient.tsx`), the gear handler `handleInventoryStatusChange` saves through `updateAsset`. The services and performer sections get `onStatusChange={() => {}}`, which is a menu that saves nothing.
- The list pages hold the API's raw records (`getAssetsByHostId` / `getServicesByHostId` return them unmapped), so `status` is `available`, `archived`, `draft` and so on.

## Change (app only)

- **New hook `useSaveListingStatus`** (`src/features/dashboard/hooks/useSaveListingStatus.ts`) returns `save(kind, id, uiStatus)`:
  - Maps the UI value with the shared `ASSET_STATUS_TO_API` / `SERVICE_STATUS_TO_API` (`src/shared/data/listingBuilderData.ts`, from app#323).
  - Calls `PUT /asset/:id` or `PUT /service/:id` with `{ status }`.
  - On success, invalidates `["host-data", "assets" | "services"]` and `[kind, id]`, shows a success toast, and returns the saved status.
  - On failure, shows `toast.error` with the API's message and returns `null`.
- **The hook calls the API through shared axios, not `updateAsset` / `updateService`.** `tools/validate-architecture.mjs` forbids `features/dashboard` from importing `features/asset` or `features/service`. `useHostData` and `dashboard/api/payouts.ts` use the same pattern.
- **`canOwnerSetStatus(status)`** goes in `dashboardData.ts`. It is false for draft, pending, pending review and rejected. The sections pass `onStatusChange` to `StatusBadge` only when it's true, so those listings show a plain label. Their `onStatusChange` prop becomes optional.
- **List clients** set the item's status to the saved value only after the save succeeds. If the save fails, the list stays as it was.
- **Overview:** the inline gear handler is replaced by the hook. Services and performers now save too.

## API contract (unchanged)

- `AssetStatus`: draft, pending, available, reserved, archived, rejected.
- `ServiceStatus`: draft, pending, available, paused, archived, rejected.
- `updateAsset` / `updateService` check ownership. On a status change they enforce the image and description rules, so an older listing can fail with a message. The toast shows that message.

## Collisions and integration

- **PR app#351** (`fix/performers-page-performer-only`, As3l) adds `src/__tests__/dashboard/hostPerformersClient.test.tsx`, which renders `HostPerformersClient` without a `QueryClientProvider`. After this change the component needs one. Whichever PR merges second wraps that test in a provider. Its `useState` initializer edit doesn't overlap `handleStatusChange`.
- **PR app#352** (`fix/studio-performer-categories`, As3l) changes the "Add Gig" links in `HostPerformersClient` and `PerformersSection`. Those lines are separate from this change, so expect at most a trivial merge.
- **Venues** have the same bug (`HostVenuesClient`, and the overview's `VenuesSection` gets `() => {}`). They are out of scope; I'll file them separately.
- **Caching:** the creator dashboards stay dynamic (`force-dynamic`). Only client react-query keys are invalidated, and no server cache tags are involved.
- **Auth:** the requests carry the Better Auth session through shared axios, and the API checks ownership.

```mermaid
sequenceDiagram
  participant P as Provider
  participant B as StatusBadge
  participant H as useSaveListingStatus
  participant A as API
  P->>B: pick "Paused"
  B->>H: save("service", id, "paused")
  H->>A: PUT /service/:id {status: "paused"}
  alt saved
    A-->>H: 200
    H-->>B: list updated, badge shows Paused, queries invalidated
  else refused
    A-->>H: 4xx + message
    H-->>P: toast.error(message), badge unchanged
  end
```
