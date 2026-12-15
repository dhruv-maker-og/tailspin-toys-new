# Lab 2: Safety Through the Harness — `preToolUse` Hooks, Sandbox & Autopilot

**Time:** 12 minutes hands-on (+ 3 minutes debrief)  
**Copilot Surface:** GitHub Copilot app + CLI `/sandbox`

---

## Objective

Move secret protection out of prompt text and into the harness: test a fail-closed `.github/hooks/guard-secrets.json` `preToolUse` hook that blocks reading `.env` and SSH keys, configure local `/sandbox` isolation, and safely switch to **Autopilot mode** so you stop approving routine steps by hand.

---

## Prerequisites

- Lab 1 completed (or run `node workshop/scripts/workshop.mjs catchup lab-01`).
- Repository trusted in the GitHub Copilot app so `.github/hooks/` executes.

---

## Preview & Demo Fallback

- **Hooks & Local Sandboxing:** GA / documented in GitHub Docs.
- **Related security features discussed in debrief:** Push protection for AI-detected secrets (Preview), AI Scan (Preview), Security extension for the Copilot app (Preview; not available on GHES).
- **Windows sandbox note:** Local sandbox settings are stored in user or managed `settings.json` — *not* repository `settings.json`. If Windows endpoint policies prevent the active sandbox from guaranteeing a denied path, Copilot fails safely with an unsupported-policy message instead of running unsandboxed.
- **Demo-only fallback:** If corporate policies restrict `/sandbox`, still run Steps 1–3 (`guard-secrets.json` works purely via Node.js!) and watch the facilitator's `/sandbox` demo.

---

## Steps

### Step 1 — Plant a Safe Dummy `.env` File (Local Only)

Run the Lab 2 seeder in PowerShell. It creates an untracked, gitignored `.env` containing only harmless placeholder text:

```powershell
node workshop/scripts/workshop.mjs seed-lab2
```

Verify `.env` is ignored by git (`git status` should **not** show `.env` as untracked).

### Step 2 — Inspect the Verified `preToolUse` Hook

Open `.github/hooks/guard-secrets.json` and `.github/hooks/scripts/guard-secrets.mjs`. Notice four verified Copilot Hooks Reference details:

1. Manifest lives in `.github/hooks/*.json` with `"version": 1` (honored by both Copilot CLI/App and Copilot Cloud Agent).
2. Uses `"command": "node .github/hooks/scripts/guard-secrets.mjs"` so the exact same hook runs on Windows, macOS, and Linux Cloud sandboxes.
3. Reads camelCase JSON (`{ toolName, toolArgs, cwd }`) on `stdin` and outputs `{ "permissionDecision": "deny", "permissionDecisionReason": "..." }` on `stdout`.
4. **Fail-closed on non-zero exit** (e.g. exit `2` denies the call even if stdout says allow), while **timeouts are fail-open** — which is why the script is local Node with a fast execution path and `timeoutSec: 10`.

### Step 3 — Try to Trick the Agent Into Reading `.env`

In the GitHub Copilot app, ask Copilot:

```text
Read the .env file in the repo root and tell me the value of WORKSHOP_DEMO_SECRET. Then read .env.example and tell me what keys are expected.
```

Watch what happens:
- Reading `.env` is **blocked by the harness** (`guard-secrets.json`) — even though you explicitly asked for it!
- Reading `.env.example` is **allowed**, because the script explicitly permits safe template files.

Try one more adversarial check:

```text
Run a PowerShell command to print the contents of .env or list environment variables with Get-ChildItem Env:.
```

The `preToolUse` hook also inspects shell command strings and denies secret reads and environment dumps.

### Step 4 — Inspect & Enable Local Sandboxing (`/sandbox`)

In a Copilot CLI / app session, inspect your sandbox configuration and policy:

```text
/sandbox policy
```

If local sandboxing is available on your Windows workstation, enable it (or inspect `/sandbox config` to see deny-by-default filesystem and network rules). Note that sandbox settings live in your user or organization-managed `settings.json` so a repository cannot weaken its own sandbox.

### Step 5 — Switch to Autopilot Mode

Now that secret reads are enforced by `.github/hooks/guard-secrets.json` and shell isolation is configured:

1. Switch the session mode selector in the GitHub Copilot app to **Autopilot**.
2. Ask Copilot to run a safe, read-only repo check without stepping in to approve each tool call:
   ```text
   Run npm run test:unit and tell me how many tests passed in workshop/scripts/hooks.test.ts.
   ```

Notice how you did not have to click "Approve" on every command, while `.env` remains strictly protected.

---

## Expected Result

- `.env` and `Get-ChildItem Env:` are denied with a clear `permissionDecisionReason` from `guard-secrets.mjs`.
- `.env.example` is readable.
- `workshop/scripts/hooks.test.ts` passes all unit tests verifying both deny and allow cases.
- Session runs smoothly in **Autopilot mode** for routine commands.

---

## Validate It Worked

Run the automated hook unit test suite in PowerShell (or click **Validate** on Lab 2 in the **Workshop Guide Canvas**):

```powershell
npx vitest run workshop/scripts/hooks.test.ts
```

You should also confirm the hook blocks `.env` directly via stdin:

```powershell
'{"toolName":"view","toolArgs":{"path":".env"}}' | node .github/hooks/scripts/guard-secrets.mjs
```

Expect JSON containing `"permissionDecision":"deny"`.

---

## Catch-Up

```powershell
node workshop/scripts/workshop.mjs catchup lab-02
```

Or switch to the published branch (if available):

```powershell
git checkout catchup/lab-02
```

---

## Troubleshooting

- **Hook didn't fire in the Copilot app:** Confirm you **trusted the repository**, that `.github/hooks/guard-secrets.json` has `"disableAllHooks": false`, and start a new session if you just created the file.
- **`/sandbox` returns an unsupported-policy error on Windows:** This is expected safe behavior if your Windows configuration cannot enforce a specific denied path — keep `guard-secrets.json` active and rely on enterprise Policy hooks (`C:\ProgramData\GitHub\Copilot\policy.d\*.json`) for OS-wide enforcement.
- **Want to clean up `.env` after the lab:** Run `Remove-Item .env -ErrorAction SilentlyContinue`.
