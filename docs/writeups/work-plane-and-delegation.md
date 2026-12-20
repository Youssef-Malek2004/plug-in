---
title: "Work Plane, Feature Breakdown & Multi-Thread Delegation"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/work-plane/
supersedes: []
related:
  - ./agentic-review-and-flow.md
  - ./extendable-architecture.md
  - ./prior-art-and-ecosystem.md
---

# Work Plane, Feature Breakdown & Multi-Thread Delegation

Monolithic prompts and flat `TODO.md` files collapse when multiple coding agents work in parallel. Leading agentic workflows separate **orchestration (Main Thread)** from **isolated execution (Delegated Worker Threads)** backed by a dependency-aware task plane.

## 1. Open-Source Task Planes Compared

| Tool | Best Fit | Trade-Off for AI Agents |
| :--- | :--- | :--- |
| **Plane (`makeplane/plane`)** | Full self-hosted Jira/Linear alternative (cycles, modules, team UI, roadmaps). | Great for human visibility; avoid loading bloated 100+ tool MCP schemas directly into worker agents—expose only thin primitives (`list_ready`, `claim`, `update_status`). |
| **Beads (`steveyegge/beads`)** | Repo-native, Dolt/git-backed dependency graph issue tracker built specifically for parallel agent worktrees (`bd ready`). | Collision-free hash IDs across worktrees; ultra-low token overhead; zero external server needed. |
| **Task Master (`claude-task-master`)** | Breaking a PRD into a structured dependency tree (`next`, `expand`) via lightweight MCP/CLI. | Keeps each worker narrowly scoped to one task without context decay. |

**Recommended hybrid:** Use **Plane** (or GitHub Issues) as the human/team roadmap plane when collaborating, and keep agent execution synced through a **thin, dependency-aware task graph** (`blocked_by`, `status`, `acceptance_criteria`, `owner_thread`) so worker agents never burn context on heavy PM schemas.

## 2. Main Thread → Task → Delegated Thread Architecture

1. **Main Thread (Orchestrator / Architect):**
   - Runs `grill-me` with the user to lock requirements, edge cases, and non-goals.
   - Breaks the feature into **vertical, independently verifiable tasks** with explicit `acceptance_criteria`, `dependencies`, and `verification_commands`.
   - Never implements large multi-file features directly in one bloated context window when tasks can be sliced cleanly.
2. **Delegated Worker Threads (Isolated Git Worktrees):**
   - Each unblocked task is delegated to a fresh worker thread in its own **isolated git worktree** with a self-contained brief (goal, scope boundary, files owned, acceptance criteria, and exact verifier commands).
   - Parallel workers only run on **disjoint file/module boundaries** to prevent merge conflicts.
3. **Post-Implementation Review & Integration:**
   - Completed worker branches pass through `agentic-review` (behavior/nuance + UX/ROI + test proposer) and deterministic gates before merging back to the integration branch.
   - Main Thread updates task status on the plane and triggers `retro` / `writeup` for any reusable lessons.

## Skill Implementing This Pillar

- **`work-plane`** ([skills/work-plane/SKILL.md](../../skills/work-plane/SKILL.md))

## See Also

- [Agentic Review Flow & Post-Implementation Test Proposal](./agentic-review-and-flow.md)
- [Extendable Architecture Philosophy](./extendable-architecture.md)
- [Prior Art & Agentic Taste Ecosystem](./prior-art-and-ecosystem.md)
