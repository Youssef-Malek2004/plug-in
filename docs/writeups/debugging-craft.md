---
title: "Systematic Debugging & Root-Cause Triage"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-22
stale_after: 2027-06-20
applies_to:
  - skills/debug-craft/
supersedes: []
related:
  - ./testing-and-mutation.md
  - ./observability-and-performance.md
  - ./documentation-philosophy.md
---

# Systematic Debugging & Root-Cause Triage

Eliminate agent "guess-and-patch" loops by enforcing evidence-first reproduction, single-hypothesis isolation, and compounding post-mortems.

## Core Loop
1. **Reproduce before editing:** Inspect real stack traces, OTel `trace_id`, Prometheus spikes, and structured logs; write a minimal failing repro test or pinpoint regressions with `git bisect`.
2. **Isolate cleanly (Boundary Bisection):** For multi-stage pipelines (network, audio, codecs, workers), inspect the midpoint artifact first to prove which side of the boundary is broken before patching; test one falsifiable hypothesis at a time; ban shotgun edits, swallowing `try/catch`, and `sleep` hacks; stress-verify concurrency fixes (`go test -race -count=20`, repeat runs).
3. **Compound:** Keep the permanent regression test and record non-obvious root causes in `docs/solutions/<slug>.md` via `writeup`.

## Skill Implementing This Pillar
- **`debug-craft`** ([skills/debug-craft/SKILL.md](../../skills/debug-craft/SKILL.md))

## See Also
- [Testing & Mutation Testing Philosophy](./testing-and-mutation.md)
- [Observability, Predictive Capacity & DB/Vector Optimization](./observability-and-performance.md)
- [Documentation Philosophy](./documentation-philosophy.md)
