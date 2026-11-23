---
title: Provider application category tags
status: active
updated: 2026-11-23
created_by: eyyannnn
updated_by: []
---

# Provider application category tags

## 1. Feature overview

Let Providers select standard specialties as tags and suggest missing specialties
for review without activating unapproved or inconsistent values.

- **Scope:** `fox-passport-republic-mobile` and `fox-passport-republic-api`.
- **Out of scope:** Replacing the current form with the web's multi-step wizard,
  category descriptions or photos, or allowing arbitrary suggestions to be active
  immediately.

## 2. How it works

The role application page loads active Provider specialties from
`providerSpecialtiesProvider`. The applicant selects catalog options as removable
tags; selected slugs remain in the existing `specializations` array. If the
applicant cannot find a category, they can submit a separate suggestion. The API
validates and stores that suggestion as pending and associates it with the
applicant. It remains absent from the active specialty catalog until an authorized
reviewer approves it; approval publishes it through the existing catalog. Rejection
does not make it selectable.

## 3. Integration and collision analysis

- **Affected layers:** mobile roles presentation; API specialty catalog, storage,
  validation, and administrative review.
- **Shared state:** no new state; the current role application draft remains the
  source of truth for selected active specialties. Suggestions have their own
  pending lifecycle.
- **API contract:** preserve the existing `specializations` payload. Add a separate
  suggestion contract after checking current API architecture.
- **Role boundary:** the visual summary applies only to `providerFoxer`; Venue,
  Event, and Organizer selection behavior remains unchanged.
- **Risk mitigation:** tests cover tag selection/removal and API validation,
  authorization, duplicate handling, status transitions, and catalog visibility.
  Specialty names come from the API catalog; client suggestions are never treated
  as catalog values.
- **Privacy:** selected tags are ordinary application data; identity documents
  retain their existing private upload path and are not displayed in the summary.

## 4. Data flow

```mermaid
flowchart LR
  Catalog["Provider specialties API"] --> Provider["providerSpecialtiesProvider"]
  Provider --> Picker["Provider category tag picker"]
  Picker --> Draft["RoleApplicationDraft.specializations"]
  Draft --> Summary["Selected tags summary"]
  Draft --> Submit["Existing role application submission"]
  Submit --> API["Existing role-requests/apply endpoint"]
  Picker --> Suggestion["Submit missing specialty suggestion"]
  Suggestion --> Pending["API stores pending suggestion"]
  Pending --> Review["Authorized reviewer"]
  Review -->|Approve| Catalog
  Review -->|Reject| Rejected["Remain unavailable"]
```

## 5. Contract

The existing contract is retained:

```json
{
  "roleType": "providerFoxer",
  "data": {
    "specializations": ["sound_system", "photography"]
  }
}
```

The existing `specializations` field remains unchanged. A separate API contract
must carry the suggestion and enforce pending/approved/rejected states and reviewer
authorization.
