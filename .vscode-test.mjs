import process from "node:process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "@vscode/test-cli";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const profile = mkdtempSync(path.join(tmpdir(), "eyecov-vscode-"));
process.once("exit", () => rmSync(profile, { recursive: true, force: true }));

mkdirSync(path.join(profile, "User"));
writeFileSync(
  path.join(profile, "User", "settings.json"),
  JSON.stringify({
    "chat.disableAIFeatures": true,
    "workbench.startupEditor": "none",
    "workbench.tips.enabled": false,
  }),
);

export default defineConfig({
  files: "out/test/suite/**/*.test.js",
  workspaceFolder: path.join(__dirname, "test-workspace"),
  launchArgs: [
    "--disable-crash-reporter",
    "--disable-gpu",
    "--disable-extensions",
    `--user-data-dir=${profile}`,
  ],
  mocha: {
    ui: "tdd",
    timeout: 20_000,
  },
});
