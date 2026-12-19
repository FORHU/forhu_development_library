---
title: UI/UX Development Decisions
status: active
updated: 2026-12-19
created_by: rmValdez
updated_by: [rmValdez]
---

# Development Decisions

Canonical log of UI/UX design and architecture decisions agreed upon by the team during and after this initiative.

| Date | Decision | Rationale | Decided By | Affected Repos |
|---|---|---|---|---|
| 2026-12-07 | Dedicated UI/UX Research workspace created at `workspace_knowledge/forhu/foxpassport/ui-ux-research/` with 5 numbered kebab-case phase folders | Preserves design research, audits, principles, prototypes, and roadmap inside the Development Library so it syncs with the team and compounds across features | rmValdez | library, api, app, mobile |
| 2026-12-19 | WUIX-06 comprehension check approved, run with five **synthetic** participants; results recorded as simulated, separate from real-user research | Roadmap requires a check before any terminology change; synthetic only, no real addresses | rmValdez | app |
| 2026-12-19 | Venue heart wording standardised from "favorites" to "wishlist" (app#601, PR app#602); copy only, no merge without owner approval | Saved venues live in Wishlists; the venue heart was the only venue surface saying "favorites" | rmValdez | app |
| 2026-12-19 | "My places" label kept for now; simulated proposals (heart feedback text, pointer to Wishlists on My places, who sees a private place's address) need separate owner approval | Simulated evidence is not enough to rename a navigation item | rmValdez | app |
