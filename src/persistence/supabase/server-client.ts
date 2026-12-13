import "server-only";

/**
 * Adaptador exclusivamente de servidor. Inicializar aquí @supabase/supabase-js o pg
 * cuando se apruebe instalarlo; ningún componente de presentación debe importarlo.
 */
export function getServerDatabaseConfig() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL no está configurada.");
  return { connectionString };
}

export function getPublicSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !publishableKey) throw new Error("Falta la configuración pública de Supabase.");
  return { url, publishableKey };
}
