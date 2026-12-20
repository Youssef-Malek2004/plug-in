#!/usr/bin/env node
/**
 * Deterministic documentation linter for the plug-in knowledge layer.
 * Zero external dependencies. Checks frontmatter, relative links, orphans,
 * wikilinks, stale_after dates, and git drift on applies_to paths.
 *
 * Usage:
 *   node skills/doc-garden/scripts/lint-docs.mjs [--docs-dir docs] [--strict]
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const docsDirFlagIdx = args.indexOf("--docs-dir");
const docsDirRel =
  docsDirFlagIdx !== -1 && args[docsDirFlagIdx + 1]
    ? args[docsDirFlagIdx + 1]
    : "docs";

const repoRoot = process.cwd();
const docsRoot = path.resolve(repoRoot, docsDirRel);
const indexPath = path.join(docsRoot, "INDEX.md");

const VALID_TYPES = new Set(["writeup", "decision", "solution"]);
const VALID_STATUSES = new Set(["active", "draft", "superseded", "archived"]);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const today = new Date().toISOString().slice(0, 10);

const errors = [];
const warnings = [];

function rel(filePath) {
  return path.relative(repoRoot, filePath).split(path.sep).join("/");
}

function walkMarkdown(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(full));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      results.push(full);
    }
  }
  return results.sort();
}

/**
 * Minimal YAML frontmatter parser supporting scalar strings, dates,
 * empty inline arrays ([]), and block lists (- item).
 */
function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return { data: null, body: content, bodyStartLine: 1 };

  const raw = match[1];
  const body = content.slice(match[0].length);
  const bodyStartLine = match[0].split(/\r?\n/).length;
  const data = {};

  let currentKey = null;
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    if (/^\s+-\s+/.test(line) && currentKey) {
      const val = stripCommentAndQuotes(line.replace(/^\s+-\s+/, ""));
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      if (val !== "") data[currentKey].push(val);
      continue;
    }

    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;

    const [, key, rawVal] = kv;
    currentKey = key;
    const cleaned = stripCommentAndQuotes(rawVal);

    if (cleaned === "" || cleaned === "[]") {
      data[key] = cleaned === "[]" ? [] : "";
    } else if (cleaned.startsWith("[") && cleaned.endsWith("]")) {
      const inner = cleaned.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((item) => stripCommentAndQuotes(item))
        : [];
    } else {
      data[key] = cleaned;
    }
  }

  return { data, body, bodyStartLine };
}

function stripCommentAndQuotes(raw) {
  let s = raw.trim();
  if ((s.startsWith('"') && s.includes('"', 1)) || (s.startsWith("'") && s.includes("'", 1))) {
    const quote = s[0];
    const end = s.indexOf(quote, 1);
    return s.slice(1, end);
  }
  const hashIdx = s.indexOf(" #");
  if (hashIdx !== -1) s = s.slice(0, hashIdx).trim();
  return s;
}

function stripCodeFencesAndInlineCode(text) {
  const lines = text.split(/\r?\n/);
  let inFence = false;
  return lines.map((line) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return "";
    }
    if (inFence) return "";
    return line.replace(/`[^`]*`/g, "");
  });
}

function extractRelativeLinks(content, startLine = 1) {
  const lines = stripCodeFencesAndInlineCode(content);
  const links = [];
  const wikilinks = [];

  lines.forEach((line, idx) => {
    const lineNo = startLine + idx;

    // Standard markdown links: [label](target) — skip images ![alt](src)
    const linkRe = /(?<!!)\[[^\]]*\]\(([^)]+)\)/g;
    let m;
    while ((m = linkRe.exec(line)) !== null) {
      const rawTarget = m[1].trim().split(/\s+/)[0];
      if (
        !rawTarget ||
        rawTarget.startsWith("#") ||
        /^(https?:|mailto:|file:|data:)/i.test(rawTarget)
      ) {
        continue;
      }
      const [filePart] = rawTarget.split("#");
      if (filePart) links.push({ target: filePart, lineNo });
    }

    // Bare wikilinks: [[something]]
    const wikiRe = /\[\[([^\]]+)\]\]/g;
    while ((m = wikiRe.exec(line)) !== null) {
      wikilinks.push({ target: m[1], lineNo });
    }
  });

  return { links, wikilinks };
}

function getLatestGitDate(targetPath) {
  try {
    const out = execFileSync(
      "git",
      ["log", "-1", "--format=%cs", "--", targetPath],
      { cwd: repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    return DATE_RE.test(out) ? out : null;
  } catch {
    return null;
  }
}

if (!fs.existsSync(docsRoot)) {
  console.error(`ERROR: Docs directory not found: ${rel(docsRoot)}`);
  process.exit(1);
}

const allFiles = walkMarkdown(docsRoot);
const indexLinks = new Set();

// 1. Parse INDEX.md links so we can detect orphan docs
if (fs.existsSync(indexPath)) {
  const indexContent = fs.readFileSync(indexPath, "utf8");
  const { links, wikilinks } = extractRelativeLinks(indexContent, 1);
  for (const { target, lineNo } of links) {
    const resolved = path.resolve(path.dirname(indexPath), target);
    if (!fs.existsSync(resolved)) {
      errors.push(`${rel(indexPath)}:${lineNo} broken link -> ${target}`);
    } else {
      indexLinks.add(path.normalize(resolved));
    }
  }
  for (const { target, lineNo } of wikilinks) {
    warnings.push(
      `${rel(indexPath)}:${lineNo} non-portable wikilink [[${target}]] — use relative Markdown link`
    );
  }
} else {
  errors.push(`${rel(indexPath)} missing — create an index mapping all active docs`);
}

// 2. Validate every doc under docs/ (excluding docs/INDEX.md)
for (const filePath of allFiles) {
  if (path.normalize(filePath) === path.normalize(indexPath)) continue;

  const fileRel = rel(filePath);
  const content = fs.readFileSync(filePath, "utf8");
  const { data, body, bodyStartLine } = parseFrontmatter(content);

  if (!data) {
    errors.push(`${fileRel}:1 missing YAML frontmatter`);
  } else {
    for (const req of ["title", "type", "status", "created", "last_verified"]) {
      if (!data[req] || typeof data[req] !== "string") {
        errors.push(`${fileRel}:1 missing required frontmatter field '${req}'`);
      }
    }

    if (data.type && !VALID_TYPES.has(data.type)) {
      errors.push(
        `${fileRel}:1 invalid type '${data.type}' (expected: ${[...VALID_TYPES].join(", ")})`
      );
    }

    if (data.status && !VALID_STATUSES.has(data.status)) {
      errors.push(
        `${fileRel}:1 invalid status '${data.status}' (expected: ${[...VALID_STATUSES].join(", ")})`
      );
    }

    for (const dateField of ["created", "last_verified", "stale_after"]) {
      if (data[dateField] && !DATE_RE.test(data[dateField])) {
        errors.push(
          `${fileRel}:1 invalid date format for '${dateField}': '${data[dateField]}' (expected YYYY-MM-DD)`
        );
      }
    }

    if (data.status === "active" && data.type === "writeup" && !data.stale_after) {
      warnings.push(`${fileRel}:1 active writeup missing recommended 'stale_after' date`);
    }

    if (
      data.status === "active" &&
      data.stale_after &&
      DATE_RE.test(data.stale_after) &&
      today > data.stale_after
    ) {
      warnings.push(
        `${fileRel}:1 stale — stale_after (${data.stale_after}) has passed (today: ${today})`
      );
    }

    // Validate relative paths in related and supersedes
    for (const refField of ["related", "supersedes"]) {
      const refs = Array.isArray(data[refField]) ? data[refField] : [];
      for (const target of refs) {
        const resolved = path.resolve(path.dirname(filePath), target);
        if (!fs.existsSync(resolved)) {
          errors.push(`${fileRel}:1 broken frontmatter '${refField}' path -> ${target}`);
        }
      }
    }

    // Check applies_to drift against git history
    if (
      data.status === "active" &&
      data.last_verified &&
      DATE_RE.test(data.last_verified) &&
      Array.isArray(data.applies_to)
    ) {
      for (const pattern of data.applies_to) {
        const cleanPath = pattern.replace(/\/\*\*.*$/, "").replace(/\*.*$/, "");
        if (!cleanPath) continue;
        const absTarget = path.resolve(repoRoot, cleanPath);
        if (!fs.existsSync(absTarget)) {
          warnings.push(`${fileRel}:1 applies_to path does not exist -> ${pattern}`);
          continue;
        }
        const latestCommitDate = getLatestGitDate(cleanPath);
        if (latestCommitDate && latestCommitDate > data.last_verified) {
          warnings.push(
            `${fileRel}:1 potential drift — '${pattern}' changed on ${latestCommitDate}, doc last_verified on ${data.last_verified}`
          );
        }
      }
    }

    // Orphan check: active docs must be linked from docs/INDEX.md
    if (data.status === "active" && !indexLinks.has(path.normalize(filePath))) {
      errors.push(`${fileRel}:1 orphan active doc — not linked from ${rel(indexPath)}`);
    }
  }

  // Body link and wikilink checks
  const { links, wikilinks } = extractRelativeLinks(body, bodyStartLine);
  for (const { target, lineNo } of links) {
    const resolved = path.resolve(path.dirname(filePath), target);
    if (!fs.existsSync(resolved)) {
      errors.push(`${fileRel}:${lineNo} broken link -> ${target}`);
    }
  }
  for (const { target, lineNo } of wikilinks) {
    warnings.push(
      `${fileRel}:${lineNo} non-portable wikilink [[${target}]] — use relative Markdown link`
    );
  }
}

for (const w of warnings) console.warn(`WARN  ${w}`);
for (const e of errors) console.error(`ERROR ${e}`);

const docCount = Math.max(0, allFiles.length - (fs.existsSync(indexPath) ? 1 : 0));
console.log(
  `\nChecked ${docCount} doc(s) + INDEX.md: ${errors.length} error(s), ${warnings.length} warning(s).`
);

if (errors.length > 0 || (strict && warnings.length > 0)) {
  process.exit(1);
}
