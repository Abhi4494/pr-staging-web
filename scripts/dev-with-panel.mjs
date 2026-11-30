// Starts the Next site AND the user-panel (Vite) dev server together: `npm run dev`.
// The panel is only started when PANEL_DEV_URL is set in .env.local; the API is separate and not started here.
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const envFile = resolve(root, ".env.local");
const panelEnabled = existsSync(envFile) && /^\s*PANEL_DEV_URL\s*=\s*\S+/m.test(readFileSync(envFile, "utf8"));
const panelDir = resolve(root, process.env.PANEL_CLIENT_DIR || "../user-panel/client");

const procs = [spawn("npx next dev", { cwd: root, stdio: "inherit", shell: true })];
if (panelEnabled && existsSync(panelDir)) {
  procs.push(spawn("npm run dev", { cwd: panelDir, stdio: "inherit", shell: true }));
} else {
  console.warn("[dev] user-panel not started (PANEL_DEV_URL unset or ../user-panel/client missing).");
}

const stop = () => procs.forEach((p) => { try { p.kill(); } catch {} });
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
// If either process exits, shut the other down too.
procs.forEach((p) => p.on("exit", (code) => { stop(); process.exit(code ?? 0); }));
