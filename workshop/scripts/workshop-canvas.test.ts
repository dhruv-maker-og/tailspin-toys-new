import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { ALL_STEP_IDS, WORKSHOP_TABS } from "../../.github/extensions/workshop-guide/labs-data.mjs";
import { renderWorkshopHtml } from "../../.github/extensions/workshop-guide/renderer.mjs";
import {
  createDefaultState,
  getProgressFilePath,
  loadState,
  saveState,
} from "../../.github/extensions/workshop-guide/state-store.mjs";
import {
  resolveNodeBinary,
  runLabValidation,
} from "../../.github/extensions/workshop-guide/validators.mjs";

const REPO_ROOT = process.cwd();
const EXT_DIR = path.join(REPO_ROOT, ".github", "extensions", "workshop-guide");

describe("workshop-guide canvas extension", () => {
  const originalCopilotHome = process.env.COPILOT_HOME;
  let tempDir: string | null = null;

  afterEach(() => {
    if (originalCopilotHome === undefined) {
      delete process.env.COPILOT_HOME;
    } else {
      process.env.COPILOT_HOME = originalCopilotHome;
    }
    if (tempDir) {
      rmSync(tempDir, { recursive: true, force: true });
      tempDir = null;
    }
  });

  it("ships a valid on-demand extension.json activation manifest", () => {
    const manifest = JSON.parse(readFileSync(path.join(EXT_DIR, "extension.json"), "utf8"));
    const allowedTopKeys = new Set([
      "$schema",
      "schemaVersion",
      "version",
      "initialization",
      "tools",
      "canvases",
      "commands",
    ]);
    for (const key of Object.keys(manifest)) {
      expect(allowedTopKeys.has(key)).toBe(true);
    }
    expect(manifest.version).toBe(1);
    expect(manifest.initialization).toBe("module");
    expect(Array.isArray(manifest.canvases)).toBe(true);
    expect(manifest.canvases).toHaveLength(1);

    const [canvas] = manifest.canvases;
    expect(canvas.id).toBe("workshop-guide");
    expect(canvas.displayName).toBe("Workshop Guide");
    for (const action of canvas.actions) {
      expect(action.name.startsWith("canvas.")).toBe(false);
    }
  });

  it("persists participant progress under COPILOT_HOME without writing into the repo", () => {
    tempDir = mkdtempSync(path.join(os.tmpdir(), "workshop-guide-test-"));
    process.env.COPILOT_HOME = tempDir;

    const progressPath = getProgressFilePath();
    expect(progressPath.startsWith(tempDir)).toBe(true);

    const initial = createDefaultState();
    initial.activeTab = "lab-02";
    (initial.completedSteps as Record<string, boolean>)["setup-1"] = true;
    saveState(initial);

    const reloaded = loadState();
    expect(reloaded.activeTab).toBe("lab-02");
    expect((reloaded.completedSteps as Record<string, boolean>)["setup-1"]).toBe(true);
  });

  it("isolates progress between worktrees and reports corrupted state", () => {
    tempDir = mkdtempSync(path.join(os.tmpdir(), "workshop-guide-test-"));
    process.env.COPILOT_HOME = tempDir;
    const first = path.join(tempDir, "first");
    const second = path.join(tempDir, "second");
    const progress = createDefaultState();
    progress.activeTab = "lab-02";
    saveState(progress, first);
    expect(loadState(first).activeTab).toBe("lab-02");
    expect(loadState(second).activeTab).toBe("onboarding");
    writeFileSync(getProgressFilePath(first), "{");
    expect(() => loadState(first)).toThrow();
  });

  it("refuses to overwrite an existing env fixture", () => {
    tempDir = mkdtempSync(path.join(os.tmpdir(), "workshop-seed-test-"));
    const scripts = path.join(tempDir, "workshop", "scripts");
    mkdirSync(scripts, { recursive: true });
    const script = path.join(scripts, "workshop.mjs");
    copyFileSync(path.join(REPO_ROOT, "workshop", "scripts", "workshop.mjs"), script);
    const envPath = path.join(tempDir, ".env");
    writeFileSync(envPath, "existing content");
    const before = statSync(envPath);
    const result = spawnSync(process.execPath, [script, "seed-lab2"], { encoding: "utf8" });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("Refusing to overwrite");
    expect(statSync(envPath).size).toBe(before.size);
    expect(statSync(envPath).mtimeMs).toBe(before.mtimeMs);
  });

  it("resolves node binary when hosted inside a non-node executable", () => {
    expect(resolveNodeBinary("C:\\Program Files\\nodejs\\node.exe")).toBe(
      "C:\\Program Files\\nodejs\\node.exe",
    );
    expect(resolveNodeBinary("/usr/local/bin/node")).toBe("/usr/local/bin/node");
    expect(resolveNodeBinary("C:\\Users\\demo\\AppData\\Local\\copilot\\copilot.exe")).toBe("node");
    expect(resolveNodeBinary("/usr/local/bin/copilot")).toBe("node");
  });

  it("distinguishes direct hook checks from a missing fixture", () => {
    const lab2 = runLabValidation("lab-02", REPO_ROOT);
    expect(lab2.checks.find((c) => c.label === "Direct hook script check denies .env")?.passed).toBe(true);
    expect(lab2.checks.find((c) => c.label === "Allows reading .env.example")?.passed).toBe(true);
  });

  it("only confirms the fixture in the workspace where it is present and ignored", () => {
    tempDir = mkdtempSync(path.join(os.tmpdir(), "workshop-fixture-test-"));
    expect(spawnSync("git", ["init", "--quiet", tempDir]).status).toBe(0);
    writeFileSync(path.join(tempDir, ".gitignore"), ".env\n");
    const hooks = path.join(tempDir, ".github", "hooks");
    mkdirSync(path.join(hooks, "scripts"), { recursive: true });
    copyFileSync(path.join(REPO_ROOT, ".github", "hooks", "guard-secrets.json"), path.join(hooks, "guard-secrets.json"));
    copyFileSync(path.join(REPO_ROOT, ".github", "hooks", "scripts", "guard-secrets.mjs"), path.join(hooks, "scripts", "guard-secrets.mjs"));
    const missing = runLabValidation("lab-02", tempDir);
    expect(missing.checks[0]?.passed).toBe(false);
    writeFileSync(path.join(tempDir, ".env"), "dummy");
    const present = runLabValidation("lab-02", tempDir);
    expect(present.checks[0]?.passed).toBe(true);
    expect(present.checks[0]?.detail).toContain("contents were not read");
  });

  it("keeps the manifest in sync with guided navigation and validation", () => {
    const manifest = JSON.parse(readFileSync(path.join(EXT_DIR, "extension.json"), "utf8"));
    const canvas = manifest.canvases[0];
    expect(canvas.inputSchema.properties.tab.enum).toEqual(
      expect.arrayContaining(WORKSHOP_TABS.map((tab) => tab.id)),
    );
    expect(canvas.actions.find((action: { name: string }) => action.name === "validate_lab")
      .inputSchema.properties.labId.enum).toEqual(["onboarding", "lab-02"]);
    for (const tab of WORKSHOP_TABS) {
      for (const step of tab.steps) {
        expect(step.where).toBeTruthy();
        expect(step.expected).toBeTruthy();
        expect(step.next).toBeTruthy();
      }
    }
  });

  it("renders Microsoft + GitHub Copilot branding and Copilot app theme tokens", () => {
    const html = renderWorkshopHtml();
    expect(html).toContain("Microsoft");
    expect(html).toContain("GitHub Copilot");
    expect(html).toContain("--background-color-default");
    expect(html).toContain("--status-bar-color");
    expect(WORKSHOP_TABS.length).toBe(7);
    expect(new Set(ALL_STEP_IDS).size).toBe(ALL_STEP_IDS.length);
  });
});
