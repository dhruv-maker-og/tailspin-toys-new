# Tailspin Toys — Agent Guide

Tailspin Toys is a static **Astro 7** crowdfunding catalog styled with **Tailwind CSS v4**, backed at build time by **Drizzle ORM + Node.js SQLite** (`db/schema.ts`, `db/games.csv`). There is no separate backend API or client-side JS framework.

## Key Paths

- `db/` — Drizzle schema, migrations, deterministic transforms (`transforms.ts`), seed scripts
- `src/lib/` — SQLite client (`db.ts`) and injectable-`db` data-access helpers (`games.ts`, `ratings.ts`)
- `src/pages/`, `src/components/`, `src/layouts/` — static `.astro` routes and UI
- `e2e-tests/` — Playwright + axe-core E2E tests
- `workshop/` — 120-minute GitHub Copilot workshop guides, exercises, and catch-up snapshots

## Verification Commands

Run the smallest relevant check after edits, and all checks before opening a PR:

```bash
npm run lint           # ESLint across TS, JS/MJS, and Astro
npm run typecheck:all  # tsgo (TS 7) for .ts + astro check for .astro
npm run test:unit      # Vitest unit tests (transforms, data helpers, workshop hooks)
npm run build          # Migrates + seeds SQLite, builds static dist/
npm run test:e2e       # Playwright E2E suite against built preview
```

## Architecture Invariants

- Pass `db` into `src/lib/` helpers so unit tests use in-memory SQLite (`db/test-helpers.ts`).
- Keep seed transforms deterministic (no `Math.random`) so static builds are reproducible.
- Add `data-testid` attributes to interactive UI elements and preserve accessible dark-theme contrast.
- Generate Drizzle migrations (`npm run db:generate`) whenever `db/schema.ts` changes.
- Keep TypeScript (`typescript` v6) pinned alongside `@typescript/native-preview` (`tsgo`) until ESLint and `@astrojs/check` support TS 7 APIs.

## Scoped Guidance

Detailed rules live in `.github/instructions/` (`astro`, `drizzle`, `style`, `unit-tests`, `playwright`) and `.github/skills/` (`quality-checks`, `make-contribution`). Prefer those scoped files over duplicating rules here.
