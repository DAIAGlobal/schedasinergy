# Gym Scheda App — Fase 1

Base preparada para Next.js en Vercel y Supabase (`bdsinery`, región `eu-west-1`), con separación estricta en tres capas.

## Alcance actual

- Archivio Esercizi: contrato para listar y filtrar por grupo muscular y tipología.
- Schede: creación, edición y duplicación mediante caso de uso.
- Persistencia: repositorios desacoplados, migraciones SQL y seed idempotente de 4 usuarios de desarrollo y 30 ejercicios.

No se han instalado dependencias. Antes de ejecutar la aplicación, añade las dependencias de Next.js, React y el cliente de Supabase o PostgreSQL que se elija, y copia `.env.example` a `.env.local` sin subirlo a Git.

## Base de datos y despliegue

1. Configura las claves reales solo en `.env.local`. `DATABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` son exclusivamente de servidor.
2. Ejecuta las migraciones de `supabase/migrations` por orden en el SQL Editor de `bdsinery` o con la CLI de Supabase cuando se decida añadirla. La segunda garantiza que el catálogo tenga nombres únicos.
3. Para datos de desarrollo, ejecuta después `supabase/seed/001_phase1_seed.sql`. El seed es repetible: actualiza los cuatro usuarios y los 30 ejercicios por su clave única. No crea usuarios de autenticación ni debe usarse como seed productivo.
4. En Vercel, crea las mismas variables en Project Settings → Environment Variables. No expongas `DATABASE_URL` ni `SUPABASE_SERVICE_ROLE_KEY` con el prefijo `NEXT_PUBLIC_`.

## Comprobación aislada de PostgreSQL

`src/persistence/scripts/test-postgres-connection.mjs` es un script exclusivamente de servidor: carga `.env.local`, ejecuta lecturas `SELECT` y muestra la base conectada y el total de ejercicios. Requiere que el driver `pg` exista en el entorno de ejecución; no se instala automáticamente.

## Reglas de dependencia

`presentation -> logic -> persistence`

La presentación no consulta la base de datos. La lógica depende de contratos de repositorio, y persistencia los implementa.
# schedasinergy
