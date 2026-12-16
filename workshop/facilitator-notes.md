# Facilitator notes

Use [the agenda](agenda.md) for the fixed 120-minute flow and [participant guide](participant-guide.md) as the canvas fallback.

## Preparation

- Dry-run on a representative participant machine and the actual Copilot app build: template copy, app startup, canvas trust and reopening in a new worktree, browser access, hook reload, sandbox command, Projects, cloud PR, and organizational policies. Check current feature status and UI labels against [sources](sources.md).
- Prepare a separate worktree with dependencies installed, a completed integrated orchestration result, a cloud PR with CI results, and browser/computer-use recordings or screenshots for restricted accounts. Label every fallback as a demonstration.
- Prepare a harmless local text file for the computer-use demo. Ask the agent to open it in a native text editor and summarize it without editing. Review native application and permission prompts; never bypass approval.
- Dry-run [Lab 2](labs/lab-02-guardrails-hooks-sandbox.md) in a sandboxed app session: capture a live guard denial, sandbox status, and new hook FAIL/PASS log records. Confirm the sandbox can run the hook's Node subprocesses. Prepare a labeled trace for unavailable features.
- Confirm programmatic tool calling and GitHub issue-reading tools are available, and that the workshop repository has several open `bug` issues with comments. It is preview, off by default, and the model may decide not to use it. If `run_program` does not appear, explain the concept and show a prepared trace rather than claiming success.
- Canvas progress is per workspace. Point out its displayed directory and distinguish confirmation checkboxes from automated checks. If it fails, direct participants to the Markdown guide.

## Talk track

1. **Baseline and sessions:** run the unchanged site; introduce the separately downloaded Copilot app and show the difference between session, checkout, worktree, sandbox, and template copy. Show the VS Code Agents window briefly and compare two attempts using the same acceptance criteria.
2. **Guard, act, verify:** follow the [lab steps](labs/lab-02-guardrails-hooks-sandbox.md). Show the dummy `.env` denial, current sandbox status, and the hook's new FAIL/PASS records alongside the independent test. Explain that a repository hook can be changed or bypassed and does not guarantee secret protection. Auto selects models; Autopilot and tool permissions are separate.
3. **Admin discussion (5 minutes):** identify the organization owner for Copilot feature and model access, managed local sandbox policy, and cloud/Actions permissions. Ask what happens when the agent encounters a blocked path, a hook timeout, or failing CI. Repository-authored hooks are changeable and hook timeout behavior differs from a nonzero hook exit; use centrally managed controls and secret scanning in addition to repository checks. Assign an owner to review the resulting PR rather than treating agent completion as approval. Verify actual policy scope in the customer's environment.
4. **Orchestration:** predefine interfaces, review child diffs, and explicitly integrate and test. If Projects is unavailable, use manual worktrees or the prepared example.
5. **Visual lab:** participants inspect the website with browser use. Demonstrate computer use separately on the native text fixture. If unavailable, show prepared evidence and explicitly label the difference.
6. **Delivery and close:** inspect the task-specific PR, CI and review, or perform the local fallback while showing the prepared PR. Demonstrate a read-only recurring triage automation and explain trigger, permissions, review and cost controls.

## Safety and recovery

Do not run `seed-lab2` over an existing `.env`; it refuses to overwrite it. Do not use the legacy `reset` or catch-up commands without reviewing their overwrites and deletions. If someone loses their place, use the relevant section of the participant guide and resume in the correct checkout. For a failed application startup, resolve the terminal error rather than treating the presence of `tailspin.db` as a running-app check.
