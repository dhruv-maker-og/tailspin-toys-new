import { mkdtempSync, readFileSync, rmSync } from "node:fs";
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

  it("resolves node binary when hosted inside a non-node executable", () => {
    expect(resolveNodeBinary("C:\\Program Files\\nodejs\\node.exe")).toBe(
      "C:\\Program Files\\nodejs\\node.exe",
    );
    expect(resolveNodeBinary("/usr/local/bin/node")).toBe("/usr/local/bin/node");
    expect(resolveNodeBinary("C:\\Users\\demo\\AppData\\Local\\copilot\\copilot.exe")).toBe("node");
    expect(resolveNodeBinary("/usr/local/bin/copilot")).toBe("node");
  });

  it("validates onboarding, lab-01, and lab-02 checks against the repository", () => {
    const lab1 = runLabValidation("lab-01", REPO_ROOT, createDefaultState());
    expect(lab1.passed).toBe(true);

    const lab2 = runLabValidation("lab-02", REPO_ROOT, createDefaultState());
    expect(lab2.passed).toBe(true);
    expect(lab2.checks.every((c) => c.passed)).toBe(true);
    expect(lab2.checks[1]?.detail).toContain("guard-secrets preToolUse hook");
  });

  it("renders Microsoft + GitHub Copilot branding and Copilot app theme tokens", () => {
    const html = renderWorkshopHtml();
    expect(html).toContain("Microsoft");
    expect(html).toContain("GitHub Copilot");
    expect(html).toContain("--background-color-default");
    expect(html).toContain("--status-bar-color");
    expect(WORKSHOP_TABS.length).toBe(8);
    expect(ALL_STEP_IDS.length).toBeGreaterThan(20);
  });
});
