---
name: schema-api-craft
description: Use when evolving database schemas, writing SQL migrations, or designing/versioning HTTP and webhook APIs. Enforces zero-downtime Expand-and-Contract migrations (Squawk, Atlas, Alembic, golang-migrate) and backwards-compatible API contracts (OpenAPI, oasdiff, cursor pagination, idempotency).
---

# Schema & API Craft — Zero-Downtime Migrations & Durable Contracts

Production schema and API changes must never lock hot tables or break in-flight clients during rolling deploys.

## 1. Zero-Downtime DB Migrations (Expand-and-Contract)

1. **Three-phase breaking changes:**
   - **Expand:** Add new nullable column/table; dual-write in application code.
   - **Migrate:** Run an **idempotent, chunked backfill** (small batches + throttle) and verify parity.
   - **Contract:** Switch reads, add constraints safely, then drop old column/table in a later release.
2. **PostgreSQL Lock Safety Rules:**
   - Always set `SET lock_timeout = '2s';` and `SET statement_timeout = '30s';` so a migration aborts cleanly instead of queuing every prod query.
   - Always use `CREATE INDEX CONCURRENTLY` (never blocking `CREATE INDEX`).
   - Add constraints with `NOT VALID` first, then `ALTER TABLE ... VALIDATE CONSTRAINT` in a separate step.
   - Never rename or drop a column in the same deploy that removes application reads.
3. **OSS Migration Linters & Runners:**
   - Lint every SQL migration in CI with **Squawk** (`squawk migrations/*.sql`).
   - Manage versioned migrations with **Atlas**, **Alembic** (Python), **golang-migrate** (Go), or **Prisma/Drizzle** (TS), always paired with a tested rollback/forward-fix plan.

## 2. Backwards-Compatible API & Webhook Contracts

- **Contract-first & breaking-change gates:** Author OpenAPI 3.1 / Protobuf specs and gate PRs in CI with **oasdiff** (`oasdiff breaking`) + **Spectral** linting (or `buf breaking` for gRPC).
- **Safe pagination & mutation:** Use **cursor-based pagination** on growing tables (never unbounded `OFFSET`), require `Idempotency-Key` headers on non-idempotent `POST` mutations, and return consistent structured error envelopes (`code`, `message`, `request_id`).
- **Additive-only evolution:** Add optional fields freely; never silently change field types, enum meanings, or webhook payload shapes without versioning.
