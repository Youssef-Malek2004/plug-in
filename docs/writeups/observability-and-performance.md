---
title: "Observability, Predictive Capacity & Database/Vector Optimization"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/observability-perf/
supersedes: []
related:
  - ./testing-and-mutation.md
  - ./extendable-architecture.md
---

# Observability, Predictive Capacity & Database/Vector Optimization

Production reliability requires knowing **how the system behaves under tail latency and 2×–10× load** *before* users hit saturation, and eliminating database/vector bottlenecks systematically.

## 1. Unified Telemetry (OpenTelemetry + Prometheus + Elasticsearch / ClickHouse)

- **Instrument once with OpenTelemetry (OTel):** Emit traces, metrics, and structured JSON logs over OTLP with shared `trace_id` / `span_id` / `request_id` correlation.
- **Metrics (Prometheus):** Track **RED** (Rate, Errors, Duration — always p50, **p95, p99, p99.9** histograms, never averages alone) and **USE** (Utilization, Saturation, Errors) on CPU, memory, DB connections, and queues. Keep label cardinality bounded.
- **Logs & High-Cardinality Traces (Elasticsearch / ClickHouse):**
  - Use **Elasticsearch / OpenSearch** for text-heavy structured log search and alerting; isolate monitoring clusters so load spikes don't blind observability.
  - Consider **ClickHouse** for unified high-cardinality traces + logs at lower storage cost.
  - Never log unredacted PII/tokens; log structured key-value fields (`service`, `route`, `tenant_id`, `duration_ms`, `db_queries`, `error_code`).

## 2. Stress Testing, Load Testing & Predictive Capacity (`k6`)

- **Model real arrival rates:** Use `k6` `ramping-arrival-rate` executors with realistic payloads (`SharedArray`) and think-time distributions rather than naive constant VUs.
- **Four test profiles:** Baseline load, **Spike** (sudden 5× burst), **Stress** (push past the **saturation knee** where latency inflects exponentially while throughput plateaus), and **Soak** (detect memory/connection leaks over time).
- **Predictive 2× / 5× Capacity Modeling:** Apply **Little's Law** ($L = \lambda W$) and queuing headroom ($M/M/1$ / $M/M/m$): if p99 latency or DB/CPU utilization crosses ~70% at current peak, doubling traffic will trigger non-linear queue blowup—scale or optimize *before* doubling.

## 3. Database & Vector Bottleneck Elimination

### Eliminating N+1 Queries
- **Detect early:** Inspect OTel trace spans for repetitive sequential SQL statements inside a single parent request, and add **query-count ceiling assertions** in integration tests.
- **Fix structurally:** Use eager loading (`JOIN FETCH` / `Include` / Prisma `include`), request-scoped batching (**DataLoader** `IN (...)`), or PostgreSQL JSON aggregation (`json_agg`) to collapse round-trips.
- **Verify with `EXPLAIN (ANALYZE, BUFFERS)`:** Confirm index scans, eliminate sequential scans on hot tables, and size connection pools (PgBouncer) cleanly.

### Vector Search Optimization (`pgvector` HNSW & Hybrid Search)
- **RAM sizing:** HNSW indexes take **~2×–3× raw vector size**. Keep the index resident in RAM—spilling to disk causes up to 80× p95 latency degradation.
- **Quantization:** Prefer `halfvec` (float16) to cut memory/storage ~50% with negligible recall loss.
- **Per-transaction recall tuning:** Never mutate `hnsw.ef_search` globally; set `SET LOCAL hnsw.ef_search = 100;` inside the query transaction to lift recall above default `40`.
- **Filtered vector search:** Use `SET LOCAL hnsw.iterative_scan = 'relaxed_order';` so strict `WHERE` filters don't starve HNSW top-k results.

## Skill Implementing This Pillar

- **`observability-perf`** ([skills/observability-perf/SKILL.md](../../skills/observability-perf/SKILL.md)) + [k6-and-pgvector-recipes.md](../../skills/observability-perf/references/k6-and-pgvector-recipes.md).

## See Also

- [Testing & Mutation Testing Philosophy](./testing-and-mutation.md)
- [Extendable Architecture Philosophy](./extendable-architecture.md)
