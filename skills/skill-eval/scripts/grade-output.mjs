#!/usr/bin/env node
/**
 * Layer 1 deterministic output grader for Agent Skill evals.
 * Evaluates machine-verifiable assertions (~80% of eval signal) against a
 * target directory and emits the remaining Layer 2 rubric for an unbiased judge.
 *
 * Usage:
 *   node skills/skill-eval/scripts/grade-output.mjs \
 *     --skill ui-craft --case operational-portal-tts-console --dir ./out
 *
 *   node skills/skill-eval/scripts/grade-output.mjs \
 *     --skill ui-craft --case operational-portal-tts-console \
 *     --baseline ./baseline-out --skilled ./skilled-out
 */

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const args = process.argv.slice(2);
function getFlag(name) {
  const idx = args.indexOf(name);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : null;
}

const skillName = getFlag("--skill");
const caseId = getFlag("--case");
const singleDir = getFlag("--dir");
const baselineDir = getFlag("--baseline");
const skilledDir = getFlag("--skilled");
const jsonMode = args.includes("--json");

if (!skillName || !caseId || (!singleDir && !(baselineDir && skilledDir))) {
  console.error(
    "Usage:\n" +
      "  node skills/skill-eval/scripts/grade-output.mjs --skill <name> --case <id> --dir <path> [--json]\n" +
      "  node skills/skill-eval/scripts/grade-output.mjs --skill <name> --case <id> --baseline <dirA> --skilled <dirB> [--json]"
  );
  process.exit(2);
}

const repoRoot = process.cwd();
const evalsPath = path.resolve(repoRoot, "skills", skillName, "evals", "evals.json");
if (!fs.existsSync(evalsPath)) {
  console.error(`ERROR: Eval file not found: ${evalsPath}`);
  process.exit(1);
}

const suite = JSON.parse(fs.readFileSync(evalsPath, "utf8"));
const evalCase = (suite.cases || []).find((c) => c.id === caseId);
if (!evalCase) {
  console.error(
    `ERROR: Case '${caseId}' not found in ${evalsPath}. Available: ${(suite.cases || [])
      .map((c) => c.id)
      .join(", ")}`
  );
  process.exit(1);
}

function collectFiles(rootDir, targetSpec) {
  if (!fs.existsSync(rootDir)) return [];
  const stat = fs.statSync(rootDir);
  if (stat.isFile()) return [rootDir];

  const all = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) all.push(full);
    }
  }
  walk(rootDir);

  if (!targetSpec || targetSpec === "*") return all;

  // Support exact relative path, extension filter (*.html), or comma-separated list
  const specs = targetSpec.split(",").map((s) => s.trim());
  const matched = new Set();
  for (const spec of specs) {
    if (spec.startsWith("*.")) {
      const ext = spec.slice(1).toLowerCase();
      for (const f of all) {
        if (f.toLowerCase().endsWith(ext)) matched.add(f);
      }
    } else if (spec.endsWith("/**")) {
      const prefix = path.resolve(rootDir, spec.slice(0, -3));
      for (const f of all) {
        if (f.startsWith(prefix)) matched.add(f);
      }
    } else {
      const exact = path.resolve(rootDir, spec);
      if (fs.existsSync(exact) && fs.statSync(exact).isFile()) matched.add(exact);
    }
  }
  return [...matched].sort();
}

function runCheck(check, targetDir) {
  const { id, type } = check;
  if (type === "file_exists") {
    const candidates = Array.isArray(check.paths) ? check.paths : [check.path];
    const found = candidates.find((p) => fs.existsSync(path.resolve(targetDir, p)));
    return {
      id,
      type,
      pass: Boolean(found),
      detail: found ? `Found ${found}` : `Missing: ${candidates.join(" or ")}`,
    };
  }

  if (type === "regex_match" || type === "regex_forbid") {
    const files = collectFiles(targetDir, check.target || "*");
    if (files.length === 0) {
      return {
        id,
        type,
        pass: false,
        detail: `No files matched target '${check.target || "*"}' in ${targetDir}`,
      };
    }
    const re = new RegExp(check.pattern, check.flags || "i");
    const matchedFiles = [];
    for (const f of files) {
      const text = fs.readFileSync(f, "utf8");
      if (re.test(text)) matchedFiles.push(path.relative(targetDir, f) || path.basename(f));
    }
    if (type === "regex_match") {
      return {
        id,
        type,
        pass: matchedFiles.length > 0,
        detail:
          matchedFiles.length > 0
            ? `Matched in ${matchedFiles.join(", ")}`
            : `Pattern /${check.pattern}/ not found across ${files.length} file(s)`,
      };
    }
    return {
      id,
      type,
      pass: matchedFiles.length === 0,
      detail:
        matchedFiles.length === 0
          ? `Clean across ${files.length} file(s)`
          : `Forbidden pattern /${check.pattern}/ found in ${matchedFiles.join(", ")}`,
    };
  }

  if (type === "command_exit_zero") {
    try {
      execSync(check.command, {
        cwd: targetDir,
        stdio: ["ignore", "pipe", "pipe"],
        timeout: 15000,
      });
      return { id, type, pass: true, detail: `Exit 0: ${check.command}` };
    } catch (err) {
      return {
        id,
        type,
        pass: false,
        detail: `Failed (${err.status ?? "err"}): ${check.command}`,
      };
    }
  }

  return { id, type, pass: false, detail: `Unknown check type '${type}'` };
}

function gradeDir(dirPath) {
  const abs = path.resolve(repoRoot, dirPath);
  const results = (evalCase.deterministic_checks || []).map((chk) => runCheck(chk, abs));
  const passed = results.filter((r) => r.pass).length;
  const total = results.length;
  const pct = total ? Math.round((passed / total) * 100) : 100;
  return { dir: abs, passed, total, pct, results };
}

if (baselineDir && skilledDir) {
  const base = gradeDir(baselineDir);
  const skill = gradeDir(skilledDir);
  const delta = skill.pct - base.pct;

  if (jsonMode) {
    console.log(
      JSON.stringify({ skill: skillName, case: caseId, baseline: base, skilled: skill, delta_pct: delta, layer2_rubric: evalCase.rubric }, null, 2)
    );
    process.exit(skill.passed === skill.total ? 0 : 1);
  }

  console.log(`\n=== Layer 1 Machine Eval: ${skillName} / ${caseId} ===`);
  console.log(`Baseline:   ${base.passed}/${base.total} (${base.pct}%)`);
  console.log(`With-Skill: ${skill.passed}/${skill.total} (${skill.pct}%)  [delta: ${delta >= 0 ? "+" : ""}${delta}%]\n`);
  for (let i = 0; i < skill.results.length; i++) {
    const b = base.results[i];
    const s = skill.results[i];
    console.log(
      `  ${s.id.padEnd(34)} Baseline: ${(b.pass ? "PASS" : "FAIL")}  |  With-Skill: ${(s.pass ? "PASS" : "FAIL")}`
    );
  }
  console.log(`\n=== Layer 2 Unbiased Judge Rubric (${evalCase.rubric.length} binary items: PASS | FAIL | UNKNOWN) ===`);
  evalCase.rubric.forEach((item, idx) => console.log(`  ${idx + 1}. [ ] ${item}`));
  process.exit(skill.passed === skill.total ? 0 : 1);
} else {
  const res = gradeDir(singleDir);
  if (jsonMode) {
    console.log(JSON.stringify({ skill: skillName, case: caseId, ...res, layer2_rubric: evalCase.rubric }, null, 2));
    process.exit(res.passed === res.total ? 0 : 1);
  }

  console.log(`\n=== Layer 1 Machine Eval: ${skillName} / ${caseId} ===`);
  console.log(`Score: ${res.passed}/${res.total} (${res.pct}%)\n`);
  for (const r of res.results) {
    console.log(`  ${r.pass ? "PASS" : "FAIL"}  ${r.id} — ${r.detail}`);
  }
  console.log(`\n=== Layer 2 Unbiased Judge Rubric (${evalCase.rubric.length} binary items: PASS | FAIL | UNKNOWN) ===`);
  evalCase.rubric.forEach((item, idx) => console.log(`  ${idx + 1}. [ ] ${item}`));
  process.exit(res.passed === res.total ? 0 : 1);
}
