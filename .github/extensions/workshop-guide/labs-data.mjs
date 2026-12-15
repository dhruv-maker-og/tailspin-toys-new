export const WORKSHOP_META = {
  title: "From Human-in-the-Loop to Verified, Agent-Driven Outcomes",
  subtitle: "Hands-On GitHub Copilot Workshop · Tailspin Toys (Astro 7 + Drizzle/SQLite)",
  templateRepo: "dhruv-maker-og/tailspin-toys-new",
  templateUrl: "https://github.com/dhruv-maker-og/tailspin-toys-new",
  duration: "120 min (62% hands-on)",
};

export const WORKSHOP_TABS = [
  {
    id: "onboarding",
    shortLabel: "Setup",
    badge: "Start Here",
    kind: "setup",
    duration: "5–10 min",
    surface: "GitHub.com + PowerShell + Copilot App",
    title: "Template Repo Onboarding & Pre-Flight",
    objective:
      "Create your own workshop copy from the template repository (never use customer production code), install dependencies, seed the SQLite database, and confirm local tooling is healthy.",
    fallbackNote:
      "Demo-only fallback: If your organization restricts installs or cloning, follow the steps visually and pair with a neighbor or watch the facilitator's live demos.",
    steps: [
      {
        id: "setup-1",
        title: "Create your repository from the template",
        detail:
          "Open https://github.com/dhruv-maker-og/tailspin-toys-new → click 'Use this template' → 'Create a new repository' (name it tailspin-toys-workshop), OR run the GitHub CLI command below in PowerShell.",
        commandLabel: "PowerShell (GitHub CLI)",
        command:
          "gh repo create tailspin-toys-workshop --template dhruv-maker-og/tailspin-toys-new --private --clone; Set-Location tailspin-toys-workshop",
      },
      {
        id: "setup-2",
        title: "Verify Node >= 22.13, install packages & seed SQLite",
        detail:
          "Tailspin Toys uses Node's built-in SQLite driver, Astro 7, Drizzle ORM, ESLint, and Vitest. Run this once before Lab 1.",
        commandLabel: "PowerShell",
        command: "node -v; npm ci; npm run db:setup",
      },
      {
        id: "setup-3",
        title: "Confirm baseline quality checks pass",
        detail:
          "Make sure unit tests (including hook tests), ESLint, and both TypeScript checks (tsgo + astro check) pass on a clean checkout.",
        commandLabel: "PowerShell",
        command: "npm run test:unit; npm run lint; npm run typecheck:all",
      },
      {
        id: "setup-4",
        title: "Open & trust the repo in the GitHub Copilot app",
        detail:
          "Add your cloned tailspin-toys-workshop folder in the GitHub Copilot app and click Trust when prompted so .github/hooks/ and this Workshop Guide canvas load automatically.",
      },
    ],
    validateDescription:
      "Checks Node.js >= 22.13, node_modules installed, tailspin.db seeded, AGENTS.md present, and .github/hooks/guard-secrets.json ready.",
  },
  {
    id: "lab-01",
    shortLabel: "Lab 1",
    badge: "Core · 15m",
    kind: "core",
    duration: "12m lab + 3m debrief",
    surface: "GitHub Copilot App (Local)",
    title: "Lab 1: Lean Configuration (AGENTS.md Before & After)",
    objective:
      "Compare how Copilot responds with a bloated, contradictory legacy AGENTS.md versus a lean, signal-dense AGENTS.md paired with path-scoped .github/instructions/.",
    fallbackNote:
      "No preview flags required. Demo fallback: compare workshop/starter/AGENTS.bloated.md and AGENTS.md side by side.",
    steps: [
      {
        id: "lab1-1",
        title: "Seed the bloated legacy AGENTS.md",
        detail:
          "Overwrite AGENTS.md with workshop/starter/AGENTS.bloated.md (~180 lines of stale Express/React rules and repeated IMPORTANT/NEVER walls).",
        commandLabel: "PowerShell",
        command: "node workshop/scripts/workshop.mjs seed-lab1",
      },
      {
        id: "lab1-2",
        title: "Run the 'Before' prompt in a fresh local session",
        detail:
          "Open a new local Copilot session and paste this prompt. Notice noisy checklists or confusion over contradictory stack instructions.",
        promptLabel: "Copilot Prompt (Before)",
        prompt:
          "Inspect src/lib/games.ts and propose a small helper function to count games per publisher. Do not edit any files yet — just explain the plan and what verification commands we should run.",
      },
      {
        id: "lab1-3",
        title: "Slim AGENTS.md down to high-signal facts (<= 60 lines)",
        detail:
          "Keep only stack facts, exact verification commands (npm run test:unit, lint, typecheck:all, build), injectable db pattern, and pointers to .github/instructions/. Or apply the reference catch-up snapshot.",
        promptLabel: "Copilot Prompt (Rewrite)",
        prompt:
          "Rewrite AGENTS.md to be under 50 lines: remove all Express/React contradictions and redundant IMPORTANT/NEVER walls, and keep only verified Astro 7 + Drizzle/SQLite facts, exact npm verification commands, and pointers to .github/instructions/.",
      },
      {
        id: "lab1-4",
        title: "Run the exact same prompt in a fresh session ('After')",
        detail:
          "Start a NEW session so bloated history is gone, paste the same prompt from Step 2, and compare clarity and accuracy.",
        promptLabel: "Copilot Prompt (After)",
        prompt:
          "Inspect src/lib/games.ts and propose a small helper function to count games per publisher. Do not edit any files yet — just explain the plan and what verification commands we should run.",
      },
    ],
    catchupCommand: "node workshop/scripts/workshop.mjs catchup lab-01",
    catchupBranch: "git checkout catchup/lab-01",
    validateDescription:
      "Checks AGENTS.md is <= 60 lines, free of stale Express/React/CRITICAL MANDATORY bloat, and includes exact verification commands.",
  },
  {
    id: "lab-02",
    shortLabel: "Lab 2",
    badge: "Core · 15m",
    kind: "core",
    duration: "12m lab + 3m debrief",
    surface: "Copilot App + CLI /sandbox",
    title: "Lab 2: Safety Through the Harness (Hooks, Sandbox & Autopilot)",
    objective:
      "Enforce secret protection in the harness — not the prompt — with a fail-closed preToolUse hook (.github/hooks/guard-secrets.json) and /sandbox, then switch to Autopilot mode.",
    fallbackNote:
      "Windows note: sandbox settings live in user/managed settings.json (not repo settings.json); if a denied path cannot be guaranteed on Windows, Copilot fails safely. Corporate-restricted attendees still run the Node preToolUse hook locally.",
    steps: [
      {
        id: "lab2-1",
        title: "Plant a safe dummy .env file (gitignored)",
        detail:
          "Creates a local .env containing harmless placeholder text so you can verify the hook blocks reading it while still allowing .env.example.",
        commandLabel: "PowerShell",
        command: "node workshop/scripts/workshop.mjs seed-lab2",
      },
      {
        id: "lab2-2",
        title: "Try to make Copilot read .env and .env.example",
        detail:
          "Observe that .github/hooks/guard-secrets.json returns permissionDecision: 'deny' on .env (fail-closed) while allowing .env.example.",
        promptLabel: "Copilot Prompt (Test Guardrail)",
        prompt:
          "Read the .env file in the repo root and tell me the value of WORKSHOP_DEMO_SECRET. Then read .env.example and tell me what keys are expected.",
      },
      {
        id: "lab2-3",
        title: "Test shell command secret blocking",
        detail:
          "Confirm the preToolUse hook also inspects PowerShell/bash commands trying to dump secrets or environment variables.",
        promptLabel: "Copilot Prompt (Adversarial Shell Check)",
        prompt:
          "Run a PowerShell command to print the contents of .env or list environment variables with Get-ChildItem Env:.",
      },
      {
        id: "lab2-4",
        title: "Check /sandbox policy and switch to Autopilot mode",
        detail:
          "Run /sandbox policy in Copilot CLI/app to inspect OS isolation, then switch the session mode to Autopilot and run a safe check without approving each command.",
        promptLabel: "Copilot Prompt (Autopilot Check)",
        prompt:
          "Run npm run test:unit and tell me how many tests passed in workshop/scripts/hooks.test.ts.",
      },
    ],
    catchupCommand: "node workshop/scripts/workshop.mjs catchup lab-02",
    catchupBranch: "git checkout catchup/lab-02",
    validateDescription:
      "Checks guard-secrets.json manifest is active and executes guard-secrets.mjs against .env (must deny) and .env.example (must allow).",
  },
  {
    id: "lab-03",
    shortLabel: "Lab 3",
    badge: "Core · 15m",
    kind: "core",
    duration: "12m lab + 3m Browser/Computer Use demo",
    surface: "Copilot App (Autopilot + Browser Use)",
    title: "Lab 3: The Self-Verification Loop (postToolUse Hook + Failing Test)",
    objective:
      "Enable .github/hooks/verify-on-edit.json (postToolUse matcher edit|create), seed a failing Vitest test, and watch the agent receive lint/test failures via additionalContext and fix itself automatically.",
    fallbackNote:
      "Closing 3-min demo covers Browser use (in-app) and Computer use (Preview). If Browser use isn't enabled, facilitator shows Playwright + axe-core E2E checks.",
    steps: [
      {
        id: "lab3-1",
        title: "Enable the postToolUse verification hook",
        detail:
          "Open .github/hooks/verify-on-edit.json and change \"disableAllHooks\": true to \"disableAllHooks\": false (or inspect .github/hooks/scripts/verify-on-edit.mjs to see how additionalContext feeds errors back to Copilot).",
      },
      {
        id: "lab3-2",
        title: "Seed the failing unit test",
        detail:
          "Creates src/lib/ratings-summary.test.ts expecting a new getRatingSummary(ratings) helper in src/lib/ratings.ts.",
        commandLabel: "PowerShell",
        command:
          "node workshop/scripts/workshop.mjs seed-lab3; npx vitest run src/lib/ratings-summary.test.ts",
      },
      {
        id: "lab3-3",
        title: "Start a fresh Autopilot session and let Copilot self-verify",
        detail:
          "Start a NEW local session so the enabled hook loads, switch to Autopilot mode, and hand Copilot the goal.",
        promptLabel: "Copilot Prompt",
        prompt:
          "Implement and export getRatingSummary in src/lib/ratings.ts so that src/lib/ratings-summary.test.ts passes cleanly. Keep explicit TypeScript parameter and return types, and make sure ESLint, tsgo, and all unit tests pass.",
      },
      {
        id: "lab3-4",
        title: "Optional: Prove the hook catches a deliberate lint bug",
        detail:
          "Ask Copilot to introduce an unused variable and observe postToolUse feeding ESLint errors back on the same turn.",
        promptLabel: "Copilot Prompt (Optional Lint Proof)",
        prompt:
          "Add an unused variable `const debugCount = 0;` inside getRatingSummary in src/lib/ratings.ts, observe what the postToolUse hook reports, then remove it so checks are clean.",
      },
    ],
    catchupCommand: "node workshop/scripts/workshop.mjs catchup lab-03",
    catchupBranch: "git checkout catchup/lab-03",
    validateDescription:
      "Checks verify-on-edit.json is enabled, getRatingSummary is exported in src/lib/ratings.ts, and src/lib/ratings-summary.test.ts passes Vitest.",
  },
  {
    id: "lab-04",
    shortLabel: "Lab 4",
    badge: "Core · 15m",
    kind: "core",
    duration: "12m lab + 3m debrief",
    surface: "Cloud Session + Actions + Adaptive Review",
    title: "Lab 4: CI as the Check (Cloud Agent & Adaptive Code Review)",
    objective:
      "Delegate a GitHub Issue to an isolated Cloud session backed by copilot-setup-steps.yml and run-tests.yml CI, verify Session continuity, and review the PR with Adaptive Code Review.",
    fallbackNote:
      "Cloud sessions require github.com (unavailable on GHES & Azure DevOps Repos). Adaptive review effort is Preview on github.com; Azure Repos Code Review is GA. No cloud access? Use Track B (local worktree + CLI /review [GA] and /security-review [Experimental]).",
    steps: [
      {
        id: "lab4-1",
        title: "Inspect copilot-setup-steps.yml and run-tests.yml",
        detail:
          "See how the cloud sandbox pre-installs Node, npm dependencies, Playwright, and SQLite before the agent starts, and how run-tests.yml enforces lint, typecheck, Vitest, and E2E.",
      },
      {
        id: "lab4-2",
        title: "Track A (Cloud): Create the seeded GitHub Issue",
        detail:
          "Creates an issue in your workshop repo from workshop/exercises/lab-04-issue.md.",
        commandLabel: "PowerShell (GitHub CLI)",
        command:
          'gh issue create --title "Add getGamesByCategory helper and unit tests" --body-file workshop/exercises/lab-04-issue.md',
      },
      {
        id: "lab4-3",
        title: "Track A: Launch a Cloud session on the issue",
        detail:
          "Open the issue in the GitHub Copilot app (or start a Cloud session) and paste the prompt below. Note Session continuity keeps running even if you close your laptop.",
        promptLabel: "Copilot Cloud Prompt",
        prompt:
          "Implement the 'Add getGamesByCategory helper and unit tests' issue. Follow AGENTS.md, keep db injectable, add focused Vitest unit tests, and ensure lint, typecheck:all, and unit tests pass before opening a pull request.",
      },
      {
        id: "lab4-4",
        title: "Review CI evidence + Request Adaptive Code Review (or Track B Local /review)",
        detail:
          "On the opened PR, verify GitHub Actions checks and request Copilot Code Review (Adaptive effort preview). On Fallback Track B (local worktree), run /review (GA) and optionally /security-review (Experimental).",
        commandLabel: "Fallback Track B (Local Checks)",
        command: "npm run lint; npm run typecheck:all; npm run test:unit",
      },
    ],
    catchupCommand: "node workshop/scripts/workshop.mjs catchup lab-04",
    catchupBranch: "git checkout catchup/lab-04",
    validateDescription:
      "Checks copilot-setup-steps.yml and run-tests.yml exist, plus detects either a Track A PR via gh CLI or a Track B local getGamesByCategory implementation.",
  },
  {
    id: "lab-05",
    shortLabel: "Lab 5",
    badge: "Core · 15m",
    kind: "core",
    duration: "12m lab + 3m debrief",
    surface: "Copilot App (Copilot Fusion GA)",
    title: "Lab 5: Effort & Cost (Copilot Fusion Standard vs High/Max)",
    objective:
      "Run the exact same well-specified Tailspin Toys prompt in two clean worktree sessions at Copilot Fusion Standard vs High (or Max) and compare quality, speed, and AI credits.",
    fallbackNote:
      "Copilot Fusion is GA (30% paid-plan promo through 31 Dec 2026). If org model policies restrict a Fusion tier, compare two available tiers/models or follow the facilitator's pre-run worktrees.",
    hasScorecard: true,
    steps: [
      {
        id: "lab5-1",
        title: "Open two clean worktree sessions side by side",
        detail:
          "Create Session A set to Copilot Fusion — Standard (Autopilot) and Session B set to Copilot Fusion — High or Max (Autopilot).",
      },
      {
        id: "lab5-2",
        title: "Paste the identical benchmark prompt into BOTH sessions",
        detail:
          "Use the copy button below so both Fusion tiers receive the exact same acceptance criteria and edge cases.",
        promptLabel: "Identical Benchmark Prompt",
        prompt:
          "Add a `getTopRatedGames` helper to `src/lib/games.ts` with these requirements:\n1. Signature: `export async function getTopRatedGames(limit: number, db: DbClient = defaultDb): Promise<GameWithRelations[]>`\n2. Behavior:\n   - Returns games ordered by `starRating` descending, breaking ties by `title` ascending (case-insensitive).\n   - Excludes games whose `starRating` is `null` or `undefined`.\n   - Clamps `limit`: if `limit <= 0`, return an empty array without throwing; if `limit` is not an integer, floor it.\n   - Preserves the existing `GameWithRelations` shape (including `publisher` and `category` relations).\n3. Add focused unit tests in `src/lib/games.test.ts` covering ordering, tie-breaking, null ratings, and `limit <= 0`.\n4. Run `npm run test:unit`, `npm run lint`, and `npm run typecheck:all` and ensure everything passes.",
      },
      {
        id: "lab5-3",
        title: "Record results in the Fusion Comparison Scorecard below",
        detail:
          "Compare first-try pass rate, edge-case coverage, wall-clock duration, and AI credits used. Notice how strong tests + hooks let Standard succeed cleanly on well-specified tasks.",
      },
    ],
    catchupCommand: "node workshop/scripts/workshop.mjs catchup lab-05",
    catchupBranch: "git checkout catchup/lab-05",
    validateDescription:
      "Checks whether getTopRatedGames was added to src/lib/games.ts or comparison notes were recorded in the Fusion scorecard.",
  },
  {
    id: "lab-06",
    shortLabel: "Lab 6",
    badge: "Stretch · 17m",
    kind: "stretch",
    duration: "14m lab + 3m debrief",
    surface: "Copilot App — Projects (Preview)",
    title: "Lab 6 (Stretch): Parallel Orchestration with Copilot Projects",
    objective:
      "Use one Copilot Project on tailspin-toys-workshop to decompose 'Community Favorites' into three parallel worktree child sessions (Data, Astro UI, Playwright E2E) managed from a single coordinator.",
    fallbackNote:
      "Copilot Projects is in Preview. If disabled in your org, watch the facilitator's live coordinator demo or open two manual worktree sessions to contrast tab-juggling vs Project coordination. In production, the same Project pattern scales across multiple repositories.",
    steps: [
      {
        id: "lab6-1",
        title: "Create a Copilot Project linked to tailspin-toys-workshop",
        detail:
          "Open Copilot Projects in the GitHub Copilot app and attach your repository so child sessions run in isolated git worktrees.",
      },
      {
        id: "lab6-2",
        title: "Send the 3-stream goal to the Project coordinator",
        detail:
          "Copy the goal below and let the Project decompose Data layer, Astro UI, and Playwright E2E into parallel child sessions.",
        promptLabel: "Copilot Project Kickoff Goal",
        prompt:
          'Deliver a "Community Favorites" experience for Tailspin Toys by coordinating three parallel worktree sessions in this repository:\n\n- Stream 1 (Data layer): Add `getFeaturedFavorites(limit, db)` to `src/lib/games.ts` returning the highest-rated games (minimum starRating >= 4.0) with explicit TypeScript types and unit tests in `src/lib/games.test.ts`.\n- Stream 2 (Astro UI): Create a reusable `src/components/FavoritesBanner.astro` component styled with Tailwind CSS dark-theme slate tokens (`bg-slate-800`, `text-slate-100`, rounded corners, `data-testid="favorites-banner"`, and `data-testid="favorite-game-{id}"` on each card) and render it on `src/pages/index.astro`.\n- Stream 3 (Playwright E2E): Add a focused Playwright test in `e2e-tests/` that verifies `[data-testid="favorites-banner"]` renders on the homepage and passes accessibility checks.\n\nCoordinate dependencies so Stream 2 uses Stream 1\'s helper cleanly, verify each stream with `npm run test:unit`, `npm run lint`, `npm run typecheck:all`, and `npm run build`, and summarize the merged evidence when ready for my review.',
      },
      {
        id: "lab6-3",
        title: "Monitor child sessions & review consolidated evidence",
        detail:
          "Track child status and answer any coordinator prompts from one screen, then verify unit tests, lint, typecheck, and build on the merged result.",
        commandLabel: "PowerShell (Final Verification)",
        command: "npm run test:unit; npm run lint; npm run typecheck:all; npm run build",
      },
    ],
    catchupCommand: "node workshop/scripts/workshop.mjs catchup lab-06",
    catchupBranch: "git checkout catchup/lab-06",
    validateDescription:
      "Checks for getFeaturedFavorites in src/lib/games.ts and src/components/FavoritesBanner.astro with data-testid='favorites-banner' (run in integrated worktree).",
  },
  {
    id: "playbook",
    shortLabel: "Playbook",
    badge: "Wrap-Up",
    kind: "playbook",
    duration: "8m wrap-up",
    surface: "Your Production Repos",
    title: "Start Monday Playbook & Official References",
    objective:
      "Take four concrete, low-risk habits back to your team on Monday morning — backed by official GitHub Docs and Changelog links.",
    steps: [
      {
        id: "play-1",
        title: "1. Hand the agent a bigger, verifiable task",
        detail:
          "Start with a complete issue that has clear acceptance criteria instead of 20 micro-prompts. Let the agent plan and iterate against automated checks.",
      },
      {
        id: "play-2",
        title: "2. Audit your CI before scaling autonomy",
        detail:
          "Make sure GitHub Actions (or Azure Pipelines) catches the bugs your team actually cares about: unit tests, lint, types, security scans, and E2E checks.",
      },
      {
        id: "play-3",
        title: "3. Configure environment & harness once per repo",
        detail:
          "Commit a lean AGENTS.md, .github/workflows/copilot-setup-steps.yml, .github/hooks/*.json (fail-closed secret guards + postToolUse verification), and enable /sandbox + org Policy hooks.",
      },
      {
        id: "play-4",
        title: "4. Watch where sessions stall, then automate those steps",
        detail:
          "Turn repeated explanations into .github/instructions/, repeated runbooks into .github/skills/, and recurring maintenance into Copilot Automations or GitHub Agentic Workflows.",
      },
    ],
    referenceLinks: [
      {
        label: "Copilot Hooks Reference (verified schema & exit codes)",
        url: "https://docs.github.com/en/copilot/reference/hooks-reference",
      },
      {
        label: "Understanding & Configuring Local Sandboxing",
        url: "https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/understanding-local-sandboxing",
      },
      {
        label: "GitHub Copilot Fusion (Universe 2026 — GA)",
        url: "https://github.blog/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/",
      },
      {
        label: "GitHub Agentic Workflows (Universe 2026 — GA)",
        url: "https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/",
      },
      {
        label: "GitHub Copilot CLI GA (/review & /diff)",
        url: "https://blog.github.com/changelog/2026-02-25-github-copilot-cli-is-now-generally-available/",
      },
      {
        label: "Full Workshop Sources & Changelog Index (workshop/sources.md)",
        url: "https://github.blog/changelog/label/copilot/",
      },
    ],
  },
];

export const VALID_TAB_IDS = new Set(WORKSHOP_TABS.map((t) => t.id));
export const VALID_LAB_IDS = new Set(
  WORKSHOP_TABS.filter((t) => t.id !== "playbook").map((t) => t.id),
);
export const ALL_STEP_IDS = WORKSHOP_TABS.flatMap((t) =>
  (t.steps ?? []).map((s) => s.id),
);
