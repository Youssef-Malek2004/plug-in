# Diff-Scoped Mutation Testing Toolchains

Fast, incremental commands and minimal configs for JS/TS, Python, and Go.

## 1. TypeScript / JavaScript — Stryker (`--incremental`)

```bash
# Run incrementally only on modified domain files (reuses reports/stryker-incremental.json)
npx stryker run --incremental -m "src/domain/pricing.ts,src/domain/discount.ts"
```

Minimal `stryker.config.json`:
```json
{
  "testRunner": "vitest",
  "incremental": true,
  "incrementalFile": "reports/stryker-incremental.json",
  "thresholds": { "high": 85, "low": 75, "break": 70 },
  "mutate": ["src/domain/**/*.ts", "!**/*.test.ts", "!**/*.spec.ts"]
}
```

## 2. Python — `mutmut` (with `pytest`)

```bash
# Mutate only specific changed modules with a fast targeted test command
mutmut run \
  --paths-to-mutate src/speech/normalize_ar.py \
  --runner "pytest -x -q tests/test_normalize_ar.py"

# Inspect surviving mutants
mutmut results
mutmut show <mutant-id>
```

Tips for Python Data & ML repos:
- Keep mutation targets to pure CPU preprocessing, schema validation, and business logic—never run `mutmut` over GPU training loops.

## 3. Go — `gremlins`

```bash
# Diff-scoped mutation testing against main
gremlins unleash --diff main ./internal/scheduler/...
```

Tips for Go:
- Exclude generated protobuf/mock files (`*_pb.go`, `mock_*.go`) and focus on core concurrency, parsing, and state-transition packages.
