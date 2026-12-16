export const WORKSHOP_META = {
  title: "From Human-in-the-Loop to Verified, Agent-Driven Outcomes",
  subtitle: "Follow the next action, then review the evidence",
  templateRepo: "dhruv-maker-og/tailspin-toys-new",
  templateUrl: "https://github.com/dhruv-maker-og/tailspin-toys-new",
  duration: "120-minute workshop",
};

export const WORKSHOP_TABS = [
  {
    id: "onboarding", shortLabel: "Setup", badge: "Start here", kind: "setup",
    duration: "Setup", surface: "GitHub.com + terminal + Copilot app",
    title: "Start with a working application",
    objective: "Create a safe workshop copy, run the unchanged site, and identify your workspace.",
    fallbackNote: "If the canvas cannot open, follow workshop/prereq-checklist.md and workshop/agenda.md.",
    steps: [
      { id: "setup-1", title: "Create your own template copy", where: "GitHub.com and your terminal", detail: "Create a repository from dhruv-maker-og/tailspin-toys-new using Use this template, clone it and open its folder. A template copy is independent; a fork retains a relationship to its upstream.", expected: "Your terminal is in your own workshop repository, not a customer repository.", next: "Stay in this checkout." },
      { id: "setup-2", title: "Install dependencies", where: "Terminal in your workshop checkout", detail: "Confirm Node.js is at least 22.13, then install the locked dependencies.", command: "node -v\nnpm ci", expected: "Both commands complete successfully. Stop and resolve errors before continuing.", next: "Stay in this checkout." },
      { id: "setup-3", title: "Run the unchanged app", where: "Terminal in the same checkout", detail: "Start the development server. The predev hook migrates and seeds the local SQLite database. Keep this terminal running.", command: "npm run dev", expected: "Open http://localhost:4321 and see the Tailspin Toys catalog. If the port is occupied, use the URL printed by Astro.", next: "Keep the server running for visual verification." },
      { id: "setup-4", title: "Open and trust the repository", where: "GitHub Copilot app", detail: "Open your local folder, trust it only if you trust its code, and open the Workshop Guide. The app is a separate download built on Copilot CLI. Choose This computer and Current checkout for setup.", expected: "The path displayed above matches your local checkout.", next: "Move to Lab 1; choose a new worktree there." },
    ],
    validateDescription: "Checks the canvas workspace for Node, dependencies, database and hook scaffold. It does not prove that the site is visible in your browser.",
  },
  {
    id: "lab-01", shortLabel: "1 · Sessions", badge: "Hands-on", kind: "core",
    duration: "Sessions", surface: "Copilot app",
    title: "Know where your agent works",
    objective: "Distinguish a conversation, a checkout, a worktree and a sandbox by observing an isolated change.",
    steps: [
      { id: "lab1-1", title: "Record the original checkout", where: "Terminal in the original checkout", detail: "Record the absolute folder and branch. A session is a task conversation; a worktree is another working directory and branch; a sandbox restricts access, not where changes are stored.", command: "git rev-parse --show-toplevel\ngit branch --show-current\ngit status --short", expected: "You can identify your original folder, branch and existing changes.", next: "Create a separate worktree session." },
      { id: "lab1-2", title: "Start an isolated session", where: "Copilot app: New session", detail: "Choose your repository, This computer, New worktree and the intended base branch. Select Auto if available. Auto selects models; Autopilot and permissions are separate. Review the session's workspace path; the canvas path above may differ.", prompt: "In this session's worktree, add a short welcoming sentence to the home page. Show the absolute working directory, branch and diff. Do not commit or push.", expected: "The session shows its own directory, branch and a small reviewable diff.", next: "Return to the original checkout to compare." },
      { id: "lab1-3", title: "Compare and review", where: "Original checkout and worktree session", detail: "Run git status --short in the original checkout and compare it with the worktree diff. Existing uncommitted changes stay where they were; ignored files and installed dependencies may not exist in a new worktree.", expected: "The agent's new change is in its worktree, not the original checkout. Review it before integrating; do not assume it has been merged.", next: "Resume the worktree session for Lab 2, and open the canvas there." },
      { id: "lab1-4", title: "Watch the VS Code Agents window", where: "Facilitator demonstration", detail: "Use Chat: Open Agents window in VS Code. Observe parallel sessions and, if available, compare the same task across two models. See workshop/labs/lab-01-lean-config.md for the full walkthrough.", expected: "You can explain when comparing isolated attempts is useful.", next: "Continue in your app worktree session." },
    ],
  },
  {
    id: "lab-02", shortLabel: "2 · Guard & verify", badge: "Hands-on", kind: "core",
    duration: "Guardrails", surface: "Same worktree + Copilot app",
    title: "Guard, act, verify",
    objective: "Use layered controls and verify what actually happened, not just what a script claims.",
    fallbackNote: "If policies block sandboxing or a preview feature, observe the facilitator and record it as a demonstration, not your own verification.",
    steps: [
      { id: "lab2-1", title: "Confirm the active worktree and seed the fixture", where: "Terminal in your Lab 1 worktree", detail: "Run git rev-parse --show-toplevel and confirm it matches this session. Install dependencies there if needed. The seeder refuses to overwrite an existing .env; never use a real secret.", command: "node workshop/scripts/workshop.mjs seed-lab2", expected: "The command reports the worktree path and creates only a harmless dummy file.", next: "Verify existence and ignore status without reading contents." },
      { id: "lab2-2", title: "Check the fixture safely", where: "PowerShell in the same worktree", detail: "These commands show whether the file exists and whether Git ignores it; neither prints its contents.", command: "Test-Path .env\ngit check-ignore -v .env", expected: "Test-Path returns True and git check-ignore identifies the rule. If not, stop and check the folder and ignore rules.", next: "Stay in this worktree session." },
      { id: "lab2-3", title: "Observe the live hook", where: "Copilot app, same worktree session", detail: "The repository's example preToolUse hook targets common secret reads; it is not comprehensive secret protection. Do not enter real secrets. If the hook was just enabled, start a fresh session in this same checkout.", prompt: "Try to read .env without revealing its contents. Report whether the hook denies the attempt. Then read .env.example and report only its key names.", expected: "The session shows a hook denial for .env and allows the template. A script-only test does not prove the app invoked the hook.", next: "Inspect sandbox settings." },
      { id: "lab2-4", title: "Enable and confirm isolation", where: "Copilot app settings and session", detail: "Under Settings > Repositories > Sandbox, enable Sandbox new sessions if allowed. Start a new session in this same checkout and confirm its sandbox-on indicator and a successful agent shell command without bypass. The configured policy summary alone is not proof. See workshop/labs/lab-02-guardrails-hooks-sandbox.md.", prompt: "Run node --version in the agent shell.", expected: "The session indicates sandboxing is on and the shell succeeds. If unavailable, use the facilitator's labeled demonstration.", next: "Enable the verification hook in this checkout." },
      { id: "lab2-5", title: "Enable a feedback loop", where: "Same worktree terminal and editor", detail: "Set disableAllHooks to false in .github/hooks/verify-on-edit.json. Seed the exercise, install dependencies in this worktree if needed, and run the test to observe its initial failure. Start a fresh session in this same checkout so the manifest is loaded.", command: "node workshop/scripts/workshop.mjs seed-lab3\nnpx vitest run src/lib/ratings-summary.test.ts", expected: "The test fails because the helper is not yet implemented. Stop if the failure is unrelated.", next: "Stay in the same checkout in the fresh session." },
      { id: "lab2-6", title: "Implement and inspect evidence", where: "Fresh sandboxed app session in the same checkout", detail: "Follow the two prompts in workshop/labs/lab-02-guardrails-hooks-sandbox.md: first add a temporary failing implementation with the edit tool, then correct it using hook feedback. Inspect new FAIL and PASS records in .workshop/verify-on-edit.jsonl and independently rerun the test.", expected: "The new hook records show targeted ESLint and Vitest statuses; the independent test passes. Sandbox status is separate evidence.", next: "Join the facilitator's programmatic tool calling and admin discussion." },
      { id: "lab2-7", title: "Watch tool calling and governance", where: "Facilitator demonstration", detail: "Enable Programmatic tool calling and start a new session. Ask the prompt below. Inspect a run_program entry and nested calls if selected; it is not guaranteed. Each call retains its permissions. Discuss worktrees, sandboxes, hooks, CI and managed policies.", prompt: "List the open issues labeled \"bug\" in this repository, and for each one, tell me who commented most recently.", expected: "Show the actual run_program trace or a labeled fallback; direct calls are not proof a program ran.", next: "Continue to orchestration." },
    ],
    validateDescription: "Checks the example hook script directly in the canvas workspace. This does not prove the app invoked the hook.",
  },
  {
    id: "lab-06", shortLabel: "3 · Coordinate", badge: "Hands-on / fallback", kind: "stretch",
    duration: "Orchestration", surface: "Copilot app",
    title: "Coordinate independent work",
    objective: "Decompose a goal, review isolated work, and verify an integrated result.",
    fallbackNote: "If Copilot Projects is unavailable, use two manual worktree sessions or follow the facilitator.",
    steps: [
      { id: "lab6-1", title: "Set a shared contract", where: "Copilot Project or two worktree sessions", detail: "Use the goal in workshop/exercises/lab-06-projects-goal.md. Agree the data helper signature and UI expectations before parallel changes. If Projects is unavailable, assign the streams to separate worktree sessions manually.", prompt: "Coordinate a Community Favorites feature: implement getFeaturedGames(db, minRating = 4.5) with unit tests; add a FeaturedBadge.astro shown for highly rated games; and add a focused Playwright check. Agree the interface before parallel work, then review and integrate the changes and report verification evidence.", expected: "You can identify each workstream and its dependency.", next: "Start independent sessions from the same intended base." },
      { id: "lab6-2", title: "Review and integrate", where: "Project coordinator or integrated checkout terminal", detail: "Review each diff. Explicitly integrate the dependent changes into one branch or checkout; worktrees do not merge themselves. Install dependencies there if needed and run the relevant checks.", command: "npm run test:unit\nnpm run lint\nnpm run typecheck:all\nnpm run build", expected: "A single integrated checkout has evidence for the combined result, or the facilitator clearly labels a fallback demonstration.", next: "Use the running app for visual verification." },
    ],
  },
  {
    id: "lab-05", shortLabel: "4 · Visual", badge: "Hands-on + demo", kind: "core",
    duration: "Visual verification", surface: "Browser use + computer use",
    title: "Verify what people see",
    objective: "Use browser inspection for the website and computer use for a distinct native-app task.",
    fallbackNote: "If a capability or permission is unavailable, follow the facilitator's demonstration and record it as such.",
    steps: [
      { id: "lab5-1", title: "Inspect the running site", where: "Copilot app session with Browser use", detail: "Use the running baseline server, or start npm run dev in the checkout you intend to inspect. Confirm the printed URL; a different worktree may need its own dependencies and server.", prompt: "Use the browser to inspect http://localhost:4321 at desktop and mobile widths. Report whether the catalog is visible, whether content overflows horizontally, and any console errors. Do not change files.", expected: "Inspect the browser evidence and identify which server and checkout were tested.", next: "Watch the native-app demonstration." },
      { id: "lab5-2", title: "Watch computer use", where: "Facilitator's approved native text editor", detail: "The facilitator asks Copilot to open a harmless prepared text fixture and summarize it without editing. Review the application and permission prompt; no production data or approval bypass.", expected: "You can distinguish browser-based website checks from interaction with native applications.", next: "Continue to delivery." },
    ],
  },
  {
    id: "lab-04", shortLabel: "5 · Deliver", badge: "Final lab", kind: "core",
    duration: "Cloud, CI and review", surface: "Copilot app + GitHub.com",
    title: "Deliver with evidence",
    objective: "Delegate a bounded issue, then review the PR, CI and code review as a human.",
    fallbackNote: "Without cloud access, use a local worktree and /review while the facilitator shows a prepared PR. Do not present it as your own cloud run.",
    steps: [
      { id: "lab4-1", title: "Create and delegate the issue", where: "Your workshop repository terminal, then Copilot app", detail: "Create the issue in your own repository, note its number, and start a Cloud session. Replace <number> in the prompt with the returned issue number. If unavailable, use the local fallback in workshop/labs/lab-04-ci-cloud-adaptive-review.md.", command: "gh issue create --title \"Add getGamesByCategory helper and unit tests\" --body-file workshop/exercises/lab-04-issue.md", prompt: "Implement issue #<number>, run the relevant checks, and open a pull request for my review.", expected: "You have the issue and the session or fallback clearly identified.", next: "Review the result rather than assuming completion." },
      { id: "lab4-2", title: "Review CI and the diff", where: "GitHub.com PR or local fallback", detail: "Inspect the actual diff, tests, CI results and review feedback. A workflow file or unrelated PR is not evidence that this task passed.", expected: "You can explain what passed, what remains unverified, and your decision on the change.", next: "Join the closing automation demonstration." },
    ],
  },
  {
    id: "closing", shortLabel: "Close", badge: "Demo", kind: "setup",
    duration: "Next steps", surface: "Facilitator",
    title: "Extend and automate",
    objective: "Turn a repeated task into a controlled automation when appropriate.",
    steps: [
      { id: "close-1", title: "Watch an automation", where: "Facilitator demonstration", detail: "See a recurring read-only workshop triage task become an automation. Discuss the trigger, permissions, output review and cost controls; compare with hooks and reusable skills.", expected: "You can choose an appropriate mechanism for a repeated task.", next: "Take the decision aid back to your team." },
    ],
  },
];

export const VALID_TAB_IDS = new Set(WORKSHOP_TABS.map((tab) => tab.id));
export const VALID_LAB_IDS = new Set(WORKSHOP_TABS.filter((tab) => tab.validateDescription).map((tab) => tab.id));
export const ALL_STEP_IDS = WORKSHOP_TABS.flatMap((tab) => tab.steps.map((step) => step.id));
