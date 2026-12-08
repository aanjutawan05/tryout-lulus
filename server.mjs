// server.mjs — Standalone adapter for "Tryout Lulus" (tryout-lulus)
// on Hostinger (Node.js 20, hPanel Node app).
//
// What this file does:
//   * Replaces the Muse daemon layer that used to surround the built bundles:
//     - HTTP server (static client/dist + POST /actions)
//     - ctx.db      -> libsql SQLite file + Drizzle (schema lives inside the
//                      actions bundle; this adapter only supplies the driver)
//     - ctx.invalidateQueries -> no-op (client refetches on focus/actions)
//   * Applies the Drizzle SQL migrations in drizzle/ on a fresh database
//     (0001 creates the legacy `entries` table, 0002 replaces it with the
//     real tables: packages, orders, attempts, settings).
//
// What this file does NOT do:
//   * It does not rebuild or modify client/dist or server/dist.
//   * It does not serve anything except this site (no proxy, no extra API).
//   * It never stores or handles any password, API key, or token in a file:
//     the admin password is created once by the owner through the Admin
//     panel (adminSetup) and lives hashed in app.db; payment info is the
//     owner's public payment details already seeded by the app itself.
//
// Required env (see .env.example):
//   STORAGE_DIR, PORT (set by hPanel)
// Optional: NODE_ENV

import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, stat } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CLIENT_DIST = path.join(ROOT, "client", "dist");
const SERVER_DIST = path.join(ROOT, "server", "dist");
const DRIZZLE_DIR = path.join(ROOT, "drizzle");

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const PORT = Number(process.env.PORT || 3000);
const STORAGE_DIR = path.resolve(
  process.env.STORAGE_DIR || path.join(ROOT, "data"),
);
const DB_PATH = path.join(STORAGE_DIR, "app.db");
const NODE_ENV = process.env.NODE_ENV || "development";

function log(...args) {
  console.log(`[tryout-lulus] ${new Date().toISOString()}`, ...args);
}

// ---------------------------------------------------------------------------
// Imports that need the env above (dynamic)
// ---------------------------------------------------------------------------

const { createClient } = await import("@libsql/client");
const { drizzle } = await import("drizzle-orm/libsql");
const { Actions } = await import(path.join(SERVER_DIST, "actions.js"));

if (!Actions || typeof Actions !== "object") {
  throw new Error("server/dist/actions.js did not export Actions");
}
const ACTION_NAMES = Object.keys(Actions);
log(`loaded ${ACTION_NAMES.length} actions from server/dist/actions.js`);

// ---------------------------------------------------------------------------
// SQLite (app.db) + Drizzle + migrations
// ---------------------------------------------------------------------------

await mkdir(STORAGE_DIR, { recursive: true });
const dbClient = createClient({ url: `file:${DB_PATH}` });
await dbClient.execute("PRAGMA journal_mode=WAL");
await dbClient.execute("PRAGMA busy_timeout = 5000");
await dbClient.execute("PRAGMA foreign_keys = ON");
const db = drizzle(dbClient);

async function tableExists(name) {
  const r = await dbClient.execute({
    sql: "SELECT name FROM sqlite_master WHERE type='table' AND name=?",
    args: [name],
  });
  return r.rows.length > 0;
}

async function runMigrationFile(file) {
  const sql = await readFile(path.join(DRIZZLE_DIR, file), "utf8");
  const cleaned = sql
    .split("\n")
    .filter((l) => !l.trimStart().startsWith("-->"))
    .join("\n");
  // libsql executeMultiple runs a multi-statement script.
  if (typeof dbClient.executeMultiple === "function") {
    await dbClient.executeMultiple(cleaned);
  } else {
    for (const stmt of cleaned.split(";")) {
      if (stmt.trim()) await dbClient.execute(stmt);
    }
  }
  log(`migration applied: ${file}`);
}

async function migrateIfNeeded() {
  const files = (await readdir(DRIZZLE_DIR))
    .filter((f) => f.endsWith(".sql"))
    .sort();
  if (!(await tableExists("packages"))) {
    // Fresh DB: run every migration in order (0001 creates the legacy
    // `entries` table, 0002 replaces it with the real tables).
    for (const f of files) await runMigrationFile(f);
  } else {
    log("migrations: schema already present, nothing to run");
  }
  for (const t of ["packages", "orders", "attempts", "settings"]) {
    if (!(await tableExists(t))) {
      throw new Error(`migration incomplete: table ${t} missing`);
    }
  }
}

await migrateIfNeeded();

// ---------------------------------------------------------------------------
// ctx per request (only what the app actually uses)
// ---------------------------------------------------------------------------

function makeCtx(req) {
  return {
    slug: "tryout-lulus",
    invocationId: randomUUID(),
    spaceDir: ROOT,
    db: () => db,
    invalidateQueries: () => {},
  };
}

// ---------------------------------------------------------------------------
// HTTP helpers
// ---------------------------------------------------------------------------

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  res.end(body);
}

function sendError(res, status, message, code) {
  sendJson(res, status, { error: { message, code: code || "error", status } });
}

function readBody(req, maxBytes = 20 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > maxBytes) {
        reject(new Error("Body permintaan terlalu besar."));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

async function serveStatic(req, res, pathname) {
  // SPA: unknown non-API paths fall back to index.html.
  let file = path.join(CLIENT_DIST, decodeURIComponent(pathname));
  if (!file.startsWith(CLIENT_DIST)) return sendError(res, 403, "Forbidden", "forbidden");
  try {
    const st = await stat(file);
    if (st.isDirectory()) file = path.join(file, "index.html");
  } catch {
    file = path.join(CLIENT_DIST, "index.html");
  }
  try {
    const data = await readFile(file);
    const ext = path.extname(file).toLowerCase();
    const headers = {
      "content-type": MIME[ext] || "application/octet-stream",
      "content-length": data.length,
    };
    if (file.includes(`${path.sep}assets${path.sep}`)) {
      headers["cache-control"] = "public, max-age=31536000, immutable";
    } else if (ext === ".html") {
      headers["cache-control"] = "no-cache";
    }
    res.writeHead(200, headers);
    res.end(data);
  } catch {
    sendError(res, 404, "Tidak ditemukan.", "not_found");
  }
}

async function handleActions(req, res) {
  let body;
  try {
    body = JSON.parse(await readBody(req));
  } catch {
    return sendError(res, 400, "Body JSON tidak valid.", "bad_request");
  }
  const { action, args } = body || {};
  if (typeof action !== "string" || !action) {
    return sendError(res, 400, "Field 'action' wajib diisi.", "bad_request");
  }
  const def = Actions[action];
  if (!def || def.__brand !== "@hatch/space-sdk/action/v1") {
    return sendError(res, 404, `Action tidak dikenal: ${action}`, "not_found");
  }
  // Validate request args with the action's own zod schema.
  const parsedArgs = def.request.safeParse(args ?? {});
  if (!parsedArgs.success) {
    return sendError(res, 400, `Argumen tidak valid: ${parsedArgs.error.message}`, "bad_request");
  }
  try {
    const ctx = makeCtx(req);
    const result = await def.handler(ctx, parsedArgs.data);
    const parsedRes = def.response.safeParse(result);
    if (!parsedRes.success) {
      log(`WARNING: response schema mismatch for ${action}: ${parsedRes.error.message}`);
      return sendError(res, 500, "Respons server tidak valid.", "internal");
    }
    sendJson(res, 200, { data: parsedRes.data });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Terjadi kesalahan di server.";
    log(`action ${action} failed: ${message}`);
    sendError(res, 500, message, "internal");
  }
}

// ---------------------------------------------------------------------------
// Server
// ---------------------------------------------------------------------------

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;
    if (pathname === "/healthz") {
      return sendJson(res, 200, {
        ok: true,
        actions: ACTION_NAMES.length,
        node: process.version,
        env: NODE_ENV,
        storageDir: STORAGE_DIR,
      });
    }
    if (pathname === "/actions" || pathname === "./actions") {
      if (req.method !== "POST") return sendError(res, 405, "Gunakan POST /actions.", "method_not_allowed");
      return await handleActions(req, res);
    }
    if (req.method === "GET" || req.method === "HEAD") {
      return await serveStatic(req, res, pathname);
    }
    return sendError(res, 405, "Metode tidak diizinkan.", "method_not_allowed");
  } catch (e) {
    log("request error:", e instanceof Error ? e.message : e);
    if (!res.headersSent) sendError(res, 500, "Terjadi kesalahan di server.", "internal");
  }
});

server.listen(PORT, "0.0.0.0", () => {
  log(`Tryout Lulus listening on 0.0.0.0:${PORT} (NODE_ENV=${NODE_ENV})`);
  log(`storage: ${STORAGE_DIR} | db: ${DB_PATH}`);
  log("ready");
});
