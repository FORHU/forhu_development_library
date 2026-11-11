---
title: Event Bus and Async Messaging Architecture
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# Event Bus & Async Messaging Architecture

Technical specification for asynchronous task execution, event distribution via AWS SNS/SQS, dead-letter queue (DLQ) retry policies, and Redis rate limiting (`EVT-1`–`EVT-4`).

---

## 1. Event Topology & Architecture

MapAnytime decouples synchronous HTTP request/response loops from heavy asynchronous side effects (push notifications, email delivery, settlement processing, points accrual, search indexing) using a publisher-subscriber pattern.

```mermaid
flowchart TD
  subgraph Publishers["Event Producers"]
    API["mapanytime-api Web Server"]
    Webhooks["Stripe / PayMongo Webhooks"]
  end

  subgraph SNS["AWS SNS Topic (mapanytime-events)"]
    Topic["Fanout SNS Topic"]
  end

  subgraph SQS["AWS SQS Subscription Queues"]
    Q_Notif["notifications-queue"]
    Q_Settle["settlements-queue"]
    Q_Rewards["rewards-queue"]
    Q_Audit["audit-logs-queue"]
  end

  subgraph Consumers["Worker Consumers (mapanytime-api/worker)"]
    W_Notif["Notification Worker<br/>(Firebase FCM / SendGrid)"]
    W_Settle["Settlement Worker<br/>(Ledger & Payout Sweepers)"]
    W_Rewards["Rewards Worker<br/>(Points Calculation)"]
    W_Audit["Audit Worker<br/>(Compliance Storage)"]
  end

  subgraph DLQ["Dead-Letter Storage"]
    DeadLetterQueue["dlq-unprocessed-events<br/>(Alerting & On-Call Triage)"]
  end

  API -->|Publish Event| Topic
  Webhooks -->|Publish Event| Topic

  Topic --> Q_Notif
  Topic --> Q_Settle
  Topic --> Q_Rewards
  Topic --> Q_Audit

  Q_Notif --> W_Notif
  Q_Settle --> W_Settle
  Q_Rewards --> W_Rewards
  Q_Audit --> W_Audit

  Q_Notif -.->|After 3 Failures| DeadLetterQueue
  Q_Settle -.->|After 3 Failures| DeadLetterQueue
  Q_Rewards -.->|After 3 Failures| DeadLetterQueue
```

---

## 2. Event Envelope Standard

All published events adhere to a versioned schema envelope:

```typescript
export interface DomainEvent<T = Record<string, unknown>> {
  id: string;                  // UUIDv4 unique event ID
  type: string;                // e.g. "order.delivered", "merchant.invited"
  version: "1.0";
  timestamp: string;           // ISO8601 UTC
  producer: "mapanytime-api";
  correlationId: string;       // Request trace correlation ID
  payload: T;
}
```

### Key Domain Events
- `order.created`: Initiates stock reservation and merchant push notification.
- `payment.completed`: Triggers escrow ledger entry and order confirmation receipt.
- `order.delivered`: Enters the 7-day held balance timer and awards buyer points.
- `merchant.invited`: Dispatches magic email invitation with signed onboarding link.
- `payout.disbursed`: Records final bank transfer settlement and notifies merchant.

---

## 3. Resilience, Retries & Dead-Letter Queue (DLQ)

Workers process messages idempotently using the unique event `id`:
1. **Exponential Backoff:** If downstream services (e.g., FCM push, SendGrid email) encounter transient network errors, SQS retries the message with exponential backoff visibility delays (30s, 2m, 10m).
2. **Dead-Letter Routing:** After 3 consecutive failed deliveries, the message shifts to `dlq-unprocessed-events`.
3. **Admin Alerting:** CloudWatch alerts notify developers/SRE on Discord/Slack whenever DLQ message counts exceed zero.

---

## 4. Redis Rate Limiter

To safeguard against external API rate exhaustion and DDoS spikes:
- **Client IP & User Rate Limiting:** Managed via Redis sliding window counter (`INCR` + `EXPIRE`).
- **Endpoint Limits:**
  - Standard REST Queries: 120 req / minute per IP.
  - Checkout & Payment Actions: 15 req / minute per User ID.
  - Authentication & Magic Links: 5 attempts / 15 minutes per IP.
