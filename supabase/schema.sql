create table public.perfiles (
  id uuid primary key references auth.users on delete cascade,
  rol text not null default 'usuario' check (rol in ('usuario','moderador','admin')),
  nivel text not null default 'Observador',
  creado timestamptz not null default now()
);
create table public.reportes (
  id uuid primary key default gen_random_uuid(),
  autor uuid default auth.uid() references auth.users on delete set null,
  placa text not null check (placa ~ '^([A-Z0-9]{3}-[A-Z0-9]{3}|[0-9]{4}-[A-Z0-9]{2})$'),
  categoria text not null check (categoria in ('temeraria','semaforo','estacionamiento','carriles','paso_peatonal','riesgo_peaton','otra')),
  ocurrido timestamptz not null,
  zona text not null check (char_length(zona) between 3 and 120),
  descripcion text not null check (char_length(descripcion) between 20 and 3000),
  declara_veraz boolean not null check (declara_veraz),
  estado text not null default 'pendiente' check (estado in ('pendiente','mas_info','aprobado','rechazado')),
  creado timestamptz not null default now()
);
alter table public.perfiles enable row level security;
alter table public.reportes enable row level security;
create policy "ver mi perfil" on public.perfiles for select to authenticated using (id = auth.uid());
create policy "ver mis reportes" on public.reportes for select to authenticated using (autor = auth.uid());
create policy "crear reporte pendiente" on public.reportes for insert to authenticated
  with check (autor = auth.uid() and estado = 'pendiente');
grant select on public.perfiles to authenticated;
grant select, insert on public.reportes to authenticated;

create function public.nuevo_perfil() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfiles (id) values (new.id);
  return new;
end $$;
create trigger al_crear_usuario after insert on auth.users for each row execute function public.nuevo_perfil();
