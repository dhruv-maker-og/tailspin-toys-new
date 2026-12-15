## Summary

Add a reusable data-access helper `getGamesByCategory(db, categoryName)` in `src/lib/games.ts` so pages and future category filters can fetch Tailspin Toys games by category name deterministically.

## Requirements

1. Export `getGamesByCategory(db: Database, categoryName: string): Promise<Game[]>` from `src/lib/games.ts`.
   - Accept an injectable `db` parameter matching `getAllGames` and `getGameById`.
   - Match `categories.name` case-insensitively after trimming whitespace (return `[]` for blank/whitespace-only input or unknown categories).
   - Return matching games ordered alphabetically by `games.title` (`asc(games.title)`).
2. Add focused unit tests in `src/lib/games.test.ts` using `createTestDatabase()`:
   - Returns only matching category games ordered by title.
   - Matches category names case-insensitively and ignores leading/trailing whitespace.
   - Returns an empty array for unknown or blank category names.

## Verification Evidence Required

Before marking the PR ready for review, verify all checks pass:

- `npm run lint`
- `npm run typecheck:all`
- `npm run test:unit`
- `npm run build`
