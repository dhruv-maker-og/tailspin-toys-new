# Lab 4: CI as the Check — Cloud Agent, Session Continuity & Adaptive Review

**Time:** 12 minutes hands-on (+ 3 minutes debrief)  
**Copilot Surface:** GitHub Copilot app (Cloud session) + GitHub.com Pull Request & Actions

---

## Objective

Delegate a complete GitHub Issue to an isolated **Copilot Cloud session**, observe how `.github/workflows/copilot-setup-steps.yml` and `.github/workflows/run-tests.yml` act as the verification harness while you do other work (with **Session continuity**), and review the resulting pull request using **Copilot Code Review** (with **Adaptive review effort**).

---

## Prerequisites

- Your `tailspin-toys-workshop` repository is hosted on `github.com` with **GitHub Actions** and **Copilot in the cloud** enabled.
- `gh auth status` shows you are logged into your GitHub account.

---

## Preview & Demo Fallback

- **Preview / Platform notes:**
  - **Session continuity for cloud sessions** (Universe 2026): lets you close your laptop or switch devices and resume the exact cloud session.
  - **Adaptive review effort** for `github.com` PR reviews is in **Preview** (Ignite 2026); Copilot Code Review for **Azure Repos** is **GA**.
  - **Cloud sessions are NOT available** on GitHub Enterprise Server (GHES) or Azure DevOps Repos.
- **Mandatory Demo / Local Fallback (for attendees without cloud permissions, or on GHES/ADO):** Follow **Fallback Track B** below using a local worktree session + CLI **`/review`** (GA) and **`/security-review`** (Experimental) while watching the facilitator's live Cloud Agent PR on screen.

---

## Track A — Cloud Session (Primary Path on `github.com`)

### Step 1 — Inspect the Cloud Environment & CI Workflows

Take 60 seconds to open two files in your repo:
1. `.github/workflows/copilot-setup-steps.yml` — installs Node, runs `npm ci`, installs Playwright browsers, and runs `npm run db:setup` before the cloud agent starts.
2. `.github/workflows/run-tests.yml` — runs ESLint, `tsgo` + `astro check`, Vitest unit tests, and Playwright E2E checks on every pull request.

Notice that `.github/hooks/guard-secrets.json` also runs inside the Cloud Agent Linux sandbox because it uses `"command": "node ..."`.

### Step 2 — Create the Seeded Issue

In PowerShell, create a GitHub Issue in your `tailspin-toys-workshop` copy from the pre-written spec:

```powershell
gh issue create --title "Add getGamesByCategory helper and unit tests" --body-file workshop/exercises/lab-04-issue.md
```

Copy the returned issue number (for example `#1`).

### Step 3 — Start an Isolated Cloud Session

In the **GitHub Copilot app**:
1. Open the issue you just created (or click **New session** → **Cloud** targeting your `tailspin-toys-workshop` repo).
2. Ask Copilot to implement the issue end to end:
   ```text
   Implement issue #1 (Add getGamesByCategory helper and unit tests). Follow AGENTS.md, keep db injectable, add focused Vitest unit tests, and ensure lint, typecheck:all, and unit tests pass before opening a pull request.
   ```
3. Notice you can switch tabs or close your laptop — **Session continuity** keeps the cloud session running and lets you reconnect anytime.

### Step 4 — Review the Evidence (CI + Adaptive Code Review)

Once the draft PR opens on GitHub:
1. Inspect the **GitHub Actions** checks (`run-tests.yml` and `workshop-hooks-check.yml`). If a check fails, watch the cloud agent read the failure logs and push a fix automatically — *CI is the check, not your eyeballs*.
2. Request **Copilot Code Review** on the PR (if not auto-requested). With **Adaptive review effort (Preview)** on `github.com`, Copilot adjusts review depth based on change complexity.
3. Review the PR summary, green CI checks, and Copilot Code Review comments as the human reviewer.

---

## Track B — Local Fallback (No Cloud Permissions, GHES, or Azure DevOps Repos)

If you cannot launch Cloud sessions in your org:

1. Open a new local worktree session in the GitHub Copilot app and paste the contents of `workshop/exercises/lab-04-issue.md`.
2. Let Copilot implement `getGamesByCategory` and its unit tests in **Autopilot mode**.
3. Run the same CI checks locally:
   ```powershell
   npm run lint
   npm run typecheck:all
   npm run test:unit
   ```
4. Run local code review directly in the Copilot CLI / app session:
   ```text
   /review
   ```
   *(Verified GA in Copilot CLI!)*
5. *(Optional)* Run the experimental security check on your diff:
   ```text
   /security-review
   ```
   *(`TO VALIDATE`: confirm whether `/security-review` is still labeled experimental in your CLI version.)*

---

## Expected Result

- A working `getGamesByCategory` helper exists in `src/lib/games.ts` with an injectable `db` parameter and focused Vitest unit tests.
- Either a **Cloud Agent PR** shows green GitHub Actions checks + Copilot Code Review feedback (Track A), **or** your local worktree passes `lint`, `typecheck:all`, `test:unit`, and `/review` (Track B).

---

## Validate It Worked

- **Track A:** Confirm your PR lists passing CI checks (`gh pr checks`) and has a Copilot Code Review review/comment.
- **Track B:** Run:
  ```powershell
  npm run test:unit && npm run lint && npm run typecheck:all
  ```

---

## Catch-Up

```powershell
node workshop/scripts/workshop.mjs catchup lab-04
```

*(Cloud PRs live on GitHub; if your cloud run takes longer than the 12-minute window, continue to Lab 5 while it finishes in the background — Session continuity will preserve it!)*

---

## Troubleshooting

- **Cloud session button is disabled or greyed out:** Your org admin has not enabled Copilot in the cloud, or the repo is on GHES/Azure DevOps. Switch immediately to **Track B** above.
- **Actions workflow didn't trigger on the PR:** Check that GitHub Actions is enabled under your template copy's **Settings → Actions → General**.
- **Cloud run still executing at minute 12:** That's fine! Leave it running in the cloud — that's the entire point of isolated background sessions — and check back on the PR during the break or wrap-up.
