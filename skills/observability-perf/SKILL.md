---
name: observability-perf
description: Use when instrumenting monitoring/logging (Prometheus, OpenTelemetry, Elasticsearch/ClickHouse), running k6 load/stress/predictive 2x capacity tests, eliminating N+1 queries, or optimizing PostgreSQL and pgvector HNSW bottlenecks.
---

# Observability, Performance & Predictive Capacity

Measure tail behavior, model 2×–10× load before saturation hits, and eliminate database/vector bottlenecks systematically.

## 1. Telemetry & Alerting Standards

- **Universal instrumentation:** Emit traces, metrics, and structured JSON logs via **OpenTelemetry (OTel)** with shared `trace_id` and `request_id`.
- **Prometheus Metrics (RED + USE):**
  - **RED:** Request Rate, Error Rate, and **Duration histograms** (`p50`, `p95`, `p99`, `p99.9` — never rely on averages alone).
  - **USE:** Utilization, Saturation, and Errors on CPU, RAM, DB connection pools, disk I/O, and worker queues.
  - Keep metric label cardinality strictly bounded (never put raw `user_id` or `request_id` in Prometheus labels).
- **Structured Logging (Elasticsearch / ClickHouse):**
  - Emit structured JSON (`service`, `route`, `duration_ms`, `db_queries`, `error_code`, `trace_id`); redact all secrets/PII.
  - Isolate monitoring/log clusters so traffic spikes don't blind observability.

## 2. Stress Testing & Predictive Capacity (`k6`)

Use [references/k6-and-pgvector-recipes.md](references/k6-and-pgvector-recipes.md) for concrete scripts:
- **Arrival-rate load:** Use `ramping-arrival-rate` with varied payloads (`SharedArray`)—avoid fixed-VU caching illusions.
- **Find the saturation knee:** Run baseline, **Spike** (5× burst), **Stress** (push until p99 inflects exponentially), and **Soak** (leak detection).
- **Predict 2× / 5× volume:** Apply Little's Law ($L = \lambda W$) and queuing headroom; flag any resource exceeding ~70% utilization at peak as a pre-2× bottleneck.

## 3. Database & Vector Optimization Checklist

- **Kill N+1 queries:** Inspect OTel spans for sequential repeated SQL inside loops; fix with eager loading (`JOIN FETCH` / `include`), **DataLoader** batching, or `json_agg`; enforce query-count ceilings in integration tests.
- **Query plans & pools:** Run `EXPLAIN (ANALYZE, BUFFERS)` on hot queries, eliminate unintended sequential scans, and bound DB connection pools (e.g., PgBouncer).
- **Vector search (`pgvector` HNSW):**
  - Size RAM to **2×–3× raw vector footprint** so HNSW never spills to disk.
  - Use `halfvec` quantization to halve memory with negligible recall loss.
  - Tune recall per-transaction (`SET LOCAL hnsw.ef_search = 100;`) and enable `SET LOCAL hnsw.iterative_scan = 'relaxed_order';` for filtered vector queries.
