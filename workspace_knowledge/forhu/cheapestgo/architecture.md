---
title: CheapestGo System Architecture
status: active
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-11-05
---

# CheapestGo System Architecture

Saved as `workspace_knowledge/forhu/cheapestgo/architecture.md`.

Comprehensive architectural specification for the CheapestGo travel booking ecosystem, detailing the backend API (`cheapestgo-api-v2`), web storefront (`cheapestgo-app-v2`), mobile app (`cheapest-go-mobile`), and third-party supplier integrations.

---

## 1. High-Level System Architecture

CheapestGo is composed of three core client/application components communicating over HTTP and WebSockets, backed by a unified Express API on AWS EC2:

```mermaid
flowchart TD
    subgraph Clients["Client Applications"]
        Web["Web Storefront (Next.js 15)<br/>cheapestgo-app-v2"]
        Mobile["Mobile App (Flutter 3-Tier FAOS)<br/>cheapest-go-mobile"]
        Cron["Background Sweepers / Crons"]
        Webhooks["Inbound Webhooks<br/>(Stripe, Duffel)"]
    end

    subgraph Gateway["API Gateway & Middleware (cheapestgo-api-v2)"]
        Cors["Security & Ingress<br/>(CORS, Helmet, Rate Limiting)"]
        AuthMid["Auth Layer<br/>(Lucia / Redis Session + X-Mobile-Api-Key)"]
        Routes["HTTP Routers (/api/v2/*)<br/>src/routes/*.route.ts"]
    end

    subgraph LayerContract["Core Application Layers (The 4-Tier Contract)"]
        Controllers["Controller Layer<br/>(src/controllers/)<br/>Zod validation, request translation, HTTP status codes"]
        Services["Service Layer<br/>(src/services/)<br/>Domain logic, state machines, price calculations, hold timers"]
        Repos["Repository Layer<br/>(src/repositories/)<br/>Data access, Prisma ORM, atomic SQL transactions"]
    end

    subgraph Storage["Data & Cache Storage"]
        Postgres[("PostgreSQL Database<br/>Prisma Client (70+ Models, pg_trgm)")]
        Redis[("Redis Cache<br/>User Sessions & Autocomplete")]
        S3[("AWS S3<br/>PDF Invoices, Boarding Passes, Photos")]
    end

    subgraph Suppliers["Upstream Supplier Integrations (src/lib/)"]
        TGX["TravelgateX (TGX)<br/>Hotels GraphQL API"]
        RateHawk["RateHawk / ETG<br/>Hotel Photos & Content Cache"]
        Duffel["Duffel Flights API<br/>Search, Offers & Ticketing"]
        Mystifly["Mystifly<br/>Flight Aggregator"]
        Stripe["Stripe Payments<br/>PaymentIntents, Webhooks & Card Holds"]
        GooglePlaces["Google Places & Geocoding API"]
    end

    %% Client traffic
    Web --> Cors
    Mobile --> Cors
    Cron --> Cors
    Webhooks --> Cors

    Cors --> AuthMid
    AuthMid --> Routes
    Routes --> Controllers
    Controllers --> Services
    Services --> Repos
    Services --> Suppliers
    Repos --> Postgres

    AuthMid -.-> Redis
    Services -.-> Redis
    Services -.-> S3
```

---

## 2. The 4-Tier Backend Layer Contract

`cheapestgo-api-v2` strictly enforces a unidirectional layer boundary:
$$\text{Route} \longrightarrow \text{Controller} \longrightarrow \text{Service} \longrightarrow \text{Repository} \longrightarrow \text{Provider Client}$$

```mermaid
flowchart LR
    Route["1. Route<br/>(HTTP Routing)"] --> Controller["2. Controller<br/>(Validation & Marshalling)"]
    Controller --> Service["3. Service<br/>(Business Logic)"]
    Service --> Repo["4. Repository<br/>(Prisma & Database)"]
    Service --> Client["4b. Provider Client<br/>(Supplier APIs)"]
```

1. **Route (`src/routes/`):**
   - Declares the HTTP endpoint path, verb, middleware (`requireAuth`, `searchRateLimit`), and delegates execution.
   - Strictly forbidden from containing SQL queries, business logic, or supplier API calls.
2. **Controller (`src/controllers/`):**
   - Validates and parses query/body payloads using **Zod**.
   - Handles HTTP protocol concerns (status codes, headers, cookie setting) and translates results from services.
3. **Service (`src/services/`):**
   - **Owns all domain logic and business rules.**
   - Manages price shift comparisons, 15-minute rate hold windows, fare revalidations, refund deadlines, and cancellation policies.
   - Completely decoupled from Express (`req`/`res`), allowing any service method to be invoked from crons, background queues, or tests.
4. **Repository (`src/repositories/`):**
   - Encapsulates database queries, aggregations, and atomic transactions via Prisma.
   - Prevents SQL and database schema details from leaking into domain services.
5. **Provider Client (`src/lib/`):**
   - Holds supplier credentials and speaks supplier-specific protocols (GraphQL, Duffel REST, Stripe SDK).
   - Normalizes upstream vendor responses into internal domain types.

---

## 3. Core Domain Capabilities

### 3.1 Hotels Domain
- **Live Search & Streaming:** Searches TravelgateX (`POST /api/v2/hotels/search` and `/search/stream`) with budget-aware multi-pass queries.
- **Supplier Fault Tolerance:** Distinguishes between definitive supplier refusals (`SOLD_OUT`) and temporary provider connection hiccups (`UNAVAILABLE`), preventing travelers from being prematurely blocked during booking.
- **Rate Hold & Pre-book (`POST /api/v2/hotels/prebook`):** Accepts `expectedTotal`; verifies current TGX rate and flags `priceChange` if provider rates moved mid-session.
- **Image Proxying:** Proxies and caches hotel photos (`GET /api/v2/hotels/photo`) in memory (64 MB LRU) using a fallback chain: PostgreSQL $\rightarrow$ ETG/RateHawk $\rightarrow$ TGX $\rightarrow$ placeholder, keeping supplier API keys private.

### 3.2 Flights Domain
- **Search & Calendar:** One-way, round-trip, and multi-city searches via Duffel and Mystifly with live price calendars.
- **Fare Revalidation (`POST /api/v2/flights/revalidate`):** Verifies airline pricing and seat availability before payment authorization.
- **Baggage & Seat Selection:** Queries `/bags` and `/seat-map` for baggage allowance transparency and interactive seat selection.
- **Double-Ticketing Protection:** Pre-order reuse guards prevent duplicate ticket issuance if network interrupts checkout confirmation.
- **Mobile Integration:** Dedicated `/api/v2/mobile/flights/book` and `/confirm` endpoints consuming shared core domain logic.

### 3.3 Golf Domain (Curated Courses & Bookings)
- **Course Catalog:** Internal curated catalog of courses, holes, par ratings, and green fees in local currency.
- **Tee-Time Generation:** Calculates tee times dynamically based on round duration rules (scaling from 2.5 hours for single players up to 4.0 hours for four players).
- **15-Minute Booking Hold:** Places a 15-minute hold on tee spots with card authorization (manual capture).
- **Hold Expiration Sweeper:** Background cron (`GolfBookingsService.sweep`) releases unpaid expired holds back to inventory automatically.

### 3.4 Unified Bookings & Trips
- **Consolidated Itineraries:** Single traveler view spanning hotel stays, airline tickets, and golf tee times.
- **Cancellation Engine:** Computes refund eligibility, cancellation fees, and supplier cancellation penalties.
- **Post-Booking Amendments:** Modifies guest contact info, special requests, and generates shareable trip links without altering supplier booking records.

---

## 4. Data Storage Architecture (PostgreSQL & Prisma)

- **Database Engine:** PostgreSQL with `pg_trgm` (trigram) extension for fuzzy destination and airport code lookups.
- **Schema Strategy (ADR-0014):** `v2` reads the existing `v1` database schema directly during the transition period. Over 70 models are mapped in `prisma/schema.prisma`.
- **Financial Precision:** All prices, fees, and currency values are stored as `@db.Decimal(10, 2)` or `@db.Decimal` to eliminate floating-point calculation errors.
- **Atomic Concurrency Control:** High-concurrency operations (such as booking inventory spots) utilize `prisma.$transaction` with atomic SQL constraints:
  ```sql
  UPDATE golf_tee_times
  SET spots_left = spots_left - ${players}
  WHERE id = ${teeTimeId}::uuid AND status = 'open' AND spots_left >= ${players}
  RETURNING spots_left;
  ```
- **Connection Pooling:** Managed as a singleton (`globalThis.prisma`) in `src/lib/prisma.ts` to prevent connection exhaustion during container restarts or hot-reloads.
- **Container Portability:** Explicitly pins `binaryTargets = ["native", "debian-openssl-3.0.x", "linux-arm64-openssl-3.0.x"]` for seamless execution across Linux ARM64 (development) and Linux AMD64 (production EC2).

---

## 5. Client Integration & Mobile Gateway

- **Web Client (`cheapestgo-app-v2`):** Next.js 15 SSR frontend consuming `/api/v2/*` endpoints using session cookie authentication.
- **Mobile Client (`cheapest-go-mobile`):** Flutter application utilizing:
  - 3-Tier Feature-Architecture-Operation-Shared (`FAOS`) directory boundary.
  - `ApiTravelCatalog` adapter with offline disk caching (`SharedPreferences`).
  - Mobile gateway endpoints (`/api/v2/mobile/version-check`, `/landing`, `/trips`, `/log`).
  - Mapbox GL 3D globe and 2D vector mapping engine.

---

## 6. Cross-Cutting Concerns

- **Security & Headers:** Secured with `helmet`, configurable CORS policies, and Lucia v3 session tokens.
- **Rate Limiting:** Granular rate-limit tiers configured with `express-rate-limit` (e.g. search rate limits, booking rate limits, photo proxy limits).
- **Error Handling:** Standardized error middleware transforming application exceptions (`AppError`) into consistent JSON payloads:
  ```json
  {
    "success": false,
    "error": "Human-readable explanation",
    "code": "VALIDATION_ERROR | SOLD_OUT | UNAVAILABLE"
  }
  ```

---

## 7. Related Architecture Decisions

- [0001 — Database architecture and booking integrity recommendation](decisions/0001-database-architecture-and-booking-integrity.md): Formalizes the decision to retain and strengthen the current 4-tier architecture, complete Prisma schema alignment (`golf_bookings`), define single-source-of-truth booking ownership, and enforce financial transaction safety.

