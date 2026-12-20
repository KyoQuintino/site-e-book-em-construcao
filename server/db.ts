import { ENV } from "./_core/env";

function getSupabaseCredentials() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase server credentials are missing. Configure SUPABASE_URL and SUPABASE_SECRET_KEY in the server environment.");
  return { url, key };
}

async function supabaseRequest<T = unknown>(path: string, init: RequestInit): Promise<T> {
  const { url, key } = getSupabaseCredentials();
  const response = await fetch(`${url}${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Supabase request failed (${response.status}): ${detail.slice(0, 400)}`);
  }
  if (response.status === 204) return undefined as T;
  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { InsertUser, users, adminProducts } from "../drizzle/schema";
import { ENV } from './_core/env';

// The managed database closes a connection after about 340 seconds without
// traffic, and TCP keep-alive does not prevent it. Keep this pool when changing
// the file: it closes idle connections first, so a request after a quiet period
// does not pick up a connection the server already dropped.
const IDLE_TIMEOUT_MS = 240_000;
const CONNECTION_LOST_CODES = new Set(["PROTOCOL_CONNECTION_LOST", "ECONNRESET", "EPIPE"]);

function isConnectionLost(error: unknown): boolean {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === "string" && CONNECTION_LOST_CODES.has(code);
}

function isReadStatement(query: unknown): boolean {
  const sql = typeof query === "string" ? query : (query as { sql?: unknown } | null)?.sql;
  return typeof sql === "string" && /^\s*(select|show)\b/i.test(sql);
}

function createDb(uri: string) {
  const pool = mysql.createPool({
    uri,
    connectionLimit: 10,
    // mysql2 closes idle connections only when maxIdle is below connectionLimit.
    maxIdle: 5,
    idleTimeout: IDLE_TIMEOUT_MS,
  });

  // Retry a read once on another connection when its connection was lost.
  // Writes are not retried: a lost connection cannot tell whether they applied.
  for (const method of ["query", "execute"] as const) {
    const run = pool[method].bind(pool) as (...args: unknown[]) => Promise<unknown>;
    const runWithRetry = async (...args: unknown[]) => {
      try {
        return await run(...args);
      } catch (error) {
        if (!isReadStatement(args[0]) || !isConnectionLost(error)) throw error;
        return run(...args);
      }
    };
    Object.assign(pool, { [method]: runWithRetry });
  }

  return drizzle(pool);
}

let _db: ReturnType<typeof createDb> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = createDb(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const now = new Date().toISOString();
  const payload: Record<string, unknown> = {
    open_id: user.openId,
    updated_at: now,
    last_signed_in: (user.lastSignedIn ?? new Date()).toISOString(),
  };
  if (user.name !== undefined) payload.name = user.name;
  if (user.email !== undefined) payload.email = user.email;
  if (user.loginMethod !== undefined) payload.login_method = user.loginMethod;
  if (user.role !== undefined) payload.role = user.role;
  else if (user.openId === ENV.ownerOpenId && ENV.ownerOpenId) payload.role = "admin";
  await supabaseRequest("/rest/v1/users?on_conflict=open_id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify(payload),
  });
}

export async function getUserByOpenId(openId: string) {
  const rows = await supabaseRequest<Array<Record<string, unknown>>>(
    `/rest/v1/users?select=*&open_id=eq.${encodeURIComponent(openId)}&limit=1`,
    { method: "GET" },
  );
  const row = rows[0];
  if (!row) return undefined;
  return {
    id: Number(row.id),
    openId: String(row.open_id),
    name: row.name == null ? null : String(row.name),
    email: row.email == null ? null : String(row.email),
    loginMethod: row.login_method == null ? null : String(row.login_method),
    role: row.role === "admin" ? "admin" : "user",
    createdAt: new Date(String(row.created_at)),
    updatedAt: new Date(String(row.updated_at)),
    lastSignedIn: new Date(String(row.last_signed_in)),
  } as User;
}

// TODO: add feature queries here as your schema grows.


export async function listAdminProducts() {
  const rows = await supabaseRequest<Array<{ id: string; data: Record<string, unknown>; updated_at: string }>>(
    "/rest/v1/catalog_products?select=id,data,updated_at&is_deleted=eq.false&order=updated_at.desc",
    { method: "GET" },
  );
  return rows.map((row) => ({ id: row.id, data: JSON.stringify(row.data), updatedAt: new Date(row.updated_at) }));
}

export async function saveAdminProduct(id: string, data: string) {
  const parsed = JSON.parse(data) as Record<string, unknown>;
  await supabaseRequest("/rest/v1/catalog_products?on_conflict=id", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ id, data: parsed, is_deleted: false, updated_at: new Date().toISOString() }),
  });
  return { success: true };
}

export async function deleteAdminProduct(id: string) {
  await supabaseRequest(`/rest/v1/catalog_products?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ is_deleted: true, updated_at: new Date().toISOString() }),
  });
  return { success: true };
}
