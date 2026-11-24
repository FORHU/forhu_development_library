---
title: Production Pre-Deploy & Cloud Infrastructure Visual Diagrams & Plain-Language Guide (MA-12–MA-15)
status: active
updated: 2026-11-13
created_by: rmValdez
updated_by: []
---

# Production Pre-Deploy & Cloud Infrastructure Visual Diagrams & Plain-Language Guide (MA-12–MA-15)

Saved in `workspace_knowledge/forhu/mapanytime/deliverables/rmValdez/2026-11-13-production-pre-deploy-and-infrastructure/diagrams.md`.  
A visual, plain-language architectural guide designed for non-technical stakeholders, product managers, and leadership.

---

## 1. What Is Production Infrastructure Readiness in Plain English?

- **Real-World Analogy:**  
  Imagine opening a major international airport terminal. Before allowing passengers inside:
  1. The luggage conveyor belts (event bus) must be connected so bags don't pile up.
  2. The flight control towers (cloud servers) must have private, secure radios instead of megaphone broadcasts (SSM Parameter Store instead of plaintext secrets).
  3. The storage vaults for real passenger valuables (production S3 storage) must be completely separated from the test demonstration vaults (dev/staging storage) so no test bags end up on real flights.
  4. The maintenance crew (background worker) must be running the proper checklist so past-due operations (settlement payouts) are processed smoothly rather than stalling out.
- **The Problem It Solves:**  
  Previously, cloud test accounts and production settings were mixed, the background worker was crashing silently on boot, and automated emails had nowhere to go. This deliverable fixes all foundational plumbing before customers place real money transactions.
- **What Changes for the Team & Users:**  
  The system becomes 100% resilient, data is strictly isolated, payments and seller payouts process automatically on time, and the engineering lead has a one-click verified deployment checklist.

---

## 2. Visual User & Production Traffic Journey

```mermaid
flowchart TD
    subgraph Buyer ["📱 Buyer Mobile App"]
        AppAction["Buyer places store order"]
    end

    subgraph API_Tier ["⚡ Main Server (Express API)"]
        OrderSaved["1. Save order to Database\n(Prisma / RDS)"]
        EventDispatched["2. Drop event into Post Office\n(AWS SNS Event Bus)"]
    end

    subgraph Event_Tier ["📬 Asynchronous Mail & Job Queue (AWS SQS)"]
        Queue["Holds notification task\n(Guarantees zero dropped emails)"]
    end

    subgraph Worker_Tier ["🤖 Background Worker Process"]
        WorkerPick["3. Worker picks up notification"]
        WorkerSend["4. Sends transactional email\n(smtp.gmail.com / SES)"]
        WorkerSettle["5. Unlocks eligible seller payouts\n(Hourly settlement release)"]
    end

    Buyer -->|Places Order| API_Tier
    AppAction --> OrderSaved --> EventDispatched
    EventDispatched --> Queue
    Queue --> WorkerPick --> WorkerSend
    WorkerPick --> WorkerSettle

    classDef buyer fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef api fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef queue fill:#f3e8ff,stroke:#9333ea,stroke-width:2px;
    classDef worker fill:#dcfce7,stroke:#16a34a,stroke-width:2px;

    class Buyer,AppAction buyer;
    class API_Tier,OrderSaved,EventDispatched api;
    class Event_Tier,Queue queue;
    class Worker_Tier,WorkerPick,WorkerSend,WorkerSettle worker;
```

---

## 3. High-Level System Architecture (How The Pieces Fit Together)

```mermaid
flowchart TD
    subgraph Deployment ["🚀 Automated Deployment Pipeline"]
        Code["GitHub Repository\n(Release tag from staging)"] --> Actions["GitHub Actions\n(OIDC Secure Handshake)"]
        Actions --> DockerBuild["Builds Docker Image\n(Compiles code to /dist)"]
        Actions --> ECR["Amazon ECR Registry\n(Stores production container)"]
        Actions --> SSM["AWS SSM Secure Store\n(Locks database & API keys in safe)"]
    end

    subgraph Host ["🏢 Production Cloud Server (Amazon EC2)"]
        ServerScript["deploy-remote.sh\n(Reads SSM safe & pulls container)"]
        API["Public API Service\n(Port 4002 — Handles app traffic)"]
        Worker["Background Worker\n(Runs cron jobs & processes queues)"]
        ServerScript --> API
        ServerScript --> Worker
    end

    subgraph Storage ["🗄️ Isolated Data Shelves"]
        DevBucket["❌ Dev S3 Bucket\n(Testing files only)"]
        ProdBucket["✅ Production S3 Bucket\n(Real customer avatars, store photos, APKs)"]
    end

    ECR -.-> ServerScript
    SSM -.-> ServerScript
    API --> ProdBucket
```

---

## 4. Privacy, Security & Isolation Decision Flow

```mermaid
flowchart TD
    Request["Incoming File Upload Request"] --> CheckEnv{"Is Server in Production or Staging?"}
    
    CheckEnv -->|Production| RouteProd["Target: forhu-marketplace-prod"]
    CheckEnv -->|Staging / Dev| RouteDev["Target: forhu-marketplace-dev"]

    RouteProd --> CheckIAM{"Does server role have access?"}
    CheckIAM -->|Yes| SignURL["Generate 15-Minute Secure Presigned URL"]
    CheckIAM -->|No| Reject["403 Forbidden — Prevent Data Leakage"]

    SignURL --> DirectUpload["Browser / App uploads directly to S3"]
```

---

## 5. Everyday Plain-English Glossary

| Technical Term | Plain English Meaning | Why It Matters for MapAnytime |
|---|---|---|
| **S3 Bucket** | A secure cloud folder on Amazon Web Services where images, documents, and mobile app download files live. | Keeps user photos and mobile app install files fast, reliable, and separate from server code. |
| **Storage Isolation** | Keeping test files and real customer files in completely separate digital rooms with different keys. | Prevents a test upload during development from accidentally appearing in a real customer's store. |
| **AWS SSM Parameter Store** | A tamper-proof digital safe on AWS that holds secret keys (like database passwords and payment gateway credentials). | Keeps credentials completely secure; passwords are never exposed in log files or code. |
| **SNS + SQS Event Bus** | A reliable digital post office system. When something happens (e.g. an order is paid), the server drops a letter into a box, and the background worker delivers it when ready. | Ensures the app is blazing fast for users: placing an order never stalls waiting for an email to send. |
| **Background Worker** | A separate helper program running on the server that works silently 24/7 on tasks that take time (sending emails, calculating daily store balances, releasing payments). | Without this helper, seller payouts and order confirmation emails would never run. |
| **Better Auth** | The modern, secure customer login and session system powering MapAnytime. | Protects user accounts, manages sessions securely, and keeps customer passwords safe. |
