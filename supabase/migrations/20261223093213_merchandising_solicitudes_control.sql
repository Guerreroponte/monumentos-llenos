-- Solo metadatos de control: sin nombres, correos, direcciones ni contenido.
create table public.merch_solicitudes_control (
  solicitud_id uuid primary key,
  email_hash text not null check (email_hash ~ '^[0-9a-f]{64}$'),
  ip_hash text not null check (ip_hash ~ '^[0-9a-f]{64}$'),
  payload_hash text not null check (payload_hash ~ '^[0-9a-f]{64}$'),
  email_id text,
  created_at timestamptz not null default now()
);
alter table public.merch_solicitudes_control enable row level security;
revoke all on public.merch_solicitudes_control from public, anon, authenticated;
grant select, insert, update, delete on public.merch_solicitudes_control to service_role;
create policy control_merch_solo_servicio on public.merch_solicitudes_control
  for all to service_role using (true) with check (true);
create index merch_control_fecha on public.merch_solicitudes_control (created_at);
create index merch_control_email on public.merch_solicitudes_control (email_hash, created_at);
create index merch_control_ip on public.merch_solicitudes_control (ip_hash, created_at);

create function public.controlar_solicitud_merch(p_id uuid, p_email_hash text, p_ip_hash text, p_payload_hash text)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  anterior public.merch_solicitudes_control%rowtype;
begin
  if p_id is null or p_email_hash is null or p_ip_hash is null or p_payload_hash is null
    or p_email_hash !~ '^[0-9a-f]{64}$' or p_ip_hash !~ '^[0-9a-f]{64}$' or p_payload_hash !~ '^[0-9a-f]{64}$'
    then raise exception 'Parámetros de control inválidos' using errcode = '22023'; end if;
  -- Serializa solo las solicitudes de esta función para comprobar e insertar
  -- de forma atómica; no bloquea la tabla de eventos ni sus publicaciones.
  perform pg_catalog.pg_advisory_xact_lock(770832101::bigint);
  delete from public.merch_solicitudes_control where created_at < now() - interval '48 hours';
  select * into anterior from public.merch_solicitudes_control where solicitud_id = p_id;
  if found then
    if anterior.payload_hash <> p_payload_hash then return pg_catalog.jsonb_build_object('estado', 'conflicto'); end if;
    if anterior.email_id is not null then return pg_catalog.jsonb_build_object('estado', 'enviado'); end if;
    if anterior.created_at < now() - interval '23 hours' then return pg_catalog.jsonb_build_object('estado', 'caducado'); end if;
    return pg_catalog.jsonb_build_object('estado', 'reintento');
  end if;
  if (select count(*) from public.merch_solicitudes_control where created_at > now() - interval '24 hours') >= 50
    or (select count(*) from public.merch_solicitudes_control where email_hash = p_email_hash and created_at > now() - interval '24 hours') >= 5
    or (select count(*) from public.merch_solicitudes_control where ip_hash = p_ip_hash and created_at > now() - interval '10 minutes') >= 5
    then return pg_catalog.jsonb_build_object('estado', 'limite'); end if;
  insert into public.merch_solicitudes_control (solicitud_id, email_hash, ip_hash, payload_hash)
    values (p_id, p_email_hash, p_ip_hash, p_payload_hash);
  return pg_catalog.jsonb_build_object('estado', 'nuevo');
end;
$$;
revoke all on function public.controlar_solicitud_merch(uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.controlar_solicitud_merch(uuid, text, text, text) to service_role;
