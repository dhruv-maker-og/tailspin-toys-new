import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import os from "node:os";
import path from "node:path";
import { VALID_TAB_IDS } from "./labs-data.mjs";

const EXTENSION_NAME = "workshop-guide";

export function getArtifactsDir() {
  const copilotHome = process.env.COPILOT_HOME || path.join(os.homedir(), ".copilot");
  return path.join(copilotHome, "extensions", EXTENSION_NAME, "artifacts");
}

export function getProgressFilePath(cwd = process.cwd()) {
  const workspace = path.resolve(cwd);
  const id = createHash("sha256").update(workspace).digest("hex");
  return path.join(getArtifactsDir(), `progress-${id}.json`);
}

export function createDefaultState() {
  return {
    version: 1,
    activeTab: "onboarding",
    completedSteps: {},
    validations: {},
    updatedAt: new Date().toISOString(),
  };
}

export function loadState(cwd = process.cwd()) {
  const filePath = getProgressFilePath(cwd);
  try {
    const raw = readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    const base = createDefaultState();
    return {
      ...base,
      ...parsed,
      activeTab: VALID_TAB_IDS.has(parsed?.activeTab) ? parsed.activeTab : base.activeTab,
      completedSteps:
        parsed?.completedSteps && typeof parsed.completedSteps === "object"
          ? parsed.completedSteps
          : {},
      validations:
        parsed?.validations && typeof parsed.validations === "object"
          ? parsed.validations
          : {},
    };
  } catch (error) {
    if (error?.code === "ENOENT") return createDefaultState();
    throw new Error(`Cannot read workshop progress at ${filePath}. Move the file aside and reopen the canvas.`, { cause: error });
  }
}

export function saveState(state, cwd = process.cwd()) {
  const dir = getArtifactsDir();
  mkdirSync(dir, { recursive: true });
  const filePath = getProgressFilePath(cwd);
  const next = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(tmpPath, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  renameSync(tmpPath, filePath);
  return next;
}
