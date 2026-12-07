---
title: Provider role hierarchy — audit (current vs target)
status: active      # read-only audit: what was found and decided on 2026-12-04; implementation is tracked in api#608 and later tasks, not here
updated: 2026-12-04
created_by: rmValdez
updated_by: []
---

# Provider role hierarchy — audit (current vs target)

Step 1 of 4 (audit → review and approve → implement → final review), requested by rmValdez on 2026-12-04. **Read-only: no code or data changed.** Checked against `staging` of `fox-passport-republic-api`, `fox-passport-republic-app` and `fox-passport-republic-mobile`, and the local database. The shared staging database was not queried (no credentials on this machine): its counts are **Pending**.

## 1. Target (as given by rmValdez)

- Top-level: Event Foxer, Venue Foxer, Provider Foxer, Citizen / user, admin_secretary, admin.
- Provider Foxer is the parent of every Provider specialty: Event Coordinator, Investor, Cook, Dancer, Photographer, DJ, Gear Supplier, Performer, others.
- Event Coordinator and Investor are **not** independent top-level supply roles.
- Specialties don't receive unrelated permissions; admin roles stay separate.

## 2. Current vs target

| Concept | Target | Current (`staging`) | Gap |
|---|---|---|---|
| Citizen | Default account, no supply role | `systemRole: user`, empty `roleType` | None |
| admin_secretary, admin | Separate admin roles | `SystemRole` enum, own grant table (`GRANTS`) | None |
| Event Foxer | Independent | `roleType: eventFoxer` | None |
| Venue Foxer | Independent | `roleType: venueFoxer` | None |
| Provider Foxer | Parent of all specialties | `roleType: providerFoxer` + `FoxerSpecialization` rows | None |
| Cook, Dancer, Photographer, DJ, … | Provider specialties | `FoxerSpecialization` (`roleType: providerFoxer`, `category`) from the category catalog | None |
| Gear Supplier, Performer | Provider specialties | Folded into Provider by ADR 0008 (`asset:manage`, `performer:manage` on `providerFoxer`) | None |
| **Event Coordinator** | Provider specialty only | **Mostly built (api#527, Luwijiiiiiiii):** approval adds `providerFoxer` + specialty `event_coordinators`; `isEventCoordinator` reads the specialty; authority only through an `Appointment`. **But** `organizer` is still a `RoleType`, still the application type (`RoleRequest.roleType = organizer`, `OrganizerApplication`), still read as a fallback in the API, and still the role the **mobile** app applies with and shows | Retire `organizer` as a role |
| **Investor** | Provider specialty only | **Deliberately its own role.** ADR 0013 (accepted 2026-12-01, Luwijiiiiiiii, api#537, supersedes ADR 0012): an Investor holds **both** `investor` and `providerFoxer`; `investor` keeps what only Investors may do. Migration `20261201110000_investor_is_provider` already gave existing Investors `providerFoxer` | **Conflicts with an accepted ADR** (section 4) |

**Correction to earlier notes:** the library's [partners-role-model.md](../../../requirements/partners-role-model.md) still says the Investor proposal is undecided and Option B (ADR 0012) is in force. ADR 0013 replaced that on 2026-12-01. That file needs updating whichever way this goes.

## 3. Conflicting enums and fields

| Enum / field | Values | Conflict with the target |
|---|---|---|
| `RoleType` (`prisma/schema/common.prisma:37`) | `venueFoxer`, `eventFoxer`, `investor`, `organizer`, `providerFoxer` | `investor` and `organizer` are top-level supply roles |
| `User.roleType RoleType[]` (`identity.prisma:11`) | | Holds `investor` / `organizer` |
| `RoleRequest.roleType` (`identity.prisma:227`) | one `RoleType` | Applications are typed by role: `investor`, `organizer` |
| `FoxerSpecialization.roleType` (`identity.prisma:256`) | | Specialties declared on old Organizer applications sit under `organizer`, not `providerFoxer` (searched as both in `appointment.repository.ts:113`) |
| `InvestorApplication`, `OrganizerApplication` (`identity.prisma:380, 533`) | | Separate application models per role |
| `AppointmentKind` (`appointment.prisma:45`) | `organizer`, `check_in_helper` | **Not a conflict**: the kind of appointment, not an account role. Keep (could be renamed `event_coordinator` later, cosmetic) |
| `ServiceCategory.event_coordinators` (`catalog.prisma`) | | Already the specialty slug the target needs |
| `ROLE_TYPE_GRANTS.investor` (`permissions.ts:309`) | `partnership:propose`, `payouts:onboard` | Permissions hang on the `investor` role |
| `ROLE_TYPE_GRANTS.organizer` | `[]` | Harmless, goes with the enum value |
| Web `shared/constants/roles.ts`, `shared/auth/roles.ts`, `shared/auth/types.ts` | include `investor`, `organizer` | Mirror the enum |
| Mobile `role_catalog.dart` | `'organizer' => 'Event Coordinator'`, `'investor' => 'Partner Foxer'` | Mirror the enum, plus a different name ("Partner Foxer") |

## 4. The core conflict: what Investor's permissions attach to

The target says Investor is a specialty **and** specialties grant no unrelated permissions. Investors have permissions no other Provider has:

| Capability | Where it's checked |
|---|---|
| Propose a partnership / answer funding requests | `requirePermission("partnership:propose")` in `partnership.routes.ts:18`, `funding-request.routes.ts:22`, `funding-request.service.ts:77` |
| Register an investment | `investment.service.ts:96`: `roleType.includes("investor")` |
| Receive revenue-share payouts | `PayoutSvc.resolveInvestorSplit`, `investor_revenue_share` payouts (`payout.service.ts`), capped and only after owner acceptance |
| Post a venue spotlight | `feed.service.ts:409–525` (5 places): `venueFoxer` or `investor` |
| Who can't combine | `partner-role-rules.ts`: Investor needs Provider; never with Event or Venue Foxer |

If `investor` stops being a role, these need a new home. The options:

| Option | How | Risk |
|---|---|---|
| **A. Keep ADR 0013 (no change)** | Investor = `providerFoxer` + `investor`; the interface already presents it under Provider | Enum doesn't look like the picture; behaviour already matches it |
| **B. Investor specialty grants the investor permissions** | `FoxerSpecialization(providerFoxer, "investor")`; `can()` learns to read specialties for these two permissions only | Breaks the rule "permissions come from RoleTypes, never from specialties" (ADR 0005, 0012, 0013). `can()` today needs no database read; it would need the user's specialties on every check (session, every `requirePermission` call). Money permissions (revenue share) on a self-declared tag unless the specialty is approval-only like Event Coordinator's |
| **C. Give the investor permissions to every Provider** | Move `partnership:propose` to `providerFoxer` | **Unsafe:** every Provider could propose partnerships and take revenue shares; the investor vetting (proof of funds) is lost. Rejected: financial integrity |

If B is chosen, the specialty must be **granted only by approving an Investor application** (as `event_coordinators` is), never self-declared, and the permission check must read approved specialties server-side.

## 5. Size of the change (references to the two roles on `staging`)

| Repository | `organizer` | `investor` | Notes |
|---|---|---|---|
| API `src/` | ~13 refs, 8 files | ~14 refs, 8 files | role-request (apply/approve), role-assignment, admin delete, appointments, feed, investment, partner-role-rules, search |
| API tests | 20+ spec files reference one or both | | incl. `organizer-role`, `retired-supply-roles`, `partnership.*`, `investment-*`, `funding-request.*`, `payout.stripe-setup`, `permissions` |
| Web `src/` | 35 files reference one or both (12 test files) | | onboarding, `foxer/apply`, `InvestorApplicationClient`, admin `RoleAssignmentControls`, appointments, dashboard, passport, profiles, `shared/auth/roles.ts`, navigation |
| Mobile `lib/` + `test/` | ~20 refs | ~10 refs | role application and wizard apply **as `organizer`**; spaces (`active_space.dart`, `app_space.dart`) gate the coordinator space on `organizer`; profile badges; "Partner Foxer" label |
| Docs | ADR 0005, 0008 (precedent), 0012, 0013; library `partners-role-model.md`, `places-match-requests-stamps.md` | | |

## 6. Data

| Records | Local DB (2026-12-04) | Shared staging DB |
|---|---|---|
| Users with `investor` | 3, all also `providerFoxer` | Pending |
| Users with `organizer` | 1, also `providerFoxer` | Pending |
| `investor_applications` / `organizer_applications` | 0 / 0 | Pending |
| `appointments` | 0 | Pending |
| Specialties under `roleType: organizer` | Pending | Pending |
| `PartnerInvestment`, `PartnershipProposal`, investor payouts | Pending | Pending (money: must be untouched) |

Precedent: ADR 0008 retired three roles with **two migrations** (move data, can rerun; then drop enum values, refuses to run while any value remains, irreversible without a backup). The same pattern fits `organizer`, and `investor` if option B is chosen.

## 7. Ownership and collisions

- **api#527** (Event Coordinator as a Provider specialty) is assigned to **Luwijiiiiiiii**, open. Retiring `organizer` finishes it.
- **ADR 0013** (Investor holds `investor` + `providerFoxer`) was written and accepted by **Luwijiiiiiiii** on 2026-12-01 (api#537). Changing Investor reverses it: agree with them first.
- **app#445 / match-request role checks** are not blocked by any option: "sender has no `providerFoxer`" already excludes Investors and Coordinators.

## 8. Decisions (rmValdez, 2026-12-04)

1. **Keep the current Prisma architecture**; targeted changes only, no new models or role abstraction.
2. **Investor: keep ADR 0013** (option A). Investor is a separate authorization role that requires Provider Foxer. Provider status or a specialty never grants investment permissions.
3. **Retire `organizer` carefully**, component by component:

| Component | Action |
|---|---|
| `RoleType.organizer` | Deprecate; migrate existing holders (they keep `providerFoxer` + `event_coordinators`) |
| Event Coordinator | Stays a Provider specialty |
| `OrganizerApplication` | Preserve during migration; retire when no longer needed |
| `AppointmentKind.organizer` | Review separately; keep while scoped appointments need it |
| `OrganizerEventXp`, `UserPath.organizer` | Preserve history; no new public XP (rewards revision) |

4. **Authorization stays in the API permission layer**, never duplicated as decisions in web or mobile.
5. **Order:** (1) role and permission audit → (2) Organizer migration → (3) rewards cleanup (Tokens only, no public XP) → (4) database integrity review → (5) web and mobile consistency. Separate PRs; no large rewrite. Booking and payment domains are not redesigned.

## 9. Audit pass: the three conditions (2026-12-04, read-only, API `staging`)

| # | Condition | Result | Evidence |
|---|---|---|---|
| 1 | An Investor can't use investment permissions without approved Investor authorization | **PARTIAL** | `partnership:propose` comes only from the `investor` role (`permissions.ts:309`); `createInvestment` checks the role (`investment.service.ts:96`). `investor` is granted by approving an Investor application (`role-request.service.ts:404`, needs Provider first) **or by an admin role edit** (`role-assignment.service.ts`, `roles:assign`), which only checks "needs Provider" and "not with Event or Venue Foxer", **not an approved application** (unlike `organizer`, which admins can't assign). Revenue share (`PayoutSvc.resolveInvestorSplit`) pays every `active`, owner-accepted investment **without checking the partner still holds `investor`** |
| 2 | A Provider can't get Investor permissions by selecting a specialty | **PASS** (Investor) | `can()` reads only `systemRole` and `roleType`, never specialties (`permissions.ts:382`); no middleware reads specialties; no code reads an investor specialty; the catalog has no investor slug. No regression test proves it. **But** one specialty does gate authority: `event_coordinators` decides who can be appointed (`appointment.service.ts:215, 287, 307, 412, 523`), see S5 |
| 3 | Only eligible Citizens send match requests; only Event Foxers receive them | **FAIL** | `MatchRequestSvc.submit` checks only "not yourself" and "account exists" (draft API issue pending). Made worse by finding S1 |

### Security findings

| ID | Severity | Finding | Evidence |
|---|---|---|---|
| S1 | **High** | **Any signed-in account can make itself an Event Foxer.** `POST /v1/users/become-host` adds `eventFoxer` with no application, review or vetting; only the Investor-mix rule is checked. Neither app calls it (dead since 2026-01-06), no test covers it. Event Foxer grants `template:manage`, `booking:check-in`, `payouts:onboard`, `bid:manage`, and (decided today) receiving match requests and getting paid for them. Rechecked: the route has only `authenticate`; nothing app-wide (`app.ts`, `routes/index.ts`) adds a role check; `retiring()` only clears a cache; web, mobile and Partners app don't call it | `users.routes.ts:23`, `users.service.ts:215`, `users.repository.ts:629` |
| S5 | **High** | **A Provider can become an Event Coordinator without the background clearance.** Service listings accept any `ServiceCategory`, including `event_coordinators` (`service.controller.ts:82, 225`). After 3 completed bookings with 3 reviews averaging 4+, `SpecializationSvc.checkProviderService` auto-creates `FoxerSpecialization(providerFoxer, event_coordinators, source "earned")` (`specialization.service.ts:55–88`). `isEventCoordinator` ignores `source` (`partner-role-rules.ts:56–77`), so that account can be appointed to events (check-in, approve bookings, message attendees, view sales). The profile path blocks self-adding it (`profile.service.ts:263`) but this path doesn't | as listed |
| S2 | Low (policy) | Admin role edits skip applications for **every** role (Event, Venue, Provider Foxer and Investor); only `organizer` is refused. Admin-only (`roles:assign` is not given to admin_secretary), audited (`recordAudit`), and checked for the Investor rules. So an admin can make an Investor with no proof of funds. Deliberate admin power unless the team wants applications to be the only way | `role-assignment.service.ts` `changeRoleTypes` |
| S3 | Medium (decision) | Removing `investor` ends nothing: `PartnerInvestment` rows change only by the owner's accept, decline or edit (`investment.repository.ts:269, 332, 343`), and `resolveInvestorSplit` pays every `active`, owner-accepted investment without checking the role. May be intended (the owner agreed; a contract outlives the role) but isn't stated anywhere | `payout.service.ts` `resolveInvestorSplit` |
| S4 | Low (data) | Two seeded local accounts hold `investor` with `eventFoxer`/`venueFoxer` (grandfathered by ADR 0013). Shared staging: Pending | local DB |

### Decisions on the findings (rmValdez, 2026-12-04)

| Finding | Decision |
|---|---|
| S1 `become-host` | **Remove** the endpoint. Event Foxer only through an approved application; no other self-service role grant. Existing Event Foxers keep the role |
| S2 admin role override | **Keep, with safeguards:** admin only (already: `roles:assign` isn't given to admin_secretary); prerequisite and incompatibility checks still apply (already); every override records actor, target, roles, time (already) **and a reason (missing: the endpoint takes only `roleType`)** |
| S3 revenue share after `investor` is removed | **Honor existing accepted agreements.** Removing the role revokes Investor-only actions (new investments, proposals), not an accepted agreement's revenue share. Declined or terminated investments follow their terms. An explicit admin payout hold for fraud or compliance (**missing:** `PayoutStatus` is only `pending`, `paid`, `failed`) |
| S5 earned Event Coordinator | **Require approval:** stop auto-earning `event_coordinators`; only an approved coordinator may list a service in that category; appointment checks count only an approved specialty; regression tests |
| Match requests | Citizen sends; Event Foxer receives |

First API PR: these authorization fixes and their tests only; not the Organizer migration or rewards cleanup. **Issue: [api#608](https://github.com/FORHU/fox-passport-republic-api/issues/608)** (created 2026-12-04, board `To-Do`, size M, under epic api#517). Added by rmValdez: the Event Coordinator check must verify the approved application and clearance, not only a specialty row; the reason is optional in the API (a web issue makes it required first); counting affected records on the shared staging database is required before release.

### Organizer: still being created

Approving an Event Coordinator application **still pushes `organizer`** onto the account (`role-request.service.ts:401–405`, it grants `request.roleType`), then adds `providerFoxer` + `event_coordinators`. The mobile app applies with `roleType: organizer`, and so does the web for accounts that are already Providers (`FoxerApplicationClient.tsx`, type `organizer`).

**Double-checked 2026-12-04:** every claim above was re-read in the code on `staging`; corrections made: S2 (applies to all roles, admin-only and audited), condition 2 (the coordinator specialty does gate authority), and S5 added. So new legacy holders appear until the application flow is changed: step 2 must change the approval first, then migrate, then (later) drop the value, as in ADR 0008.

## 10. Recommendation (original, before the decisions above)

1. **Event Coordinator: finish it.** Retire `organizer` as a `RoleType` following ADR 0008's two-migration pattern: re-home specialties under `providerFoxer`, keep `OrganizerApplication` rows as history (application type becomes "Event Coordinator application" under Provider), keep `AppointmentKind.organizer`, update web and mobile to apply for and show Event Coordinator as a Provider specialty. Coordinate with Luwijiiiiiiii (api#527).
2. **Investor: decide between A and B.** My recommendation is **A** (keep ADR 0013): the behaviour already matches the target, money permissions stay on a vetted role, and `can()` stays a pure function. Present Investor as a Provider specialty everywhere in the interface (one label, not "Partner Foxer" on mobile). Choose **B** only if `investor` must leave the enum, and then with approval-only specialties and specialty-aware permission checks, reviewed as a security change.
3. Update `requirements/partners-role-model.md` to ADR 0013 either way.
4. Before any migration: run the counts in section 6 on the shared staging database.
