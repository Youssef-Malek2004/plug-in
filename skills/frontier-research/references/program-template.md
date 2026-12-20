# Research Program (`program.md`)

> Living research agenda for autonomous or human-guided experiment loops.

## 1. Objective & Frontier Target

- **Domain / Problem:** *(e.g., Dialectal & Diacritized Arabic TTS)*
- **Current SOTA Baseline:** *(repo / checkpoint / paper + reproduced baseline score)*
- **Target Goal:** *(e.g., Reduce Gulf/Egyptian WER by >= 25% while keeping UTMOS >= 4.1 and RTF <= 0.20)*

## 2. Immutable Evaluation Contract (DO NOT MODIFY)

- **Eval command:** *(e.g., `python eval/run_eval.py --split test_ar_v1`)*
- **Primary scalar metric:** *(e.g., `wer_avg` — lower is better)*
- **Guardrail metrics:** *(e.g., `utmos >= 4.0`, `speaker_sim >= 0.85`, `rtf <= 0.25`)*
- **Fixed budget per run:** *(e.g., 10 min on 1x H100 / 2,000 steps, seed 42)*

## 3. Modifiable Scope

- **Allowed to edit:** *(e.g., `train.py`, `model/g2p_arabic.py`, `configs/exp.yaml`)*
- **Read-only:** *(e.g., `eval/`, `datasets/test_ar_v1/`)*

## 4. Hypothesis Queue (Prioritized)

1. **[H1 — Data/Frontend]:** *(Hypothesis + expected effect + paper reference)*
2. **[H2 — Architecture]:** *(Hypothesis + expected effect + paper reference)*
3. **[H3 — Loss/Optimizer]:** *(Hypothesis + expected effect + paper reference)*

## 5. Experiment Log Protocol (`results.tsv`)

After every run, append one tab-separated row:
`timestamp	commit	hypothesis_id	primary_metric	guardrails	decision(KEEP|REVERT)	notes`
