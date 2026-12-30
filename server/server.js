import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { config } from "./config.js";
import { db } from "./db.js";
import {
  APPOINTMENT_STATUSES,
  MESSAGE_STATUSES,
  validateAppointment,
  validateEmail,
  validateMessage,
} from "./validation.js";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
};

const MAX_BODY_BYTES = 1024 * 64;

// Hash password once using scrypt for constant-time verification
const ADMIN_SALT = crypto.randomBytes(16);
const ADMIN_PASSWORD_HASH = crypto.scryptSync(config.adminPassword, ADMIN_SALT, 64);

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", config.allowedOrigin);
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

function sendJson(res, status, payload) {
  setCorsHeaders(res);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let bytes = 0;
    const chunks = [];

    req.on("data", (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Request body too large."), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        resolve(parsed && typeof parsed === "object" ? parsed : {});
      } catch {
        reject(Object.assign(new Error("Invalid JSON payload."), { status: 400 }));
      }
    });

    req.on("error", reject);
  });
}

function cleanupExpiredSessions() {
  db.prepare("DELETE FROM admin_sessions WHERE expires_at <= ?").run(Date.now());
}

function requireAdmin(req, res) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    sendJson(res, 401, { error: "Authentication required." });
    return null;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    sendJson(res, 401, { error: "Authentication required." });
    return null;
  }

  cleanupExpiredSessions();
  const tokenHash = hashToken(token);
  const session = db
    .prepare("SELECT token_hash, expires_at FROM admin_sessions WHERE token_hash = ?")
    .get(tokenHash);

  if (!session || session.expires_at <= Date.now()) {
    sendJson(res, 401, { error: "Session expired or invalid. Please sign in again." });
    return null;
  }

  return tokenHash;
}

function parseId(segment) {
  if (!/^\d+$/.test(segment)) return null;
  const num = Number(segment);
  return Number.isSafeInteger(num) && num > 0 ? num : null;
}

function mapAppointment(row) {
  return {
    id: row.id,
    fullName: row.full_name,
    phone: row.phone,
    email: row.email,
    date: row.date,
    treatment: row.treatment,
    notes: row.notes,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapMessage(row) {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    subject: row.subject,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function serveStatic(reqPath, res) {
  if (!fs.existsSync(config.distDir)) {
    sendJson(res, 404, {
      error: "Not found. Frontend dist/ is not built yet — run `npm run build` or use the Vite dev server.",
    });
    return;
  }

  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, "");
  let filePath = path.join(config.distDir, safePath === "/" ? "index.html" : safePath);

  if (!filePath.startsWith(config.distDir)) {
    sendJson(res, 403, { error: "Forbidden." });
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    if (path.extname(safePath)) {
      sendJson(res, 404, { error: "Asset not found." });
      return;
    }
    filePath = path.join(config.distDir, "index.html");
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
}

async function handleApi(req, res, url) {
  const { pathname, searchParams } = url;
  const method = req.method || "GET";

  // Health
  if (pathname === "/api/health" && method === "GET") {
    const dbCheck = db.prepare("SELECT 1 AS ok").get();
    sendJson(res, 200, {
      status: "ok",
      database: dbCheck?.ok === 1 ? "connected" : "error",
      timestamp: new Date().toISOString(),
    });
    return;
  }

  // Public: Services catalog
  if (pathname === "/api/services" && method === "GET") {
    const category = searchParams.get("category");
    const rows =
      category && category !== "All"
        ? db
            .prepare("SELECT * FROM services WHERE LOWER(category) = LOWER(?) ORDER BY sort_order ASC")
            .all(category)
        : db.prepare("SELECT * FROM services ORDER BY sort_order ASC").all();
    sendJson(res, 200, { services: rows });
    return;
  }

  // Public: Team directory
  if (pathname === "/api/team" && method === "GET") {
    const rows = db.prepare("SELECT * FROM team ORDER BY sort_order ASC").all();
    sendJson(res, 200, { team: rows });
    return;
  }

  // Public: Create appointment
  if (pathname === "/api/appointments" && method === "POST") {
    const body = await readJsonBody(req);
    const { data, error } = validateAppointment(body);
    if (error) {
      sendJson(res, 400, { error });
      return;
    }

    const result = db
      .prepare(
        `INSERT INTO appointments (full_name, phone, email, date, treatment, notes)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(data.fullName, data.phone, data.email, data.date, data.treatment, data.notes);

    const created = db
      .prepare("SELECT * FROM appointments WHERE id = ?")
      .get(result.lastInsertRowid);

    sendJson(res, 201, {
      message: "Appointment request received.",
      appointment: mapAppointment(created),
    });
    return;
  }

  // Public: Submit contact message
  if (pathname === "/api/messages" && method === "POST") {
    const body = await readJsonBody(req);
    const { data, error } = validateMessage(body);
    if (error) {
      sendJson(res, 400, { error });
      return;
    }

    const result = db
      .prepare(
        `INSERT INTO messages (first_name, last_name, email, subject, message)
         VALUES (?, ?, ?, ?, ?)`
      )
      .run(data.firstName, data.lastName, data.email, data.subject, data.message);

    const created = db.prepare("SELECT * FROM messages WHERE id = ?").get(result.lastInsertRowid);

    sendJson(res, 201, {
      message: "Message sent successfully.",
      data: mapMessage(created),
    });
    return;
  }

  // Public: Newsletter signup
  if (pathname === "/api/newsletter" && method === "POST") {
    const body = await readJsonBody(req);
    const { data, error } = validateEmail(body);
    if (error) {
      sendJson(res, 400, { error });
      return;
    }

    const existing = db
      .prepare("SELECT id, email, subscribed_at FROM newsletter_subscribers WHERE email = ?")
      .get(data.email);

    if (existing) {
      sendJson(res, 200, {
        alreadySubscribed: true,
        message: "You are already subscribed to the Lumina Dental newsletter.",
        subscriber: {
          id: existing.id,
          email: existing.email,
          subscribedAt: existing.subscribed_at,
        },
      });
      return;
    }

    const result = db
      .prepare("INSERT INTO newsletter_subscribers (email) VALUES (?)")
      .run(data.email);

    const created = db
      .prepare("SELECT id, email, subscribed_at FROM newsletter_subscribers WHERE id = ?")
      .get(result.lastInsertRowid);

    sendJson(res, 201, {
      alreadySubscribed: false,
      message: "Thanks for subscribing! Watch your inbox for dental care tips.",
      subscriber: {
        id: created.id,
        email: created.email,
        subscribedAt: created.subscribed_at,
      },
    });
    return;
  }

  // Admin: Login
  if (pathname === "/api/admin/login" && method === "POST") {
    const body = await readJsonBody(req);
    const password = typeof body?.password === "string" ? body.password : "";
    const candidateHash = crypto.scryptSync(password, ADMIN_SALT, 64);

    if (!crypto.timingSafeEqual(candidateHash, ADMIN_PASSWORD_HASH)) {
      sendJson(res, 401, { error: "Invalid password." });
      return;
    }

    cleanupExpiredSessions();
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = Date.now() + config.sessionTtlMs;

    db.prepare("INSERT INTO admin_sessions (token_hash, expires_at) VALUES (?, ?)").run(
      hashToken(token),
      expiresAt
    );

    sendJson(res, 200, { token, expiresAt });
    return;
  }

  // Admin: Logout
  if (pathname === "/api/admin/logout" && method === "POST") {
    const tokenHash = requireAdmin(req, res);
    if (!tokenHash) return;
    db.prepare("DELETE FROM admin_sessions WHERE token_hash = ?").run(tokenHash);
    sendJson(res, 200, { message: "Signed out." });
    return;
  }

  // Admin: Dashboard stats
  if (pathname === "/api/admin/stats" && method === "GET") {
    if (!requireAdmin(req, res)) return;

    const totalAppointments = db.prepare("SELECT COUNT(*) AS count FROM appointments").get().count;
    const pendingAppointments = db
      .prepare("SELECT COUNT(*) AS count FROM appointments WHERE status = 'pending'")
      .get().count;
    const totalMessages = db.prepare("SELECT COUNT(*) AS count FROM messages").get().count;
    const newMessages = db
      .prepare("SELECT COUNT(*) AS count FROM messages WHERE status = 'new'")
      .get().count;
    const subscribers = db
      .prepare("SELECT COUNT(*) AS count FROM newsletter_subscribers")
      .get().count;

    sendJson(res, 200, {
      totalAppointments,
      pendingAppointments,
      totalMessages,
      newMessages,
      subscribers,
    });
    return;
  }

  // Admin: Appointments list
  if (pathname === "/api/appointments" && method === "GET") {
    if (!requireAdmin(req, res)) return;
    const status = searchParams.get("status");
    const rows =
      status && APPOINTMENT_STATUSES.has(status)
        ? db
            .prepare("SELECT * FROM appointments WHERE status = ? ORDER BY created_at DESC, id DESC")
            .all(status)
        : db.prepare("SELECT * FROM appointments ORDER BY created_at DESC, id DESC").all();

    sendJson(res, 200, { appointments: rows.map(mapAppointment) });
    return;
  }

  // Admin: Appointment update / delete
  const appointmentMatch = pathname.match(/^\/api\/appointments\/([^/]+)$/);
  if (appointmentMatch) {
    if (!requireAdmin(req, res)) return;
    const id = parseId(appointmentMatch[1]);
    if (!id) {
      sendJson(res, 400, { error: "Invalid appointment ID." });
      return;
    }

    if (method === "PATCH") {
      const body = await readJsonBody(req);
      const status = typeof body?.status === "string" ? body.status.trim() : "";
      if (!APPOINTMENT_STATUSES.has(status)) {
        sendJson(res, 400, { error: "Invalid status value." });
        return;
      }

      const result = db
        .prepare("UPDATE appointments SET status = ?, updated_at = datetime('now') WHERE id = ?")
        .run(status, id);
      if (result.changes === 0) {
        sendJson(res, 404, { error: "Appointment not found." });
        return;
      }

      const updated = db.prepare("SELECT * FROM appointments WHERE id = ?").get(id);
      sendJson(res, 200, { appointment: mapAppointment(updated) });
      return;
    }

    if (method === "DELETE") {
      const result = db.prepare("DELETE FROM appointments WHERE id = ?").run(id);
      if (result.changes === 0) {
        sendJson(res, 404, { error: "Appointment not found." });
        return;
      }
      sendJson(res, 200, { deleted: true, id });
      return;
    }
  }

  // Admin: Messages list
  if (pathname === "/api/messages" && method === "GET") {
    if (!requireAdmin(req, res)) return;
    const status = searchParams.get("status");
    const rows =
      status && MESSAGE_STATUSES.has(status)
        ? db
            .prepare("SELECT * FROM messages WHERE status = ? ORDER BY created_at DESC, id DESC")
            .all(status)
        : db.prepare("SELECT * FROM messages ORDER BY created_at DESC, id DESC").all();

    sendJson(res, 200, { messages: rows.map(mapMessage) });
    return;
  }

  // Admin: Message update / delete
  const messageMatch = pathname.match(/^\/api\/messages\/([^/]+)$/);
  if (messageMatch) {
    if (!requireAdmin(req, res)) return;
    const id = parseId(messageMatch[1]);
    if (!id) {
      sendJson(res, 400, { error: "Invalid message ID." });
      return;
    }

    if (method === "PATCH") {
      const body = await readJsonBody(req);
      const status = typeof body?.status === "string" ? body.status.trim() : "";
      if (!MESSAGE_STATUSES.has(status)) {
        sendJson(res, 400, { error: "Invalid status value." });
        return;
      }

      const result = db
        .prepare("UPDATE messages SET status = ?, updated_at = datetime('now') WHERE id = ?")
        .run(status, id);
      if (result.changes === 0) {
        sendJson(res, 404, { error: "Message not found." });
        return;
      }

      const updated = db.prepare("SELECT * FROM messages WHERE id = ?").get(id);
      sendJson(res, 200, { data: mapMessage(updated) });
      return;
    }

    if (method === "DELETE") {
      const result = db.prepare("DELETE FROM messages WHERE id = ?").run(id);
      if (result.changes === 0) {
        sendJson(res, 404, { error: "Message not found." });
        return;
      }
      sendJson(res, 200, { deleted: true, id });
      return;
    }
  }

  // Admin: Newsletter list
  if (pathname === "/api/newsletter" && method === "GET") {
    if (!requireAdmin(req, res)) return;
    const rows = db
      .prepare("SELECT id, email, subscribed_at FROM newsletter_subscribers ORDER BY subscribed_at DESC, id DESC")
      .all();
    sendJson(res, 200, {
      subscribers: rows.map((row) => ({
        id: row.id,
        email: row.email,
        subscribedAt: row.subscribed_at,
      })),
    });
    return;
  }

  // Admin: Newsletter delete
  const subMatch = pathname.match(/^\/api\/newsletter\/([^/]+)$/);
  if (subMatch && method === "DELETE") {
    if (!requireAdmin(req, res)) return;
    const id = parseId(subMatch[1]);
    if (!id) {
      sendJson(res, 400, { error: "Invalid subscriber ID." });
      return;
    }
    const result = db.prepare("DELETE FROM newsletter_subscribers WHERE id = ?").run(id);
    if (result.changes === 0) {
      sendJson(res, 404, { error: "Subscriber not found." });
      return;
    }
    sendJson(res, 200, { deleted: true, id });
    return;
  }

  sendJson(res, 404, { error: `API route not found: ${method} ${pathname}` });
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    setCorsHeaders(res);
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (url.pathname.startsWith("/api/")) {
    try {
      await handleApi(req, res, url);
    } catch (err) {
      const status = err?.status || 500;
      const message = status >= 500 ? "Internal server error." : err.message;
      if (status >= 500) {
        console.error("[API error]", err);
      }
      sendJson(res, status, { error: message });
    }
    return;
  }

  serveStatic(url.pathname, res);
});

server.listen(config.port, config.host, () => {
  console.log(`Lumina Dental backend running at http://${config.host}:${config.port}`);
  console.log(`SQLite database: ${config.dbPath}`);
  if (config.isDefaultAdminPassword) {
    console.warn(
      "Warning: Using default ADMIN_PASSWORD ('lumina-admin'). Set ADMIN_PASSWORD in .env for production."
    );
  }
});

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
