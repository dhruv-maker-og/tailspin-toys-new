# Workshop prerequisites and baseline

Use your own workshop repository, not a production repository. The primary instructions target Windows PowerShell; equivalent commands work on macOS and Linux.

## Before the session

- Install the separately downloaded **GitHub Copilot app**, Node.js 22.13 or newer, Git, and authenticated GitHub CLI. VS Code is needed only for the facilitator's comparison demo.
- Confirm your Copilot license and organization policies allow the app and CLI. Cloud sessions, Copilot Projects, Browser use, Computer use, and programmatic tool calling can depend on account, policy, platform, or preview availability. The facilitator provides fallbacks.
- Create your own repository from the `dhruv-maker-og/tailspin-toys-new` template using **Use this template**, then clone it. A template creates an independent repository; a fork retains its upstream relationship.
- In the cloned folder run `node -v`, then `npm ci`. Stop if either fails.

## Run the application as it is

From that same folder:

```powershell
git rev-parse --show-toplevel
git branch --show-current
npm run dev
```

`predev` migrates and seeds a local SQLite database. Open `http://localhost:4321`, or the URL printed by Astro if the port is occupied. Confirm the Tailspin Toys catalog is visible before making changes. Leave the terminal running; press Ctrl+C when finished. If startup fails, check Node, dependency installation, and the error in the terminal; don't mark this step complete merely because the database file exists.

## Open the guide

Open the cloned folder in the GitHub Copilot app, select **This computer** and **Current checkout**, and trust the repository only if you trust its code. Ask **“Open the Workshop Guide canvas”**. The app is a separate desktop download built on Copilot CLI, intended to coordinate agent sessions and review work through to a pull request.

Check the workspace path shown in the canvas. A new worktree has a different path and may not have `node_modules`, the local database, or ignored `.env` files. Reopen the canvas in the session whose workspace you want to check. Progress is kept separately for each workspace; old shared progress is not automatically migrated. If the canvas cannot open, use the [participant guide](participant-guide.md) directly; do not rely on canvas progress as proof of completed checks.
