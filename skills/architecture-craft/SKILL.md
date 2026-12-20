---
name: architecture-craft
description: Use when designing, refactoring, or cleaning up software architecture across TS, Python, or Go. Enforces Deep Modules (Ousterhout), Parse Don't Validate, Functional Core / Imperative Shell, and pre-PR deslop diff cleanup.
---

# Architecture Craft — Deep, Extendable & Slop-Free Systems

Optimize for codebases that stay easy to reason about, extend, and verify for both humans and AI agents.

## 1. Three Structural Pillars

1. **Deep Modules (Ousterhout):**
   - Design modules with **small, simple public interfaces** hiding **rich, self-contained implementations**.
   - Avoid shallow wrapper sprawl (`controller → service → manager → helper → util`) that forces agents and engineers to hop across 8 thin files to change one rule.
2. **Parse, Don't Validate (Alexis King):**
   - Parse untrusted input (HTTP, CLI, env, DB/JSON, webhooks) **once at the system boundary** into narrow, strict domain types (discriminated unions, branded types, validated schemas).
   - Make invalid states unrepresentable so internal business logic stays free of repetitive defensive `if (!x) throw` clutter.
3. **Functional Core, Imperative Shell (Gary Bernhardt):**
   - **Functional Core:** Pure, deterministic business logic (data in → data out, zero I/O, zero mocks needed to test).
   - **Imperative Shell:** Thin outer layer handling DB, HTTP, queues, and filesystem calls that invokes the core.

## 2. Extendability Rules

- **Exhaustive domain modeling:** Model variants with discriminated unions / tagged enums so adding a new case triggers compile-time exhaustiveness checks instead of silent fallthroughs.
- **Explicit boundaries:** Keep third-party SDKs and external webhooks behind narrow boundary adapters.

## 3. Pre-PR `deslop` Diff Cleanup

Before opening a PR or handing back work, inspect `git diff` and strip AI-shaped slop:
- Unnecessary `try/catch` boilerplate around trusted internal paths.
- Speculative single-use abstractions, redundant comments restating code, and abnormal type casts (`as any`).
- Dead code, unused exports, or unrelated formatting churn outside task scope.
