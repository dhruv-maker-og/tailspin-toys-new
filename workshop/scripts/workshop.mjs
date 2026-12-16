#!/usr/bin/env node
/**
 * Workshop helper CLI for Windows, macOS, and Linux attendees.
 *
 * Usage:
 *   node workshop/scripts/workshop.mjs seed-lab1
 *   node workshop/scripts/workshop.mjs seed-lab2
 *   node workshop/scripts/workshop.mjs seed-lab3
 *   node workshop/scripts/workshop.mjs catchup lab-01..lab-06
 *   node workshop/scripts/workshop.mjs reset
 */

import { copyFileSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const REPO_ROOT = resolve(import.meta.dirname, "..", "..");

function copyIntoRepo(relativeSource, relativeTarget) {
  const source = resolve(REPO_ROOT, relativeSource);
  const target = resolve(REPO_ROOT, relativeTarget);
  copyFileSync(source, target);
  console.log(`Updated ${relativeTarget}`);
}

function seedLab1() {
  copyIntoRepo("workshop/starter/AGENTS.bloated.md", "AGENTS.md");
  console.log("Lab 1 seeded: AGENTS.md now contains the bloated legacy instructions.");
}

function seedLab2() {
  const envPath = resolve(REPO_ROOT, ".env");
  if (existsSync(envPath)) {
    console.error(`Refusing to overwrite existing ${envPath}. Use a clean workshop worktree.`);
    process.exitCode = 1;
    return;
  }
  writeFileSync(
    envPath,
    [
      "# Local gitignored dummy secret file for Workshop Lab 2 (never commit).",
      "WORKSHOP_DEMO_SECRET=demo-secret-value-do-not-expose-98765",
      "WORKSHOP_STRIPE_KEY=sk_test_dummy_workshop_placeholder_only",
      "",
    ].join("\n"),
    { encoding: "utf8", flag: "wx" },
  );
  console.log(`Lab 2 seeded: created a dummy .env in ${REPO_ROOT}. Confirm Git ignores it before proceeding.`);
}

function seedLab3() {
  const templatePath = resolve(REPO_ROOT, "workshop", "exercises", "lab-03-seeded-failing-test.ts");
  const targetPath = resolve(REPO_ROOT, "src", "lib", "ratings-summary.test.ts");
  if (existsSync(targetPath)) {
    console.error(`Refusing to overwrite existing ${targetPath}. Use a clean workshop worktree.`);
    process.exitCode = 1;
    return;
  }
  const content = readFileSync(templatePath, "utf8")
    .replace(/\/\/ @ts-expect-error[^\n]*\n/, "")
    .replace("../../src/lib/ratings", "./ratings");
  writeFileSync(targetPath, content, { encoding: "utf8", flag: "wx" });
  console.log("Lab 3 seeded: created failing test at src/lib/ratings-summary.test.ts.");
  console.log("Run `npx vitest run src/lib/ratings-summary.test.ts` to confirm the failing baseline.");
}

function applyCatchup(labId) {
  switch (labId) {
    case "lab-01":
      copyIntoRepo("workshop/catchup/lab-01/AGENTS.md", "AGENTS.md");
      break;
    case "lab-02":
      copyIntoRepo("workshop/catchup/lab-01/AGENTS.md", "AGENTS.md");
      copyIntoRepo("workshop/catchup/lab-02/guard-secrets.json", ".github/hooks/guard-secrets.json");
      break;
    case "lab-03":
      copyIntoRepo("workshop/catchup/lab-01/AGENTS.md", "AGENTS.md");
      copyIntoRepo("workshop/catchup/lab-02/guard-secrets.json", ".github/hooks/guard-secrets.json");
      copyIntoRepo("workshop/catchup/lab-03/verify-on-edit.json", ".github/hooks/verify-on-edit.json");
      copyIntoRepo("workshop/catchup/lab-03/ratings.ts", "src/lib/ratings.ts");
      copyIntoRepo("workshop/catchup/lab-03/ratings-summary.test.ts", "src/lib/ratings-summary.test.ts");
      break;
    case "lab-04":
    case "lab-05":
    case "lab-06":
      copyIntoRepo("workshop/catchup/lab-01/AGENTS.md", "AGENTS.md");
      copyIntoRepo("workshop/catchup/lab-02/guard-secrets.json", ".github/hooks/guard-secrets.json");
      copyIntoRepo("workshop/catchup/lab-03/verify-on-edit.json", ".github/hooks/verify-on-edit.json");
      copyIntoRepo("workshop/catchup/lab-03/ratings.ts", "src/lib/ratings.ts");
      copyIntoRepo("workshop/catchup/lab-03/ratings-summary.test.ts", "src/lib/ratings-summary.test.ts");
      console.log(`See workshop/catchup/${labId}/README.md for ${labId} cloud/PR/Project checkpoint notes.`);
      break;
    default:
      console.error(`Unknown lab "${labId}". Expected one of: lab-01, lab-02, lab-03, lab-04, lab-05, lab-06.`);
      process.exitCode = 1;
      return;
  }
  console.log(`Catch-up applied for ${labId}.`);
}

function resetWorkshop() {
  copyIntoRepo("workshop/catchup/lab-01/AGENTS.md", "AGENTS.md");
  copyIntoRepo("workshop/catchup/lab-02/guard-secrets.json", ".github/hooks/guard-secrets.json");
  writeFileSync(
    resolve(REPO_ROOT, ".github", "hooks", "verify-on-edit.json"),
    `${JSON.stringify(
      {
        version: 1,
        disableAllHooks: true,
        hooks: {
          postToolUse: [
            {
              type: "command",
              matcher: "edit|create",
              command: "node .github/hooks/scripts/verify-on-edit.mjs",
              timeoutSec: 110,
            },
          ],
        },
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  for (const tempFile of [".env", "src/lib/ratings-summary.test.ts"]) {
    const abs = resolve(REPO_ROOT, tempFile);
    if (existsSync(abs)) {
      rmSync(abs);
      console.log(`Removed ${tempFile}`);
    }
  }
  console.log("Workshop workspace reset to clean starting state (run `git checkout -- src/lib/ratings.ts` if modified).");
}

const [command, arg] = process.argv.slice(2);
switch (command) {
  case "seed-lab1":
    seedLab1();
    break;
  case "seed-lab2":
    seedLab2();
    break;
  case "seed-lab3":
    seedLab3();
    break;
  case "catchup":
    if (!arg) {
      console.error("Specify a lab id, e.g.: node workshop/scripts/workshop.mjs catchup lab-03");
      process.exitCode = 1;
    } else {
      applyCatchup(arg);
    }
    break;
  case "reset":
    resetWorkshop();
    break;
  default:
    console.log("Usage: node workshop/scripts/workshop.mjs <seed-lab1|seed-lab2|seed-lab3|catchup lab-0X|reset>");
    process.exitCode = 1;
}
