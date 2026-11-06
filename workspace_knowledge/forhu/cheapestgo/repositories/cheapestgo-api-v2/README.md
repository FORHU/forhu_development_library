---
title: cheapestgo-api-v2
status: active
updated: 2026-11-05
created_by: rmValdez
updated_by: [rmValdez]
---

# cheapestgo-api-v2

Saved as `workspace_knowledge/forhu/cheapestgo/repositories/cheapestgo-api-v2/README.md`. What an agent needs before working in this repository.

## Role

- **URL:** https://github.com/FORHU/cheapestgo-api-v2.git
- **Responsibility:** Express / TypeScript / Prisma backend owning all V2 domain logic (hotels, flights, golf, bookings, auth, mobile gateway).
- **Depends on:** PostgreSQL database, Redis (sessions & caching), external travel suppliers (TravelgateX, Duffel, Mystifly, Stripe, Google Places).

## Setup and commands

- **Install dependencies:** `pnpm install` (run with `BypassSandbox: true` on Windows)
- **Start development server:** `pnpm run dev`
- **Build production binary:** `pnpm run build` (`tsup src/server.ts --format cjs --out-dir dist`)
- **Start production server:** `pnpm start`
- **Type check:** `pnpm run type-check` (`tsc --noEmit`)
- **Run tests:** `pnpm run test` (`vitest run`)
- **Lint:** `pnpm run lint` (`eslint src --ext .ts`)
- **Prisma generate:** `pnpm run db:generate` (`prisma generate`)
- **Prisma pull:** `pnpm run db:pull` (`prisma db pull`)

## Branch and pull request rules

- Repository has no `AGENTS.md` or `CLAUDE.md`.
- Task branches (`feat/*` or `fix/*`) start from `staging` and open pull requests targeting `staging`.
- Merging to `staging` triggers CI (validation, type checking, tests, build).
- Delivery pull requests from `staging` to `main` are merged manually on GitHub.

## Architecture and Layer Contract

All features adhere to the strict 4-tier layer contract:
$$\text{Route} \longrightarrow \text{Controller} \longrightarrow \text{Service} \longrightarrow \text{Repository} \longrightarrow \text{Provider Client}$$

- **Routes (`src/routes/`):** Express routing, path matching, middleware, Zod validation delegation.
- **Controllers (`src/controllers/`):** Request/response marshalling, Zod parsing, HTTP status codes.
- **Services (`src/services/`):** Core business logic, pricing, hold timers, supplier timeouts, rate shift detection.
- **Repositories (`src/repositories/`):** Data access via Prisma, atomic SQL operations, transactional concurrency.
- **Provider Clients (`src/lib/`):** Supplier integrations (TGX, Duffel, Mystifly, Stripe, Google Places).

## Quirks and gotchas

- **Shared Database (ADR-0014):** Reads the existing V1 PostgreSQL database directly. Schema migrations from V1 are updated via `pnpm run db:pull`.
- **Decimal Precision:** Financial amounts (`total_price`, `green_fee_from`, `refund_amount`) are Prisma `@db.Decimal`, never floating-point numbers.
- **Docker Binary Targets:** `schema.prisma` pins `binaryTargets = ["native", "debian-openssl-3.0.x", "linux-arm64-openssl-3.0.x"]` to prevent `PrismaClientInitializationError` in Node 24 slim containers.
- **Concurrency Control:** Inventory hold methods use `prisma.$transaction` and `tx.$queryRaw` with atomic `UPDATE ... WHERE spots_left >= players` to prevent double-booking.

## Current state

- **Branches:** `main` and `staging` are active on origin.
- **Status:** Active. Core travel capabilities (Hotels, Flights, Golf, Bookings, Auth) are implemented and passing tests.

