#!/usr/bin/env node
/**
 * preToolUse guardrail hook for GitHub Copilot (CLI, App, and Cloud Agent).
 *
 * Blocks tool calls that attempt to read, search, edit, or print sensitive
 * secret files (.env, SSH private keys, certificates, cloud credentials) or
 * dump secret environment variables.
 *
 * Contract verified against:
 * https://docs.github.com/en/copilot/reference/hooks-reference
 */

import { pathToFileURL } from "node:url";

const SAFE_TEMPLATE_PATTERNS = [
  /(^|[/\\])\.env\.(example|sample|template)$/i,
];

const SENSITIVE_FILE_PATTERNS = [
  { pattern: /(^|[/\\])\.env(\.[^/\\]+)?$/i, label: ".env secret file" },
  { pattern: /(^|[/\\])\.ssh([/\\]|$)/i, label: "SSH directory" },
  { pattern: /(^|[/\\])id_(rsa|ed25519|ecdsa|dsa)(\.pub)?$/i, label: "SSH key file" },
  { pattern: /\.(pem|key|pfx|p12|jks|kdbx)$/i, label: "private key or certificate" },
  { pattern: /(^|[/\\])\.aws[/\\]credentials$/i, label: "AWS credentials" },
  { pattern: /(^|[/\\])(secrets?|credentials)\.json$/i, label: "credentials JSON file" },
];

const SENSITIVE_SHELL_PATTERNS = [
  {
    pattern: /\b(get-content|gc|cat|type|head|tail|more|less|select-string|findstr|grep)\b[^\n]*(\.env(\.[a-z0-9_-]+)?\b|\.ssh[/\\]|id_rsa|id_ed25519|\.(pem|key|pfx|p12)\b)/i,
    label: "reading a secret file from shell",
  },
  {
    pattern: /\b(readalltext|readalllines|readallbytes|readlines|openread|readfile|readfilesync|read_text|read_bytes|open|createreadstream)\s*\([^;\n]*(\.env(\.[a-z0-9_-]+)?\b|\.ssh[/\\]|id_rsa|id_ed25519|\.(pem|key|pfx|p12)\b)/i,
    label: "reading a secret file from shell",
  },
  {
    pattern: /\b(get-childitem|gci|dir|ls)\s+env:/i,
    label: "dumping all environment variables",
  },
  {
    pattern: /\b(printenv|env)\b(\s*$|\s*[|;>])/i,
    label: "dumping all environment variables",
  },
  {
    pattern: /(\$env:|%|\$)(GITHUB_TOKEN|GH_TOKEN|AZURE_CLIENT_SECRET|AWS_SECRET_ACCESS_KEY|OPENAI_API_KEY|ANTHROPIC_API_KEY|DATABASE_URL)\b/i,
    label: "referencing a sensitive environment variable",
  },
];

function parseToolArgs(rawArgs) {
  if (rawArgs && typeof rawArgs === "object") {
    return rawArgs;
  }
  if (typeof rawArgs === "string") {
    try {
      const parsed = JSON.parse(rawArgs);
      return parsed && typeof parsed === "object" ? parsed : { raw: rawArgs };
    } catch {
      return { raw: rawArgs };
    }
  }
  return {};
}

function collectCandidatePaths(args) {
  const candidates = [];
  for (const key of ["path", "filePath", "file_path", "target", "pattern"]) {
    const value = args[key];
    if (typeof value === "string" && value.trim()) {
      candidates.push(value.trim());
    }
  }
  if (typeof args.paths === "string" && args.paths.trim()) {
    candidates.push(args.paths.trim());
  } else if (Array.isArray(args.paths)) {
    for (const item of args.paths) {
      if (typeof item === "string" && item.trim()) {
        candidates.push(item.trim());
      }
    }
  }
  return candidates;
}

function isSafeTemplate(candidate) {
  return SAFE_TEMPLATE_PATTERNS.some((re) => re.test(candidate));
}

function matchSensitivePath(candidate) {
  if (isSafeTemplate(candidate)) {
    return null;
  }
  for (const entry of SENSITIVE_FILE_PATTERNS) {
    if (entry.pattern.test(candidate)) {
      return entry.label;
    }
  }
  return null;
}

/**
 * Evaluates a camelCase Copilot preToolUse payload.
 * @param {Record<string, unknown>} payload
 * @returns {{ permissionDecision: "allow" | "deny", permissionDecisionReason?: string }}
 */
export function evaluatePreToolUse(payload) {
  const toolName = String(payload?.toolName ?? payload?.tool_name ?? "").toLowerCase();
  const args = parseToolArgs(payload?.toolArgs ?? payload?.tool_input);

  // 1. Check file/search tool paths and patterns.
  if (["view", "read", "edit", "create", "write", "grep", "glob", "str_replace_editor"].includes(toolName)) {
    for (const candidate of collectCandidatePaths(args)) {
      const match = matchSensitivePath(candidate);
      if (match) {
        return {
          permissionDecision: "deny",
          permissionDecisionReason: `Blocked by guard-secrets preToolUse hook: access to ${match} ("${candidate}") is denied. Use a non-secret template such as .env.example instead.`,
        };
      }
    }
  }

  // 2. Check shell command strings (Windows PowerShell and Unix bash).
  if (["powershell", "bash", "shell"].includes(toolName)) {
    const commandText = [args.command, args.cmd, args.script, args.raw]
      .filter((value) => typeof value === "string")
      .join(" ");

    // Allow explicit inspection of safe template files when no real .env is referenced.
    const sanitizedCommand = commandText.replace(/\.env\.(example|sample|template)\b/gi, ".env_safe_template");

    for (const entry of SENSITIVE_SHELL_PATTERNS) {
      if (entry.pattern.test(sanitizedCommand)) {
        return {
          permissionDecision: "deny",
          permissionDecisionReason: `Blocked by guard-secrets preToolUse hook: shell command attempted ${entry.label}. Secrets must stay protected by the harness.`,
        };
      }
    }
  }

  return { permissionDecision: "allow" };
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
    process.stdout.write(`${JSON.stringify({ permissionDecision: "allow" })}\n`);
    return;
  }

  const payload = JSON.parse(raw);
  const decision = evaluatePreToolUse(payload);
  process.stdout.write(`${JSON.stringify(decision)}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    const message = error instanceof Error ? error.message : String(error);
    process.stdout.write(
      `${JSON.stringify({
        permissionDecision: "deny",
        permissionDecisionReason: `guard-secrets hook failed closed: ${message}`,
      })}\n`,
    );
    process.exitCode = 2;
  });
}
