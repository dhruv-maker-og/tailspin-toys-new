# Lab 3: The Self-Verification Loop — `postToolUse` Hook + Failing Test

**Time:** 12 minutes hands-on (+ 3 minutes facilitator Browser Use / Computer Use demo)  
**Copilot Surface:** GitHub Copilot app (Local session in Autopilot mode + Browser use demo)

---

## Objective

Turn ESLint and Vitest into an automatic feedback loop using a `postToolUse` hook (`matcher: "edit|create"`). Seed a failing unit test, let the agent implement the code, and watch it receive hook feedback and self-correct until all checks pass — without you copy-pasting errors back into chat.

---

## Prerequisites

- Labs 1–2 completed (or run `node workshop/scripts/workshop.mjs catchup lab-02`).
- Session is in **Autopilot mode** (or Interactive mode if you want to watch each turn).

---

## Preview & Demo Fallback

- **`postToolUse` hooks:** GA / documented in GitHub Docs.
- **Closing 3-minute visual verification demo:** Uses **Browser use** (in-app) and discusses **Computer use** (Preview). If Browser use is not enabled for attendees, the facilitator demonstrates it on screen and shows the Playwright + axe-core E2E fallback (`npm run test:e2e`).

---

## Steps

### Step 1 — Inspect and Enable `.github/hooks/verify-on-edit.json`

Open `.github/hooks/verify-on-edit.json`. On `main`, it ships with `"disableAllHooks": true` so everyday sessions stay fast until you turn it on.

1. Change `"disableAllHooks": true` to `"disableAllHooks": false`.
2. Notice `"matcher": "edit|create"` — Copilot compiles matchers as `^(?:PATTERN)$` against `toolName`, so this hook only runs after file edits or creates, not read-only searches.
3. Open `.github/hooks/scripts/verify-on-edit.mjs` and note how it reports failures: on exit `0`, it prints `{ "additionalContext": "..." }` containing ESLint and targeted Vitest output. Copilot injects that context on the **same turn**, prompting the agent to fix its own errors immediately.

### Step 2 — Seed the Failing Unit Test

Run the Lab 3 seeder in PowerShell:

```powershell
node workshop/scripts/workshop.mjs seed-lab3
```

This creates `src/lib/ratings-summary.test.ts` testing a not-yet-implemented helper `getRatingSummary(ratings)` in `src/lib/ratings.ts`. Verify it currently fails:

```powershell
npx vitest run src/lib/ratings-summary.test.ts
```

### Step 3 — Hand the Goal to Copilot and Let the Loop Run

Start a **new local session** (so the newly enabled hook loads) in **Autopilot mode** and paste this prompt:

```text
Implement and export getRatingSummary in src/lib/ratings.ts so that src/lib/ratings-summary.test.ts passes cleanly. Keep explicit TypeScript parameter and return types, and make sure ESLint, tsgo, and all unit tests pass.
```

Watch what happens when Copilot edits `src/lib/ratings.ts`:
- Immediately after `edit`, `.github/hooks/verify-on-edit.json` runs ESLint and the matching Vitest test automatically.
- If a lint rule or assertion fails (for example, rounding edge cases or empty-array handling), `additionalContext` hands the exact error back to the agent so it fixes it before finishing.

### Step 4 — Optional: Trigger a Deliberate Lint Error to Prove the Hook

To watch the feedback loop catch a mistake in real time, ask Copilot:

```text
Add an unused variable `const debugCount = 0;` inside getRatingSummary in src/lib/ratings.ts and see what the postToolUse verification hook reports, then fix it.
```

### Step 5 — Watch the 3-Minute Visual Verification Demo (Facilitator)

Unit tests verify logic, not layout. Watch the facilitator start the app (`npm run dev`) and use **Browser use** in the GitHub Copilot app to open `http://localhost:4321`, inspect the dark-theme Tailspin Toys catalog and star ratings, and verify zero console errors — plus see when **Computer use (Preview)** helps test native desktop apps.

---

## Expected Result

- `.github/hooks/verify-on-edit.json` has `"disableAllHooks": false`.
- `src/lib/ratings.ts` exports `getRatingSummary` with explicit TypeScript types.
- `src/lib/ratings-summary.test.ts` passes all cases (empty array, 1-decimal average, min/max clamping, `count` accuracy).
- `npm run lint`, `npm run typecheck:all`, and `npm run test:unit` all pass with 0 errors.

---

## Validate It Worked

Run the full local verification trio in PowerShell (or click **Validate** on Lab 3 in the **Workshop Guide Canvas**):

```powershell
npx vitest run src/lib/ratings-summary.test.ts
npm run lint
npm run typecheck:all
```

---

## Catch-Up

Want the working `getRatingSummary` implementation and enabled hook right away?

```powershell
node workshop/scripts/workshop.mjs catchup lab-03
```

Or switch to the published branch (if available):

```powershell
git checkout catchup/lab-03
```

---

## Troubleshooting

- **`verify-on-edit.json` didn't trigger after enabling it:** Start a **fresh session** in the Copilot app — hook manifests are read when a session starts.
- **Hook feels slow when editing unrelated Markdown files:** `verify-on-edit.mjs` already skips non-JS/TS/Astro files (`.md`, `.json`, `.css`) and exits in milliseconds.
- **Before moving on to Lab 4:** Leave `verify-on-edit.json` enabled (or disable it later if you prefer) and commit/push or leave local changes cleanly isolated on a branch.
