---
title: Production Pre-Deploy & Cloud Infrastructure Architecture (MA-12–MA-15)
status: active
updated: 2026-11-13
created_by: rmValdez
updated_by: []
---

# Production Pre-Deploy & Cloud Infrastructure Architecture (MA-12–MA-15)

Saved in `workspace_knowledge/forhu/mapanytime/deliverables/rmValdez/2026-11-13-production-pre-deploy-and-infrastructure/architecture.md`.  
Technical architecture specification and collision analysis for the MapAnytime production cloud deployment, storage isolation, event bus topology, and runtime infrastructure readiness.

---

## 1. Feature Overview & Objectives

- **Purpose:** Ensure production readiness and zero-downtime deployment for MapAnytime by isolating storage, eliminating environment cross-talk, resolving background worker startup failures, establishing the SNS+SQS event bus, and standardizing parameter management.
- **Milestones & Issues Addressed:**
  - **`MA-12` (Decision):** Cloud storage provider and transactional mail provider determination ([api #135](https://github.com/FORHU/mapanytime-api/issues/135)).
  - **`MA-13` (DevOps):** Storage isolation verification (S3 test vs production) and pre-deploy worker health checks ([api #115](https://github.com/FORHU/mapanytime-api/issues/115)).
  - **`MA-14` (DevOps):** Production infrastructure configuration, AWS SSM Parameter Store (`/mapanytime/production/env`), and SNS+SQS event bus ([api #134](https://github.com/FORHU/mapanytime-api/issues/134)).
  - **`MA-15` (Docs):** Production launch checklist, runbook, and executive sign-off artifact ([api #116](https://github.com/FORHU/mapanytime-api/issues/116)).
- **Scope:** `mapanytime-api` (infra policies, deploy scripts, worker entrypoint, environment definitions) and `mapanytime_library` (canonical runbooks and checklists).

---

## 2. Technical Architecture & Component Design

### 2.1 Cloud Topology & Infrastructure Layout

MapAnytime runs on AWS (`ap-southeast-1`) utilizing containerized execution managed via AWS Systems Manager (SSM) without public SSH exposure:

```mermaid
flowchart TD
    subgraph GitHub_Actions ["CI / CD (GitHub Actions)"]
        GH[Runner] -->|OIDC Role Assumption| STS[AWS STS]
        GH -->|Docker Push| ECR[Amazon ECR: mapanytime]
        GH -->|Publish Runtime Env| SSM_Param[SSM Parameter Store: /mapanytime/production/env]
        GH -->|SendCommand| SSM_Agent[SSM Agent on EC2]
    end

    subgraph EC2_Production ["Production EC2 Host (mapanytime-role)"]
        SSM_Agent -->|Pulls Image| ECR
        SSM_Agent -->|Decrypts Config| SSM_Param
        SSM_Agent -->|Executes| DeployScript["deploy-remote.sh"]
        DeployScript --> API_Container["mapanytime-prod-api (Port 4002)"]
        DeployScript --> Worker_Container["mapanytime-prod-worker (Port 8080)"]
    end

    subgraph AWS_Managed_Services ["AWS Managed Services (ap-southeast-1)"]
        API_Container -->|Database Migrations & Data| RDS[(Amazon RDS PostgreSQL)]
        API_Container -->|Session & Rate Limiting| Redis[(Redis on Host / Cache)]
        API_Container -->|Publish Events| SNS[SNS Topic: production-mapanytime-events]
        SNS -->|Filtered Delivery| SQS_Email[SQS: production-mapanytime-email-send]
        SNS -->|Filtered Delivery| SQS_Analytics[SQS: production-mapanytime-analytics-events]
        Worker_Container -->|Poll & Consume| SQS_Email
        Worker_Container -->|Poll & Consume| SQS_Analytics
        Worker_Container -->|Transactional Mail| SMTP[SMTP Gateway: smtp.gmail.com / SES]
        API_Container -->|Presigned URLs| S3_Prod[Amazon S3: forhu-marketplace-prod]
        Browser[User Browser] -->|Direct PUT Uploads| S3_Prod
    end
```

---

## 3. Storage & Infrastructure Isolation (MA-12 & MA-13)

### 3.1 S3 Bucket Separation & IAM Boundary Scoping

Previously, `infra/ec2-app-runtime-policy.json` statically granted access to `arn:aws:s3:::forhu-marketplace-dev/*`. Staging writes and test uploads would risk landing alongside live customer assets.

**Architectural Standard:**
1. **Staging Bucket:** `forhu-marketplace-dev` (read/write by staging EC2 instance profile `forhu-staging-mapanytime-api-role`).
2. **Production Bucket:** `forhu-marketplace-prod` (read/write exclusively by production EC2 instance profile `mapanytime-role`).
3. **CORS Configuration:**
   - Both buckets require bucket-level CORS policies allowing `PUT` and `GET` from authorized web and admin origins (`https://mapanytime.com`, `https://admin.mapanytime.com`, `https://dev.mapanytime.com`).
   - Allowed headers: `Content-Type`, `Content-Length`, `Authorization`, `x-amz-*`.
   - Max age: 3600 seconds.

### 3.2 Transactional Mail Provider Selection (MA-12)

- **Development/Staging Evaluation:**
  - Evaluated Ethereal (mock inbox) vs Google Workspace SMTP (`smtp.gmail.com`).
  - Staging was configured with `smtp.gmail.com` on port 465 with SSL (`MAILER_EMAIL: aiforhu@gmail.com`).
- **Production Standard:**
  - **Primary:** Dedicated Google Workspace SMTP or Amazon SES (`ap-southeast-1`).
  - **Verification:** Custom domain identity `@mapanytime.com` with DKIM, SPF, and DMARC DNS records configured to ensure 100% inbox deliverability and prevent spam flagging.

---

## 4. Background Worker & Catch-Up Mechanics (MA-13 & MA-14)

### 4.1 Root Cause of Worker Startup Failure

In prior production deployments, the worker container was started with `npm run worker`, which invoked `nodemon` targeting `src/`. Because production container images compile TypeScript to `dist/` and omit `src/` to minimize image footprint, the worker crashed immediately on boot (`Cannot find module '.../src/worker.ts'`).

**Fix Implemented in Container Runtime:**
- Production command executed: `node dist/worker.js` (or `npm start:worker`).
- Container network isolation: `mapanytime-prod` bridge network.

### 4.2 Settlement Maturation Catch-Up

When the worker container boots successfully for the first time:
1. All seller settlements in status `PENDING` with `releaseEligibleAt < NOW()` become eligible for automatic maturation.
2. The settlement maturation cron job (`0 * * * *`) scans pending records and transitions eligible balances to `AVAILABLE`.
3. Pre-deploy safety query must tally pending settlements prior to deploy:
   ```sql
   SELECT COUNT(*), SUM(net_amount) 
   FROM "SellerSettlement" 
   WHERE status = 'PENDING' AND "releaseEligibleAt" <= NOW();
   ```

---

## 5. Event Bus Topology & Parameter Store (MA-14)

### 5.1 SNS + SQS Event Bus

To support asynchronous email notifications and analytics without blocking HTTP request threads:

| Resource Type | Resource Name | Purpose |
|---|---|---|
| **SNS Topic** | `production-mapanytime-events` | Central event broker for all domain events |
| **SQS Queue** | `production-mapanytime-email-send` | Consumer queue for worker email notifications |
| **SQS DLQ** | `production-mapanytime-email-send-dlq` | Dead-letter queue (max 5 retries) |
| **SQS Queue** | `production-mapanytime-analytics-events` | Consumer queue for audit and event rollups |
| **SQS DLQ** | `production-mapanytime-analytics-events-dlq` | Dead-letter queue (max 5 retries) |

### 5.2 GitHub Production Variables & Secrets Map

The production workflow (`deploy-production.yml`) reads these exact environment variables and secrets:

```text
GitHub Production Environment
├── Variables (vars)
│   ├── AWS_REGION: "ap-southeast-1"
│   ├── ECR_REPOSITORY: "mapanytime"
│   ├── EVENTS_TOPIC_ARN: "arn:aws:sns:ap-southeast-1:617163942417:production-mapanytime-events"
│   ├── EMAIL_SEND_QUEUE_URL: "https://sqs.ap-southeast-1.amazonaws.com/617163942417/production-mapanytime-email-send"
│   └── ANALYTICS_EVENTS_QUEUE_URL: "https://sqs.ap-southeast-1.amazonaws.com/617163942417/production-mapanytime-analytics-events"
└── Secrets (secrets)
    ├── AWS_DEPLOY_ROLE_ARN: (OIDC role for deploy runner)
    ├── DATABASE_URL: (Amazon RDS connection string)
    ├── BETTER_AUTH_SECRET: (Session encryption secret)
    ├── AWS_S3_BUCKET_NAME: "forhu-marketplace-prod"
    ├── MAILER_TRANSPORT_HOST: "smtp.gmail.com"
    ├── MAILER_EMAIL: "..."
    └── MAILER_PASSWORD: "..."
```

---

## 6. How It Collides & Integrates With The Project

- **Database Migrations:** Running `prisma migrate deploy` on production executes pending migrations, including Better Auth tables. All existing sessions are cleanly reset, requiring users to log in with fresh credentials.
- **WebSocket Gateway:** F107 unified real-time event signatures. Deploys to API and web must execute in the same release window to prevent client disconnect loops.
- **Reverse Proxy / Nginx:** Container ports bind to `4002:4002` (API) and `8080:8080` (Worker Health). Nginx configuration routes incoming public traffic to `127.0.0.1:4002`.

---

## 7. Architectural Risk Mitigations

| Risk | Impact | Architectural Mitigation |
|---|---|---|
| **Stale Env Leaks** | Secrets exposed in SSM history | Runtime environment written as encrypted SecureString (`ssm:PutParameter --type SecureString`). Never passed as plaintext CLI flags. |
| **Worker Crash on Missing Queues** | Unhandled rejection crashes process | Worker initializes health check endpoint (`GET :8080/health`); startup waits for SQS polling loop with exponential backoff. |
| **Orphaned Containers** | Port binding clash on port 4002 | `deploy-remote.sh` explicitly executes `docker rm -f mapanytime-api mapanytime-api-worker mapanytime-prod-api mapanytime-prod-worker` before launching new containers. |
| **Presigned URL Expiry** | Upload failures on slow mobile networks | Presigned upload URLs generated with a safe 15-minute (900s) expiration buffer. |
