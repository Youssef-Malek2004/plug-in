---
name: frontier-research
description: Use when researching SOTA literature, papers, benchmarks, and open weights in a frontier domain (e.g., Arabic TTS, speech, ML, or systems), reproducing a baseline, or running disciplined hypothesis-driven experiment and ablation loops to push SOTA.
---

# Frontier Research — SOTA Discovery & Experiment Loops

Move from literature to verified frontier improvements without drowning in hype or unmeasured tinkering.

## 1. Primary-Source SOTA Triage (No Blog-Post Echo Chambers)

When surveying a research area (e.g., Arabic TTS, speech synthesis, inference kernels, RL):

1. **Search primary sources first:** arXiv (sorted by recency + citations), Hugging Face Daily Papers & Model Hub, official GitHub repos, and public benchmark leaderboards.
2. **Separate verified baselines from demos:** Classify every candidate into:
   - **Reproducible SOTA:** Open weights + training/eval code + public benchmark numbers.
   - **Paper-only / Closed:** Useful architectural ideas, but cannot serve as a runnable baseline.
3. **Map the domain's real bottlenecks & metrics** before writing code (e.g., for Arabic TTS: diacritization/tashkeel G2P accuracy, dialectal vs. MSA data coverage, WER/CER via ASR, UTMOS/MOS naturalness, speaker similarity, and RTF latency).
4. **Land the survey via `writeup`:** Save a comparison table (model, architecture, license, datasets, metrics, open gaps) into `docs/writeups/` so future experiments compound on it.

## 2. Lock an Immutable Eval Harness First

Never iterate on vibes or shifting metrics:

1. **Freeze evaluation code & test splits** in a dedicated, **read-only** eval script (Karpathy's `prepare.py` rule). Neither human nor agent may tweak eval scripts mid-experiment.
2. **Choose 1 primary scalar metric + guardrail metrics** (e.g., primary: `WER` or `val_bpb`; guardrails: `RTF <= 0.25`, `UTMOS >= 4.0`, zero NaNs).
3. **Reproduce the strongest open baseline first** and record exact numbers in `results.tsv` before attempting any novel change.

## 3. The Hypothesis-Driven Ablation Loop (`autoresearch` Pattern)

Bootstrap `program.md` using [references/program-template.md](references/program-template.md) and maintain a flat `results.tsv` log (`commit`, `hypothesis`, `primary_metric`, `guardrails`, `status`, `notes`):

1. **Single-variable hypothesis:** State *what* you are changing and *why* it should move the primary metric. Never bundle 4 unrelated changes into one run.
2. **Fixed compute / wall-clock budget:** Run every experiment under identical hardware, seed, and time/step budget so deltas are comparable.
3. **Git as experiment tracker:**
   - **Metric improved & guardrails held:** Keep the atomic git commit and append `KEEP` to `results.tsv`.
   - **Regressed, flat, or crashed:** `git revert` / reset cleanly and append `REVERT` + root cause to `results.tsv` (negative results prevent repeating dead ends).
4. **Scale-up verification:** Periodically validate stacked wins from fast proxy runs on the full-scale benchmark and human/listening evals.
5. **Distill findings:** Summarize every completed ablation series into a linked `docs/writeups/` document.
