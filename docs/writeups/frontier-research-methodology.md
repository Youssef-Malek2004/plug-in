---
title: "Frontier Research Methodology (SOTA & Experiment Loops)"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/frontier-research/
supersedes: []
related:
  - ./agent-verification-and-evals.md
  - ./documentation-philosophy.md
---

# Frontier Research Methodology (SOTA & Experiment Loops)

A repeatable methodology for researching a fast-moving technical frontier (e.g., **Arabic TTS**, speech synthesis, inference systems, or ML modeling), reproducing true SOTA baselines, and pushing the frontier with disciplined experiments.

## 1. Primary-Source SOTA Triage

Blog posts and social demos lag or exaggerate. Anchor every survey in primary sources:
- **Papers:** arXiv (recent + highly cited), Hugging Face Daily Papers.
- **Code & Weights:** Official GitHub repositories, Hugging Face Model Hub, reproducible training scripts.
- **Benchmarks:** Standard test sets and leaderboards—explicitly separating **reproducible open baselines** from closed/paper-only claims.

**Example — Arabic TTS Domain Checklist:**
- **Frontend bottlenecks:** Diacritization (tashkeel) accuracy, dialectal vs. MSA normalization, Arabic G2P/phoneme coverage.
- **Model families:** Flow-matching / diffusion decoders vs. neural audio codec LMs.
- **Evaluation metrics:** Intelligibility (ASR WER/CER on diacritized & dialectal test splits), naturalness (UTMOS + human MOS/CMOS listening tests), speaker similarity (cosine similarity on speaker embeddings), and latency (RTF / TTFA).

## 2. Lock an Immutable Eval Harness First

Inspired by Andrej Karpathy's **`autoresearch`** (`prepare.py` / `train.py` / `program.md`):
- Freeze the evaluation script and held-out test set as **read-only**.
- Define **one primary scalar metric** plus explicit **guardrail metrics** (latency, stability, quality floors).
- Reproduce the strongest open SOTA baseline first and log its exact score before proposing any novel modification.

## 3. Git-Backed Hypothesis & Ablation Loop

1. Maintain a living **`program.md`** (objective, immutable eval contract, modifiable files, prioritized hypothesis queue) and **`results.tsv`** (append-only experiment log).
2. Test **one hypothesis per run** under a fixed hardware/time/step budget so improvements are attributable.
3. **Git as experiment database:** Keep atomic commits that improve the primary metric while respecting guardrails; `git revert` regressions cleanly while logging *why* they failed in `results.tsv`.
4. Periodically validate stacked proxy-scale wins on full-scale runs and human evaluation, then distill findings into linked `docs/writeups/` documents via the `writeup` skill.

## Skill Implementing This Methodology

- **`frontier-research`** ([skills/frontier-research/SKILL.md](../../skills/frontier-research/SKILL.md)) + [program-template.md](../../skills/frontier-research/references/program-template.md).

## See Also

- [Agent Verification & Self-Evolving Skill Evals](./agent-verification-and-evals.md)
- [Documentation Philosophy](./documentation-philosophy.md)
