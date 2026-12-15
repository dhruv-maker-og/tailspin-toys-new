import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { VALID_TAB_IDS } from "./labs-data.mjs";

const EXTENSION_NAME = "workshop-guide";

export function getArtifactsDir() {
  const copilotHome = process.env.COPILOT_HOME || path.join(os.homedir(), ".copilot");
  return path.join(copilotHome, "extensions", EXTENSION_NAME, "artifacts");
}

export function getProgressFilePath() {
  return path.join(getArtifactsDir(), "progress.json");
}

export function createDefaultState() {
  return {
    version: 1,
    activeTab: "onboarding",
    completedSteps: {},
    validations: {},
    fusionScorecard: {
      standardPassed: "",
      standardEdges: "",
      standardTime: "",
      standardCredits: "",
      highPassed: "",
      highEdges: "",
      highTime: "",
      highCredits: "",
      notes: "",
    },
    updatedAt: new Date().toISOString(),
  };
}

export function loadState() {
  const filePath = getProgressFilePath();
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
      fusionScorecard: {
        ...base.fusionScorecard,
        ...(parsed?.fusionScorecard && typeof parsed.fusionScorecard === "object"
          ? parsed.fusionScorecard
          : {}),
      },
    };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  const dir = getArtifactsDir();
  mkdirSync(dir, { recursive: true });
  const filePath = getProgressFilePath();
  const next = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(tmpPath, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  renameSync(tmpPath, filePath);
  return next;
}
