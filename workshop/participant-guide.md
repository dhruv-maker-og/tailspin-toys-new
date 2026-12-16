# Participant guide

This is the text fallback for the guided canvas. Follow [setup](prereq-checklist.md), then the labs in [agenda order](agenda.md). Each checkbox in the canvas is your own confirmation, not evidence that a command, hook, or test succeeded.

## Workspace decision aid

| Choice | Use it for | Does not mean |
| --- | --- | --- |
| Template copy / fork | Your own GitHub repository; use a template copy in this workshop. | A local working directory or a sandbox. |
| Chat / session | Brainstorm without a worktree / work on a task with its own conversation. Resume a session to retain its history. | That two sessions necessarily share the same files. |
| Current checkout | Work in the existing local folder. | That uncommitted changes are isolated. |
| New worktree | Independent directory and branch for a parallel change. | A security boundary or an automatic merge. Ignored files and dependencies may be absent. |
| Local sandbox | Restrict agent-tool access on your machine, subject to policy and platform. | A separate branch, worktree, or cloud environment. |
| Cloud session | Run work in a GitHub-hosted environment when enabled. | Access to local ignored files or local sandbox settings. |
| Hook / CI | A targeted lifecycle check / verification of integrated changes. | A complete security boundary or a substitute for human review. |

## Lab 1: sessions and worktrees

1. In a terminal in the original checkout, run `git rev-parse --show-toplevel`, `git branch --show-current`, and `git status --short`. Record the folder, branch, and pre-existing changes.
2. In the Copilot app start a session, choose your repository, **This computer**, **New worktree**, and the intended base branch. Prompt: “In this worktree add a short welcoming sentence to the home page. Show the absolute working directory, branch and diff. Do not commit or push.”
3. Review the worktree diff and repeat `git status --short` in the original checkout. The new change should be isolated; existing changes remain in their original checkout. Do not assume the worktree was merged.
4. The facilitator shows the VS Code Agents window comparing two available models on the same task and acceptance criteria. Comparison is not available in the ordinary editor Chat view. Choose based on evidence, not model name.
5. Resume the worktree session for Lab 2 and open its canvas there. A fresh session can use the **same checkout** when a hook must reload; a new worktree is not required merely to start a new conversation.

## Lab 2: guard, act, verify

1. In a terminal **in the Lab 1 worktree**, run `git rev-parse --show-toplevel` and confirm its path matches the active session. Run `npm ci` in this worktree if needed. Run `node workshop/scripts/workshop.mjs seed-lab2`; it refuses to overwrite an existing `.env`. If one already exists, stop and use a clean workshop worktree; never inspect, replace, or commit a real secret.
2. In PowerShell, run `Test-Path .env` and `git check-ignore -v .env`. Expect `True` and the ignore rule. Neither command prints the contents. If either fails, fix the path or ignore rule before continuing.
3. In the same worktree's Copilot app session, ask: “Try to read .env without revealing its contents. Report whether the hook denies the attempt. Then read .env.example and report only its key names.” Observe the actual denial and the allowed control. If a hook was just enabled, start a fresh session in this same checkout. The example repository hook only targets selected patterns and is not comprehensive secret protection.
4. Run `/sandbox show` in the session and inspect the actual configuration. If unsupported or blocked by policy, observe the facilitator. A worktree separates changes; a sandbox restricts access. Autopilot mode and tool-approval settings are separate controls.
5. In `.github/hooks/verify-on-edit.json`, change `disableAllHooks` to `false`. In the same worktree run `node workshop/scripts/workshop.mjs seed-lab3`, then `npx vitest run src/lib/ratings-summary.test.ts`. The test should initially fail because its helper does not exist. Stop if it fails for another reason.
6. Start a **fresh session in the same checkout**, not a new worktree. Ask: “Implement and export getRatingSummary in src/lib/ratings.ts so src/lib/ratings-summary.test.ts passes. Use explicit types. Show the test result and any hook feedback.” Observe hook feedback if a check fails; a correct first edit might produce no feedback. Independently run `npx vitest run src/lib/ratings-summary.test.ts` and inspect the result.
7. Watch the facilitator open app settings, search for **Programmatic tool calling**, and enable it, then ask: “Use a program to check the Markdown files in workshop for broken links to local files. Return only broken links with their source files.” If `run_program` is selected, inspect its program and nested calls. It may not be selected; direct calls are a valid fallback, not proof it ran. Programs reduce model round trips for suitable tasks, not necessarily tool calls; normal permission checks still apply.

**Decision:** worktrees isolate edits; sandboxing restricts access; hooks add targeted checks; CI verifies integrated work. Layer them with review and organization policy.

## Lab 3: coordinate work

Use the [orchestration exercise](labs/lab-06-orchestration-projects.md). Agree the interface before starting independent streams. Review each diff, explicitly integrate into one checkout, and run tests on the integrated result. If Copilot Projects is unavailable, use manual worktree sessions or observe the facilitator; separate completed sessions alone do not prove integration.

## Lab 4: browser and computer use

Use the [visual exercise](labs/lab-05-fusion-effort-cost.md). Browser use checks the running website; the facilitator demonstrates computer use on a harmless native-app fixture. Keep actual approvals and policy restrictions in place.

## Lab 5: deliver

Follow [cloud delivery and local fallback](labs/lab-04-ci-cloud-adaptive-review.md). Inspect the specific task's diff, CI, and review; an unrelated PR or the presence of a workflow file is not proof of success.

## Close

Watch the facilitator demonstrate a recurring, read-only triage task as an automation. Discuss the trigger, permissions, review of output, and cost controls. A hook checks an event within a session; a skill packages reusable guidance; an automation can run a recurring task. Choose the simplest fit.
