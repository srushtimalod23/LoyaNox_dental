import { spawn } from "node:child_process";

const isWin = process.platform === "win32";
const api = spawn(process.execPath, ["server/server.js"], { stdio: "inherit" });
const web = spawn(isWin ? "npm.cmd" : "npm", ["run", "dev"], {
  stdio: "inherit",
  shell: isWin,
});

function stopAll() {
  if (!api.killed) api.kill();
  if (!web.killed) web.kill();
  process.exit(0);
}

api.on("exit", (code) => {
  if (code && code !== 0) {
    console.error(`Backend exited with code ${code}`);
    stopAll();
  }
});

web.on("exit", (code) => {
  if (code && code !== 0) {
    console.error(`Frontend exited with code ${code}`);
    stopAll();
  }
});

process.on("SIGINT", stopAll);
process.on("SIGTERM", stopAll);
