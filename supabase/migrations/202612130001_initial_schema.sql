-- Gym Scheda App — Fase 1. Migración inicial 3FN para bdsinery.
create extension if not exists "pgcrypto";

create type public.ruolo_utente as enum ('titolare', 'istruttore', 'cliente');
create type public.tipologia_esercizio as enum ('Macchine e attrezzature', 'Manubri e bilancieri', 'Corpo libero', 'Esercizi funzionali', 'Circuiti HIIT e altri programmi');
create type public.sezione_scheda as enum ('Riscaldamento', 'Cuore dell''allenamento', 'Defaticamento e stretching');
create type public.stato_scheda as enum ('bozza', 'assegnata', 'spiegata', 'completata');

-- public.users es intencional y separado de auth.users de Supabase.
create table public.users (id uuid primary key default gen_random_uuid(), nome text not null, cognome text not null, email text unique, telefono text, ruolo public.ruolo_utente not null default 'cliente', attivo boolean not null default true, created_at timestamptz not null default now());
-- nome es la clave natural del catálogo base, necesaria para poder cargar el seed repetidamente.
create table public.esercizi (id uuid primary key default gen_random_uuid(), nome text not null unique, gruppo_muscolare text not null, tipologia public.tipologia_esercizio not null, descrizione text, video_url text, attivo boolean not null default true, created_by uuid references public.users(id) on delete set null, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.schede (id uuid primary key default gen_random_uuid(), cliente_id uuid not null references public.users(id) on delete cascade, istruttore_id uuid not null references public.users(id) on delete restrict, titolo text not null, obiettivo text not null, durata_settimane integer not null default 4 check (durata_settimane > 0), fasi_programma text, stato public.stato_scheda not null default 'assegnata', data_creazione timestamptz not null default now(), data_spiegazione date, updated_at timestamptz not null default now());
create table public.scheda_blocchi (id uuid primary key default gen_random_uuid(), scheda_id uuid not null references public.schede(id) on delete cascade, giorno_label text not null default 'Giorno A', sezione public.sezione_scheda not null, ordine integer not null default 1 check (ordine > 0), note_sezione text, unique (scheda_id, giorno_label, sezione));
create table public.scheda_dettagli (id uuid primary key default gen_random_uuid(), blocco_id uuid not null references public.scheda_blocchi(id) on delete cascade, esercizio_id uuid not null references public.esercizi(id) on delete restrict, ordine integer not null default 1 check (ordine > 0), serie integer check (serie > 0), ripetizioni text, kg_target numeric(6,2) check (kg_target >= 0), recupero_sec integer check (recupero_sec >= 0), note text, unique (blocco_id, ordine));
create table public.allenamenti_log (id uuid primary key default gen_random_uuid(), scheda_id uuid not null references public.schede(id) on delete cascade, giorno_label text not null, data_esecuzione date not null default current_date, note_cliente text, created_at timestamptz not null default now());

create index idx_esercizi_filtro on public.esercizi (gruppo_muscolare, tipologia) where attivo = true;
create index idx_schede_cliente on public.schede (cliente_id);
create index idx_schede_istruttore on public.schede (istruttore_id);
create index idx_blocchi_scheda on public.scheda_blocchi (scheda_id, ordine);
create index idx_dettagli_blocco on public.scheda_dettagli (blocco_id, ordine);
create index idx_allenamenti_scheda_fecha on public.allenamenti_log (scheda_id, data_esecuzione);

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;
create trigger set_esercizi_updated_at before update on public.esercizi for each row execute function public.set_updated_at();
create trigger set_schede_updated_at before update on public.schede for each row execute function public.set_updated_at();

-- RLS y sincronización opcional con auth.users se diseñarán al incorporar autenticación.
