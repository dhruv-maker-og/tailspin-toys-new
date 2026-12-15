# Lab 5: Effort & Cost — Comparing Copilot Fusion Tiers

**Time:** 12 minutes hands-on (+ 3 minutes debrief)  
**Copilot Surface:** GitHub Copilot app (Model Picker → **Copilot Fusion**)

---

## Objective

Run the exact same well-specified Tailspin Toys feature prompt in two clean worktree sessions — one using **Copilot Fusion Standard** and one using **Copilot Fusion High** (or **Max**) — and compare code quality, edge-case coverage, speed, and AI credits consumed.

---

## Prerequisites

- Your `tailspin-toys-workshop` repository is open in the GitHub Copilot app.
- **Copilot Fusion** is enabled in your Copilot plan / org model policies (GA across paid plans; paid-plan 30% discount runs through 31 Dec 2026 per the Universe 2026 changelog).

---

## Preview & Demo Fallback

- **Preview flags required:** None (**Copilot Fusion** is GA as of 28 Oct 2026).
- **Demo-only fallback:** If your organization restricts Fusion tiers in model policies, run one session with your default model and compare it against the facilitator's two pre-run Fusion Standard vs High worktrees on screen.

---

## Steps

### Step 1 — Open Two Clean Worktree Sessions Side by Side

In the **GitHub Copilot app**, create **two separate worktree sessions** on your `tailspin-toys-workshop` repository so neither session sees the other's edits:

- **Session A:** Set model to **Copilot Fusion — Standard** (Autopilot mode).
- **Session B:** Set model to **Copilot Fusion — High** (or **Max**, if enabled in your org) (Autopilot mode).

### Step 2 — Paste the Exact Same Prompt Into Both Sessions

Open `workshop/exercises/lab-05-fusion-task.md` (or use the **Copy Prompt** button in the **Workshop Guide Canvas**) and paste the verbatim task into **both** Session A and Session B at roughly the same time:

```text
Add a `getTopRatedGames` helper to `src/lib/games.ts` with these requirements:
1. Signature: `export async function getTopRatedGames(limit: number, db: DbClient = defaultDb): Promise<GameWithRelations[]>`
2. Behavior:
   - Returns games ordered by `starRating` descending, breaking ties by `title` ascending (case-insensitive).
   - Excludes games whose `starRating` is `null` or `undefined`.
   - Clamps `limit`: if `limit <= 0`, return an empty array without throwing; if `limit` is not an integer, floor it.
   - Preserves the existing `GameWithRelations` shape (including `publisher` and `category` relations).
3. Add focused unit tests in `src/lib/games.test.ts` covering ordering, tie-breaking, null ratings, and `limit <= 0`.
4. Run `npm run test:unit`, `npm run lint`, and `npm run typecheck:all` and ensure everything passes.
```

### Step 3 — Record the Comparison Rubric

Once both sessions finish, fill in this quick table (you can also log it in the **Workshop Guide Canvas**):

| Metric | Fusion — Standard | Fusion — High / Max |
| --- | --- | --- |
| All tests, lint, and typecheck passed on first try? | | |
| Handled all edge cases (`limit <= 0`, non-integer, `null` rating, case-insensitive tie-break)? | | |
| Wall-clock time | | |
| Number of turns / tool calls | | |
| AI credits / usage reported (`TO VALIDATE` exact UI location) | | |

### Step 4 — Discuss the Takeaway

Inspect both diffs (`git diff` in each worktree):
- When your task has clear acceptance criteria, strong types (`tsgo`), and automated unit tests, **Fusion Standard** typically delivers a passing, clean solution at lower latency and cost.
- Reserve **Fusion High / Max** for ambiguous design work, cross-cutting refactors, or gnarly debugging where extra reasoning effort pays for itself.

---

## Expected Result

- Both worktrees implement `getTopRatedGames` and pass `npm run test:unit`, `npm run lint`, and `npm run typecheck:all`.
- You have concrete, first-hand observations from your own repo on when Standard is sufficient vs when High/Max adds value.

---

## Validate It Worked

In either completed worktree, run:

```powershell
npm run test:unit && npm run lint && npm run typecheck:all
```

Confirm both `src/lib/games.ts` and `src/lib/games.test.ts` include `getTopRatedGames`.

---

## Catch-Up

```powershell
node workshop/scripts/workshop.mjs catchup lab-05
```

*(Need to clean up the two experiment worktrees afterward? Archive them from the Copilot app sidebar.)*

---

## Troubleshooting

- **Only one Fusion tier appears in the model picker:** Your org admin controls eligible Fusion tiers/models under Copilot Policies. Compare whatever two tiers or models are available to you, or follow the facilitator's comparison.
- **Sessions ran out of time before finishing:** Standard usually finishes first (~2–4 minutes). Compare Standard's completed diff against High's in-progress reasoning during the debrief.
