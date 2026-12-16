#!/usr/bin/env node
/**
 * postToolUse self-verification hook for GitHub Copilot (CLI, App, and Cloud Agent).
 *
 * After an edit or create tool call touches source or test code under src/ or db/,
 * runs targeted ESLint and Vitest checks and returns their results as
 * `additionalContext` so the agent can fix failures on the same turn.
 *
 * Contract verified against:
 * https://docs.github.com/en/copilot/reference/hooks-reference
 */

import { appendFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { basename, dirname, extname, isAbsolute, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const VERIFIABLE_EXTENSIONS = new Set([".ts", ".js", ".mjs", ".astro"]);
const MAX_CONTEXT_CHARS = 7500;

function parseToolArgs(rawArgs) {
  if (rawArgs && typeof rawArgs === "object") {
    return rawArgs;
  }
  if (typeof rawArgs === "string") {
    try {
      const parsed = JSON.parse(rawArgs);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }
  return {};
}

export function extractEditedPath(payload) {
  const args = parseToolArgs(payload?.toolArgs ?? payload?.tool_input);
  for (const key of ["path", "filePath", "file_path"]) {
    if (typeof args[key] === "string" && args[key].trim()) {
      return args[key].trim();
    }
  }
  return null;
}

export function resolveChecksForFile(filePath, cwd) {
  const absPath = isAbsolute(filePath) ? filePath : resolve(cwd, filePath);
  const relPath = relative(cwd, absPath).replace(/\\/g, "/");

  if (relPath.startsWith("..") || !VERIFIABLE_EXTENSIONS.has(extname(relPath).toLowerCase())) {
    return { relPath, runLint: false, testTargets: [] };
  }

  const inAppCode = relPath.startsWith("src/") || relPath.startsWith("db/");
  if (!inAppCode) {
    return { relPath, runLint: false, testTargets: [] };
  }

  const testTargets = [];
  if (relPath.endsWith(".test.ts")) {
    testTargets.push(relPath);
  } else if (relPath.endsWith(".ts")) {
    const relDir = dirname(relPath);
    const absDir = join(cwd, relDir);
    const stem = basename(relPath, ".ts");
    if (existsSync(absDir)) {
      for (const entry of readdirSync(absDir)) {
        if (entry === `${stem}.test.ts` || (entry.startsWith(`${stem}-`) && entry.endsWith(".test.ts"))) {
          testTargets.push(`${relDir}/${entry}`);
        }
      }
    }
    if (testTargets.length === 0 && (relPath.startsWith("src/lib/") || relPath.startsWith("db/"))) {
      testTargets.push(relDir);
    }
  }

  return { relPath, runLint: true, testTargets };
}

function runNodeBin(binRelativePath, args, cwd) {
  const binPath = resolve(cwd, binRelativePath);
  if (!existsSync(binPath)) {
    return { ok: false, output: `Missing ${binRelativePath}; install dependencies in this worktree.` };
  }

  const result = spawnSync(process.execPath, [binPath, ...args], {
    cwd,
    encoding: "utf8",
    timeout: 45_000,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: "1", NO_COLOR: "1" },
  });

  const combined = `${result.stdout ?? ""}\n${result.stderr ?? ""}\n${result.error?.message ?? ""}`.trim();
  return {
    ok: result.status === 0,
    output: combined || (result.status === 0 ? "" : `Process exited with status ${result.status}.`),
  };
}

export function buildVerificationContext(relPath, checks) {
  const failed = checks.some((item) => !item.ok);
  const sections = checks.map((item) => `### ${item.label}: ${item.ok ? "PASS" : "FAIL"}${item.output && !item.ok ? `\n${item.output}` : ""}`);
  const header = `Self-verification hook (postToolUse) after modifying ${relPath}.${failed ? " Fix the failed checks before completing your turn." : ""}\n\n`;
  const full = `${header}${sections.join("\n\n")}`;
  return full.length > MAX_CONTEXT_CHARS
    ? `${full.slice(0, MAX_CONTEXT_CHARS)}\n\n...(truncated to fit hook additionalContext budget)`
    : full;
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function main() {
  const raw = (await readStdin()).trim();
  if (!raw) {
    process.stdout.write("{}\n");
    return;
  }

  const payload = JSON.parse(raw);
  const cwd = typeof payload?.cwd === "string" && payload.cwd ? payload.cwd : process.cwd();
  const editedPath = extractEditedPath(payload);
  if (!editedPath) {
    process.stdout.write("{}\n");
    return;
  }

  const { relPath, runLint, testTargets } = resolveChecksForFile(editedPath, cwd);
  if (!runLint && testTargets.length === 0) {
    process.stdout.write("{}\n");
    return;
  }

  const checks = [];

  if (runLint) {
    const lint = runNodeBin("node_modules/eslint/bin/eslint.js", [relPath], cwd);
    checks.push({ label: `ESLint (${relPath})`, ...lint });
  }

  if (testTargets.length > 0) {
    const vitest = runNodeBin("node_modules/vitest/vitest.mjs", ["run", ...testTargets, "--reporter=dot"], cwd);
    checks.push({ label: `Vitest (${testTargets.join(", ")})`, ...vitest });
  }

  const logDir = resolve(cwd, ".workshop");
  mkdirSync(logDir, { recursive: true });
  appendFileSync(join(logDir, "verify-on-edit.jsonl"), `${JSON.stringify({
    timestamp: new Date().toISOString(),
    sessionId: payload.sessionId ?? payload.session_id ?? null,
    toolName: payload.toolName ?? payload.tool_name ?? null,
    path: relPath,
    checks: checks.map(({ label, ok }) => ({ label, status: ok ? "PASS" : "FAIL" })),
  })}\n`);
  process.stdout.write(`${JSON.stringify({ additionalContext: buildVerificationContext(relPath, checks) })}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    const message = error instanceof Error ? error.message : String(error);
    process.stdout.write(`${JSON.stringify({ additionalContext: `Self-verification hook (postToolUse) could not complete: ${message}. Do not assume checks passed; run them independently.` })}\n`);
  });
}
