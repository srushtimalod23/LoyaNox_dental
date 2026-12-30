import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, "..");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(path.join(ROOT_DIR, ".env"));

export const config = {
  port: Number(process.env.PORT) || 5000,
  host: process.env.HOST || "127.0.0.1",
  dbPath: process.env.DB_PATH
    ? path.resolve(ROOT_DIR, process.env.DB_PATH)
    : path.join(__dirname, "data", "dental.db"),
  distDir: path.join(ROOT_DIR, "dist"),
  adminPassword: process.env.ADMIN_PASSWORD || "lumina-admin",
  allowedOrigin: process.env.ALLOWED_ORIGIN || "*",
  sessionTtlMs: 1000 * 60 * 60 * 12,
  isDefaultAdminPassword: !process.env.ADMIN_PASSWORD,
};
