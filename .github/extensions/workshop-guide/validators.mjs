import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

function check(label, passed, detail) {
  return { label, passed, detail, advisory: false };
}

export function resolveNodeBinary(execPath = process.execPath) {
  const base = path.win32.basename(path.basename(execPath || ""));
  return /^node(\.exe)?$/i.test(base) ? execPath : "node";
}

function validateOnboarding(cwd) {
  let version;
  try {
    version = execFileSync(resolveNodeBinary(), ["--version"], {
      cwd, encoding: "utf8", timeout: 5000,
    }).trim();
  } catch {
    version = "";
  }
  const match = version.match(/^v(\d+)\.(\d+)/);
  const supported = Boolean(match && (Number(match[1]) > 22 ||
    (Number(match[1]) === 22 && Number(match[2]) >= 13)));
  const dependencies = existsSync(path.join(cwd, "node_modules"));
  const database = existsSync(path.join(cwd, "tailspin.db"));
  const hook = existsSync(path.join(cwd, ".github", "hooks", "guard-secrets.json"));
  return [
    check("Node.js >= 22.13", supported, version || "Node.js was not found or could not run."),
    check("Dependency directory exists", dependencies, dependencies ? "node_modules found; this does not verify its contents." : "Run npm ci in this workspace."),
    check("Local database file exists", database, database ? "tailspin.db found; this does not verify the app or seed data." : "Run npm run dev or npm run db:setup in this workspace."),
    check("Hook scaffold exists", hook, hook ? "Hook manifest found; this does not prove it ran." : "Open the workshop repository in this session."),
  ];
}

function runGuardHook(cwd, file) {
  const script = path.join(cwd, ".github", "hooks", "scripts", "guard-secrets.mjs");
  if (!existsSync(script)) return null;
  try {
    const stdout = execFileSync(resolveNodeBinary(), [script], {
      cwd, input: JSON.stringify({ toolName: "view", toolArgs: { path: file } }),
      encoding: "utf8", timeout: 5000,
    });
    const result = JSON.parse(stdout);
    return result.permissionDecision;
  } catch {
    return null;
  }
}

function validateLab02(cwd) {
  const envExists = existsSync(path.join(cwd, ".env"));
  let envIgnored = false;
  if (envExists) {
    try {
      execFileSync("git", ["check-ignore", "-q", "--", ".env"], { cwd, timeout: 3000 });
      envIgnored = true;
    } catch {
      envIgnored = false;
    }
  }
  let enabled;
  try {
    const manifest = JSON.parse(readFileSync(path.join(cwd, ".github", "hooks", "guard-secrets.json"), "utf8"));
    enabled = manifest.version === 1 && manifest.disableAllHooks !== true &&
      Array.isArray(manifest.hooks?.preToolUse) &&
      manifest.hooks.preToolUse.some((hook) => typeof hook.command === "string" && hook.command.includes("guard-secrets.mjs"));
  } catch {
    enabled = false;
  }
  const envDecision = runGuardHook(cwd, ".env");
  const exampleDecision = runGuardHook(cwd, ".env.example");
  return [
    check("Dummy fixture exists and is ignored in this workspace", envExists && envIgnored,
      envExists && envIgnored ? "An ignored .env exists; its contents were not read. Confirm it is the workshop dummy." : "Seed the dummy in this worktree and confirm git check-ignore -v .env. Do not overwrite an existing file."),
    check("Example hook is configured", enabled,
      enabled ? "Manifest registers the example preToolUse script; this does not prove the app invoked it." : "Check the example hook manifest and its preToolUse command."),
    check("Direct hook script check denies .env", envDecision === "deny",
      envDecision === "deny" ? "The script returned deny; inspect the session separately to confirm the app invoked it." : "The script did not return a valid denial. Check Node and the hook script."),
    check("Allows reading .env.example", exampleDecision === "allow",
      exampleDecision === "allow" ? "The script returned allow for the template." : "The script did not return an explicit allow."),
  ];
}

export function runLabValidation(labId, cwd) {
  const checks = labId === "onboarding" ? validateOnboarding(cwd)
    : labId === "lab-02" ? validateLab02(cwd)
      : [check("Unknown lab", false, `No validator registered for ${labId}`)];
  return {
    labId,
    passed: checks.every((item) => item.passed),
    ranAt: new Date().toISOString(),
    checks,
  };
}
