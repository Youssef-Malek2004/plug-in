---
name: release-craft
description: Use when designing CI/CD pipelines, container builds, feature flags, canary/progressive rollouts, or rollback runbooks using open-source tooling (OpenFeature, Unleash/Flipt, Argo Rollouts, Hadolint, Cosign/Sigstore, GitHub Actions).
---

# Release Craft — Safe Rollouts, Reproducible Builds & Fast Rollbacks

Deploying code and releasing features are separate events. Ship small, verifiable changes that can be rolled back in seconds.

## 1. Reproducible Builds & Hardened Containers

- **Multi-stage minimal images:** Build in a builder stage, copy only artifacts into a pinned-digest distroless/slim runtime image running as a non-root user.
- **Lint & sign in CI:**
  - Lint Dockerfiles with **Hadolint** (`hadolint Dockerfile`).
  - Scan built images with **Trivy** / **Grype** before pushing (`security-craft`).
  - Attach SBOM (**Syft**) and sign release images with **Cosign (Sigstore)** for supply-chain provenance.
- **Fast CI gates:** Cache dependencies/build artifacts, run affected-only test targets on PRs, and keep main-branch CI strictly green.

## 2. Progressive Delivery & Feature Flags (OSS)

- **Decouple deploy from release:** Wrap risky or incomplete features behind **OpenFeature** backed by an open-source flag engine (**Unleash** or **Flipt**). Always define a safe default-off fallback and flag-cleanup expiry.
- **Canary / Blue-Green rollouts:** Shift traffic progressively (e.g., 5% → 25% → 100% via **Argo Rollouts** or ingress weights) gated on Prometheus RED error-rate and p99 latency SLOs.

## 3. Rollback Readiness (Non-Negotiable)

Before any production rollout:
1. Verify schema migrations are backwards-compatible with the previous app version (`schema-api-craft` Expand-and-Contract).
2. Confirm a single-command rollback path (revert image digest or flip feature flag) without manual DB surgery.
3. Document automated abort thresholds (e.g., 5xx rate > 1% or p99 > 2× baseline for 5 min triggers automatic canary rollback).
