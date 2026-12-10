---
title: Partners app (Republic Events) handed to Luwijiiiiiiii
status: active
updated: 2026-11-27
created_by: rmValdez
updated_by: [Luwijiiiiiiii]
applied_by: [rmValdez, Luwijiiiiiiii, eyyannnn, Justieean]
---

# Partners app (Republic Events) handed to Luwijiiiiiiii

Saved as `library_updates/2026-11-27-partners-app-handed-to-luwijiiiiiiii.md`.

## What changed

rmValdez decided on 2026-11-27 that **Luwijiiiiiiii owns the Partners app from now on**:
Republic Events (`republicevents.com`), the portal where Providers and Investors apply and
manage their work with their FoxPassport account.

- **New repository** [`fox-passport-republic-partners-app`](https://github.com/FORHU/fox-passport-republic-partners-app),
  registered in the FoxPassport project and on board 29. Branch from `staging`, PRs to
  `staging`. Dev port 6003 (web app 6001, API 6002).
- **Done by rmValdez:** template set-up [PR #7](https://github.com/FORHU/fox-passport-republic-partners-app/pull/7)
  (CI passed) and the role model docs [api PR #534](https://github.com/FORHU/fox-passport-republic-api/pull/534),
  both waiting for review.
- **Role model (Option B, approved):** Investor is shown under Provider but stays its own
  `investor` role with its own permissions; one API, one database, one Better Auth.
  [requirements/partners-role-model.md](../workspace_knowledge/forhu/foxpassport/requirements/partners-role-model.md),
  api ADR 0012.
- **Principle:** the Partners app is a portal over the FoxPassport API, never a second copy
  of its marketplace rules.
- **Assigned to Luwijiiiiiiii on GitHub:** epic [#1](https://github.com/FORHU/fox-passport-republic-partners-app/issues/1)
  (its "How to continue" table gives the order), #8 upgrade to Next 16 and Tailwind 4, #9
  staging deploy and the domain, [api#532](https://github.com/FORHU/fox-passport-republic-api/issues/532)
  trust `republicevents.com`, #3 sign-in through the app's server, #4 FoxPassport roles,
  #5 applications, #6 move the workspaces.
- **Out of scope:** collecting investment money, revenue-share limits, legal agreements.
- **Plan:** [partners-app-foundation](../workspace_knowledge/forhu/foxpassport/deliverables/rmValdez/2026-11-27-partners-app-foundation/deliverables.md).
  Task record: [template-foundation](../workspace_knowledge/forhu/foxpassport/repositories/fox-passport-republic-partners-app/tasks/rmValdez/template-foundation.md)
  (`owner: Luwijiiiiiiii`).

## Steps for each developer

1. **Luwijiiiiiiii:**
   1. Run `/resume` to pull these changes from `staging`.
   2. Read epic #1's "How to continue" table, the role-model requirements and the plan.
   3. Clone the repository into `active_workspace/` (`/add-project` offers it), then
      `pnpm install` and copy `.env.example` to `.env.local`.
   4. Once PR #7 is merged, start #8 or #9 with `/start-task` on a branch from `origin/staging`.
   5. To keep the task record in your own folder, create yours in `tasks/Luwijiiiiiiii/` and
      mark rmValdez's `deprecated` (agents don't write in a teammate's folder).
2. **Everyone else:** ask Luwijiiiiiiii, not rmValdez, about the Partners app.
3. Add your login to `applied_by` at the top of this file.

## Done when

Luwijiiiiiiii has read the handover, knows the Partners issues are theirs, and their login is
in `applied_by`. Everyone else knows who to ask, and has added their login.
