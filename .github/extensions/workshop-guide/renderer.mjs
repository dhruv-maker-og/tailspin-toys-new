export function renderWorkshopHtml() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Microsoft × GitHub Copilot Workshop Guide</title>
  <style>
    :root {
      --status-bar-color: var(--background-color-default, #0d1117);
      --bg: var(--background-color-default, #0d1117);
      --surface: color-mix(in srgb, var(--background-color-default, #0d1117) 88%, var(--text-color-default, #e6edf3) 12%);
      --surface-subtle: color-mix(in srgb, var(--background-color-default, #0d1117) 94%, var(--text-color-default, #e6edf3) 6%);
      --text: var(--text-color-default, #e6edf3);
      --muted: var(--text-color-muted, #8b949e);
      --border: var(--border-color-default, #30363d);
      --accent: var(--true-color-blue, #2f81f7);
      --accent-muted: var(--true-color-blue-muted, rgba(47, 129, 247, 0.16));
      --focus: var(--color-focus-outline, #58a6ff);
      --danger: var(--true-color-red, #f85149);
      --danger-muted: var(--true-color-red-muted, rgba(248, 81, 73, 0.15));
      --success: #3fb950;
      --success-muted: rgba(63, 185, 80, 0.16);
      --warn: #d29922;
      --warn-muted: rgba(210, 153, 34, 0.16);
      --purple: #a371f7;
      --purple-muted: rgba(163, 113, 247, 0.16);
      --font-sans-use: var(--font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
      --font-mono-use: var(--font-mono, "SFMono-Regular", Consolas, "Liberation Mono", monospace);
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-sans-use);
      font-size: var(--text-body-medium, 14px);
      line-height: var(--leading-body-medium, 20px);
    }

    .app-shell {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .brand-header {
      padding: 14px 18px 12px;
      border-bottom: 1px solid var(--border);
      background: linear-gradient(135deg, var(--accent-muted) 0%, var(--purple-muted) 45%, transparent 100%);
    }

    .brand-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .brand-lockup {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
      font-size: 13px;
      letter-spacing: 0.01em;
    }

    .brand-sep {
      width: 1px;
      height: 16px;
      background: var(--border);
    }

    .brand-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 2px 9px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--border);
      font-size: 11px;
      color: var(--muted);
    }

    .hero-title {
      margin: 10px 0 3px;
      font-size: 18px;
      font-weight: 650;
      line-height: 1.25;
    }

    .hero-sub {
      margin: 0;
      font-size: 12.5px;
      color: var(--muted);
    }

    .progress-wrap {
      margin-top: 12px;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .progress-track {
      flex: 1;
      height: 7px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--border);
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, var(--accent), var(--purple));
      transition: width 180ms ease;
    }

    .progress-label {
      font-size: 12px;
      color: var(--muted);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }

    .tabs-bar {
      display: flex;
      gap: 6px;
      padding: 10px 14px;
      border-bottom: 1px solid var(--border);
      overflow-x: auto;
      background: var(--surface-subtle);
    }

    .tab-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 11px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--text);
      font: inherit;
      font-size: 12.5px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition: border-color 120ms ease, background 120ms ease;
    }

    .tab-btn:hover {
      border-color: var(--accent);
    }

    .tab-btn:focus-visible,
    button:focus-visible,
    input:focus-visible,
    textarea:focus-visible {
      outline: 2px solid var(--focus);
      outline-offset: 1px;
    }

    .tab-btn[aria-pressed="true"] {
      background: var(--accent-muted);
      border-color: var(--accent);
      font-weight: 600;
    }

    .tab-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--border);
      display: inline-block;
    }

    .tab-dot.done { background: var(--success); }
    .tab-dot.partial { background: var(--warn); }

    .main-content {
      padding: 16px 18px 28px;
      max-width: 920px;
      width: 100%;
    }

    .lab-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }

    .meta-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 6px;
    }

    .pill {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
    }

    .pill.core { background: var(--accent-muted); border-color: var(--accent); }
    .pill.stretch { background: var(--purple-muted); border-color: var(--purple); }
    .pill.setup { background: var(--success-muted); border-color: var(--success); }

    .lab-title {
      margin: 0 0 6px;
      font-size: 17px;
      font-weight: 650;
    }

    .lab-objective {
      margin: 0;
      color: var(--muted);
      font-size: 13.5px;
    }

    .callout {
      margin: 12px 0 16px;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface-subtle);
      font-size: 12.5px;
      color: var(--muted);
    }

    .callout strong { color: var(--text); }

    .steps-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .step-card {
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--surface-subtle);
      padding: 12px 14px;
      transition: border-color 120ms ease;
    }

    .step-card.completed {
      border-color: color-mix(in srgb, var(--success) 55%, var(--border));
    }

    .step-top {
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }

    .step-checkbox {
      margin-top: 2px;
      width: 17px;
      height: 17px;
      accent-color: var(--success);
      cursor: pointer;
      flex-shrink: 0;
    }

    .step-body {
      flex: 1;
      min-width: 0;
    }

    .step-title {
      font-weight: 600;
      font-size: 13.5px;
      margin: 0 0 4px;
      cursor: pointer;
    }

    .step-card.completed .step-title {
      text-decoration: line-through;
      color: var(--muted);
    }

    .step-detail {
      margin: 0;
      font-size: 13px;
      color: var(--muted);
    }

    .snippet-box {
      margin-top: 9px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg);
      overflow: hidden;
    }

    .snippet-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 5px 10px;
      border-bottom: 1px solid var(--border);
      background: var(--surface);
      font-size: 11px;
      font-weight: 600;
      color: var(--muted);
    }

    .snippet-pre {
      margin: 0;
      padding: 9px 11px;
      font-family: var(--font-mono-use);
      font-size: 12px;
      line-height: 1.45;
      white-space: pre-wrap;
      word-break: break-word;
      color: var(--text);
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font: inherit;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
    }

    .btn:hover { border-color: var(--accent); }
    .btn.primary {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
      font-weight: 600;
    }
    .btn.primary:disabled { opacity: 0.6; cursor: wait; }
    .btn.tiny { padding: 2px 8px; font-size: 11px; }

    .panel-section {
      margin-top: 16px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--surface-subtle);
      padding: 13px 14px;
    }

    .panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 8px;
    }

    .panel-title {
      margin: 0;
      font-size: 13.5px;
      font-weight: 650;
    }

    .checks-list {
      display: flex;
      flex-direction: column;
      gap: 7px;
      margin-top: 10px;
    }

    .check-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      font-size: 12.5px;
    }

    .check-row.pass { border-color: color-mix(in srgb, var(--success) 55%, var(--border)); }
    .check-row.fail { border-color: color-mix(in srgb, var(--danger) 55%, var(--border)); }
    .check-row.advisory { border-color: color-mix(in srgb, var(--warn) 55%, var(--border)); }

    .check-badge {
      font-weight: 700;
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 5px;
      flex-shrink: 0;
    }

    .check-badge.pass { background: var(--success-muted); color: var(--success); }
    .check-badge.fail { background: var(--danger-muted); color: var(--danger); }
    .check-badge.advisory { background: var(--warn-muted); color: var(--warn); }

    .check-detail {
      color: var(--muted);
      font-size: 12px;
      margin-top: 2px;
      word-break: break-word;
    }

    .scorecard-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 10px;
    }

    @media (max-width: 600px) {
      .scorecard-grid { grid-template-columns: 1fr; }
    }

    .field-group {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .field-group label {
      font-size: 11.5px;
      color: var(--muted);
      font-weight: 600;
    }

    .field-group input,
    .field-group textarea {
      width: 100%;
      padding: 6px 8px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--text);
      font: inherit;
      font-size: 12.5px;
    }

    .catchup-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 8px;
      margin-top: 8px;
    }

    .links-list {
      margin: 8px 0 0;
      padding-left: 18px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 13px;
    }

    .links-list a {
      color: var(--accent);
      text-decoration: none;
    }

    .links-list a:hover { text-decoration: underline; }

    .footer-bar {
      margin-top: 18px;
      padding-top: 12px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 12px;
      color: var(--muted);
    }
  </style>
</head>
<body>
  <div class="app-shell">
    <header class="brand-header">
      <div class="brand-row">
        <div class="brand-lockup" aria-label="Microsoft and GitHub Copilot Workshop">
          <svg width="18" height="18" viewBox="0 0 21 21" aria-hidden="true">
            <rect x="1" y="1" width="9" height="9" fill="#F25022" />
            <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
            <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
            <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
          </svg>
          <span>Microsoft</span>
          <span class="brand-sep" aria-hidden="true"></span>
          <svg width="20" height="18" viewBox="0 0 24 20" fill="none" aria-hidden="true">
            <path d="M12 1C6.8 1 3.2 4.1 2.7 8.4L1.6 10.6C1.1 11.6 1.5 12.9 2.5 13.4L4.2 14.2C5.2 17.1 8.3 19 12 19C15.7 19 18.8 17.1 19.8 14.2L21.5 13.4C22.5 12.9 22.9 11.6 22.4 10.6L21.3 8.4C20.8 4.1 17.2 1 12 1Z" stroke="currentColor" stroke-width="1.6"/>
            <rect x="6.5" y="7.8" width="4.4" height="5.2" rx="2.1" fill="currentColor"/>
            <rect x="13.1" y="7.8" width="4.4" height="5.2" rx="2.1" fill="currentColor"/>
          </svg>
          <span>GitHub Copilot</span>
        </div>
        <span class="brand-pill" id="duration-pill">120 min · Participant Guide</span>
      </div>
      <h1 class="hero-title" id="workshop-title">From Human-in-the-Loop to Verified, Agent-Driven Outcomes</h1>
      <p class="hero-sub" id="workshop-sub">Hands-On GitHub Copilot Workshop · Tailspin Toys</p>
      <div class="progress-wrap" aria-label="Overall workshop progress">
        <div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div>
        <span class="progress-label" id="progress-label">0 / 0 steps</span>
      </div>
    </header>

    <nav class="tabs-bar" id="tabs-bar" aria-label="Workshop labs"></nav>
    <div id="canvas-error" role="alert" style="padding: 0 18px; color: var(--danger)"></div>
    <main class="main-content" id="main-content"></main>
  </div>

  <script>
    let workshopData = null;
    let state = null;
    let validatingLab = null;
    let workingDirectory = "";
    let currentTab = null;
    let currentStep = 0;

    async function api(path, options = {}) {
      try {
        const res = await fetch(path, {
          headers: { "Content-Type": "application/json" },
          ...options,
        });
        if (!res.ok) {
          const response = await res.json();
          throw new Error(response.error || "Request failed: " + res.status);
        }
        const result = await res.json();
        document.getElementById("canvas-error").textContent = "";
        return result;
      } catch (error) {
        document.getElementById("canvas-error").textContent =
          "Canvas request failed: " + error.message + ". Retry or follow workshop/agenda.md.";
        throw error;
      }
    }

    async function copyText(text, btn) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          const copied = document.execCommand("copy");
          document.body.removeChild(ta);
          if (!copied) throw new Error("Copy was rejected");
        }
        const prev = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = prev; }, 1400);
      } catch {
        btn.textContent = "Copy failed; select text";
      }
    }

    function el(tag, attrs = {}, children = []) {
      const node = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) {
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
        else if (v !== undefined && v !== null) node.setAttribute(k, String(v));
      }
      for (const child of children) {
        if (typeof child === "string") node.appendChild(document.createTextNode(child));
        else if (child) node.appendChild(child);
      }
      return node;
    }

    function renderProgress() {
      const allSteps = workshopData.tabs.flatMap((t) => t.steps || []);
      const completed = allSteps.filter((s) => Boolean(state.completedSteps[s.id])).length;
      const pct = allSteps.length ? Math.round((completed / allSteps.length) * 100) : 0;
      document.getElementById("progress-fill").style.width = pct + "%";
      document.getElementById("progress-label").textContent = completed + " / " + allSteps.length + " steps (" + pct + "%)";
    }

    function renderTabs() {
      const bar = document.getElementById("tabs-bar");
      bar.replaceChildren();
      for (const tab of workshopData.tabs) {
        const steps = tab.steps || [];
        const doneCount = steps.filter((s) => Boolean(state.completedSteps[s.id])).length;
        const dotClass =
          steps.length > 0 && doneCount === steps.length
            ? "tab-dot done"
            : doneCount > 0
              ? "tab-dot partial"
              : "tab-dot";

        const btn = el(
          "button",
          {
            class: "tab-btn",
            id: "tab-" + tab.id,
            type: "button",
            "aria-pressed": state.activeTab === tab.id ? "true" : "false",
            onclick: async () => {
              state = await api("/api/tab", {
                method: "POST",
                body: JSON.stringify({ tab: tab.id }),
              });
              render();
            },
          },
          [el("span", { class: dotClass }), el("span", { text: tab.shortLabel })],
        );
        bar.appendChild(btn);
      }
    }

    function renderSnippet(label, content) {
      const copyBtn = el("button", {
        class: "btn tiny",
        type: "button",
        text: "Copy",
        onclick: (e) => copyText(content, e.currentTarget),
      });
      return el("div", { class: "snippet-box" }, [
        el("div", { class: "snippet-bar" }, [el("span", { text: label }), copyBtn]),
        el("pre", { class: "snippet-pre", text: content }),
      ]);
    }

    function renderValidationPanel(tab) {
      if (!tab.validateDescription) return null;
      const result = state.validations && state.validations[tab.id];
      const isRunning = validatingLab === tab.id;

      const runBtn = el("button", {
        class: "btn primary",
        type: "button",
        disabled: isRunning ? "disabled" : null,
        text: isRunning ? "Validating..." : "Run 'Validate it worked'",
        onclick: async () => {
          validatingLab = tab.id;
          render();
          try {
            const resp = await api("/api/validate", {
              method: "POST",
              body: JSON.stringify({ labId: tab.id }),
            });
            state = resp.state;
          } finally {
            validatingLab = null;
            render();
          }
        },
      });

      const children = [
        el("div", { class: "panel-header" }, [
          el("h3", { class: "panel-title", text: "Validate It Worked" }),
          runBtn,
        ]),
        el("p", { class: "step-detail", text: tab.validateDescription }),
      ];

      if (result && Array.isArray(result.checks)) {
        const list = el("div", { class: "checks-list" });
        for (const item of result.checks) {
          const kind = item.passed ? "pass" : item.advisory ? "advisory" : "fail";
          const badgeText = item.passed ? "PASS" : item.advisory ? "INFO" : "FAIL";
          list.appendChild(
            el("div", { class: "check-row " + kind }, [
              el("span", { class: "check-badge " + kind, text: badgeText }),
              el("div", {}, [
                el("div", { text: item.label }),
                el("div", { class: "check-detail", text: item.detail }),
              ]),
            ]),
          );
        }
        children.push(list);
      }

      return el("section", { class: "panel-section" }, children);
    }

    function renderMain() {
      const main = document.getElementById("main-content");
      main.replaceChildren();
      const tab = workshopData.tabs.find((t) => t.id === state.activeTab) || workshopData.tabs[0];
      if (currentTab !== tab.id) {
        currentTab = tab.id;
        const firstIncomplete = tab.steps.findIndex((step) => !state.completedSteps[step.id]);
        currentStep = firstIncomplete < 0 ? 0 : firstIncomplete;
      }

      const header = el("div", { class: "lab-header" }, [
        el("div", {}, [
          el("div", { class: "meta-pills" }, [
            el("span", { class: "pill " + tab.kind, text: tab.badge }),
            el("span", { class: "pill", text: tab.duration }),
            el("span", { class: "pill", text: tab.surface }),
          ]),
          el("h2", { class: "lab-title", text: tab.title }),
          el("p", { class: "lab-objective", text: tab.objective }),
          el("p", { class: "step-detail", text: "Canvas workspace: " + workingDirectory + ". Reopen the guide in the session whose workspace you want to check." }),
        ]),
      ]);
      main.appendChild(header);

      const tabIndex = workshopData.tabs.findIndex((item) => item.id === tab.id);
      const previousIncomplete = workshopData.tabs.slice(0, tabIndex)
        .some((item) => item.steps.some((step) => !state.completedSteps[step.id]));
      if (previousIncomplete) {
        main.appendChild(el("div", { class: "callout", text: "Earlier steps in this workspace have not all been confirmed. Check prerequisites before continuing; switching worktrees starts separate progress." }));
      }

      if (tab.fallbackNote) {
        main.appendChild(
          el("div", { class: "callout" }, [
            el("strong", { text: "Preview & Fallback: " }),
            tab.fallbackNote,
          ]),
        );
      }

      const stepsList = el("div", { class: "steps-list" });
      for (const step of (tab.steps || []).slice(currentStep, currentStep + 1)) {
        const checked = Boolean(state.completedSteps[step.id]);
        const checkbox = el("input", {
          class: "step-checkbox",
          type: "checkbox",
          id: "chk-" + step.id,
          onchange: async (e) => {
            state = await api("/api/step", {
              method: "POST",
              body: JSON.stringify({ stepId: step.id, completed: e.target.checked }),
            });
            render();
          },
        });
        checkbox.checked = checked;

        const bodyChildren = [
          el("label", { class: "step-title", for: "chk-" + step.id, text: "Step " + (currentStep + 1) + " of " + tab.steps.length + ": " + step.title }),
          el("p", { class: "step-detail", text: "Where: " + step.where }),
          el("p", { class: "step-detail", text: step.detail }),
        ];
        if (step.command) {
          bodyChildren.push(renderSnippet(step.commandLabel || "PowerShell Command", step.command));
        }
        if (step.prompt) {
          bodyChildren.push(renderSnippet(step.promptLabel || "Copilot Prompt", step.prompt));
        }
        bodyChildren.push(el("p", { class: "step-detail", text: "Expected: " + step.expected }));
        bodyChildren.push(el("p", { class: "step-detail", text: "Next: " + step.next }));
        bodyChildren.push(el("p", { class: "step-detail", text: "Checkbox = participant confirmation, not automated verification." }));

        stepsList.appendChild(
          el("article", { class: "step-card" + (checked ? " completed" : "") }, [
            el("div", { class: "step-top" }, [checkbox, el("div", { class: "step-body" }, bodyChildren)]),
          ]),
        );
      }
      main.appendChild(stepsList);
      const stepNav = el("div", { class: "footer-bar" });
      if (currentStep > 0) {
        stepNav.appendChild(el("button", {
          class: "btn", type: "button", text: "Previous step",
          onclick: () => {
            currentStep--;
            render();
            document.getElementById("chk-" + tab.steps[currentStep].id)?.focus();
          },
        }));
      }
      if (currentStep < tab.steps.length - 1) {
        stepNav.appendChild(el("button", {
          class: "btn primary", type: "button", text: "Next step",
          onclick: () => {
            currentStep++;
            render();
            document.getElementById("chk-" + tab.steps[currentStep].id)?.focus();
          },
        }));
      }
      main.appendChild(stepNav);

      const valPanel = renderValidationPanel(tab);
      if (valPanel) main.appendChild(valPanel);

      if (tab.catchupCommand) {
        const catchupBox = el("section", { class: "panel-section" }, [
          el("div", { class: "panel-header" }, [
            el("h3", { class: "panel-title", text: "Need to Catch Up?" }),
          ]),
          el("p", {
            class: "step-detail",
            text: "Apply this lab's reference checkpoint locally (no branch switching needed), or switch to the catch-up branch if published.",
          }),
          el("div", { class: "catchup-grid" }, [
            renderSnippet("Instant Local Snapshot (PowerShell)", tab.catchupCommand),
            tab.catchupBranch
              ? renderSnippet("Git Catch-Up Branch (Optional)", tab.catchupBranch)
              : null,
          ]),
        ]);
        main.appendChild(catchupBox);
      }

      if (Array.isArray(tab.referenceLinks) && tab.referenceLinks.length > 0) {
        const ul = el("ul", { class: "links-list" });
        for (const link of tab.referenceLinks) {
          ul.appendChild(
            el("li", {}, [
              el("a", {
                href: link.url,
                target: "_blank",
                rel: "noopener noreferrer",
                text: link.label,
              }),
            ]),
          );
        }
        main.appendChild(
          el("section", { class: "panel-section" }, [
            el("h3", { class: "panel-title", text: "Official GitHub Documentation & Changelog Sources" }),
            ul,
          ]),
        );
      }

      const tabIdx = workshopData.tabs.findIndex((t) => t.id === tab.id);
      const navButtons = [];
      if (tabIdx > 0) {
        const prevTab = workshopData.tabs[tabIdx - 1];
        navButtons.push(
          el("button", {
            class: "btn",
            type: "button",
            text: "← " + prevTab.shortLabel,
            onclick: async () => {
              state = await api("/api/tab", {
                method: "POST",
                body: JSON.stringify({ tab: prevTab.id }),
              });
              render();
            },
          }),
        );
      }
      if (tabIdx < workshopData.tabs.length - 1) {
        const nextTab = workshopData.tabs[tabIdx + 1];
        navButtons.push(
          el("button", {
            class: "btn primary",
            type: "button",
            text: "Next: " + nextTab.shortLabel + " →",
            onclick: async () => {
              state = await api("/api/tab", {
                method: "POST",
                body: JSON.stringify({ tab: nextTab.id }),
              });
              render();
            },
          }),
        );
      }

      const resetBtn = el("button", {
        class: "btn",
        type: "button",
        text: "Reset progress",
        onclick: async () => {
          if (!window.confirm("Reset progress for this workspace? This does not undo files.")) return;
          state = await api("/api/reset", { method: "POST" });
          currentTab = null;
          render();
        },
      });

      main.appendChild(
        el("footer", { class: "footer-bar" }, [
          el("div", { style: "display:flex;gap:8px;flex-wrap:wrap" }, navButtons),
          resetBtn,
        ]),
      );
    }

    function render() {
      if (!workshopData || !state) return;
      const focusedId = document.activeElement?.id;
      document.getElementById("workshop-title").textContent = workshopData.meta.title;
      document.getElementById("workshop-sub").textContent = workshopData.meta.subtitle;
      document.getElementById("duration-pill").textContent = workshopData.meta.duration;
      renderProgress();
      renderTabs();
      renderMain();
      if (focusedId) document.getElementById(focusedId)?.focus();
    }

    async function init() {
      const payload = await api("/api/bootstrap");
      workshopData = payload.workshop;
      state = payload.state;
      workingDirectory = payload.workingDirectory;
      render();

      const es = new EventSource("/events");
      es.onopen = () => {
        const errorBanner = document.getElementById("canvas-error");
        if (errorBanner.textContent.startsWith("Live updates disconnected.")) {
          errorBanner.textContent = "";
        }
      };
      es.onerror = () => {
        document.getElementById("canvas-error").textContent =
          "Live updates disconnected. Retry by reopening the canvas; workshop/agenda.md is the fallback.";
      };
      es.onmessage = (event) => {
        try {
          const next = JSON.parse(event.data);
          if (next && next.state) {
            state = next.state;
            render();
          }
        } catch {
          // Ignore malformed keepalive events
        }
      };
    }

    init().catch(() => {});
  </script>
</body>
</html>`;
}
