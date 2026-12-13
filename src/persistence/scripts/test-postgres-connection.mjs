import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import pg from "pg";

const { Pool } = pg;

function loadEnvLocalIfPresent() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;

  const content = fs.readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;

    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

function validateDatabaseUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("DATABASE_URL no tiene un formato URI válido.");
  }

  if (!["postgres:", "postgresql:"].includes(parsed.protocol)) {
    throw new Error("DATABASE_URL debe usar el protocolo postgresql://.");
  }

  if (parsed.port !== "6543") {
    throw new Error(
      `Se esperaba el puerto 6543 para el Transaction Pooler, pero se recibió '${parsed.port || "sin puerto"}'.`
    );
  }

  if (parsed.searchParams.get("pgbouncer") !== "true") {
    throw new Error(
      "DATABASE_URL debe incluir el parámetro pgbouncer=true para Transaction Pooler."
    );
  }

  if (!parsed.username || !parsed.password) {
    throw new Error(
      "DATABASE_URL debe incluir usuario y contraseña (reemplaza el marcador de contraseña)."
    );
  }

  return parsed;
}

async function main() {
  loadEnvLocalIfPresent();

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL no está configurada. Define el valor en .env.local."
    );
  }

  const parsed = validateDatabaseUrl(connectionString);

  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
    max: 1,
    connectionTimeoutMillis: 10000,
  });

  try {
    const ping = await pool.query(
      "SELECT current_database() AS db_name, current_user AS db_user, version() AS pg_version"
    );

    let usersCount = null;
    let eserciziCount = null;

    try {
      const resUsers = await pool.query("SELECT COUNT(*)::int AS total FROM public.users");
      usersCount = resUsers.rows[0]?.total ?? 0;
    } catch {
      usersCount = "tabla no encontrada aún";
    }

    try {
      const resEsercizi = await pool.query(
        "SELECT COUNT(*)::int AS total FROM public.esercizi"
      );
      eserciziCount = resEsercizi.rows[0]?.total ?? 0;
    } catch {
      eserciziCount = "tabla no encontrada aún";
    }

    console.log("Connection check passed:", {
      host: parsed.hostname,
      port: parsed.port,
      database: ping.rows[0]?.db_name,
      user: ping.rows[0]?.db_user,
      usersCount,
      eserciziCount,
    });
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error(`Connection check failed: ${err.message}`);
  process.exit(1);
});