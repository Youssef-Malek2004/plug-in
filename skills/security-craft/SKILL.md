---
name: security-craft
description: Use when threat-modeling features, hardening multi-tenant or AI/agent systems, or setting up package and container image CVE scanning, SAST, secret scanning, and vulnerability alerting using open-source tooling (Trivy, Grype/Syft, OSV-Scanner, govulncheck, Semgrep, Gitleaks).
---

# Security Craft — Threat Modeling, CVE Scanning & AI Hardening

Bake security into the harness and CI pipeline using industry-standard open-source tools rather than ad-hoc checklists.

## 1. Lightweight Threat Modeling (Per Non-Trivial Feature)

Map **trust boundaries** before implementation using STRIDE-lite:
- **Multi-tenant isolation:** Enforce tenant scoping at the data layer (PostgreSQL RLS or mandatory `tenant_id` predicates)—never trust client-supplied IDs (prevent IDOR).
- **Authn/Authz & Boundaries:** Fail closed on missing auth; validate external webhooks with raw-body HMAC + timestamp replay window; guard outbound URLs against SSRF (block private/link-local CIDRs after DNS resolution).
- **AI / Agent Security:** Treat all external docs, web fetches, and user inputs as untrusted data (prompt-injection boundary); enforce least-privilege tool permissions, sandbox execution, and strict PII/secret redaction in logs and eval traces.

## 2. Package & Container Image CVE Scanning + Alerting (OSS Stack)

Wire deterministic scanners into CI (SARIF output → GitHub Security / Slack/PagerDuty alerts) and pre-commit hooks:

| Layer | Industry-Standard OSS Tooling | Exact Gate / Command |
| :--- | :--- | :--- |
| **Container Images & FS** | **Trivy** (or **Syft** SBOM + **Grype**) | `trivy image --severity HIGH,CRITICAL --ignore-unfixed <image>` / `trivy fs .` |
| **Package Lockfiles** | **OSV-Scanner**, `govulncheck` (Go reachability), `pip-audit`, `npm audit` | `osv-scanner scan -r .` / `govulncheck ./...` |
| **SAST (Code)** | **Semgrep OSS** | `semgrep scan --config auto --error` |
| **Secrets** | **Gitleaks** | `gitleaks detect --source . --redact` |

## 3. Signal-Over-Noise CVE Triage Policy

- **Block CI & alert immediately on:** **CISA KEV** (Known Exploited Vulnerabilities) and **reachable Critical/High** runtime CVEs (prefer reachability tools like `govulncheck` or VEX filtering).
- **Avoid alert fatigue:** Separate runtime image/prod dependency CVEs from dev-only/unreachable warnings; automate routine patch PRs with **Renovate** or **Dependabot**.
- **Never suppress silently:** Any accepted CVE exception requires an explicit expiry date, justification, and owner in `.trivyignore` / VEX.
