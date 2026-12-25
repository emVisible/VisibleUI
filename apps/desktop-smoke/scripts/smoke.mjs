import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const electronBin = path.resolve(root, "node_modules", ".bin", process.platform === "win32" ? "electron.cmd" : "electron");
if (!existsSync(path.resolve(root, "dist/index.html"))) {
  console.error("dist/index.html missing — run `pnpm build:renderer` first (and build workspace tokens/react/charts).");
  process.exit(1);
}
if (!existsSync(electronBin)) {
  console.error("electron is not installed — run `pnpm install` in apps/desktop-smoke first.");
  process.exit(1);
}
// ELECTRON_BIN lets a machine reuse an already-installed Electron binary
// (e.g. when the package's binary download is blocked or slow).
const override = process.env.ELECTRON_BIN;
const command = override || electronBin;
const args = override ? [root] : ["."];
const child = spawn(command, args, {
  cwd: root,
  env: { ...process.env, VISIBLEUI_SMOKE: "1" },
  stdio: "inherit",
});
child.on("exit", (code) => process.exit(code ?? 1));
