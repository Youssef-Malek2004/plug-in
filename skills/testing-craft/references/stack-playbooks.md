# Stack Testing Playbooks (JS/TS, Python Data/ML, Go)

Concrete behavioral testing patterns for each first-class stack. Keep `SKILL.md` lean and pull patterns from here as needed.

## 1. TypeScript / JavaScript (UI + Backend)

- **Runner:** `Vitest` (unit + integration), `Playwright` (critical E2E journeys).
- **UI Components (React / Radix):**
  - Query by accessible role/label (`getByRole('button', { name: /delete/i })`), never `data-testid` unless no semantic role exists.
  - Test user flows (`userEvent.click`, keyboard `Tab`/`Escape`) and resulting visible DOM/ARIA state—never internal hook calls.
- **Network & DB Boundaries:**
  - Intercept outbound HTTP at the network boundary with **MSW** (`msw/node`), not by mocking `fetch` or service wrappers.
  - Use in-memory SQLite / PGlite / **Testcontainers** for repository and query tests instead of mocking ORM calls.
- **Pure Functional Core:**
  - Use `it.each(...)` table-driven cases + `fast-check` for parsers, state machines, and calculators.

## 2. Python (Backend, Data Systems & ML/AI Workflows)

- **Runner:** `pytest` (+ `Hypothesis` for invariants, `pytest-asyncio` for async).
- **Backend & Services:**
  - Use real temporary SQLite/DuckDB/Postgres (Testcontainers) and `respx`/`responses` at the HTTP edge. Avoid `unittest.mock.patch` on internal functions.
- **Data Systems & Pipelines:**
  - Test transformations on small, realistic golden fixtures (including nulls, duplicates, late-arriving timestamps, Unicode/Arabic RTL strings, schema drift).
  - Verify **idempotency** (running a pipeline twice produces identical output) and **conservation invariants** (row counts, sums, no silent drops).
- **ML / AI & Speech (e.g., Arabic TTS/STT) Workflows:**
  - **Contract tests (fast, CPU):** Input normalization/diacritization invariants, tokenizer round-trips, tensor shape & dtype checks, zero `NaN`/`Inf` outputs on a tiny fixed-seed forward pass.
  - **Determinism & regression tests:** Fixed random seed reproduces identical logits/mel-spectrograms within tolerance (`torch.allclose`).
  - **Eval-harness separation:** Keep held-out WER/UTMOS/RTF benchmarks immutable and separate from fast unit tests.

## 3. Go (High-Throughput Backend & Systems)

- **Runner:** Standard `go test -race ./...` (always enable `-race` in CI and local verification).
- **Style:** Table-driven subtests (`t.Run(tc.name, ...)`) testing exported package APIs (`package foo_test`) so tests cannot couple to unexported internals.
- **Boundaries:** Define narrow interfaces at the *consumer* boundary only when swapping real out-of-process I/O; use `httptest.NewServer` for HTTP and `testcontainers-go` for real DBs/queues.
- **Zero-fluff assertions:** Compare concrete structs/errors (`errors.Is`, `cmp.Diff`), never `if err == nil` alone when output value matters.
