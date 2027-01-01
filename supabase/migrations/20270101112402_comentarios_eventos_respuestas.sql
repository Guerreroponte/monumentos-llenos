-- Aditiva: los clientes anteriores siguen publicando comentarios con los mismos campos.
alter table public.comentarios_eventos
  add column parent_id uuid,
  add column es_equipo boolean not null default false,
  add constraint comentarios_eventos_evento_id_id_key unique (evento_id, id),
  add constraint comentarios_eventos_parent_distinto check (parent_id is null or parent_id <> id),
  add constraint comentarios_eventos_parent_mismo_evento_fkey
    foreign key (evento_id, parent_id)
    references public.comentarios_eventos (evento_id, id)
    on delete set null (parent_id);

create index comentarios_eventos_evento_parent_idx
  on public.comentarios_eventos (evento_id, parent_id);

-- Se conserva la lectura e inserción públicas actuales. El distintivo oficial
-- solo se asigna desde el flujo administrativo, nunca desde un alias libre.
create policy comentarios_eventos_equipo_insert
  on public.comentarios_eventos as restrictive for insert
  to anon, authenticated with check (es_equipo = false);

create policy comentarios_eventos_equipo_update
  on public.comentarios_eventos as restrictive for update
  to anon, authenticated using (es_equipo = false) with check (es_equipo = false);

create function public.comentarios_eventos_validar_hilo()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.parent_id is null then
    return new;
  end if;
  if new.parent_id = new.id then
    raise exception 'Un comentario no puede responderse a sí mismo' using errcode = '23514';
  end if;
  if exists (
    with recursive padres as (
      select c.id, c.parent_id from public.comentarios_eventos c
      where c.id = new.parent_id and c.evento_id = new.evento_id
      union
      select c.id, c.parent_id from public.comentarios_eventos c
      join padres p on c.id = p.parent_id
      where c.evento_id = new.evento_id
    )
    select 1 from padres where id = new.id
  ) then
    raise exception 'La respuesta crearía un ciclo de comentarios' using errcode = '23514';
  end if;
  return new;
end;
$$;

revoke all on function public.comentarios_eventos_validar_hilo() from public, anon, authenticated;

create trigger comentarios_eventos_validar_hilo
  before insert or update of parent_id, evento_id on public.comentarios_eventos
  for each row execute function public.comentarios_eventos_validar_hilo();

comment on column public.comentarios_eventos.parent_id is 'Comentario al que se responde, siempre del mismo evento. Los descendientes se presentan a un nivel.';
comment on column public.comentarios_eventos.es_equipo is 'Distintivo oficial protegido por RLS; no se deduce del alias.';
