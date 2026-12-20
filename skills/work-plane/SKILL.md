---
name: work-plane
description: Use when breaking down a feature or roadmap into dependency-aware tasks on an open-source task plane (Plane, Beads, Task Master, or GitHub Issues) and delegating unblocked work from a Main Thread to isolated worker threads/worktrees.
---

# Work Plane — Feature Breakdown & Multi-Thread Delegation

Separate **orchestration (Main Thread)** from **isolated execution (Delegated Worker Threads)** using a dependency-aware task plane so parallel agents never collide or suffer context decay.

## 1. Choose & Keep the Task Plane Lean

- **Team/Roadmap visibility:** **Plane** (`makeplane/plane`) or GitHub Issues/Projects. Never dump bloated 100-tool PM MCP schemas into worker threads—expose only thin primitives (`list_ready`, `claim`, `update_status`).
- **Repo-native parallel agent work:** **Beads** (`steveyegge/beads`, Dolt/git-backed dependency graph with `bd ready`) or **Task Master** (`PRD → dependency tree`).

## 2. Main Thread: Feature Breakdown Protocol

1. **Interrogate first:** Run `grill-me` with the user before slicing tasks so invariants, edge cases, and non-goals are locked.
2. **Slice vertical, independently verifiable tasks:** Every task on the plane must carry:
   - `id` & clear title
   - `depends_on` (explicit DAG edges—no hidden ordering)
   - `files_owned` (disjoint boundaries so parallel workers don't conflict)
   - `acceptance_criteria` (concrete observable behavior)
   - `verify_command` (exact deterministic test/lint command)
3. **Right-size tasks:** Small enough for one clean worker context window, large enough to deliver a verifiable slice.

## 3. Delegation & Integration Loop

1. **Query ready tasks:** Only delegate tasks whose `depends_on` are all `done` and whose `files_owned` are disjoint from active workers.
2. **Spawn isolated worker threads (git worktrees):** Give each worker a self-contained brief (goal, owned files, acceptance criteria, verifier command, and relevant `docs/INDEX.md` links)—never rely on parent chat history.
3. **Gate before merge:** Every completed worker branch passes deterministic checks + `agentic-review` (behavior/nuance + UX/ROI + test proposer) before merging into the integration branch.
4. **Update plane & compound:** Mark tasks `done`, unblock downstream tasks, and capture reusable lessons via `retro` or `writeup`.
