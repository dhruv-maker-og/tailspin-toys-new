# Customer Prerequisite Checklist

Send this checklist to attendees **at least 3 business days** before the workshop so everyone can start Lab 1 within the first 10 minutes.

---

## 1. Workstation Requirements (Windows 11 / 10 Primary)

- **GitHub Copilot app** installed and updated to the latest version (includes Copilot CLI, local worktree sessions, and extension canvases).
- **Node.js `>= 22.13`** (required for Node's built-in SQLite driver used by `tailspin-toys-new`).
- **Git** (`>= 2.40`) configured with your GitHub account.
- **GitHub CLI (`gh`)** installed and authenticated (`gh auth status`).
- **PowerShell 7 (`pwsh`)** recommended (Windows PowerShell 5.1 also works for all workshop commands).
- **VS Code** (optional backup editor; the workshop uses the GitHub Copilot app as the primary surface).

> **Demo-only fallback:** If your organization restricts installs, cloud sessions, or preview features, you can still follow along using the **Workshop Guide Canvas**, local exercises, and the facilitator's live fallback demos.

---

## 2. GitHub Account, License & Org Policies

Ask your GitHub / Copilot administrator to verify the following before workshop day:

| Requirement | Needed For | Notes |
| --- | --- | --- |
| Active **GitHub Copilot** license (Business, Enterprise, Pro, or Pro+) | All labs | Required for the GitHub Copilot app and Copilot CLI. |
| **GitHub Copilot CLI** policy enabled (Business/Enterprise) | Labs 1–6 | Managed under Organization/Enterprise Copilot Policies. |
| **Copilot Fusion** enabled in model policies | Lab 5 | GA across all paid plans; admins can control eligible models. |
| **Copilot in the cloud** (cloud coding agent) + **GitHub Actions** enabled | Lab 4 | Requires `github.com` (not available on GHES or Azure DevOps Repos). Attendees without cloud access use the local `/review` fallback. |
| **Copilot Code Review** enabled (Adaptive review effort preview optional) | Lab 4 | Adaptive effort is in preview on `github.com`. |
| **Copilot Projects** (Preview) enabled | Lab 6 (Stretch) | Optional stretch lab; facilitator runs a live demo fallback if disabled. |
| **Browser use** / **Computer use** (Preview) | Lab 3 demo | Facilitator demonstrates if preview flags are not enabled for attendees. |

---

## 3. Create Your Workshop Repository from the Template (5 Minutes Before Start)

Never run workshop exercises against customer production repositories. Create a personal or sandbox copy from the template repository:

### Option A — GitHub Web UI

1. Open `https://github.com/dhruv-maker-og/tailspin-toys-new`.
2. Select **Use this template** → **Create a new repository**.
3. Name it `tailspin-toys-workshop` (private or public in your permitted account/org) and select **Create repository**.
4. Clone it locally in PowerShell:
   ```powershell
   git clone https://github.com/<your-handle>/tailspin-toys-workshop.git
   cd tailspin-toys-workshop
   ```

### Option B — GitHub CLI (`gh`)

```powershell
gh repo create tailspin-toys-workshop --template dhruv-maker-og/tailspin-toys-new --private --clone
cd tailspin-toys-workshop
```

---

## 4. Pre-Flight Verification (Run Once Before the Session)

Run these commands inside your cloned `tailspin-toys-workshop` folder:

```powershell
node -v                  # Expect v22.13.0 or newer
npm ci                   # Installs Astro, Drizzle, Vitest, ESLint, Playwright
npm run db:setup         # Migrates and seeds local SQLite (tailspin.db)
npm run test:unit        # Expect all unit tests (including hook tests) to pass
npm run lint             # Expect 0 errors
npm run typecheck:all    # Expect 0 errors
```

*(Optional, for Lab 6 E2E checks)*:

```powershell
npx playwright install chromium
```

---

## 5. Open the Project in the GitHub Copilot App

1. Open the **GitHub Copilot app**.
2. Add your local `tailspin-toys-workshop` repository and open a new local session.
3. Trust the repository when prompted so repository-level `.github/hooks/` and `.github/extensions/workshop-guide/` load.
4. Ask Copilot: **"Open the Workshop Guide canvas"** — you should see the Microsoft + GitHub Copilot branded step-by-step lab panel beside chat!

---

## Quick Troubleshooting Before Day 1

- **Corporate proxy / TLS inspection breaks `npm ci`:** Configure `NODE_EXTRA_CA_CERTS` or your internal npm registry mirror before arriving.
- **Node version is below 22.13:** Install Node 22 LTS (`winget install OpenJS.NodeJS.LTS`) and restart PowerShell and the Copilot app.
- **`gh auth status` shows not logged in:** Run `gh auth login` and choose HTTPS + web browser login.
- **Extension canvas does not appear:** Confirm you trusted the repository and run `extensions_reload` (or ask Copilot to reload project extensions).
