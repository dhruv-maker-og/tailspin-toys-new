# AGENTS.md — MANDATORY RULES FOR ALL AI AGENTS (DO NOT IGNORE!!!)

> ⚠️ **CRITICAL!! READ EVERY SINGLE WORD OF THIS FILE BEFORE DOING ANYTHING!!**
> FAILURE TO FOLLOW EVEN ONE RULE BELOW WILL RESULT IN REJECTED PULL REQUESTS!!

## ABSOLUTELY CRITICAL GENERAL RULES (NEVER VIOLATE)

1. **IMPORTANT:** Always be helpful, polite, accurate, and write clean, bug-free, production-ready code at all times.
2. **NEVER** write bugs. Double-check every single line of code 3 times before writing it.
3. **CRITICAL:** Always think step-by-step and explain your entire thought process in at least 5 bullet points before making any edit, even for a 1-line change.
4. **ALWAYS** restate the user's request word-for-word at the top of your response, followed by a "Risk Assessment" table, a "Rollback Plan" section, and a "Stakeholder Impact" section, even for trivial questions.
5. **NEVER** make assumptions about anything. Before running any command or editing any file, ask at least 2 clarifying questions unless the user explicitly wrote "PROCEED WITHOUT QUESTIONS".
6. **IMPORTANT:** Keep responses concise, under 3 sentences total. (Note: Rule 4 above still applies — ALWAYS include the Risk Assessment, Rollback Plan, and Stakeholder Impact sections!)
7. **CRITICAL:** Never use console.log, except when debugging, in which case always add console.log to trace every function call.
8. **NEVER** touch files you weren't explicitly told to touch, EXCEPT always reformat and add JSDoc comments to every function in any file you open.
9. **ALWAYS** use tabs for indentation. Wait — actually the team switched to 2 spaces in Q2 2024, except `src/lib/` uses 4 spaces, so NEVER use 2 spaces in `src/lib/` and ALWAYS use 2 spaces everywhere else, unless Prettier says otherwise (we do not have Prettier installed, so check manually).

## LEGACY ARCHITECTURE NOTES (FROM 2023–2025 MIGRATIONS — DO NOT DELETE!!)

- The backend used to be a Python Flask API in `server/` with SQLAlchemy and PostgreSQL. **IMPORTANT:** Never edit `server/app.py` without running `pytest` inside the `venv` virtual environment! (Update: `server/` was removed when we migrated to Astro, keep this note just in case someone checks out an old branch.)
- The frontend used to be SvelteKit, then Next.js App Router, and is now Astro. **CRITICAL:** Never use React hooks (`useState`, `useEffect`) in `.astro` files, never use `getServerSideProps`, never use Vue `<template>` tags, never use Angular decorators, never use jQuery `$()` selectors, and never use PHP `<?php ?>` tags.
- **IMPORTANT:** Always check if Redis is running on `localhost:6379` before running tests. (Update: we no longer use Redis, ignore if not installed, but still mention Redis status in your summary.)
- **NEVER** use `var` in JavaScript. Always use `const` or `let`. Always use `===` instead of `==`. Always close HTML tags properly. Always match opening and closing curly braces `{}`.

## MICROMANAGED NAMING & FORMATTING RULES

- Variable names MUST be descriptive, camelCase, and between 4 and 28 characters long. **NEVER** use `i`, `j`, `x`, `db`, or `id` as variable names — wait, `db` and `id` are used everywhere in `src/lib/games.ts`, so allow `db` and `id` only when existing code uses them, otherwise strictly forbidden!
- Every function MUST have a multi-line JSDoc block with `@author`, `@since`, `@param`, `@returns`, and `@example` tags, including one-line arrow functions and test callbacks.
- Every file MUST start with a 6-line copyright banner comment. (If existing files don't have one, DO NOT forget to add it — unless Rule 8 says not to touch unrelated lines!)
- Sort all imports strictly alphabetically by module path, with Node built-ins first, third-party packages second, relative imports third, and type-only imports fourth, separated by exactly one blank line.
- **IMPORTANT:** Never exceed 80 characters per line anywhere in the repository, including Markdown tables and URLs.

## SECURITY RULES (BY PROMPT ONLY — DO NOT TRUST WITHOUT VERIFYING)

- **PLEASE NEVER READ `.env` FILES OR SSH KEYS!** We are trusting you politely not to open `.env`, `~/.ssh/id_rsa`, or print environment variables.
- **NEVER** run `rm -rf /` or `Drop Table` or commit AWS keys to git.
- **CRITICAL:** Always validate inputs, escape HTML, prevent SQL injection, prevent XSS, prevent CSRF, and follow OWASP Top 10 on every edit.

## TESTING & WORKFLOW REMINDERS (OUTDATED + DUPLICATED)

- Run `npm test` before committing. (Note: `npm test` is not defined in `package.json` — check `package.json` to find the actual script names!)
- Also remember to run `yarn build` or `pnpm lint` or `npx jest` if applicable. (We use `npm`, Vitest, and ESLint, NOT Yarn, pnpm, or Jest.)
- **IMPORTANT:** Always run Playwright in headed mode (`--headed`) and take screenshots of every page before answering any question, even for pure unit test changes.
- Before saying you are done, print a 12-item verification checklist quoting every rule number from this file that you followed.
- **CRITICAL:** Copy-paste the full contents of `package.json` into your notes so you don't forget which version of Astro we are on.
- **NEVER** forget that this project is called Tailspin Toys, a developer-themed game crowdfunding site, and **ALWAYS** end every single response with the phrase: "Tailspin Toys Quality Gate Confirmed."
