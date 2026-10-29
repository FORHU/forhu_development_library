# Zero-Downtime Database Migrations

Best practices for safely modifying PostgreSQL and Prisma schemas in production environments without locking tables or breaking running application instances.

## The Expand-and-Contract Pattern

When altering existing columns or renaming fields, never do it in a single migration. Use three distinct stages:

### Phase 1: Expand (Add without breaking)
1. Add the new column as **optional (nullable)**.
2. In the application code, update writes to dual-write to both the old and new columns.
3. Deploy Phase 1.

### Phase 2: Backfill & Switch Reads
1. Run a background script or batch SQL job to backfill existing rows from the old column to the new column.
2. Update the application to read from the new column.
3. Deploy Phase 2.

### Phase 3: Contract (Cleanup)
1. Remove references to the old column from application code.
2. Run a migration to drop the old column (or add a `NOT NULL` constraint if required).
3. Deploy Phase 3.

---

## Safe PostgreSQL Rules

1. **Adding Indexes on Large Tables**:
   * Always use `CREATE INDEX CONCURRENTLY` in raw SQL migrations to avoid acquiring an exclusive table lock.
2. **Adding Default Values**:
   * PostgreSQL 11+ supports adding columns with constant defaults without rewriting the table, but avoid volatile defaults (like complex functions) without testing lock times.
3. **Foreign Keys**:
   * Add foreign keys with `NOT VALID` first (which takes a brief lock), then validate them separately with `VALIDATE CONSTRAINT` without locking concurrent writes.
4. **Prisma Migrations**:
   * Always inspect the generated SQL in `prisma/migrations/` before running `prisma migrate deploy`.

