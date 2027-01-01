-- Ejecutar como administrador. Todas las pruebas terminan en ROLLBACK.
-- Usa dos eventos existentes y comentarios temporales; no altera su contenido.
begin;
do $$
declare
  evento_a uuid;
  evento_b uuid;
  raiz uuid;
  respuesta uuid;
  oficial uuid := gen_random_uuid();
  identidad text;
  afectadas integer;
begin
  select id into evento_a from public.eventos order by id limit 1;
  select id into evento_b from public.eventos where id <> evento_a order by id limit 1;
  if evento_b is null then raise exception 'Se necesitan dos eventos para probar la integridad'; end if;
  insert into public.comentarios_eventos(id, evento_id, texto, es_equipo)
    values (oficial, evento_a, 'Prueba oficial temporal', true);

  foreach identidad in array array['anon', 'authenticated'] loop
    execute format('set local role %I', identidad);
    -- El formato antiguo conserva texto y medios; no exige los nuevos campos.
    insert into public.comentarios_eventos(evento_id, texto, foto, video_url)
      values (evento_a, 'Prueba raíz temporal', 'https://example.com/foto.jpg', 'https://example.com/video.mp4') returning id into raiz;
    insert into public.comentarios_eventos(evento_id, texto, parent_id)
      values (evento_a, 'Prueba respuesta temporal', raiz) returning id into respuesta;
    insert into public.comentarios_eventos(evento_id, texto, parent_id)
      values (evento_a, 'Prueba respuesta a respuesta temporal', respuesta);
    if not exists (select 1 from public.comentarios_eventos where id = respuesta and parent_id = raiz and es_equipo = false) then
      raise exception 'No se pudo leer la respuesta publicada';
    end if;
    if not exists (select 1 from public.comentarios_eventos where id = oficial and es_equipo = true) then
      raise exception 'El equipo oficial debe seguir visible';
    end if;
    begin
      insert into public.comentarios_eventos(evento_id, texto, parent_id, es_equipo)
        values (evento_a, 'Suplantación temporal', raiz, true);
      raise exception 'Se permitió falsificar el distintivo oficial';
    exception when insufficient_privilege then null; end;
    begin
      insert into public.comentarios_eventos(evento_id, texto, parent_id)
        values (evento_b, 'Cruce temporal entre eventos', raiz);
      raise exception 'Se permitió responder desde otro evento';
    exception when foreign_key_violation then null; end;
    begin
      insert into public.comentarios_eventos(evento_id, texto, parent_id)
        values (evento_a, 'Padre inexistente temporal', gen_random_uuid());
      raise exception 'Se permitió un padre inexistente';
    exception when foreign_key_violation then null; end;
    update public.comentarios_eventos set es_equipo = true where id = raiz;
    get diagnostics afectadas = row_count;
    if afectadas <> 0 then raise exception 'Se permitió editar comentarios desde el cliente'; end if;
    delete from public.comentarios_eventos where id in (raiz, oficial);
    get diagnostics afectadas = row_count;
    if afectadas <> 0 then raise exception 'Se permitió borrar comentarios desde el cliente'; end if;
    if not exists (select 1 from public.comentarios_eventos where id = raiz and es_equipo = false and foto = 'https://example.com/foto.jpg' and video_url = 'https://example.com/video.mp4') then
      raise exception 'El comentario original no se conservó';
    end if;
    execute 'reset role';
    -- Incluso el flujo administrativo rechaza ciclos y autorreferencias.
    begin
      update public.comentarios_eventos set parent_id = respuesta where id = raiz;
      raise exception 'Se permitió un ciclo';
    exception when check_violation then null; end;
    begin
      update public.comentarios_eventos set parent_id = raiz where id = raiz;
      raise exception 'Se permitió una autorreferencia';
    exception when check_violation then null; end;
    -- Si se elimina un padre, sus respuestas se conservan como comentarios.
    delete from public.comentarios_eventos where id = raiz;
    if not exists (select 1 from public.comentarios_eventos where id = respuesta and parent_id is null and evento_id = evento_a) then
      raise exception 'Se perdió la respuesta al eliminar el padre';
    end if;
  end loop;
end;
$$;
rollback;
select 'OK: anon y authenticated publican; distintivo, integridad, medios e historial protegidos; pruebas revertidas' as resultado;
