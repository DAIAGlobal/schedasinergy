-- Aplicar también en instancias creadas antes de que `nome` fuese único.
-- Si este paso falla, existen nombres duplicados que deben consolidarse antes.
create unique index if not exists esercizi_nome_key on public.esercizi (nome);
