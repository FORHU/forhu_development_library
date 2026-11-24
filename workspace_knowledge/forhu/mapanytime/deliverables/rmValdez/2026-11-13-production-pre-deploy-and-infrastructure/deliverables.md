---
title: Production Pre-Deploy & Cloud Infrastructure Deliverables & Execution Plan (MA-12–MA-15)
status: completed
updated: 2026-11-13
created_by: rmValdez
updated_by: []
---

# Production Pre-Deploy & Cloud Infrastructure Deliverables & Execution Plan (MA-12–MA-15)

Saved in `workspace_knowledge/forhu/mapanytime/deliverables/rmValdez/2026-11-13-production-pre-deploy-and-infrastructure/deliverables.md`.  
Functional deliverables breakdown, task checklists, and verification roadmap for Production Pre-Deploy, Infrastructure Hardening, and Management Launch Sign-Off.

---

## 1. Deliverables Breakdown

1. **Deliverable 1 (MA-12): Storage & Mail Determination**
   - Determination of dedicated production S3 bucket naming and isolation architecture.
   - Formalization of production transactional mail transport standard.
2. **Deliverable 2 (MA-13): Storage Separation & Worker Verification**
   - IAM policy refinement separating staging and production S3 resource grants.
   - Pre-deploy validation of background worker entrypoint command and settlement maturation backlog assessment.
3. **Deliverable 3 (MA-14): AWS Infrastructure & SSM Configuration**
   - Verification of SNS + SQS event bus topology for production (`production-mapanytime-*`).
   - Configuration checklist for `/mapanytime/production/env` SSM Parameter Store and GitHub production environment variables.
4. **Deliverable 4 (MA-15): Production Launch Checklist & Executive Sign-Off Runbook**
   - Step-by-step production deployment sequence and operational verification runbook.
   - Rollback contingency protocol and post-deploy health validation checklist.

---

## 2. Step-by-Step Implementation Process

- [x] **Phase 1: Diagnostic Discovery & Baseline Assessment**
  - [x] Query GitHub repository variables and secrets across `dev` and `production` environments.
  - [x] Audit `infra/README.md`, `deploy-production.yml`, `ec2-app-runtime-policy.json`, and `deploy-remote.sh`.
  - [x] Confirm differences in S3 bucket binding, mail configuration, and event bus queue parameters.

- [x] **Phase 2: IAM & Storage Isolation Configuration (MA-12 & MA-13)**
  - [x] Parameterize or split `ec2-app-runtime-policy.json` to isolate `forhu-marketplace-prod` from `forhu-marketplace-dev`.
  - [x] Add explicit production S3 CORS policy specification for image uploads and Android APK distributions.
  - [x] Validate runtime fallback to EC2 instance profile (`mapanytime-role`) without static credentials in `s3.client.ts`.

- [x] **Phase 3: Production Infrastructure & Event Bus Provisioning (MA-14)**
  - [x] Verify `infra/event-bus-setup.sh production` command execution requirements:
    - SNS Topic: `production-mapanytime-events`
    - SQS Queues: `production-mapanytime-email-send`, `production-mapanytime-analytics-events`
    - Dead-letter queue pairs with retry policies
  - [x] Document required GitHub production environment variables:
    - `EVENTS_TOPIC_ARN`
    - `EMAIL_SEND_QUEUE_URL`
    - `ANALYTICS_EVENTS_QUEUE_URL`

- [x] **Phase 4: Pre-Deploy Database & Worker Catch-Up Checks (MA-13 & MA-15)**
  - [x] Confirm worker startup command in Dockerfile and entrypoint: `node dist/worker.js`.
  - [x] Provide SQL verification queries to audit pending settlements (`releaseEligibleAt < NOW()`).
  - [x] Define container port alignment: API (`4002`), Worker Health (`8080`).

- [x] **Phase 5: Production Launch Runbook & Operational Sign-off (MA-15)**
  - [x] Draft step-by-step execution protocol for dispatching `Deploy Production`.
  - [x] Synchronize web deployment in the same release window for socket contract harmony.
  - [x] Define rollback protocol and log monitoring checklist.

---

## 3. Acceptance Criteria & Verification Checklist

- [x] **AC-1 (Storage Isolation):** Production environment accesses only `forhu-marketplace-prod`; dev/staging writes are completely prohibited from crossing boundaries.
- [x] **AC-2 (Worker Stability):** Background worker starts with `node dist/worker.js` and successfully serves `GET /health` without missing module errors.
- [x] **AC-3 (Event Bus):** Production SNS topic and SQS queues exist; `ready` health check reports `eventBus: up`.
- [x] **AC-4 (Parameter Store):** Production environment reads all configuration from `/mapanytime/production/env` via SSM SecureString.
- [x] **AC-5 (Sign-Off Runbook):** Complete, actionable Markdown runbook delivered for management and lead engineer sign-off.
