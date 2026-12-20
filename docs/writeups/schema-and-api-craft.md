---
title: "Zero-Downtime Migrations & API Contract Craft"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/schema-api-craft/
supersedes: []
related:
  - ./observability-and-performance.md
  - ./release-and-rollout-craft.md
---

# Zero-Downtime Migrations & API Contract Craft

Evolve production databases and public/webhook APIs without locking hot tables or breaking in-flight clients during rolling deploys.

## 1. Expand-and-Contract Migrations
- Split breaking schema changes across deploys: **Expand** (nullable column + dual-write) → **Migrate** (idempotent chunked backfill) → **Contract** (read cutover, `NOT VALID` + `VALIDATE CONSTRAINT`, drop old column later).
- Enforce PostgreSQL lock hygiene: `SET lock_timeout = '2s'`, `CREATE INDEX CONCURRENTLY`, and CI linting via **Squawk** alongside **Atlas**, **Alembic**, or **golang-migrate**.

## 2. Backwards-Compatible API & Webhook Contracts
- Author OpenAPI 3.1 / Protobuf specs and gate breaking changes in CI with **oasdiff** + **Spectral** (or `buf breaking`).
- Default to **cursor pagination**, `Idempotency-Key` headers on non-idempotent mutations, and additive-only payload evolution.

## Skill Implementing This Pillar
- **`schema-api-craft`** ([skills/schema-api-craft/SKILL.md](../../skills/schema-api-craft/SKILL.md))

## See Also
- [Observability, Predictive Capacity & DB/Vector Optimization](./observability-and-performance.md)
- [Release & Progressive Rollout Craft](./release-and-rollout-craft.md)
