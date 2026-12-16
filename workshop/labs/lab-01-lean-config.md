# Lab 1: Sessions and worktrees

**Time:** 15 minutes. Complete [setup](../prereq-checklist.md) first. Use your own workshop repository, not a production checkout.

Developers often work on several independent tasks at once. Copilot's **Auto** model selection can help scale that work across sessions; it does not eliminate the need to review results. Each session is a conversation, while a worktree is a separate folder and branch. Neither is a sandbox.

## 1. Record your starting point

In a terminal in your original checkout, run:

```powershell
git rev-parse --show-toplevel
git branch --show-current
git status --short
```

Record the folder, branch, and any existing changes. Do not discard anyone's work.

## 2. Start a Copilot app session

1. In the separately installed **GitHub Copilot app**, choose **New session**, your repository, **This computer**, **New worktree**, and the intended base branch. Trust the repository only if you trust its code.
2. Select **Auto** from the model selector if available. Auto selects a model; **Autopilot** is a separate session mode, and tool approvals and sandbox settings are separate controls. Leave managed settings and approvals in place.
3. Send this prompt:

   > In this session's worktree, add a short welcoming sentence to the home page. Show the absolute working directory, branch and diff. Do not commit or push.

4. Open the session's changes/diff and inspect the folder and branch. Re-run `git status --short` in the original checkout. The new change should be in the worktree, not the original folder. It has not been merged.
5. To see parallelism, start another bounded task in a **different** worktree, or watch the facilitator do so. Switch between the sidebar sessions and review each diff. Avoid asking both sessions to change the same lines; integration is a separate step.

Ignored files, dependencies and the local database may be absent from a new worktree. Note this worktree's path and resume it for [Lab 2](lab-02-guardrails-hooks-sandbox.md). Open the Workshop Guide canvas again in that session if using it; its checkboxes are not evidence of execution.

## 3. Facilitator: VS Code Agents window

1. In VS Code, choose **Open in Agents** in the title bar, or use **Chat: Open Agents window** in the Command Palette.
2. Show the session list, create or select two independent sessions, and point out each session's workspace and changes. Show **Auto** in the model selector if available.
3. If model comparison is available in this Agents window, run the same small task and acceptance criteria with two available models. Compare their diffs and verification rather than treating a model name as proof of quality. Otherwise show the two separate sessions as a fallback; do not claim a comparison ran.

**Takeaway:** Auto can help manage model selection across parallel work; worktrees separate edits, not access. Next add guardrails and observable verification.
