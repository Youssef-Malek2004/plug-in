---
title: "Release & Progressive Rollout Craft"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/release-craft/
supersedes: []
related:
  - ./security-and-cve-craft.md
  - ./schema-and-api-craft.md
  - ./observability-and-performance.md
---

# Release & Progressive Rollout Craft

Decouple code deployment from user-facing feature release, harden container builds, and guarantee fast, automated rollbacks on SLO breaches.

## Core Practices & OSS Tooling
- **Hardened reproducible containers:** Multi-stage non-root pinned-digest images linted with **Hadolint**, scanned with **Trivy/Grype**, paired with **Syft** SBOMs, and signed with **Cosign (Sigstore)**.
- **Progressive delivery:** Feature flags via **OpenFeature** + **Unleash** / **Flipt**, and canary/blue-green traffic shifting via **Argo Rollouts** gated on Prometheus RED error-rate and p99 latency SLOs.
- **Rollback readiness:** Every deploy must remain schema-compatible with the previous release (`schema-api-craft`) and roll back cleanly in one command.

## Skill Implementing This Pillar
- **`release-craft`** ([skills/release-craft/SKILL.md](../../skills/release-craft/SKILL.md))

## See Also
- [Security, Threat Modeling & CVE Alerting Craft](./security-and-cve-craft.md)
- [Zero-Downtime Migrations & API Contract Craft](./schema-and-api-craft.md)
- [Observability, Predictive Capacity & DB/Vector Optimization](./observability-and-performance.md)
