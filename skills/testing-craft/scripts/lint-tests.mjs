#!/usr/bin/env node
/**
 * Deterministic multi-language Test-Fluff Auditor (JS/TS, Python, Go).
 * Zero external dependencies. Catches AI-generated test anti-patterns:
 *   - Weak / tautological assertions (toBeDefined/toBeTruthy/is not None only)
 *   - Over-mocking & interaction-only tests (toHaveBeenCalled/assert_called only)
 *   - Assertion-less tests (green-test illusion)
 *   - .only / .skip / t.Skip test leaks
 *
 * Usage:
 *   node skills/testing-craft/scripts/lint-tests.mjs [--dir .] [--strict]
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const dirIdx = args.indexOf("--dir");
const targetRel = dirIdx !== -1 && args[dirIdx + 1] ? args[dirIdx + 1] : ".";

const repoRoot = process.cwd();
const targetRoot = path.resolve(repoRoot, targetRel);

const SKIP_DIRS = new Set([
  ".git",
  "node_modules",
  "dist",
  "build",
  ".next",
  ".venv",
  "venv",
  "__pycache__",
  "vendor",
]);

const errors = [];
const warnings = [];

function rel(p) {
  return path.relative(repoRoot, p).split(path.sep).join("/") || path.basename(p);
}

function classifyTestFile(fileName) {
  if (/\.(test|spec)\.(ts|tsx|js|jsx|mjs|cjs)$/.test(fileName)) return "js";
  if (/^(test_.*\.py|.*_test\.py)$/.test(fileName)) return "py";
  if (/_test\.go$/.test(fileName)) return "go";
  return null;
}

function walkTestFiles(entryPath) {
  if (!fs.existsSync(entryPath)) return [];
  const stat = fs.statSync(entryPath);
  if (stat.isFile()) {
    const lang = classifyTestFile(path.basename(entryPath));
    return lang ? [{ filePath: entryPath, lang }] : [];
  }

  const found = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (SKIP_DIRS.has(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile()) {
        const lang = classifyTestFile(entry.name);
        if (lang) found.push({ filePath: full, lang });
      }
    }
  }
  walk(entryPath);
  return found.sort((a, b) => a.filePath.localeCompare(b.filePath));
}

function countMatches(text, re) {
  const m = text.match(re);
  return m ? m.length : 0;
}

function auditJs(filePath, content) {
  const f = rel(filePath);
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    if (/\b(it|test|describe)\.(only|skip)\s*\(/.test(line)) {
      errors.push(`${f}:${idx + 1} focused/skipped test leak (.only/.skip)`);
    }
  });

  const hasTests = /\b(it|test)\s*(\.each\([^)]*\))?\s*\(/.test(content);
  const expectCount = countMatches(content, /\b(expect|assert)\s*[(.]/g);
  if (hasTests && expectCount === 0) {
    errors.push(`${f}:1 assertion-less test file — contains test blocks with zero assertions`);
  }

  const weakCount = countMatches(
    content,
    /\.(toBeDefined|toBeTruthy|toBeFalsy)\(\)|\.not\.(toBeNull|toBeUndefined)\(\)/g
  );
  const strongCount = countMatches(
    content,
    /\.(toBe|toEqual|toStrictEqual|toContain|toContainEqual|toMatch|toMatchObject|toThrow|toThrowError|toHaveLength|toBeCloseTo|toBeGreaterThan|toBeGreaterThanOrEqual|toBeLessThan|toBeLessThanOrEqual|toHaveTextContent|toHaveValue|toHaveAttribute|toBeVisible|toBeDisabled|toBeChecked|toHaveStatus|rejects|resolves)\b|assert\.(strictEqual|deepStrictEqual|equal|throws|rejects)/g
  );
  const interactionCount = countMatches(
    content,
    /\.toHaveBeen(Called|CalledTimes|CalledWith|LastCalledWith|NthCalledWith)\b/g
  );
  const mockCount = countMatches(
    content,
    /\b(vi|jest)\.(mock|spyOn|fn)\s*\(/g
  );

  if (weakCount > 0 && strongCount === 0) {
    errors.push(
      `${f}:1 weak-assertion fluff — only weak matchers (toBeDefined/toBeTruthy/not.toBeNull) with zero concrete value/state assertions`
    );
  }
  if (interactionCount > 0 && strongCount === 0) {
    errors.push(
      `${f}:1 interaction-only mock test — asserts call counts (toHaveBeenCalled*) with zero observable output/state assertions`
    );
  }
  if (mockCount >= 3) {
    warnings.push(
      `${f}:1 over-mocking smell — ${mockCount} mock/spy calls; prefer Classical-school real collaborators and boundary-only test doubles`
    );
  }
}

function auditPy(filePath, content) {
  const f = rel(filePath);
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    if (/@pytest\.mark\.skip\b|\bpytest\.skip\s*\(/.test(line)) {
      errors.push(`${f}:${idx + 1} skipped test leak (pytest.mark.skip / pytest.skip)`);
    }
  });

  const hasTests = /^\s*(async\s+)?def\s+test_/m.test(content);
  const assertCount = countMatches(
    content,
    /^\s*assert\b|\bpytest\.raises\s*\(|\bnp\.testing\.assert_|\btorch\.testing\.assert_|\bself\.assert/gm
  );
  if (hasTests && assertCount === 0) {
    errors.push(`${f}:1 assertion-less test file — contains test functions with zero assertions`);
  }

  const weakCount = countMatches(
    content,
    /\bassert\s+[^#\n]*\bis\s+not\s+None\b|\bassert\s+isinstance\s*\(/g
  );
  const strongCount = countMatches(
    content,
    /^\s*assert\s+[^#\n]*(==|!=|<=|>=|<|>|\bin\b|allclose|isclose)|\bpytest\.raises\s*\(|\b(np|torch)\.testing\.assert_/gm
  );
  const interactionCount = countMatches(
    content,
    /\.assert_called(_once|_with|_once_with|_any_call)?\s*\(/g
  );
  const mockCount = countMatches(
    content,
    /@patch\b|\bmock\.patch\b|\bmocker\.patch\b|\bMagicMock\s*\(|\bMock\s*\(/g
  );

  if (weakCount > 0 && strongCount === 0) {
    errors.push(
      `${f}:1 weak-assertion fluff — only 'is not None' / 'isinstance' checks with zero concrete value/invariant assertions`
    );
  }
  if (interactionCount > 0 && strongCount === 0) {
    errors.push(
      `${f}:1 interaction-only mock test — asserts mock calls (assert_called*) with zero observable output/state assertions`
    );
  }
  if (mockCount >= 3) {
    warnings.push(
      `${f}:1 over-mocking smell — ${mockCount} patch/Mock calls; prefer real collaborators and boundary-only test doubles`
    );
  }
}

function auditGo(filePath, content) {
  const f = rel(filePath);
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    if (/\bt\.Skip(f|Now)?\s*\(/.test(line)) {
      errors.push(`${f}:${idx + 1} skipped test leak (t.Skip*)`);
    }
  });

  const hasTests = /\bfunc\s+Test[A-Z0-9_]+\s*\(/.test(content);
  const assertCount = countMatches(
    content,
    /\bt\.(Error|Errorf|Fatal|Fatalf|Fail|FailNow)\s*\(|\b(require|assert)\.[A-Z]\w*\s*\(|\bcmp\.Diff\s*\(/g
  );
  if (hasTests && assertCount === 0) {
    errors.push(`${f}:1 assertion-less test file — contains Test* functions with zero failure assertions`);
  }

  const mockCount = countMatches(
    content,
    /\bgomock\.NewController\b|\.EXPECT\(\)|\.On\s*\(\s*"/g
  );
  if (mockCount >= 3) {
    warnings.push(
      `${f}:1 over-mocking smell — ${mockCount} mock expectation calls; prefer real collaborators and boundary interfaces`
    );
  }
}

if (!fs.existsSync(targetRoot)) {
  console.error(`ERROR: Target path not found: ${targetRoot}`);
  process.exit(1);
}

const testFiles = walkTestFiles(targetRoot);
for (const { filePath, lang } of testFiles) {
  const content = fs.readFileSync(filePath, "utf8");
  if (lang === "js") auditJs(filePath, content);
  else if (lang === "py") auditPy(filePath, content);
  else if (lang === "go") auditGo(filePath, content);
}

for (const w of warnings) console.warn(`WARN  ${w}`);
for (const e of errors) console.error(`ERROR ${e}`);

console.log(
  `\nAudited ${testFiles.length} test file(s): ${errors.length} error(s), ${warnings.length} warning(s).`
);

if (errors.length > 0 || (strict && warnings.length > 0)) {
  process.exit(1);
}
