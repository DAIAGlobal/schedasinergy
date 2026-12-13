#!/usr/bin/env node
/**
 * Comprobación manual server-only. No contiene lógica de negocio ni accede a UI.
 * Lee .env.local localmente y realiza solo consultas SELECT contra PostgreSQL.
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createServerPostgresClient } from "../postgres/connection.mjs";

function loadLocalEnvironment() {
  const localEnvPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(localEnvPath)) return;

  for (const rawLine of readFileSync(localEnvPath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const separator = line.indexOf("=");
    if (separator <= 0) continue;
    const key = line.slice(0, separator).trim();
    const rawValue = line.slice(separator + 1).trim();
    const value = rawValue.replace(/^(?:"|')|(?:"|')$/g, "");
    if (!(key in process.env)) process.env[key] = value;
  }
}

async function main() {
  loadLocalEnvironment();
  const client = await createServerPostgresClient();

  try {
    await client.connect();
    const health = await client.query("select current_database() as database, current_user as database_user, now() as checked_at");
    const catalogue = await client.query("select to_regclass('public.esercizi') as table_name");
    const exercises = catalogue.rows[0].table_name
      ? await client.query("select count(*)::integer as total_esercizi from public.esercizi")
      : { rows: [{ total_esercizi: null }] };

    console.log(JSON.stringify({ connection: "ok", ...health.rows[0], ...exercises.rows[0] }, null, 2));
  } finally {
    await client.end().catch(() => undefined);
  }
}

main().catch((error) => {
  console.error(`Connection check failed: ${error.message}`);
  process.exitCode = 1;
});
