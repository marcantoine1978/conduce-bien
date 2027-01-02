alter table public.reportes add column testigos text check (char_length(testigos) <= 500);

create function public.limitar_reportes() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.creado := now();
  if (select count(*) from public.reportes where autor = new.autor and creado > now() - interval '1 day') >= 5 then
    raise exception 'Límite de 5 reportes en 24 horas';
  end if;
  return new;
end $$;
create trigger limite_reportes before insert on public.reportes for each row execute function public.limitar_reportes();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('evidencias', 'evidencias', false, 52428800,
  array['image/jpeg','image/png','image/webp','video/mp4','video/quicktime']);

create function public.puede_subir(ruta text) returns boolean language sql security definer set search_path = '' as $$
  select (storage.foldername(ruta))[1] = auth.uid()::text
    and exists (select 1 from public.reportes r where r.id::text = (storage.foldername(ruta))[2]
      and r.autor = auth.uid() and r.estado in ('pendiente','mas_info'))
    and (select count(*) from storage.objects o where o.bucket_id = 'evidencias'
      and o.name like auth.uid()::text || '/' || (storage.foldername(ruta))[2] || '/%') < 5
$$;

create policy "subir mi evidencia" on storage.objects for insert to authenticated
  with check (bucket_id = 'evidencias' and public.puede_subir(name));
create policy "ver mi evidencia" on storage.objects for select to authenticated
  using (bucket_id = 'evidencias' and (storage.foldername(name))[1] = auth.uid()::text);
