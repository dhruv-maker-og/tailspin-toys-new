# Lab 5: Deliver with CI and review

This is the final hands-on lab. In your own GitHub.com workshop repository, create an issue:

```powershell
gh issue create --title "Add getGamesByCategory helper and unit tests" --body-file workshop/exercises/lab-04-issue.md
```

In the Copilot app start a **Cloud** session in your workshop repository and ask it to implement that issue by its actual issue number, run the relevant checks, and open a PR for review. Inspect that specific PR's diff, GitHub Actions results, and Copilot Code Review feedback; decide what needs human follow-up. Creating an issue or opening a PR may require organization permissions.

If cloud sessions or review are unavailable, start a local worktree session from the same issue text, inspect its diff, run the relevant local tests and `/review`, and watch the facilitator's prepared cloud PR. Do not claim a cloud PR or CI run from the fallback. Cloud availability varies by platform and organization policy.

**Takeaway:** A workflow file or unrelated PR is not evidence that this task passed; inspect the actual result.
