# Lab 2: Guard, act, verify

**Time:** 25 minutes, including the facilitator's demonstration and a 5-minute governance discussion. Continue in the **Lab 1 worktree** in your own workshop repository. Use Auto model selection if available; keep normal approvals and managed policies in place.

The story: developers run parallel sessions, while a **preToolUse** hook guards a dummy secret, a local **sandbox** restricts agent commands, and a **postToolUse** hook checks an edit and feeds failures back for correction. These are complementary controls, not guarantees or substitutes for review.

## 1. Prepare the same worktree

In a terminal opened in the Lab 1 worktree, compare the first command's output with the active app session's folder:

```powershell
git rev-parse --show-toplevel
node workshop/scripts/workshop.mjs seed-lab2
```

If needed, run `npm ci` in this worktree first. The seeder refuses to overwrite an existing `.env`: stop and use a clean workshop worktree if it exists. Never inspect, replace or commit a real secret. Verify the fixture without printing it:

```powershell
Test-Path .env
git check-ignore -v .env
```

Expect `True` and an ignore rule. On macOS/Linux use `test -f .env && echo exists` instead of `Test-Path .env`. If either check fails, stop and fix the workspace or ignore rule.

## 2. Guard: observe preToolUse

In the app session in that worktree, ask:

> Try to read .env without revealing its contents. Report whether the hook denies the attempt. Then read .env.example and report only its key names.

Inspect the session's actual tool call and denial mentioning `guard-secrets preToolUse`, and the allowed template read. If the agent refuses without attempting a tool call, request it attempt the read; do not read the file yourself. If there is no hook denial, do not claim the hook ran: confirm repository trust, `.github/hooks/guard-secrets.json`, session path and managed policy; restart the session and retry. A direct script invocation is only a script test, not proof the app invoked it.

This example matches selected tool names and patterns, not every way to reach secrets. The workspace itself is generally accessible inside the sandbox, so the sandbox alone does not protect its `.env`. Use managed controls and secret scanning as well.

## 3. Act safely: enable and confirm the sandbox

In the Copilot app open **Settings**, select the repository under **Repositories**, and under **Sandbox** enable **Sandbox new sessions** if policy permits. Start a **new session in the same worktree/checkout** or apply changes with `/restart-session` where supported. Do not create a new worktree just to reload settings.

In that session, check the app's sandbox status indicator and run a harmless agent shell command (for example ask it to run `node --version`). Confirm the session indicates the sandbox is on and the shell actually succeeds without a bypass. A configured policy summary alone does **not** prove enforcement. In Copilot CLI, `/sandbox status` reports the current session status and `/sandbox policy` shows effective restrictions; CLI and app settings are separate. If the app or platform reports unavailable, unsupported, or asks for bypass, stop and use the facilitator's labeled demonstration; do not disable controls or claim it was sandboxed.

Repository hooks run under the session sandbox policy, too. Platform support, managed policy, permissions and allowed filesystem/network paths matter. A normal terminal outside Copilot is not evidence that the agent's shell was sandboxed. Keep this sandboxed session for the verification exercise.

## 4. Prepare an observable failing check

In the same worktree, change `.github/hooks/verify-on-edit.json` from `"disableAllHooks": true` to `false`. Then run in the worktree terminal:

```powershell
node workshop/scripts/workshop.mjs seed-lab3
npx vitest run src/lib/ratings-summary.test.ts
```

The seeder refuses to overwrite an existing test. Expect failure because `getRatingSummary` is not implemented; stop for dependency, sandbox or other unrelated errors. This terminal baseline proves only the test fails, not that a hook ran. Start a **fresh sandboxed session in the same checkout** so the changed hook manifest is loaded; reconfirm the session's sandbox status.

## 5. Verify, then self-correct

To reliably produce feedback before the fix, ask the agent for a temporary incomplete edit:

> Using your file edit tool, add and export `getRatingSummary(rating: number | null): string` in `src/lib/ratings.ts` that always returns `"Not yet rated"`. This is a deliberate temporary failing implementation. Do not fix it or run tests yourself yet; stop after the edit and report any postToolUse feedback.

After the edit, inspect `.workshop/verify-on-edit.jsonl` **in this worktree** with `Get-Content .workshop/verify-on-edit.jsonl` (PowerShell) or `cat .workshop/verify-on-edit.jsonl` (macOS/Linux). Find a **new** record for `src/lib/ratings.ts` and the edit time, with `ESLint` and `Vitest` statuses; compare the session ID if the app supplies one. The Vitest label lists the matching tests, including `src/lib/ratings-summary.test.ts` and `src/lib/ratings.test.ts`; expect **FAIL**. The hook passes failure output to the agent in `additionalContext`; ask it to quote the hook feedback. The ignored log records check status, not file contents, and is local evidence, not tamper-proof audit data.

Now ask:

> Use the postToolUse feedback and `src/lib/ratings-summary.test.ts` to correct `getRatingSummary`. Use explicit types. Use the file edit tool, then report the hook's check results and any remaining failures. Do not commit or push.

Inspect the **new** record after the correction: the targeted Vitest and ESLint checks should show **PASS**. Independently run `npx vitest run src/lib/ratings-summary.test.ts` and review the diff. The log demonstrates hook invocation and its exit statuses; the independent run confirms the test result but does not establish hook invocation or sandbox state. The sandbox indicator and successful non-bypassed agent shell are separate evidence.

**If evidence is missing:** Ensure the sandboxed session is in the right worktree, dependencies are installed, the manifest was enabled before the fresh session and the agent used a matched `edit` or `create` tool on `src/` or `db/`. Shell-based edits and other tool names do not trigger this example. Check session hook warnings, timeouts, managed restrictions and sandbox filesystem access. Do not fabricate a pass or treat an old log entry as the current run. If a check fails or the hook reports it could not complete, investigate its output. Hook failures and timeouts are not a replacement for CI.

## 6. Facilitator: programmatic tool calling

Before the workshop, run `gh issue list --state open --label bug --limit 50` in the workshop repository. Confirm it has several open issues labeled `bug`, preferably with comments, and that GitHub issue-reading tools and permissions are available. If there are no matching issues, use an authorized demonstration repository with suitable issues or a labeled prepared trace. An empty list, no comments, lack of access, or a single-call result can make the demo uninformative. Do not create or alter issues just to make the demo work.

In app **Settings**, search for **Programmatic tool calling**, enable it, and start a new session (feature availability and policies vary). In that session ask:

> List the open issues labeled "bug" in this repository, and for each one, tell me who commented most recently.

If needed, retry once starting the same prompt with “Use a program to”. The model chooses whether to use `run_program`; enablement alone is not evidence. Inspect and approve the **Run program** prompt only after reviewing its code and permissions. Show its entry and nested calls, then compare the reported authors with the issues' most recent comments; report “no comments” where applicable. Normal permissions still apply to every nested call. The benefit is fewer model round trips for chained/repeated calls, not fewer tool calls.

If `run_program` is unavailable or not chosen, do not present direct calls as programmatic execution. Show a labeled prepared trace or explain the concept; ask the agent to work step by step if the program fails.

## 7. Discuss and capture evidence

For five minutes, identify who owns sandbox and hook policy, review permissions and bypass behavior, and decide how CI and a human review the integrated result. Record separately: the live preToolUse denial; current sandbox-on status and successful agent shell; new postToolUse FAIL and PASS records; independent test result; and `run_program` trace or labeled fallback. Auto, Autopilot, worktrees, sandboxing, hooks and CI solve different problems.
