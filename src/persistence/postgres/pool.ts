import "server-only";
import { Pool } from "pg";

/** Pool exclusivamente de servidor; nunca se importa desde presentación ni lógica. */
let pool: Pool | undefined;

export function getServerPool(): Pool {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL no está configurada.");
    const url = new URL(connectionString);
    if (url.port !== "6543" || url.searchParams.get("pgbouncer") !== "true") throw new Error("DATABASE_URL debe usar el Transaction Pooler (:6543?pgbouncer=true).");
    pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false }, max: 5 });
  }
  return pool;
}
