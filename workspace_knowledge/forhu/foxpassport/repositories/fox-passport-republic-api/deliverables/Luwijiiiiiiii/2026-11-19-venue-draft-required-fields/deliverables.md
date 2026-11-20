---
title: Venue draft with only a name (api#365) — deliverables
status: active
updated: 2026-11-19
created_by: Luwijiiiiiiii
updated_by: []
---

# Venue draft with only a name (api#365) — deliverables

## Deliverables

- `POST /venues/create` accepts a draft with only `name`.
- One publish check (`assertPublishableVenue`) for create and for publishing a draft later.
- Regression spec `tests/venue.draft-required-fields.spec.ts`.

## Step-by-step

1. **Contracts & schema:** no migration. Draft-only optional fields in the create Joi schema; repository `category` type widened to the free-text column.
2. **Server logic:** blank placeholders on draft create; `assertPublishableVenue` on non-draft create and on draft → `pending`; live venues can't drop every image.
3. **Clients:** none. Venue Studio's Save Draft already sends this shape.
4. **Verification:** new spec; `venue.address-strict.spec.ts` publish fixture given a description (the controller already refuses a blank one when publishing); `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`; `/code-reviewer`.
5. **Delivery:** PR to `staging` (`Closes #365`), PR mode `auto`, opened when Luwijiiiiiiii asks; never merged by the agent.

## Acceptance criteria & checklist

- [x] `POST /venues/create` with `status: "draft"` and only `name` returns 201 and creates a draft.
- [x] `description`, `capacity`, `address`, `city`, `country` and `imgIds` are optional for drafts and still required for any non-draft status (also `category`, which the Studio doesn't send until a type is picked).
- [x] Publishing a draft (`PATCH` to a non-draft status) enforces the full set, including at least one image.
- [x] Venue Studio's Save Draft works with only a venue name filled (API side; the payload shape is unchanged).
