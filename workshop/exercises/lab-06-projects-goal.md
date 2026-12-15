# Lab 6 Capstone Goal — Copilot Projects Multi-Session Orchestration

Use this prompt inside a **Copilot Project (Preview)** linked to your copy of `tailspin-toys-new` so the Project coordinator decomposes the goal into parallel child worktree sessions:

## Project Kickoff Prompt (copy verbatim)

```text
Deliver a "Community Favorites" highlight for Tailspin Toys by coordinating parallel worktree sessions on this repository:

1. Data layer session: Add `getFeaturedGames(db, minRating = 4.5)` in `src/lib/games.ts` (ordered by `starRating` desc, `title` asc, excluding null ratings) with Vitest unit tests in `src/lib/games.test.ts`.
2. UI session: Add an accessible "Community Favorites" badge component in `src/components/FeaturedBadge.astro` (dark theme Tailwind v4 utilities, `data-testid="featured-badge"`) and display it on game cards with rating >= 4.5.
3. Verification session: Add a Playwright check in `e2e-tests/home.spec.ts` verifying `[data-testid="featured-badge"]` renders on high-rated games and passes axe-core accessibility checks.

Keep each stream scoped so they merge cleanly, and report verification evidence (`npm run lint`, `npm run typecheck:all`, `npm run test:unit`, `npm run build`) before asking me to review.
```
