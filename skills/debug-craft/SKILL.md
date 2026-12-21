---
name: debug-craft
description: Use when investigating bugs, flaky tests, production incidents, or regressions. Enforces reproduce-first failing tests, systematic root-cause isolation (git bisect, traces, structured logs), banning shotgun edits, and compounding fixes into docs/solutions/.
---

# Debug Craft — Systematic Root-Cause Isolation

Never guess-and-patch symptoms. Every non-trivial bug must be **reproduced, isolated to its true root cause, fixed minimally, and permanently prevented from recurring**.

## 1. Reproduce First (Zero Editing Before Proof)

1. **Gather real evidence first:** Read the exact stack trace, failing test output, OpenTelemetry `trace_id`, Prometheus latency/error spike, or Elasticsearch/ClickHouse structured logs before forming a theory.
2. **Bisect multi-stage boundaries before patching:** When a bug spans a pipeline (e.g., `Model → Server → Transport → Client`), inspect or test the raw artifact at the midpoint first (such as listening to the server WAV before blaming the model, or serving a raw A/B test clip) so you never patch the wrong layer.
3. **Write a minimal failing reproduction test** (or deterministic repro script) that fails *for the exact bug* and passes once fixed. If the bug is a regression in git history, run **`git bisect`** to pinpoint the exact introducing commit.

## 2. Isolate & Fix (No Shotgun Patching)

- **State one falsifiable hypothesis at a time:** Predict what a targeted log, breakpoint, or assertion will show; confirm or reject it before moving on.
- **Ban shotgun edits:** Never stack 3 speculative changes at once. If a fix didn't change the failing repro, revert it cleanly instead of leaving dead defensive workarounds.
- **Fix the root cause, not the symptom:** Don't wrap a broken call in a swallowing `try/catch` or add arbitrary `setTimeout` sleeps to hide race conditions. Fix the underlying invariant, lock, or state transition.
- **Verify under stress:** Run the reproduction test repeatedly (e.g., `go test -race -count=20`, `pytest --count=10`, or Vitest repeat) for timing/concurrency bugs.

## 3. Compound the Lesson

Once the failing repro test passes and the full test suite is green:
1. Keep the minimal regression test permanently in the suite.
2. For any non-obvious root cause, environment gotcha, or production incident, record a concise post-mortem in `docs/solutions/<slug>.md` (via `writeup`) covering **Symptom → Root Cause → Fix → Prevention**.
