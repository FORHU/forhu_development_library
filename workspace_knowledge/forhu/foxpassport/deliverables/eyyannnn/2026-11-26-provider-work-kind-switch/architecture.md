---
title: Provider work-kind switch, architecture
status: active
updated: 2026-11-26
created_by: eyyannnn
updated_by: []
---

# Provider work-kind switch: architecture

## How it works

`ApplyRoleSwitch` (`lib/features/roles/presentation/widgets/apply_wizard.dart`) sits above the intro of two applications: the Provider wizard (`providerFoxer`) and the role wizard for `organizer`. Tapping the other tab replaces the route with `RouteNames.roleApply(role)`. Today each tab's label is `roleTitleFor(role)`, the role title, and the organizer intro's eyebrow is also `roleTitleFor('organizer')`.

After the change:

- The switch takes its labels from l10n (`applyWorkKindGear` "Gear & services", `applyWorkKindCoordination` "Event coordination") and shows a question above it (`applyWorkKindQuestion`).
- The organizer intro, when reached through the Provider path, uses the Provider eyebrow (`provApplyEyebrow`) and the Provider colour.

## How it collides with the project

- **Server contract:** none. The role type sent is unchanged.
- **Other places that name Event Coordinator** (role catalog, Passport role rows, review and sent screens) keep the role title; that is the role the person holds.
- **Web:** unchanged; it has its own role catalog.

```mermaid
flowchart LR
  Picker[Role picker: Provider Foxer] --> Prov[Provider intro]
  Prov -- "Event coordination" tab --> Org[Organizer intro]
  Org -- "Gear & services" tab --> Prov
  Prov --> PApp[providerFoxer application]
  Org --> OApp[organizer application]
```
