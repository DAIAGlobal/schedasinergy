/**
 * Infraestructura server-only para PostgreSQL.
 * No importar desde src/presentation ni exponer DATABASE_URL al navegador.
 */
export function getDatabaseUrl(environment = process.env) {
  const connectionString = environment.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL no está configurada. Define el valor en .env.local.");
  }

  const url = new URL(connectionString);
  if (url.port !== "6543" || url.searchParams.get("pgbouncer") !== "true") {
    throw new Error("DATABASE_URL debe usar el Transaction Pooler (:6543?pgbouncer=true).");
  }
  return connectionString;
}

/** Crea un cliente efímero para scripts del servidor; el llamador debe cerrarlo. */
export async function createServerPostgresClient(environment = process.env) {
  let Client;
  try {
    ({ Client } = await import("pg"));
  } catch {
    throw new Error("No se encontró el driver 'pg'. No se instala automáticamente por seguridad.");
  }

  return new Client({
    connectionString: getDatabaseUrl(environment),
    // Supabase exige TLS; la cadena se mantiene exclusivamente en el servidor.
    ssl: { rejectUnauthorized: false },
  });
}
