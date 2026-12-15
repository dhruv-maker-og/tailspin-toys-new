# Lab 5 Benchmark Task — Copilot Fusion Effort & Cost Comparison

Use this **exact prompt** in two clean worktree sessions inside the GitHub Copilot app:
- **Session A**: Model set to **Copilot Fusion — Standard**
- **Session B**: Model set to **Copilot Fusion — High** (or **Max** if enabled on your plan)

## Prompt (copy verbatim)

```text
Add a deterministic `getTopRatedGames(db, limit)` helper to `src/lib/games.ts` that returns up to `limit` rated games (excluding games where `starRating` is null), sorted by `starRating` descending and then `title` ascending as a tie-breaker. Clamp non-positive limits to return `[]`. Add focused Vitest unit tests in `src/lib/games.test.ts` covering ordering, tie-breaking, null exclusion, and edge limits (0, negative, larger than catalog size). Run `npm run lint`, `npm run typecheck:all`, and `npm run test:unit` and report the results.
```

## Comparison Rubric

| Metric | Fusion Standard | Fusion High / Max |
| --- | --- | --- |
| Unit tests pass on first verification? | | |
| ESLint & `typecheck:all` pass? | | |
| Handles null ratings, tie-breakers, and `limit <= 0`? | | |
| Follows injectable `db` and explicit TS return types? | | |
| Total turns & elapsed time | | |
| AI credits / usage reported | | |
