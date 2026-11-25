# Architecture Design: AWS SES Direct SDK Transporter Integration

**Developer:** `rmValdez`  
**Date:** 2026-11-25  
**Target Repository:** `mapanytime-api`  
**Issue:** [FORHU/mapanytime-api#199](https://github.com/FORHU/mapanytime-api/issues/199) (`feat(mail): direct AWS SES SDK transporter integration`)  
**Project Board:** [Board #32 (MapAnytime)](https://github.com/orgs/FORHU/projects/32)

---

## 1. Context & Motivation

`mapanytime-api` dispatches critical transactional emails (password resets, order confirmations, seller payout notifications, refund notices) via `src/utils/mailer.ts`.

Currently, `src/utils/mailer.ts` connects solely via SMTP credentials (`MAILER_TRANSPORT_HOST`, `MAILER_TRANSPORT_PORT`, `MAILER_EMAIL`, `MAILER_PASSWORD`). While functional, SMTP transport in AWS production and staging environments requires static SMTP credentials generated and stored in Parameter Store / environment variables. These credentials risk expiration, drift, and accidental disclosure.

Furthermore, AWS EC2 instances running `mapanytime-api` are assigned an IAM instance role (`production-mapanytime-instance`) with native AWS permissions. By integrating the AWS SES SDK (`@aws-sdk/client-sesv2`), the application can authenticate natively via the AWS default credential provider chain without any static passwords.

---

## 2. Technical Design

### 2.1 Driver Selection & Configuration
In `src/config.ts`:
- Introduce `MAIL_DRIVER`: explicitly set to `'ses'` or `'smtp'`.
- Intelligent auto-detection: If `MAIL_DRIVER` is unset, default to `'ses'` when `AWS_REGION` is present and no custom non-default SMTP host is configured; otherwise default to `'smtp'`.
- Retain existing SMTP config (`MAILER_TRANSPORT_HOST`, `MAILER_EMAIL`, `MAILER_PASSWORD`) for local development and Ethereal preview.
- SES client configuration follows the exact established pattern in `src/utils/s3.client.ts` and `src/infrastructure/event-bus/clients.ts`:
  - In cloud/production: Instantiate `SESv2Client({ region: AWS_REGION })` without explicit credentials so the SDK default credential provider chain assumes the EC2/ECS IAM role.
  - In local development: If `AWS_SES_ENDPOINT` or local testing credentials are provided, pass endpoint and dummy credentials.

### 2.2 Transporter Layering
In `src/utils/mailer.ts`:
- Nodemailer provides a native, battle-tested `SESTransport` engine that consumes an `@aws-sdk/client-sesv2` client and `SendEmailCommand`.
- Initializing `nodemailer.createTransport({ SES: { sesClient, SendEmailCommand } })` allows all existing Handlebars template compilation, HTML/text multipart rendering, attachment management, and envelope formatting to continue working seamlessly with zero breaking changes to calling services (`sendEmail`, `sendPasswordResetEmail`, `sendVerificationEmail`, etc.).
- `isMailerConfigured()` returns `true` if either SES mode is active or SMTP credentials are provided.
- `verifyMailer()` checks the active transport (`await getTransporter().verify()`) at application/worker boot without crashing on transient failures.

### 2.3 Error Handling & Fallback
- Rejections from SES SDK (e.g., unverified sender email address, sandbox account recipient limits, throttling) are tagged and logged cleanly with Winston.
- If SES configuration fails to initialize, clear guidance is logged to stdout.

---

## 3. Project Collision Analysis

| Repository | Affected? | Details |
| :--- | :--- | :--- |
| `mapanytime-api` | **Yes** | `src/config.ts`, `src/utils/mailer.ts`, `package.json`, unit test suites. |
| `mapanytime-market-web` | **No** | Purely backend transport; web client consumes HTTP API endpoints only. |
| `mapanytime-market-app` | **No** | Purely backend transport; mobile client consumes HTTP API endpoints only. |

Zero schema changes or database migrations are required.
