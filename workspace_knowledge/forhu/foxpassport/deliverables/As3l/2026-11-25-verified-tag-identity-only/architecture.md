---
title: Verified tag only for approved IDs — architecture
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Verified tag only for approved IDs — architecture

Task: [verified-tag-identity-only](../../../tasks/As3l/verified-tag-identity-only.md) · Issue: fox-passport-republic-app#382

## Scope

#382 reports that a "Verified" tag shows for users who never applied for ID verification.

The rule: only an approved ID, meaning `User.identityVerifiedAt` set by an admin in `identity-verification.service`, earns a "Verified" mark. Pending, rejected and unsubmitted users must not see one.

Already correct, and left unchanged:
- `shared/components/ui/VerifiedBadge.tsx`
- `app/kyc/_components/IdentitySection.tsx`
- chat (`ChatPanel`, `ConversationListClient`)
- `PublicCitizenProfileView`
- the leaderboard. The API sets `isVerified = Boolean(identityVerifiedAt)`.

Wrong:

| Where | Problem |
|---|---|
| `/kyc` email card (`VerificationClient`) | "Verified" chip with the `verified` seal, the same glyph as the ID badge. This is the tag circled in #382; that user's ID is still "Under review". |
| `AvatarUploader` (profile settings) | The seal overlay is always shown. |
| `CitizenProfileSidebarCard` (Republic) | "Verified Citizen" is shown for every user with no role. |
| `EventHostCard` (event page) | The host avatar always has a seal, plus a hardcoded "Identity Verified" line. The API's `findTemplateById` owner select doesn't return `identityVerifiedAt`. |

## Design

- **API:** `event-template.repository.ts` `findTemplateById` adds `identityVerifiedAt: true` to the `owner` select. It is display-only and needs no schema change.
- **Web:**
  - Email chip: becomes "Email confirmed" with `mark_email_read`, or "Not confirmed" when unverified. "Verified" and the seal are kept for the ID only.
  - `AvatarUploader`: takes `verifiedAt` and shows the seal only when it is set. `ProfileSettingsClient` passes the signed-in user's `identityVerifiedAt`, which `/profile` returns into `useAuthStore`.
  - Sidebar: the no-role pill reads "Citizen", and `VerifiedBadge` sits by the name.
  - `EventHostCard`: `owner.identityVerifiedAt` gates the avatar seal and the "Identity Verified" line. The `EventTemplateDetail` owner type gains the field.

```mermaid
flowchart LR
  A[Admin approves ID] --> U[(User.identityVerifiedAt)]
  U --> P[/profile → useAuthStore/]
  U --> E[/event-templates/:id owner/]
  U --> C[/conversations, users/:id/]
  P --> AV[AvatarUploader seal]
  P --> SB[Sidebar VerifiedBadge]
  E --> H[EventHostCard seal + line]
  C --> B[VerifiedBadge in chat / profile]
```

## Collisions and edge cases

- **Rendering / caching:** the event page fetch is unchanged, and every surface involved is already client-rendered or dynamic.
- **Auth / RBAC:** none. `identityVerifiedAt` is already public in `users/:id` and conversations.
- **Concurrent work:** `feat/318-booked-event-edits` (api) and `feat/380-landing-theme-toggle` (app) are separate branches. Neither touches these files' badge code.
- **Mobile:** not in #382 (FE).
