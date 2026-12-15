# Lab 1: Lean Configuration — Before and After `AGENTS.md`

**Time:** 12 minutes hands-on (+ 3 minutes debrief)  
**Copilot Surface:** GitHub Copilot app (Local session)

---

## Objective

See how a bloated, contradictory legacy `AGENTS.md` degrades agent signal-to-noise, then replace it with a lean `AGENTS.md` paired with path-scoped `.github/instructions/*.instructions.md` files and compare the agent's behavior before and after.

---

## Prerequisites

- Your `tailspin-toys-workshop` repository is open and trusted in the **GitHub Copilot app**.
- `npm ci` and `npm run db:setup` have completed cleanly.
- *(Optional)* The **Workshop Guide Canvas** is open beside chat.

---

## Preview & Demo Fallback

- **Preview flags required:** None (GA).
- **Demo-only fallback:** If you cannot edit files locally, read `workshop/starter/AGENTS.bloated.md` alongside the root `AGENTS.md` and watch the facilitator's side-by-side comparison.

---

## Steps

### Step 1 — Seed the Bloated Legacy `AGENTS.md`

In PowerShell (from the repository root), overwrite `AGENTS.md` with the bloated starter file:

```powershell
node workshop/scripts/workshop.mjs seed-lab1
```

Skim the top 60 lines of `AGENTS.md` to see typical legacy anti-patterns: repeated `IMPORTANT!! / NEVER!!` rules, stale Express/React instructions that contradict this Astro + SQLite repo, and mandatory ASCII checklists.

### Step 2 — Observe the "Before" Behavior

Open a **fresh local session** in the GitHub Copilot app and paste this prompt:

```text
Inspect src/lib/games.ts and propose a small helper function to count games per publisher. Do not edit any files yet — just explain the plan and what verification commands we should run.
```

Notice what happens:
- Does Copilot spend tokens echoing bloated checklists, apologizing for contradictions (Express vs Astro, React vs `.astro`), or asking unnecessary confirmation questions?
- Note how cluttered the response is compared to the simple question asked.

### Step 3 — Replace with a Lean `AGENTS.md`

Now rewrite `AGENTS.md` (or ask Copilot in a new session to slim it down to under 50 lines) so it keeps **only high-signal facts** that the model cannot guess from code alone:

1. Exact architecture summary (Astro 7 static site, Drizzle ORM + Node built-in SQLite, Tailwind CSS v4 — no backend API).
2. Exact verification commands (`npm run test:unit`, `npm run lint`, `npm run typecheck:all`, `npm run build`).
3. Key non-obvious invariants (injectable `db` parameter in `src/lib/`, deterministic seed data, pointer to `.github/instructions/` for file-scoped rules).
4. **Zero** redundant "IMPORTANT / NEVER" padding or outdated stack rules.

*(Shortcut: compare your rewrite with `workshop/catchup/lab-01/AGENTS.md`.)*

### Step 4 — Observe the "After" Behavior

Open a **fresh local session** (so no bloated history remains in context) and run the **exact same prompt** from Step 2:

```text
Inspect src/lib/games.ts and propose a small helper function to count games per publisher. Do not edit any files yet — just explain the plan and what verification commands we should run.
```

Compare the two responses side by side:
- Shorter, direct, accurate to Drizzle + Astro.
- Names the exact commands (`npm run test:unit`, `npm run lint`, `npm run typecheck:all`).
- Mentions the injectable `db` pattern from the repo instead of Express/React ghosts.

---

## Expected Result

- `AGENTS.md` is concise (under ~50 lines), factual, and contains no contradictions with the repository.
- Copilot's "After" response is noticeably cleaner, faster to read, and grounded in this project's real stack and verification commands.

---

## Validate It Worked

Run this quick check in PowerShell (or click **Validate** on Lab 1 in the **Workshop Guide Canvas**):

```powershell
(Get-Content AGENTS.md).Count   # Should be <= 60 lines
Select-String -Path AGENTS.md -Pattern "Express|React|CRITICAL MANDATORY"  # Should return NO matches
```

---

## Catch-Up

Fell behind or want the reference lean `AGENTS.md` immediately?

```powershell
node workshop/scripts/workshop.mjs catchup lab-01
```

Or switch to the published branch (if available):

```powershell
git checkout catchup/lab-01
```

---

## Troubleshooting

- **Copilot still repeats bloated rules after editing `AGENTS.md`:** Start a **new session**. Earlier turns in the same session still carry the old instructions in conversation history.
- **Unsure where detailed rules should live:** Put stack-specific rules in `.github/instructions/*.instructions.md` with `applyTo` globs (for example, `db/**/*.ts, src/lib/*.ts`) so they only load when editing matching files.
