-- Rode uma vez no Supabase (SQL Editor) para o histórico do Rateio ficar na nuvem.
create table if not exists rateio_historico (
  id bigint generated always as identity primary key,
  criado_em timestamptz not null default now(),
  nota text,
  estado jsonb not null,
  resumo jsonb
);
alter table rateio_historico enable row level security;
create policy "rateio_historico_all" on rateio_historico for all using (true) with check (true);
