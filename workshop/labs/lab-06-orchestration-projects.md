# Lab 6 (Stretch): Orchestration with Copilot Projects

**Time:** 14 minutes hands-on (+ 3 minutes debrief)  
**Copilot Surface:** GitHub Copilot app — **Copilot Projects (Preview)**

---

## Objective

Use one **Copilot Project** on `tailspin-toys-workshop` to decompose a multi-part feature ("Community Favorites") into **three parallel worktree child sessions** (Data Layer, Astro UI, and Playwright E2E) — monitoring progress and reviewing evidence from one coordinator instead of manually juggling terminal tabs.

---

## Prerequisites

- Your `tailspin-toys-workshop` repository is open in the GitHub Copilot app.
- **Copilot Projects (Preview)** is enabled on your account/org.
- *(Optional, for Stream 3 E2E)* `npx playwright install chromium` completed.

---

## Preview & Demo Fallback

- **Preview flags:** **Copilot Projects** is in **Preview** (announced at GitHub Universe, 28 Oct 2026).
- **Demo-only / Fallback Track:** If Copilot Projects is not enabled for your org, either:
  1. Watch the facilitator drive the live Copilot Project coordinator on screen, **or**
  2. Manually open two parallel worktree sessions in the Copilot app sidebar (one for Stream 1 Data Layer, one for Stream 2 UI) to experience why a coordinator eliminates manual tab switching.
- **Multi-Repo Note:** We intentionally run Lab 6 in one repository (`tailspin-toys-workshop`) using isolated git worktrees so nobody spends lab time wiring up a second repo. In production, a single Copilot Project coordinates multiple repositories (e.g. API + frontend + infrastructure) with the exact same coordinator pattern.

---

## Steps

### Step 1 — Create a Copilot Project

In the **GitHub Copilot app**:
1. Create a new **Copilot Project** (`TO VALIDATE` exact button label in your build) and attach your `tailspin-toys-workshop` repository.
2. Keep the Project coordinator open as your single control plane.

### Step 2 — Give the Coordinator One Multi-Stream Goal

Open `workshop/exercises/lab-06-projects-goal.md` (or click **Copy Goal** in the **Workshop Guide Canvas**) and paste this kickoff prompt into the Copilot Project:

```text
Deliver a "Community Favorites" experience for Tailspin Toys by coordinating three parallel worktree sessions in this repository:

- Stream 1 (Data layer): Add `getFeaturedFavorites(limit, db)` to `src/lib/games.ts` returning the highest-rated games (minimum starRating >= 4.0) with explicit TypeScript types and unit tests in `src/lib/games.test.ts`.
- Stream 2 (Astro UI): Create a reusable `src/components/FavoritesBanner.astro` component styled with Tailwind CSS dark-theme slate tokens (`bg-slate-800`, `text-slate-100`, rounded corners, `data-testid="favorites-banner"`, and `data-testid="favorite-game-{id}"` on each card) and render it on `src/pages/index.astro`.
- Stream 3 (Playwright E2E): Add a focused Playwright test in `e2e-tests/` that verifies `[data-testid="favorites-banner"]` renders on the homepage and passes accessibility checks.

Coordinate dependencies so Stream 2 uses Stream 1's helper cleanly, verify each stream with `npm run test:unit`, `npm run lint`, `npm run typecheck:all`, and `npm run build`, and summarize the merged evidence when ready for my review.
```

### Step 3 — Watch Parallel Orchestration in Action

Observe how the Project coordinator handles the work:
- It decomposes the goal into child sessions running in isolated git worktrees.
- Notice you can inspect child session status, pending questions, and diffs from **one coordinator view** without switching branches or stashing local work.
- Answer any decision the coordinator surfaces (if it asks before merging or starting Stream 3).

### Step 4 — Review the Consolidated Evidence

When the coordinator reports back, check the verification summary:
- Unit tests (`npm run test:unit`) pass.
- ESLint (`npm run lint`) and TypeScript checks (`npm run typecheck:all`) pass.
- Static build (`npm run build`) succeeds.
- *(If Chromium is installed)* Playwright E2E verifies `[data-testid="favorites-banner"]`.

---

## Expected Result

- One Copilot Project orchestrates parallel worktree child sessions across data, UI, and tests.
- You review a unified summary + verification results rather than manually coordinating three separate agent sessions.

---

## Validate It Worked

In the integrated worktree / branch produced by the Project, run:

```powershell
npm run test:unit && npm run lint && npm run typecheck:all && npm run build
```

*(And optionally `npm run test:e2e` if Chromium is installed.)*

---

## Catch-Up

```powershell
node workshop/scripts/workshop.mjs catchup lab-06
```

---

## Troubleshooting

- **Copilot Projects option not visible:** Confirm your Copilot app is updated and that your org admin has enabled the Copilot Projects preview. Use the Fallback Track above.
- **Stream 2 finishes before Stream 1 merges:** Tell the coordinator: *"Rebase or integrate Stream 1's `getFeaturedFavorites` helper into Stream 2 before running the final build."*
- **Playwright browsers not installed:** Tell the coordinator to skip executing `npm run test:e2e` locally and rely on `npm run build` + `npm run test:unit` + CI (`run-tests.yml`) to run Playwright.
