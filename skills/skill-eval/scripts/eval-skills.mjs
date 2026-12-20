#!/usr/bin/env node
/**
 * Deterministic evaluator for Agent Skills (skills/<name>/SKILL.md).
 * Zero external dependencies. Validates frontmatter, fluff/line budgets,
 * relative references, and evals/evals.json schemas.
 *
 * Usage:
 *   node skills/skill-eval/scripts/eval-skills.mjs [--skills-dir skills] [--strict]
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const dirFlagIdx = args.indexOf("--skills-dir");
const skillsDirRel =
  dirFlagIdx !== -1 && args[dirFlagIdx + 1] ? args[dirFlagIdx + 1] : "skills";

const repoRoot = process.cwd();
const skillsRoot = path.resolve(repoRoot, skillsDirRel);

const WARN_LINES = 140;
const MAX_LINES = 220;
const MAX_DESC_CHARS = 350;

const errors = [];
const warnings = [];

function rel(p) {
  return path.relative(repoRoot, p).split(path.sep).join("/");
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return { data: null, body: content, bodyStartLine: 1 };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    let val = kv[2].trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    data[kv[1]] = val;
  }
  return {
    data,
    body: content.slice(match[0].length),
    bodyStartLine: match[0].split(/\r?\n/).length,
  };
}

function checkRelativeLinks(body, startLine, filePath) {
  const lines = body.split(/\r?\n/);
  let inFence = false;
  lines.forEach((rawLine, idx) => {
    if (/^\s*```/.test(rawLine)) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    const line = rawLine.replace(/`[^`]*`/g, "");
    const re = /(?<!!)\[[^\]]*\]\(([^)]+)\)/g;
    let m;
    while ((m = re.exec(line)) !== null) {
      const target = m[1].trim().split(/\s+/)[0];
      if (!target || target.startsWith("#") || /^(https?:|mailto:|file:)/i.test(target)) {
        continue;
      }
      const [filePart] = target.split("#");
      if (!filePart) continue;
      const resolved = path.resolve(path.dirname(filePath), filePart);
      if (!fs.existsSync(resolved)) {
        errors.push(`${rel(filePath)}:${startLine + idx} broken link -> ${target}`);
      }
    }
  });
}

if (!fs.existsSync(skillsRoot)) {
  console.error(`ERROR: Skills directory not found: ${rel(skillsRoot)}`);
  process.exit(1);
}

const skillDirs = fs
  .readdirSync(skillsRoot, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

let evalSuitesFound = 0;

for (const folderName of skillDirs) {
  const skillDir = path.join(skillsRoot, folderName);
  const skillFile = path.join(skillDir, "SKILL.md");

  if (!fs.existsSync(skillFile)) {
    errors.push(`${rel(skillDir)} missing SKILL.md`);
    continue;
  }

  const content = fs.readFileSync(skillFile, "utf8");
  const lineCount = content.split(/\r?\n/).length;
  const { data, body, bodyStartLine } = parseFrontmatter(content);

  if (!data) {
    errors.push(`${rel(skillFile)}:1 missing YAML frontmatter`);
  } else {
    if (!data.name) {
      errors.push(`${rel(skillFile)}:1 missing required frontmatter 'name'`);
    } else if (data.name !== folderName) {
      errors.push(
        `${rel(skillFile)}:1 frontmatter name '${data.name}' must match folder '${folderName}'`
      );
    }

    if (!data.description) {
      errors.push(`${rel(skillFile)}:1 missing required frontmatter 'description'`);
    } else {
      if (data.description.length > MAX_DESC_CHARS) {
        warnings.push(
          `${rel(skillFile)}:1 description is ${data.description.length} chars (budget <= ${MAX_DESC_CHARS}) — trim fluff`
        );
      }
      if (!/^Use when/i.test(data.description)) {
        warnings.push(
          `${rel(skillFile)}:1 description should start with trigger condition ("Use when...")`
        );
      }
    }
  }

  if (lineCount > MAX_LINES) {
    errors.push(
      `${rel(skillFile)} is ${lineCount} lines (hard max ${MAX_LINES}) — move detail to references/ and trim fluff`
    );
  } else if (lineCount > WARN_LINES) {
    warnings.push(
      `${rel(skillFile)} is ${lineCount} lines (soft budget ${WARN_LINES}) — consider compressing`
    );
  }

  checkRelativeLinks(body, bodyStartLine, skillFile);

  const evalsPath = path.join(skillDir, "evals", "evals.json");
  if (!fs.existsSync(evalsPath)) {
    warnings.push(
      `${rel(skillDir)} missing evals/evals.json — every skill must carry eval cases`
    );
  } else {
    evalSuitesFound += 1;
    try {
      const parsed = JSON.parse(fs.readFileSync(evalsPath, "utf8"));
      if (!Array.isArray(parsed.cases) || parsed.cases.length === 0) {
        errors.push(`${rel(evalsPath)} must contain a non-empty 'cases' array`);
      } else {
        const VALID_CHECK_TYPES = new Set([
          "file_exists",
          "regex_match",
          "regex_forbid",
          "command_exit_zero",
        ]);
        for (const c of parsed.cases) {
          for (const field of ["id", "prompt", "deterministic_checks", "rubric"]) {
            if (!c[field]) {
              errors.push(`${rel(evalsPath)} case '${c.id || "?"}' missing '${field}'`);
            }
          }
          if (Array.isArray(c.deterministic_checks)) {
            for (const chk of c.deterministic_checks) {
              if (!chk || typeof chk !== "object" || !chk.id || !VALID_CHECK_TYPES.has(chk.type)) {
                errors.push(
                  `${rel(evalsPath)} case '${c.id}' deterministic check must be an object with 'id' and valid 'type' (${[...VALID_CHECK_TYPES].join("|")})`
                );
                continue;
              }
              if (chk.type === "file_exists" && !chk.path && !Array.isArray(chk.paths)) {
                errors.push(`${rel(evalsPath)} check '${chk.id}' missing 'path' or 'paths'`);
              }
              if ((chk.type === "regex_match" || chk.type === "regex_forbid") && !chk.pattern) {
                errors.push(`${rel(evalsPath)} check '${chk.id}' missing 'pattern'`);
              }
              if (chk.type === "command_exit_zero" && !chk.command) {
                errors.push(`${rel(evalsPath)} check '${chk.id}' missing 'command'`);
              }
            }
          }
        }
      }
    } catch (err) {
      errors.push(`${rel(evalsPath)} invalid JSON: ${err.message}`);
    }
  }
}

// Verify cross-harness plugin manifests stay on the same SemVer version
const claudeManifest = path.resolve(repoRoot, ".claude-plugin", "plugin.json");
const cursorManifest = path.resolve(repoRoot, ".cursor-plugin", "marketplace.json");
if (fs.existsSync(claudeManifest) && fs.existsSync(cursorManifest)) {
  try {
    const cv = JSON.parse(fs.readFileSync(claudeManifest, "utf8")).version;
    const mv = JSON.parse(fs.readFileSync(cursorManifest, "utf8")).version;
    const SEMVER_RE = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/;
    if (!SEMVER_RE.test(cv || "")) {
      errors.push(`.claude-plugin/plugin.json invalid SemVer version '${cv}'`);
    }
    if (!SEMVER_RE.test(mv || "")) {
      errors.push(`.cursor-plugin/marketplace.json invalid SemVer version '${mv}'`);
    }
    if (cv && mv && cv !== mv) {
      errors.push(
        `Manifest version drift: .claude-plugin/plugin.json (${cv}) !== .cursor-plugin/marketplace.json (${mv})`
      );
    }
  } catch (err) {
    errors.push(`Failed to parse plugin manifests: ${err.message}`);
  }
}

for (const w of warnings) console.warn(`WARN  ${w}`);
for (const e of errors) console.error(`ERROR ${e}`);

console.log(
  `\nEvaluated ${skillDirs.length} skill(s) (${evalSuitesFound} with evals/evals.json): ${errors.length} error(s), ${warnings.length} warning(s).`
);

if (errors.length > 0 || (strict && warnings.length > 0)) {
  process.exit(1);
}
