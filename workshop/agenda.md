# Workshop Agenda: From Human-in-the-Loop to Verified, Agent-Driven Outcomes

**Duration:** 120 minutes (74 minutes hands-on / 62% lab time; 90-minute trim option included below)  
**Primary Surface:** GitHub Copilot app (Windows-first instructions; macOS/Linux compatible)  
**Sample Repository:** `dhruv-maker-og/tailspin-toys-new` (Astro 7 static site + Tailwind CSS v4 + Drizzle ORM + Node SQLite + Vitest + Playwright)  
**Audience:** Developers, Tech Leads, and DevOps/SRE engineers

---

## Core Ideas Mapped to GitHub Copilot Capabilities

| # | Agentic Coding Practice | GitHub Copilot Capability | Notes & Verified Gaps |
| --- | --- | --- | --- |
| 1 | **Less manual steering** | **Autopilot mode** in the GitHub Copilot app & CLI + **Copilot Fusion** (Standard, High, Max — GA) | Once harness guardrails exist, switch off step-by-step approvals. Fusion selects and orchestrates models automatically so you pick effort instead of individual models. |
| 2 | **Lean configuration** | Lean `AGENTS.md` + path-scoped `.github/instructions/*.instructions.md` + `.github/skills/` | Replace bloated "IMPORTANT / NEVER" prompt walls with short repo facts, exact verification commands, and scoped instructions loaded only when needed. |
| 3 | **Safety through the harness, not the prompt** | **Local sandboxing** (`/sandbox`, deny-by-default filesystem & network) + **`.github/hooks/*.json` `preToolUse` hooks** (fail-closed) + enterprise **Policy hooks** + **Cloud agent sandbox & firewall** + **Push protection for AI-detected secrets** (Preview) | **Important gap:** Local sandbox settings are stored in user/managed `settings.json`, *not* repository `settings.json`. Commit `.github/hooks/*.json` `preToolUse` hooks to enforce `.env`/SSH blocking across every team member and cloud session. On Windows, if the active sandbox cannot guarantee a denied path, the command fails safely instead of running unsandboxed. |
| 4 | **The agent verifies its own work** | **`postToolUse` hooks** returning `additionalContext` + **`agentStop` hooks** + **Browser use** (in-app) / **Computer use** (Preview) + **GitHub Actions CI** + **Copilot Code Review with Adaptive effort** (Preview) + CLI **`/review`** (GA) & **`/security-review`** (Experimental) | `preToolUse` command hooks are fail-closed on non-zero exit (timeouts are fail-open); `postToolUse` returns `{ "additionalContext": "..." }` on exit `0` so the agent fixes lint/test failures on the same turn. |
| 5 | **Orchestration** | **Copilot Projects** (Preview) coordinating parallel worktree child sessions + **Copilot Automations** (new triggers, cost limits, outcome learning) + **GitHub Agentic Workflows** (GA) | Lab 6 runs parallel worktrees inside a single copy of `tailspin-toys-new` to avoid multi-repo onboarding overhead; the same pattern scales to multiple repositories. |
| 6 | **How to start** | Give a larger verifiable task → harden CI (`run-tests.yml`) → configure `copilot-setup-steps.yml`, network & secrets → convert recurring session sticking points into hooks, skills, or automations | Covered in the closing "Start Monday" playbook. |

---

## Minute-by-Minute Agenda (120 Minutes)

| Time | Length | Segment | Objective | Format | Copilot Surface | Owner | Preview / Caveat Flags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 00:00–00:10 | 10 min | **0. Welcome, Setup & The Shift** | Contrast manual approval loops with harness-enforced, evidence-backed delivery; review Universe & Ignite 2026 capabilities; create template repo & open the **Workshop Guide Canvas**. | Framing + Guided Setup | GitHub Copilot app (Home + Workshop Canvas) | Facilitator + Participants | — |
| 00:10–00:25 | 15 min | **[Lab 1: Lean Configuration](labs/lab-01-lean-config.md)** | Seed a bloated legacy `AGENTS.md`, observe noisy/hesitant behavior, then replace it with a lean `AGENTS.md` + scoped instructions and compare results. | Hands-on Lab (12m) + Debrief (3m) | GitHub Copilot app (Local session) | Participants | — |
| 00:25–00:40 | 15 min | **[Lab 2: Safety Through the Harness](labs/lab-02-guardrails-hooks-sandbox.md)** | Inspect and test `.github/hooks/guard-secrets.json` (`preToolUse`) blocking `.env`/SSH keys, configure `/sandbox`, and switch safely to **Autopilot mode**. | Hands-on Lab (12m) + Debrief (3m) | GitHub Copilot app + CLI `/sandbox` | Participants | Windows sandbox policy caveat; Push protection for AI-detected secrets (Preview); AI Scan (Preview); Security extension (Preview, no GHES) |
| 00:40–00:55 | 15 min | **[Lab 3: The Self-Verification Loop](labs/lab-03-verification-loop.md)** | Enable `.github/hooks/verify-on-edit.json` (`postToolUse` on `edit\|create`), seed a failing Vitest test, and watch the agent self-correct. Close with a 3-min visual UI check demo. | Hands-on Lab (12m) + Live Demo (3m) | GitHub Copilot app (Local session + Browser use) | Participants + Facilitator | Browser use (in-app); Computer use (Preview) |
| 00:55–01:05 | 10 min | **Break + Automations & Agentic Workflows Demo** | 5-min stretch break, followed by a 5-min walkthrough of `.github/workflows/weekly-workshop-triage.md` (Agentic Workflows) and **Copilot Automations** (triggers, cost limits, learning from outcomes). | Break (5m) + Demo (5m) | GitHub Copilot app (Automations) + GitHub.com (Actions) | Facilitator | Copilot Automations updates (Universe 2026); Agentic Workflows (GA) |
| 01:05–01:20 | 15 min | **[Lab 4: CI as the Check & Adaptive Review](labs/lab-04-ci-cloud-adaptive-review.md)** | Launch an isolated Cloud session on a seeded issue (`copilot-setup-steps.yml`); verify session continuity, GitHub Actions feedback (`run-tests.yml`), and **Adaptive Code Review** (or local `/review` fallback). | Hands-on Lab (12m) + Debrief (3m) | GitHub Copilot app (Cloud session) + GitHub.com PR | Participants | Session continuity; Adaptive review effort (Preview); `/security-review` (Experimental); Cloud sessions unavailable on GHES & Azure DevOps Repos |
| 01:20–01:35 | 15 min | **[Lab 5: Effort & Cost with Copilot Fusion](labs/lab-05-fusion-effort-cost.md)** | Run the exact same Tailspin Toys feature prompt in two clean worktree sessions at **Copilot Fusion Standard** vs **High** (or **Max**); compare quality, edge-case coverage, turns, and AI credits. | Hands-on Lab (12m) + Debrief (3m) | GitHub Copilot app (Model Picker: Copilot Fusion) | Participants | Copilot Fusion (GA; 30% paid-plan promo runs through 31 Dec 2026) |
| 01:35–01:52 | 17 min | **[Lab 6 (Stretch): Orchestration with Copilot Projects](labs/lab-06-orchestration-projects.md)** | Use one **Copilot Project** on `tailspin-toys-new` to decompose a feature into parallel worktree child sessions (data layer, Astro UI, Playwright E2E) monitored from one coordinator. | Stretch Lab or Guided Demo (14m) + Debrief (3m) | GitHub Copilot app (Copilot Projects) | Participants / Facilitator | Copilot Projects (Preview) |
| 01:52–02:00 | 8 min | **Wrap-Up: "Start Monday" Playbook & Q&A** | Walk through the 4-step rollout checklist, enterprise governance notes (managed policy hooks, GHES/ADO parity), and open Q&A. | Closing | GitHub Copilot app + Workshop Canvas | Facilitator | — |

---

## Adapting to 90 Minutes

If a customer only has **90 minutes**, keep hands-on time above 50% (48 minutes = 53%):

1. Keep **Welcome (8m)** + **Labs 1, 2, 3, and 4** at 12 minutes each (**48m hands-on**).
2. Convert **Lab 5 (Copilot Fusion)** into a **6-minute side-by-side facilitator demo** using two pre-run worktrees.
3. Convert **Lab 6 (Copilot Projects)** + **Automations Demo** into a **12-minute orchestration showcase**.
4. Keep **Break (5m)**, **Debriefs (6m)**, and **Wrap-Up (5m)**.

---

## Catch-Up Safety Net

Every lab is scoped to 10–15 minutes and includes two catch-up paths so nobody gets left behind:

- **Instant local snapshot** (works offline, zero git branch switching):
  ```powershell
  node workshop/scripts/workshop.mjs catchup lab-03
  ```
- **Git catch-up branches** (when published by the facilitator via `workshop/scripts/publish-catchup-branches.ps1`):
  ```powershell
  git checkout catchup/lab-03
  ```
