# Official Sources & Verification Notes

Every capability, hook contract, and Universe/Ignite 2026 announcement referenced in this workshop links to an official GitHub Docs or GitHub Changelog source below. Items whose exact UI wording or availability depends on the latest Copilot app build are explicitly marked **`TO VALIDATE`**.

---

## Core Copilot Harness, Hooks, Sandboxing & Custom Instructions

| Topic | Official Source | Verified Details Used in Workshop |
| --- | --- | --- |
| **GitHub Copilot Hooks Reference** | https://docs.github.com/en/copilot/reference/hooks-reference | `.github/hooks/*.json` (`version: 1`), `preToolUse` (`permissionDecision`: `allow`/`deny`/`ask`, fail-closed on non-zero exit / exit `2`, **fail-open on timeout**), `postToolUse` (`additionalContext`, `matcher` regex `^(?:PATTERN)$`), `disableAllHooks`, `command` cross-platform fallback, Policy hooks (CLI only), Cloud agent Linux sandbox rules. |
| **Using Hooks with GitHub Copilot CLI** | https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-hooks | Hook authoring workflow and troubleshooting sandboxed hooks. |
| **Understanding Local Sandboxing** | https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/understanding-local-sandboxing | Deny-by-default filesystem policy (read-only vs denied), allow dev tool access, `/sandbox config`, `/sandbox policy`, managed settings baseline. |
| **Configuring Local Sandbox Settings** | https://docs.github.com/en/copilot/how-tos/cloud-and-local-sandboxes/configuring-local-sandbox-settings | Sandbox settings live in user/managed `settings.json` (not repo `settings.json`); Windows denied-path fail-safe behavior (fails with unsupported-policy message rather than running unsandboxed). |
| **Customize Copilot for Your Project** | https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-copilot-overview | Repository custom instructions (`AGENTS.md`, `.github/copilot-instructions.md`, `.github/instructions/*.instructions.md`). |
| **Using Copilot Cloud Agent & `copilot-setup-steps.yml`** | https://docs.github.com/en/copilot/tutorials/cloud-agent/improve-a-project | Pre-installing dependencies in `.github/workflows/copilot-setup-steps.yml` (`workflow_dispatch`, job named `copilot-setup-steps`). |
| **GitHub Copilot CLI GA (including `/review` & `/diff`)** | https://blog.github.com/changelog/2026-02-25-github-copilot-cli-is-now-generally-available/ | Verifies **`/review`** (local staged/unstaged change review in CLI) and **`/diff`** are GA — resolves the earlier `TO VALIDATE` item for local code review in the CLI. |

---

## Universe 2026 (28 Oct 2026) & Ignite 2026 (17 Nov 2026) Updates

| Feature | Status (as of 14 Dec 2026) | Official Source |
| --- | --- | --- |
| **GitHub Copilot Fusion** (Standard, High, Max; 30% paid-plan discount through 31 Dec 2026) | GA | https://github.blog/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/ |
| **GitHub Agentic Workflows** (Markdown workflows compiled to GitHub Actions) | GA | https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/ |
| **Copilot Automations** (cloud execution, triggers, cost limits, outcome learning) | GA / Universe 2026 updates | https://github.blog/changelog/2026-10-28-create-and-manage-copilot-automations-in-visual-studio-code/ & https://github.blog/changelog/label/copilot/ |
| **Computer use** (desktop app interaction) | Preview | https://github.blog/changelog/label/copilot/ (Oct 2026: "GitHub Copilot can now interact with desktop apps with computer use") |
| **GitHub Copilot app — Microsoft Ignite releases** (Azure DevOps repos preview without cloud sessions, GHES GA, Browser use in app) | Mixed (GHES GA; ADO Preview) | https://github.blog/changelog/label/copilot/ (17 Nov 2026: "GitHub Copilot app, Microsoft Ignite releases") |
| **Copilot Code Review: Adaptive effort & secret detection** | Preview (`github.com` Adaptive effort); GA (Azure Repos code review) | https://github.blog/changelog/label/copilot/ (17 Nov 2026: "Copilot code review: Adaptive effort, secret detection, and more") & https://github.blog/changelog/2026-06-02-shape-copilot-code-review-around-your-team/ |
| **AI Scan for pull requests** | Preview | https://github.blog/changelog/month/09-2026/ |
| **Copilot Projects, Security extension (no GHES), Push protection for AI-detected secrets, Copilot Connectors, Session continuity, Copilot harness default in VS Code, Agentic autofix (15 Oct)** | Verified against GitHub Changelog (14 Dec 2026) | https://github.blog/changelog/label/copilot/ |

---

## Items Marked `TO VALIDATE` Before Live Customer Delivery

Check these on your live GitHub Copilot app build during your dry run (24 hours before delivery):

1. **Exact UI menu labels** for enabling **Copilot Projects (Preview)**, **Browser use**, **Computer use**, and **Copilot Automations** cost limits / outcome learning in the current Copilot app release (`TO VALIDATE`).
2. **`/security-review` slash command status** — confirm whether it remains labeled *experimental* or moved to preview/GA in the attendees' CLI version (`TO VALIDATE`).
3. **Exact per-session AI credit display location** in the Copilot app UI for Lab 5's Fusion Standard vs High/Max comparison (`TO VALIDATE`).
4. **Copilot Fusion 30% discount end date** — confirmed through 31 Dec 2026 in the Oct 28 changelog; omit or update after 31 Dec 2026 (`TO VALIDATE` for 2027 deliveries).
5. **Windows local sandbox capability** on the customer's corporate Windows image (some locked-down endpoint agents restrict OS sandbox primitives; verify `/sandbox policy` works cleanly on a customer-representative laptop — `TO VALIDATE`).
