# Facilitator Notes — Talk Track, Timing Cues & Demo Fallbacks

**Theme:** *From human-in-the-loop to verified, agent-driven outcomes*  
**Duration:** 120 minutes (5 core labs + 1 stretch lab)  
**Target Audience:** Mixed Developers, Tech Leads, and DevOps/SRE on Windows laptops

---

## Pre-Session Dry Run (24 Hours Before Delivery)

1. Confirm your template repo `dhruv-maker-og/tailspin-toys-new` has **Template repository** checked in GitHub Settings.
2. *(Optional)* Run `pwsh .\workshop\scripts\publish-catchup-branches.ps1 -Push` so `catchup/lab-01` .. `catchup/lab-06` branches exist in addition to the local `workshop.mjs catchup` command.
3. Verify the **Workshop Guide Canvas** loads cleanly: open your test copy in the GitHub Copilot app and ask *"Open the Workshop Guide canvas"*.
4. Pre-stage two fallback items so slow Wi-Fi or missing org permissions never stall the room:
   - One **already-completed Cloud Agent PR** from `workshop/exercises/lab-04-issue.md` with green GitHub Actions checks and a Copilot Code Review comment.
   - Two **already-completed Fusion worktree sessions** (Standard vs High) from `workshop/exercises/lab-05-fusion-task.md` so you can compare turns and AI credits instantaneously if needed.
5. Check every `TO VALIDATE` item in `workshop/sources.md` against your current Copilot app build.

---

## Segment-by-Segment Talk Track & Timing Cues

### 00:00–00:10 (10m) — Welcome, Setup Check & The Core Shift

- **Key Message:** *"Clicking 'Approve' 40 times an hour doesn't make an agent safe — it creates approval fatigue. Real safety and speed come from moving checks out of your eyeballs and into the harness: sandboxes, hooks, tests, linters, and CI."*
- **Visual Hook:** Walk through the 6-practice table in `workshop/agenda.md`. Call out the recent Universe/Ignite 2026 pieces plainly (Fusion GA, Projects preview, Automations, Agentic Workflows GA, Browser/Computer use, Adaptive Code Review) without hype or uncited numbers.
- **Action Cue (00:06):** Have everyone open their template copy in the GitHub Copilot app and launch the **Workshop Guide Canvas** (*"Open the Workshop Guide canvas"*). Use the **Setup & Onboarding** tab to confirm Node >= 22.13 and `npm run test:unit` are green.
- **If attendees couldn't install/clone:** Pair them with a neighbor or tell them to follow along in Demo Mode while watching your screen.

---

### 00:10–00:25 (15m) — Lab 1: Lean Configuration (12m Lab + 3m Debrief)

- **Setup:** Attendees run `node workshop/scripts/workshop.mjs seed-lab1` to drop a realistic 180-line bloated `AGENTS.md` into the repo, ask Copilot a simple question/edit, observe noisy boilerplate and conflicting rules, then replace it with a lean `AGENTS.md`.
- **Timing Cue:**
  - `00:15` — Everyone should have seen the "before" bloated behavior. Nudge them to rewrite `AGENTS.md` now.
  - `00:22` — Wrap up edits; run `workshop.mjs catchup lab-01` for anyone behind.
- **Debrief Talking Points (3m):**
  - Current models already know not to write `var` or mix React hooks into Astro. Every stale "IMPORTANT!! NEVER!!" line competes for attention with your real build/test commands.
  - Point to `.github/instructions/*.instructions.md` (`applyTo`) and `.github/skills/quality-checks` as **progressive disclosure** — load deep rules only when touching matching files or tasks.

---

### 00:25–00:40 (15m) — Lab 2: Safety Through the Harness (12m Lab + 3m Debrief)

- **Key Message:** *"A prompt saying 'please don't read `.env`' is a suggestion. A `preToolUse` hook plus a local sandbox is an enforcement boundary."*
- **Important Technical Truth to Share:**
  - Local sandbox settings live in **user/managed `settings.json`**, *not* repo `settings.json` — so teams share repo-wide secret rules via **`.github/hooks/*.json`** (which run in both Copilot CLI/App *and* Cloud Agent!) and layer OS-level `/sandbox` + enterprise **Policy hooks** on top.
  - Call out the verified `hooks-reference` edge case: **`preToolUse` command hooks are fail-closed on non-zero exit / exit `2`, whereas timeouts are always fail-open** — so keep `preToolUse` hooks fast (local Node script, `< 100ms`, `timeoutSec: 10`).
- **Windows Watch-Out:** On Windows, if `/sandbox` cannot guarantee a denied path on the attendee's OS/endpoint setup, Copilot safely refuses to run the command rather than dropping the sandbox. Show `/sandbox policy` so DevOps/SRE folks see how managed policies lock this down.
- **Once guardrails are verified:** Have attendees switch the session to **Autopilot mode** — proving why *guardrails unlock less manual steering*.
- **Demo Fallback (if `/sandbox` is blocked by corporate endpoint policy):** Demo `guard-secrets.mjs` blocking `.env` and `Get-ChildItem Env:` live on your screen, plus mention **Push protection for AI-detected secrets (Preview)** and **AI Scan (Preview)** as defense-in-depth on GitHub.com.

---

### 00:40–00:55 (15m) — Lab 3: The Self-Verification Loop (12m Lab + 3m Browser/Computer Use Demo)

- **Setup:** Attendees flip `"disableAllHooks": false` in `.github/hooks/verify-on-edit.json`, run `node workshop/scripts/workshop.mjs seed-lab3` to plant a failing Vitest test (`src/lib/ratings-summary.test.ts`), and ask Copilot (in Autopilot mode) to implement `getRatingSummary` in `src/lib/ratings.ts`.
- **What to Highlight:**
  - `verify-on-edit.json` uses `"matcher": "edit|create"` so it only fires after file edits — zero overhead during read/search steps.
  - Because `postToolUse` returns `{ "additionalContext": "..." }` on failure, the agent sees ESLint and Vitest errors immediately on the same turn and fixes them before reporting back.
- **00:52–00:55 (3m Facilitator Demo — Browser Use & Computer Use):**
  - Start `npm run dev` (localhost:4321) and use **Browser use** inside the Copilot app to navigate to the Tailspin Toys homepage, inspect the rendered dark-theme star ratings, and verify there are no console or layout errors.
  - Briefly explain **Computer use (Preview)** for desktop apps outside the browser (e.g., testing native Windows utilities or Electron apps when no CLI/API exists). *(Fallback if Browser use isn't enabled on your build: run `npm run test:e2e` with Playwright + axe-core and show the HTML report.)*

---

### 00:55–01:05 (10m) — Break (5m) + Automations & Agentic Workflows Demo (5m)

- **00:55–01:00:** Hard 5-minute break. Encourage anyone behind to run `node workshop/scripts/workshop.mjs catchup lab-03`.
- **01:00–01:05 (5m Live Demo):**
  1. Open `.github/workflows/weekly-workshop-triage.md` in this repo — a live **GitHub Agentic Workflow (GA)** written in plain Markdown and compiled into a permission-scoped GitHub Actions workflow (`safe-outputs` runs in a separate job so the agent itself only has read permissions!).
  2. Open the **Automations** view in the GitHub Copilot app and show **Copilot Automations**: event/schedule triggers, **cost limits**, and **learning from outcomes** (Universe 2026). Explain the mental model: *Hooks verify while you code; CI verifies on PRs; Automations & Agentic Workflows verify continuously in the background.*

---

### 01:05–01:20 (15m) — Lab 4: CI as the Check & Adaptive Review (12m Lab + 3m Debrief)

- **Setup:** Attendees create the seeded issue (`gh issue create --title "Add getGamesByCategory helper and unit tests" --body-file workshop/exercises/lab-04-issue.md`) and launch a **Cloud session** on it from the GitHub Copilot app.
- **Key Points While Cloud Runs (~3–5 min):**
  - Point to `.github/workflows/copilot-setup-steps.yml` — this pre-installs Node, npm packages, Playwright, and seeds SQLite so the ephemeral Linux sandbox doesn't waste time discovering setup.
  - Highlight **Session continuity**: participants can close their laptop or switch devices and resume the exact cloud session later.
  - When the PR opens, `.github/workflows/run-tests.yml` runs lint, `tsgo` + `astro check`, Vitest, and Playwright. If anything fails, the cloud agent sees CI output and fixes it.
  - Request **Copilot Code Review** (mention **Adaptive review effort (Preview)** on `github.com`, which scales review depth to change risk/complexity, and GA Copilot Code Review for Azure Repos).
- **Mandatory Fallback (for attendees without cloud agent permissions, or GHES/Azure DevOps Repos users):**
  - Have them implement `workshop/exercises/lab-04-issue.md` in a local worktree session, run `npm run lint && npm run typecheck:all && npm run test:unit`, and run **`/review`** (GA in CLI) plus **`/security-review`** (Experimental) locally while watching your pre-staged Cloud Agent PR on screen!

---

### 01:20–01:35 (15m) — Lab 5: Effort & Cost with Copilot Fusion (12m Lab + 3m Debrief)

- **Setup:** Attendees open two clean worktree sessions on `tailspin-toys-new`, paste the exact prompt from `workshop/exercises/lab-05-fusion-task.md`, and run one on **Copilot Fusion — Standard** and the other on **Copilot Fusion — High** (or **Max**).
- **Debrief Talking Points (3m):**
  - Ask the room: *Did Standard already pass all unit tests, lint, and typecheck for this well-scoped helper?* Usually yes!
  - Rule of thumb for teams: default to **Fusion Standard** for well-specified changes with strong tests/hooks; step up to **High / Max** for ambiguous architecture, tricky multi-file debugging, or under-tested legacy code.
  - Enterprise governance note: admins can inspect Fusion's model roster and disable individual models for Fusion without blocking them elsewhere. *(Note time-bound 30% promo only if delivering before 31 Dec 2026.)*

---

### 01:35–01:52 (17m) — Lab 6 (Stretch): Orchestration with Copilot Projects (14m Lab + 3m Debrief)

- **Setup:** Attendees create one **Copilot Project (Preview)** linked to their `tailspin-toys-workshop` repo and paste the multi-stream goal from `workshop/exercises/lab-06-projects-goal.md`.
- **Why Single-Repo Parallel Worktrees Here?** Zero extra template setup in a 15-minute window, while still demonstrating real parallel orchestration (Data layer + Astro UI + Playwright E2E running simultaneously in isolated git worktrees managed by one coordinator).
- **Multi-Repo Discussion Point (for Tech Leads / Architects):** Explain that adding a second repository (for example, a separate API repo + frontend repo, or Terraform infra + app repo) to the same Copilot Project uses the exact same coordinator pattern — the Project dispatches child sessions in each repo, tracks cross-repo dependencies, and surfaces a single status view instead of 5 terminal tabs.
- **Fallback (if Copilot Projects Preview is not enabled for the org):** Run it as a live facilitator demo on screen, or have attendees open 2 manual parallel worktree sessions from the Copilot app sidebar to compare manual tab-juggling vs Project coordination.

---

### 01:52–02:00 (8m) — Wrap-Up: "Start Monday" Playbook & Q&A

Close with four concrete next steps teams can apply on Monday morning:

1. **Give the agent a bigger, verifiable task** (one complete issue with clear acceptance criteria, not 20 micro-prompts).
2. **Audit your CI first** — if CI doesn't catch the bugs your team actually cares about, fix CI before scaling agent autonomy.
3. **Invest once in environment & harness setup** — `copilot-setup-steps.yml`, lean `AGENTS.md`, `.github/hooks/*.json`, and `/sandbox` + managed policies.
4. **Watch where sessions get stuck, then hand those steps to the agent** — turn repeated explanations into `.github/instructions/`, repeated commands into `.github/skills/`, and repeated maintenance into Copilot Automations or Agentic Workflows.
