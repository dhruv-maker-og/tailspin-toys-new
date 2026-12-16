import { createServer } from "node:http";
import path from "node:path";
import { CanvasError, createCanvas, joinSession } from "@microsoft/copilot-sdk/extension";
import manifest from "./extension.json" with { type: "json" };
import {
  ALL_STEP_IDS,
  VALID_LAB_IDS,
  VALID_TAB_IDS,
  WORKSHOP_META,
  WORKSHOP_TABS,
} from "./labs-data.mjs";
import { renderWorkshopHtml } from "./renderer.mjs";
import { createDefaultState, loadState, saveState } from "./state-store.mjs";
import { runLabValidation } from "./validators.mjs";

const servers = new Map();
const sseClients = new Map();

function broadcastState(state, cwd) {
  const payload = `data: ${JSON.stringify({ state })}\n\n`;
  for (const [res, clientCwd] of sseClients) {
    if (clientCwd !== path.resolve(cwd)) continue;
    try {
      res.write(payload);
    } catch {
      sseClients.delete(res);
    }
  }
}

function summarizeProgress(state) {
  const completedCount = ALL_STEP_IDS.filter((id) => Boolean(state.completedSteps[id])).length;
  return {
    activeTab: state.activeTab,
    completedSteps: completedCount,
    totalSteps: ALL_STEP_IDS.length,
    percentComplete: ALL_STEP_IDS.length
      ? Math.round((completedCount / ALL_STEP_IDS.length) * 100)
      : 0,
    validations: state.validations,
    updatedAt: state.updatedAt,
  };
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 65536) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function startServer(getWorkingDir) {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");

    try {
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(renderWorkshopHtml());
        return;
      }

      if (req.method === "GET" && url.pathname === "/events") {
        res.writeHead(200, {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        });
        res.write(": connected\n\n");
        sseClients.set(res, path.resolve(getWorkingDir()));
        req.on("close", () => {
          sseClients.delete(res);
        });
        return;
      }

      if (req.method === "GET" && url.pathname === "/api/bootstrap") {
        sendJson(res, 200, {
          workshop: { meta: WORKSHOP_META, tabs: WORKSHOP_TABS },
          state: loadState(getWorkingDir()),
          workingDirectory: path.resolve(getWorkingDir()),
        });
        return;
      }

      if (req.method === "POST" && url.pathname === "/api/tab") {
        const body = await readJsonBody(req);
        if (!VALID_TAB_IDS.has(body.tab)) {
          sendJson(res, 400, { error: "Invalid tab" });
          return;
        }
        const cwd = getWorkingDir();
        const next = saveState({ ...loadState(cwd), activeTab: body.tab }, cwd);
        broadcastState(next, cwd);
        sendJson(res, 200, next);
        return;
      }

      if (req.method === "POST" && url.pathname === "/api/step") {
        const body = await readJsonBody(req);
        if (!ALL_STEP_IDS.includes(body.stepId) || typeof body.completed !== "boolean") {
          sendJson(res, 400, { error: "Invalid step payload" });
          return;
        }
        const cwd = getWorkingDir();
        const current = loadState(cwd);
        const completedSteps = { ...current.completedSteps, [body.stepId]: body.completed };
        const next = saveState({ ...current, completedSteps }, cwd);
        broadcastState(next, cwd);
        sendJson(res, 200, next);
        return;
      }

      if (req.method === "POST" && url.pathname === "/api/validate") {
        const body = await readJsonBody(req);
        if (!VALID_LAB_IDS.has(body.labId)) {
          sendJson(res, 400, { error: "Invalid labId" });
          return;
        }
        const cwd = getWorkingDir();
        const current = loadState(cwd);
        const result = runLabValidation(body.labId, cwd);
        const next = saveState({
          ...current,
          validations: { ...current.validations, [body.labId]: result },
        }, cwd);
        broadcastState(next, cwd);
        sendJson(res, 200, { result, state: next });
        return;
      }

      if (req.method === "POST" && url.pathname === "/api/reset") {
        const cwd = getWorkingDir();
        const next = saveState(createDefaultState(), cwd);
        broadcastState(next, cwd);
        sendJson(res, 200, next);
        return;
      }

      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
    } catch (err) {
      sendJson(res, 500, {
        error: err instanceof Error ? err.message : "Internal server error",
      });
    }
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : 0;
  return { server, url: `http://127.0.0.1:${port}/` };
}

const actionHandlers = {
  select_tab: async (ctx) => {
    const tab = ctx.input?.tab;
    if (!VALID_TAB_IDS.has(tab)) {
      throw new CanvasError("invalid_tab", `Unknown workshop tab: ${String(tab)}`);
    }
    const cwd = ctx.workingDirectory || process.cwd();
    const next = saveState({ ...loadState(cwd), activeTab: tab }, cwd);
    broadcastState(next, cwd);
    return summarizeProgress(next);
  },

  validate_lab: async (ctx) => {
    const labId = ctx.input?.labId;
    if (!VALID_LAB_IDS.has(labId)) {
      throw new CanvasError("invalid_lab", `Unknown workshop lab: ${String(labId)}`);
    }
    const cwd = ctx.workingDirectory || process.cwd();
    const current = loadState(cwd);
    const result = runLabValidation(labId, cwd);
    const next = saveState({
      ...current,
      activeTab: labId,
      validations: { ...current.validations, [labId]: result },
    }, cwd);
    broadcastState(next, cwd);
    return result;
  },

  toggle_step: async (ctx) => {
    const stepId = ctx.input?.stepId;
    const completed = ctx.input?.completed;
    if (!ALL_STEP_IDS.includes(stepId) || typeof completed !== "boolean") {
      throw new CanvasError("invalid_step", "stepId (string) and completed (boolean) are required.");
    }
    const cwd = ctx.workingDirectory || process.cwd();
    const current = loadState(cwd);
    const next = saveState({
      ...current,
      completedSteps: { ...current.completedSteps, [stepId]: completed },
    }, cwd);
    broadcastState(next, cwd);
    return summarizeProgress(next);
  },

  get_progress: async (ctx) => {
    return summarizeProgress(loadState(ctx.workingDirectory || process.cwd()));
  },

  reset_progress: async (ctx) => {
    const cwd = ctx.workingDirectory || process.cwd();
    const next = saveState(createDefaultState(), cwd);
    broadcastState(next, cwd);
    return summarizeProgress(next);
  },
};

const [declaration] = manifest.canvases;

await joinSession({
  canvases: {
    definitions: [
      createCanvas({
        ...declaration,
        actions: declaration.actions?.map((action) => {
          const handler = Object.hasOwn(actionHandlers, action.name)
            ? actionHandlers[action.name]
            : undefined;
          if (typeof handler !== "function") {
            throw new Error(`No handler for action "${action.name}" declared in extension.json`);
          }
          return { ...action, handler };
        }),
        open: async (ctx) => {
          const workingDir = ctx.workingDirectory || process.cwd();
          if (ctx.input?.tab && VALID_TAB_IDS.has(ctx.input.tab)) {
            const next = saveState({ ...loadState(workingDir), activeTab: ctx.input.tab }, workingDir);
            broadcastState(next, workingDir);
          }

          let entry = servers.get(ctx.instanceId);
          if (entry && path.resolve(entry.holder.workingDir) !== path.resolve(workingDir)) {
            entry.server.closeAllConnections();
            await new Promise((resolve) => entry.server.close(() => resolve()));
            servers.delete(ctx.instanceId);
            entry = undefined;
          }
          if (!entry) {
            const holder = { workingDir };
            const started = await startServer(() => holder.workingDir);
            entry = { ...started, holder };
            servers.set(ctx.instanceId, entry);
          } else {
            entry.holder.workingDir = workingDir;
          }

          return {
            title: declaration.displayName,
            url: entry.url,
          };
        },
        onClose: async (ctx) => {
          const entry = servers.get(ctx.instanceId);
          if (entry) {
            servers.delete(ctx.instanceId);
            entry.server.closeAllConnections();
            await new Promise((resolve) => entry.server.close(() => resolve()));
          }
        },
      }),
    ],
  },
});
