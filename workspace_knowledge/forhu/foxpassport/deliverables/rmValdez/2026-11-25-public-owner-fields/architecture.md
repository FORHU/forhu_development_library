---
title: Architecture - Owner fields in public listing responses (api#498)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Architecture: Owner fields in public listing responses (api#498)

Public venue, gear, service, package and search responses returned the owner's email, without sign-in. The selects in the five repositories drop it. `sendDecisionEmail` looks the recipient up itself, and no client read the field. The code repositories are public, so the issue and PR don't describe it.
