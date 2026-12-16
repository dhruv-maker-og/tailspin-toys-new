# Workshop sources and delivery checks

Product availability, preview status, policies, and UI wording can change. Verify these sources against the participant's app build and organization before delivery.

| Topic | Source |
| --- | --- |
| App sessions, worktrees, modes, permissions, local and cloud sandboxes | [Working with agent sessions](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions) |
| Programmatic tool calling, supported surfaces, enablement and permissions | [Programmatic tool calling for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/programmatic-tool-calling) |
| Comparing attempts in VS Code | [Compare model results](https://code.visualstudio.com/docs/agents/run/compare-models) |
| Computer use, local permissions and cloud behavior | [Using the GitHub Copilot app to interact with desktop applications](https://docs.github.com/en/copilot/how-tos/github-copilot-app/computer-use) |
| Hook events, output, failure and timeout behavior | [Hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference) |
| Local sandbox settings and policies | [Configuring local sandbox settings](https://docs.github.com/en/copilot/how-tos/cloud-and-local-sandboxes/configuring-local-sandbox-settings) |
| Repository instructions | [Customize Copilot for your project](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-copilot-overview) |

Confirm the app's sandbox status indicator (or `/sandbox status` in CLI), Browser use, Projects, cloud sessions, and automation controls in the actual delivery environment. Programmatic tool calling and computer use are documented as public preview; programmatic invocation is model-dependent, and each nested tool call retains its normal permission checks. Avoid asserting feature availability or that a demonstration succeeded when it was unavailable.
