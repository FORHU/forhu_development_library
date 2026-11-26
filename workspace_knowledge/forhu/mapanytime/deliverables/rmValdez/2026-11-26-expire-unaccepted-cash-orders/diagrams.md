# Visual Diagrams & Plain-Language Guide: Unaccepted Cash Order Cancellation

**Feature:** Unaccepted Cash-on-Pickup Order Auto-Cancellation (`F108`)  
**Developer:** `rmValdez`  
**Issue:** [FORHU/mapanytime-api#205](https://github.com/FORHU/mapanytime-api/issues/205)  

---

## 1. Plain-Language Explanation (For Non-Technical Stakeholders)

### What is this feature?
When a customer orders an item and selects **Cash on Pickup**, they do not pay online; instead, they choose a time when they will visit the store to pay cash and collect their goods.

Previously, if a merchant was closed or simply never checked their dashboard to accept the order, the order would sit in the customer's phone app as "Pending" forever, even days or weeks after the scheduled pickup date had passed.

This feature is an automated **Order Clean-Up Routine**. If a merchant has not accepted a cash order and the scheduled pickup time has passed by more than 2 hours, the system automatically marks the order as "Cancelled" and notifies both the customer and the store. This keeps customer order histories accurate and frees up items for other buyers.

---

## 2. Visual Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    participant Scheduler as Worker Scheduler (Every 5 mins)
    participant Redis as Redis Lock
    participant Service as OrderService
    participant DB as PostgreSQL (Prisma)
    participant Socket as Notification Gateway

    Scheduler->>Redis: Acquire lock "unaccepted-cash-orders"
    alt Lock Acquired
        Scheduler->>Service: expireUnacceptedCashOrders()
        Service->>DB: Query PENDING cash orders where (pickupAt + 2h <= now)
        loop For Each Expired Order
            Service->>DB: Begin Transaction
            Service->>DB: Update order status to CANCELLED
            Service->>DB: Release inventory stock reservation
            Service->>DB: Update payment status to FAILED
            Service->>DB: Commit Transaction
            Service->>Socket: Emit order:cancelled to buyer & seller
        end
        Service-->>Scheduler: Return expiredCount
        Scheduler->>Redis: Release lock
    else Lock Held by Another Replica
        Scheduler-->>Scheduler: Skip execution gracefully
    end
```

---

## 3. Order Expiration Decision Flowchart

```mermaid
flowchart TD
    A["Sweeper Tick (Every 5 Minutes)"] --> B["Fetch PENDING Orders"]
    B --> C{"Is Payment Method CASH?"}
    C -- "No (Online Card / E-Wallet)" --> D["Handled by 15-Minute Unpaid Sweeper"]
    C -- "Yes" --> E{"Has Order Been Accepted by Seller?<br/>(status != PENDING)"}
    E -- "Yes (PROCESSING or READY)" --> F["Do Not Expire (Active In-Store Preparation)"]
    E -- "No (Still PENDING)" --> G{"Has Scheduled Pickup Time + 2h Passed?<br/>(pickupAt + 2h <= now)"}
    G -- "No (Future Pickup Window)" --> H["Keep PENDING (Wait for Buyer / Merchant)"]
    G -- "Yes (Window Expired)" --> I["Cancel Order Atomically"]
    I --> J["Release Inventory Holds"]
    J --> K["Mark Cash Payment as FAILED"]
    K --> L["Notify Buyer & Seller via Socket"]
```
