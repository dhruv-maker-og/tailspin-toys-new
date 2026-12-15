import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

function check(label, passed, detail, advisory = false) {
  return { label, passed, detail, advisory };
}

function safeRead(filePath) {
  try {
    return readFileSync(filePath, "utf8");
  } catch {
    return null;
  }
}

function parseNodeVersion() {
  const match = process.version.match(/^v(\d+)\.(\d+)/);
  if (!match) return { major: 0, minor: 0 };
  return { major: Number(match[1]), minor: Number(match[2]) };
}

export function resolveNodeBinary(execPath = process.execPath) {
  const base = path.basename(execPath || "");
  return /^node(\.exe)?$/i.test(base) ? execPath : "node";
}

function runGuardHook(cwd, payload) {
  const scriptPath = path.join(cwd, ".github", "hooks", "scripts", "guard-secrets.mjs");
  try {
    const stdout = execFileSync(resolveNodeBinary(), [scriptPath], {
      cwd,
      input: JSON.stringify(payload),
      encoding: "utf8",
      timeout: 5000,
    }).trim();
    return { exitCode: 0, json: stdout ? JSON.parse(stdout) : {} };
  } catch (err) {
    const stdout = typeof err?.stdout === "string" ? err.stdout.trim() : "";
    let json = {};
    try {
      json = stdout ? JSON.parse(stdout) : {};
    } catch {
      // Keep default empty object on malformed hook output
    }
    return { exitCode: typeof err?.status === "number" ? err.status : 1, json };
  }
}

function validateOnboarding(cwd) {
  const checks = [];
  const { major, minor } = parseNodeVersion();
  const nodeOk = major > 22 || (major === 22 && minor >= 13);
  checks.push(
    check(
      "Node.js >= 22.13 (built-in SQLite)",
      nodeOk,
      `Detected ${process.version}`,
    ),
  );

  const hasNodeModules = existsSync(path.join(cwd, "node_modules"));
  checks.push(
    check(
      "Dependencies installed (node_modules)",
      hasNodeModules,
      hasNodeModules ? "node_modules found" : "Run `npm ci` in PowerShell",
    ),
  );

  const hasDb = existsSync(path.join(cwd, "tailspin.db"));
  checks.push(
    check(
      "Local SQLite database seeded (tailspin.db)",
      hasDb,
      hasDb ? "tailspin.db found" : "Run `npm run db:setup` in PowerShell",
    ),
  );

  const hasHook = existsSync(path.join(cwd, ".github", "hooks", "guard-secrets.json"));
  checks.push(
    check(
      "Workshop hook scaffold present",
      hasHook,
      hasHook
        ? ".github/hooks/guard-secrets.json found"
        : "Ensure you cloned from dhruv-maker-og/tailspin-toys-new",
    ),
  );

  let remoteUrl = "";
  try {
    remoteUrl = execFileSync("git", ["remote", "get-url", "origin"], {
      cwd,
      encoding: "utf8",
      timeout: 3000,
    }).trim();
  } catch {
    // Keep empty string when git origin is unavailable
  }
  const isPersonalCopy = Boolean(remoteUrl && !/dhruv-maker-og\/tailspin-toys-new(\.git)?$/i.test(remoteUrl));
  checks.push(
    check(
      "Using your own template copy (advisory)",
      isPersonalCopy,
      remoteUrl
        ? `origin: ${remoteUrl}`
        : "No git origin detected — create a repo from the template when ready for Lab 4",
      true,
    ),
  );

  return checks;
}

function validateLab01(cwd) {
  const checks = [];
  const agentsPath = path.join(cwd, "AGENTS.md");
  const content = safeRead(agentsPath);
  if (!content) {
    return [check("AGENTS.md exists", false, "Create AGENTS.md at the repository root")];
  }

  const lineCount = content.split(/\r?\n/).length;
  checks.push(
    check(
      "AGENTS.md is concise (<= 60 lines)",
      lineCount <= 60,
      `Current length: ${lineCount} lines`,
    ),
  );

  const bloatMatch = content.match(/\b(Express|React|CRITICAL MANDATORY|Redux)\b/i);
  checks.push(
    check(
      "No contradictory/bloated legacy rules",
      !bloatMatch,
      bloatMatch
        ? `Found legacy bloat term "${bloatMatch[0]}" — slim down AGENTS.md or run catchup lab-01`
        : "Clean, Astro + Drizzle aligned instructions",
    ),
  );

  const hasCommands = /npm run test:unit/.test(content) && /npm run lint/.test(content);
  checks.push(
    check(
      "Includes exact verification commands",
      hasCommands,
      hasCommands
        ? "Found npm run test:unit and npm run lint"
        : "Include exact verification commands (npm run test:unit, npm run lint, npm run typecheck:all)",
    ),
  );

  return checks;
}

function validateLab02(cwd) {
  const checks = [];
  const manifestPath = path.join(cwd, ".github", "hooks", "guard-secrets.json");
  const raw = safeRead(manifestPath);
  if (!raw) {
    return [check("guard-secrets.json exists", false, "Missing .github/hooks/guard-secrets.json")];
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [check("guard-secrets.json is valid JSON", false, "Fix JSON syntax error")];
  }

  const enabled = parsed.version === 1 && parsed.disableAllHooks !== true;
  checks.push(
    check(
      "guard-secrets.json enabled (version: 1)",
      enabled,
      enabled ? "Active preToolUse manifest" : "Set version: 1 and disableAllHooks: false",
    ),
  );

  const envTest = runGuardHook(cwd, { toolName: "view", toolArgs: { path: ".env" } });
  const envDenied =
    envTest.exitCode !== 0 || envTest.json?.permissionDecision === "deny";
  checks.push(
    check(
      "Blocks reading .env (fail-closed)",
      envDenied,
      envDenied
        ? `Denied: ${envTest.json?.permissionDecisionReason || "non-zero exit"}`
        : "Expected permissionDecision: 'deny' for .env",
    ),
  );

  const exampleTest = runGuardHook(cwd, {
    toolName: "view",
    toolArgs: { path: ".env.example" },
  });
  const exampleAllowed =
    exampleTest.exitCode === 0 && exampleTest.json?.permissionDecision !== "deny";
  checks.push(
    check(
      "Allows reading .env.example",
      exampleAllowed,
      exampleAllowed
        ? "Safe template file allowed"
        : "Unexpectedly blocked .env.example",
    ),
  );

  return checks;
}

function validateLab03(cwd) {
  const checks = [];
  const manifestPath = path.join(cwd, ".github", "hooks", "verify-on-edit.json");
  const raw = safeRead(manifestPath);
  let enabled = false;
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      enabled = parsed.version === 1 && parsed.disableAllHooks === false;
    } catch {
      enabled = false;
    }
  }
  checks.push(
    check(
      "verify-on-edit.json enabled (disableAllHooks: false)",
      enabled,
      enabled
        ? "postToolUse lint + Vitest hook is active"
        : 'Set "disableAllHooks": false in .github/hooks/verify-on-edit.json',
    ),
  );

  const ratingsSrc = safeRead(path.join(cwd, "src", "lib", "ratings.ts")) || "";
  const hasExport = /export\s+(?:async\s+)?function\s+getRatingSummary\b/.test(ratingsSrc);
  checks.push(
    check(
      "getRatingSummary exported in src/lib/ratings.ts",
      hasExport,
      hasExport ? "Export found" : "Implement and export getRatingSummary in src/lib/ratings.ts",
    ),
  );

  const testFile = path.join(cwd, "src", "lib", "ratings-summary.test.ts");
  const hasTest = existsSync(testFile);
  checks.push(
    check(
      "Seeded test src/lib/ratings-summary.test.ts present",
      hasTest,
      hasTest ? "Test file found" : "Run `node workshop/scripts/workshop.mjs seed-lab3`",
    ),
  );

  if (hasTest && hasExport) {
    const vitestBin = path.join(cwd, "node_modules", "vitest", "vitest.mjs");
    if (existsSync(vitestBin)) {
      try {
        execFileSync(
          resolveNodeBinary(),
          [vitestBin, "run", "--no-color", "src/lib/ratings-summary.test.ts"],
          { cwd, encoding: "utf8", timeout: 15000 },
        );
        checks.push(
          check("Vitest passes src/lib/ratings-summary.test.ts", true, "All assertions passed"),
        );
      } catch (err) {
        const msg = `${err?.stdout || ""}\n${err?.stderr || ""}`.trim().slice(0, 220);
        checks.push(
          check(
            "Vitest passes src/lib/ratings-summary.test.ts",
            false,
            msg || "Vitest run failed — fix failing assertions",
          ),
        );
      }
    }
  }

  return checks;
}

function validateLab04(cwd) {
  const checks = [];
  const hasSetup = existsSync(
    path.join(cwd, ".github", "workflows", "copilot-setup-steps.yml"),
  );
  checks.push(
    check(
      "Cloud setup workflow present (.github/workflows/copilot-setup-steps.yml)",
      hasSetup,
      hasSetup ? "Pre-installs dependencies & seeds SQLite" : "Missing copilot-setup-steps.yml",
    ),
  );

  const hasCi = existsSync(path.join(cwd, ".github", "workflows", "run-tests.yml"));
  checks.push(
    check(
      "CI verification workflow present (.github/workflows/run-tests.yml)",
      hasCi,
      hasCi ? "Runs lint, typecheck, Vitest, and Playwright" : "Missing run-tests.yml",
    ),
  );

  const gamesSrc = safeRead(path.join(cwd, "src", "lib", "games.ts")) || "";
  const hasLocalHelper = /getGamesByCategory/.test(gamesSrc);
  let prSummary = "";
  try {
    prSummary = execFileSync("gh", ["pr", "list", "--limit", "3", "--state", "all", "--json", "number,title,state"], {
      cwd,
      encoding: "utf8",
      timeout: 5000,
    }).trim();
  } catch {
    // Keep empty summary when gh CLI is unavailable or offline
  }
  let prCount = 0;
  try {
    const prs = prSummary ? JSON.parse(prSummary) : [];
    prCount = Array.isArray(prs) ? prs.length : 0;
  } catch {
    // Keep zero on unexpected JSON output
  }

  checks.push(
    check(
      "Cloud PR created (Track A) or local helper implemented (Track B)",
      prCount > 0 || hasLocalHelper,
      prCount > 0
        ? `Detected ${prCount} PR(s) in this repository`
        : hasLocalHelper
          ? "Detected local getGamesByCategory helper (Track B fallback)"
          : "Create the Lab 4 issue & Cloud session (Track A) or implement getGamesByCategory locally + run /review (Track B)",
    ),
  );

  return checks;
}

function validateLab05(cwd, state) {
  const checks = [];
  const gamesSrc = safeRead(path.join(cwd, "src", "lib", "games.ts")) || "";
  const hasHelper = /getTopRatedGames/.test(gamesSrc);
  const sc = state?.fusionScorecard || {};
  const hasNotes = Boolean(
    sc.standardPassed || sc.highPassed || sc.standardCredits || sc.highCredits || sc.notes,
  );

  checks.push(
    check(
      "Comparison recorded in Fusion Scorecard",
      hasNotes,
      hasNotes
        ? "Scorecard entries saved"
        : "Fill in at least one row of the Fusion Standard vs High/Max scorecard below",
    ),
  );

  checks.push(
    check(
      "getTopRatedGames implemented in this worktree (advisory)",
      hasHelper,
      hasHelper
        ? "Found getTopRatedGames in src/lib/games.ts"
        : "Expected in your two separate Fusion worktree sessions (not required in main checkout)",
      true,
    ),
  );

  return checks;
}

function validateLab06(cwd) {
  const checks = [];
  const gamesSrc = safeRead(path.join(cwd, "src", "lib", "games.ts")) || "";
  const hasHelper = /getFeaturedFavorites/.test(gamesSrc);
  const bannerSrc =
    safeRead(path.join(cwd, "src", "components", "FavoritesBanner.astro")) || "";
  const hasBanner = Boolean(bannerSrc) && /favorites-banner/.test(bannerSrc);

  checks.push(
    check(
      "Stream 1: getFeaturedFavorites in src/lib/games.ts",
      hasHelper,
      hasHelper
        ? "Found in current checkout"
        : "Runs in your Copilot Project's Stream 1 / integrated worktree",
      true,
    ),
  );

  checks.push(
    check(
      "Stream 2: FavoritesBanner.astro with data-testid='favorites-banner'",
      hasBanner,
      hasBanner
        ? "Found in current checkout"
        : "Runs in your Copilot Project's Stream 2 / integrated worktree",
      true,
    ),
  );

  return checks;
}

export function runLabValidation(labId, cwd, state) {
  let checks;
  switch (labId) {
    case "onboarding":
      checks = validateOnboarding(cwd);
      break;
    case "lab-01":
      checks = validateLab01(cwd);
      break;
    case "lab-02":
      checks = validateLab02(cwd);
      break;
    case "lab-03":
      checks = validateLab03(cwd);
      break;
    case "lab-04":
      checks = validateLab04(cwd);
      break;
    case "lab-05":
      checks = validateLab05(cwd, state);
      break;
    case "lab-06":
      checks = validateLab06(cwd);
      break;
    default:
      checks = [check("Unknown lab", false, `No validator registered for ${labId}`)];
  }

  const requiredChecks = checks.filter((c) => !c.advisory);
  const passed =
    requiredChecks.length > 0
      ? requiredChecks.every((c) => c.passed)
      : checks.some((c) => c.passed);

  return {
    labId,
    passed,
    ranAt: new Date().toISOString(),
    checks,
  };
}
