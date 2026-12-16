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

Follow the full [sessions and worktrees walkthrough](labs/lab-01-lean-config.md), including Auto model selection, the Copilot app, and the VS Code Agents window. Resume the worktree for Lab 2.

## Lab 2: guard, act, verify

Follow the full [guard, act, verify walkthrough](labs/lab-02-guardrails-hooks-sandbox.md). Capture the live preToolUse denial, active sandbox evidence, postToolUse FAIL/PASS records and independent test result separately. The facilitator demonstrates programmatic tool calling with open bug issues.

**Decision:** worktrees isolate edits; sandboxing restricts access; hooks add targeted checks; CI verifies integrated work. Layer them with review and organization policy.

## Lab 3: coordinate work

Use the [orchestration exercise](labs/lab-06-orchestration-projects.md). Agree the interface before starting independent streams. Review each diff, explicitly integrate into one checkout, and run tests on the integrated result. If Copilot Projects is unavailable, use manual worktree sessions or observe the facilitator; separate completed sessions alone do not prove integration.

## Lab 4: browser and computer use

Use the [visual exercise](labs/lab-05-fusion-effort-cost.md). Browser use checks the running website; the facilitator demonstrates computer use on a harmless native-app fixture. Keep actual approvals and policy restrictions in place.

## Lab 5: deliver

Follow [cloud delivery and local fallback](labs/lab-04-ci-cloud-adaptive-review.md). Inspect the specific task's diff, CI, and review; an unrelated PR or the presence of a workflow file is not proof of success.

## Close

Watch the facilitator demonstrate a recurring, read-only triage task as an automation. Discuss the trigger, permissions, review of output, and cost controls. A hook checks an event within a session; a skill packages reusable guidance; an automation can run a recurring task. Choose the simplest fit.
