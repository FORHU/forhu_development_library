---
title: Direct AWS SES SDK transporter integration for transactional emails
status: done
updated: 2026-11-25
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Direct AWS SES SDK transporter integration for transactional emails

Saved in `workspace_knowledge/forhu/mapanytime/repositories/mapanytime-api/tasks/rmValdez/aws-ses-mailer.md`.

## Status and resume point

- **State:** done
- **Done so far:**
  - Assigned `FORHU/mapanytime-api#199` to `rmValdez` and added to Project Board #32 (`In progress`) (rmValdez, 2026-11-25).
  - Created task branch `feat/aws-ses-mailer` from `origin/staging` in `active_workspace/mapanytime-api` (rmValdez, 2026-11-25).
  - Scaffolded feature deliverables package under `deliverables/rmValdez/2026-11-25-aws-ses-mailer/` (`architecture.md`, `deliverables.md`, `diagrams.md`) (rmValdez, 2026-11-25).
  - Installed `@aws-sdk/client-sesv2` in `active_workspace/mapanytime-api` (rmValdez, 2026-11-25).
  - Added `MAIL_DRIVER`, `AWS_SES_ENDPOINT`, and `AWS_SES_REGION` configuration in `src/config.ts` and `.env.example` (rmValdez, 2026-11-25).
  - Implemented direct AWS SES SDK v2 transporter integration in `src/utils/mailer.ts` with startup transport check via `verifyMailer()` and memoization reset support (rmValdez, 2026-11-25).
  - Added unit test suites covering SES, SMTP, verification, and dispatch flows in `tests/unit/mailer.test.ts` (19/19 tests passing) (rmValdez, 2026-11-25).
  - Validated with `npm run format:check`, `npm run lint`, `npm run build`, and unit tests (rmValdez, 2026-11-25).
  - Committed (`a5952b5`), pushed `origin feat/aws-ses-mailer`, and opened [PR #200](https://github.com/FORHU/mapanytime-api/pull/200) targeting `staging` (`Closes #199`) (rmValdez, 2026-11-25).
- **Next steps:**
  - Monitor CI completion on PR #200.
  - Await code review and merge to `staging`.
  - Proceed to Track B - Feature 2: Driver Location History API (`feat/driver-location-history`) on `mapanytime-api`.
- **Working branches:**
  - Library: `docs/rmValdez-mapanytime-workspace`
  - `mapanytime-api`: `feat/aws-ses-mailer` (`a5952b5`, pushed; [PR #200](https://github.com/FORHU/mapanytime-api/pull/200) open to `staging`)
- **Issues:**
  - `FORHU/mapanytime-api#199` (https://github.com/FORHU/mapanytime-api/issues/199), board status `In progress`, linked to PR #200 (`Closes #199`)
- **Blockers and open questions:** None.
- **Last verified:** 2026-11-25

## Objective

Replace static SMTP credential reliance in AWS cloud environments by providing direct AWS SES SDK v2 transporter integration (`MAIL_DRIVER=ses`), utilizing EC2 IAM instance roles via the default AWS SDK credential provider chain while retaining local development SMTP/Ethereal fallback.

## Affected repositories

- `mapanytime-api`: Configuration, mailer utility, package dependencies, unit tests.

## Requirements

- **In scope:**
  - Install `@aws-sdk/client-sesv2`.
  - Add `MAIL_DRIVER` ('ses' | 'smtp') configuration in `src/config.ts`.
  - Implement SES transporter in `src/utils/mailer.ts` using Nodemailer's native SES transport.
  - Verify mailer transport at startup via `verifyMailer()`.
  - Unit tests covering SES and SMTP transport paths.
- **Out of scope:**
  - Database or schema changes.
  - Modifying email template layouts or HTML markup.

## Acceptance criteria

- `src/utils/mailer.ts` dispatches emails through AWS SES SDK when `MAIL_DRIVER=ses` or in AWS environments.
- Local development continues to use Ethereal / SMTP cleanly when unconfigured.
- All unit and integration tests pass; TypeScript builds cleanly without errors.

## Testing requirements

- `npm run format:check`
- `npm run lint`
- `npm run build`
- `npm test`
