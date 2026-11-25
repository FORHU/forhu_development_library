---
title: Verified tag only for approved IDs — deliverables
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Verified tag only for approved IDs — deliverables

1. [x] Create `fix/382-verified-tag-identity-only` from `origin/staging` in the app and the api. Move #382 to In progress.
2. [x] API: add `identityVerifiedAt` to the `findTemplateById` owner select, and check that the controller and service pass it through.
3. [x] Web, `VerificationClient` email chip: "Email confirmed" / "Not confirmed", with `mark_email_read`.
4. [x] Web, `AvatarUploader`: add a `verifiedAt` prop that gates the seal. `ProfileSettingsClient` passes `user.identityVerifiedAt`.
5. [x] Web, `CitizenProfileSidebarCard`: the "Citizen" fallback pill, and `VerifiedBadge` by the name.
6. [x] Web, `EventHostCard`: gate the seal and the "Identity Verified" line on `owner.identityVerifiedAt`. Add the field to the `EventTemplateDetail` owner type.
7. [x] Tests:
   - `AvatarUploader`: seal with and without `verifiedAt`
   - new `EventHostCard` test
8. [x] Run the checks:
   - app: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`
   - api: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`
9. [ ] Browser check:
   - `/kyc` with a pending ID
   - profile settings
   - Republic sidebar
   - event page host card
10. [x] `/code-reviewer` passed. Opened app PR #433 (closes #382) and API PR #491, both to `staging`.

## Acceptance criteria (#382)

- [ ] Users who never applied see no Verified tag anywhere.
- [ ] Users with an approved ID see the Verified tag.
- [ ] Pending and rejected users see no Verified tag.
- [ ] The tag follows `identityVerifiedAt`, the user's current status.
