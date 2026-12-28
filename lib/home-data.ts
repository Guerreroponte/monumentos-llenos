import { cargarResenasPublicas } from "./resenas-publicas";
import { nombreCiudad } from "./ciudad-identidad";
import { diaMadrid, compararAgenda, eventoVigente, filtroEventosVigentes, eventoEnFecha, calendarioEvento } from "./agenda-ui";
import type { SupabaseClient } from "@supabase/supabase-js";
import { publicImage } from "./public-images";
import { supabase } from "./supabase";




export const SALAS_DESTACADAS_COLABORADORAS = [
  "Café La Palma",
  "Loco Club",
  "Harlem Jazz Club",
  "Cotton Club Bilbao",
  "Radio City",
  "Luz de Gas",
  "Marula Café",
  "Sala X",
  "Sala Clamores",
  "Intruso Bar",
  "Garaje Beat Club",
  "Milwaukee Puerto",
  "Tribeca Live",
  "Planta Baja",
  "Matisse Club",
  "Sala Even",
  "La Cueva del Jazz",
  "Sala Villanos",
  "Marearock",
  "Sala M100",
  "Independance Club",
  "La Cochera Cabaret",
  "Sala Galileo",
  "Alboroto Las Palmas",
  "Sala Repvblicca",
  "Moby Dick Club",
  "Jimmy Jazz",
  "Peter Rock Club",
  "Sala El Sol",
  "Círculo de Arte de Toledo",
  "Los Conciertos de la Muralla",
  "Teatro Eslava",
  "Rvbicón Bar",
  "Big Mama Ballroom",
  "Azkena Bilbo",
  "Sala Mardi Gras",
  "La Mecánica Live",
  "Sala Custom",
  "El Sótano Cultural",
  "MusikaBizi",
  "Zentral Pamplona",
  "La Chistera",
  "El Gran Café",
  "Es Gremi Centre Musical",
  "Canarias en Vivo",
  "Teatro Triana",
  "Teatro de las Esquinas",
  "Teatro OFF",
  "Sala OFF Kids",
  "Teatro Zorrilla",
  "Sala Russafa",
  "Teatro Salto Escénico",
  "Teatro Tyl Tyl",
];




export type MonumentoDB = {
  id: string;
  created_at?: string | null;
  nombre?: string | null;
  ciudad?: string | null;
  provincia?: string | null;
  comunidad_autonoma?: string | null;
  rating?: number | null;
  rating_fuente?: string | null;
  rating_consultada_el?: string | null;
  precio?: string | null;
  imagen?: string | null;
  descripcion?: string | null;
  acepta_mascotas?: boolean | null;
  acceso_coche?: boolean | null;
  parking_cerca?: boolean | null;
  latitud?: number | null;
  longitud?: number | null;
  slug?: string | null;
  fuente?: string | null;
  es_seed?: boolean | null;
  reportado?: boolean | null;
};

export type ResenaDB = {
  id: string;
  monumento_id?: string | null;
  usuario?: string | null;
  comentario?: string | null;
  foto?: string | null;
  created_at?: string | null;
  likes?: number | null;
  reportado?: boolean | null;
};

export type LugarFotoDB = {
  id: string;
  lugar_id?: string | null;
  imagen?: string | null;
  orden?: number | null;
  created_at?: string | null;
};

export type MonumentoUI = {
  id: string;
  nombre: string;
  ciudad: string;
  provincia?: string | null;
  comunidad_autonoma?: string | null;
  rating: number | null;
  rating_fuente?: string | null;
  rating_consultada_el?: string | null;
  precio: string;
  imagen?: string | null;
  descripcion?: string | null;
  created_at?: string | null;
  acepta_mascotas?: boolean | null;
  acceso_coche?: boolean | null;
  parking_cerca?: boolean | null;
  latitud?: number | null;
  longitud?: number | null;
  slug?: string | null;
  fuente?: string | null;
  es_seed?: boolean | null;
  reportado?: boolean | null;
  resenas: ResenaDB[];
  fotosLugar: string[];
};

export type ComentarioEventoUI = {
  id: string;
};

export type EventoUI = {
  id: string;
  nombre: string;
  ciudad: string;
  fecha_inicio?: string | null;
  fecha_fin?: string | null;
  hora_inicio?: string | null;
  precio?: string | null;
  descripcion?: string | null;
  tipo?: string | null;
  imagen?: string | null;
  slug?: string | null;
  comentarios_eventos?: ComentarioEventoUI[];
};

export type ComentarioEventoFotoUI = {
  id: string;
  texto?: string | null;
  foto?: string | null;
  created_at?: string | null;
  eventos?:
    | {
        nombre?: string | null;
        ciudad?: string | null;
        slug?: string | null;
        tipo?: string | null;
        fecha_inicio?: string | null;
        fecha_fin?: string | null;
        reportado?: boolean | null;
      }
    | {
        nombre?: string | null;
        ciudad?: string | null;
        slug?: string | null;
        tipo?: string | null;
        fecha_inicio?: string | null;
        fecha_fin?: string | null;
        reportado?: boolean | null;
      }[]
    | null;
};

export type FotoRealUI = {
  id: string;
  origen: "evento" | "lugar";
  foto: string;
  texto: string;
  created_at?: string | null;
  nombre: string;
  ciudad: string;
  href: string;
  tipo?: string | null;
};

export type HeroItemUI = {
  id: string;
  origen: "foto-lugar" | "foto-evento" | "evento-futuro";
  imagen: string;
  nombre: string;
  ciudad: string;
  href: string;
  tipo?: string | null;
  fecha_inicio?: string | null;
  fecha_fin?: string | null;
};

export type FotoSeleccionada = {
  file: File;
  preview: string;
};

export type SalaDestacadaUI = {
  nombre: string;
  logo?: string | null;
  slug?: string | null;
};

export type PartnerExperienciaUI = {
  id: string;
  nombre: string;
  slug?: string | null;
  logo_url?: string | null;
  url: string;
  descripcion?: string | null;
  activo?: boolean | null;
  destacado?: boolean | null;
  orden?: number | null;
};

export type MarcaColaboradoraUI = {
  id: string;
  nombre: string;
  slug: string;
  logo_url?: string | null;
  web_url?: string | null;
  descripcion?: string | null;
  descripcion_corta?: string | null;
  color?: string | null;
  activa?: boolean | null;
  destacada?: boolean | null;
  orden?: number | null;
};

export async function cargarDatos(client: SupabaseClient = supabase) {

    const { data: monumentosData, error: errorMonumentos } = await client
      .from("Monumentos")
      .select("*")
      .order("created_at", { ascending: false });

    if (errorMonumentos) {
      console.error("Error cargando lugares:", errorMonumentos);
      throw errorMonumentos;
    }

    const monumentosBase = ((monumentosData || []) as MonumentoDB[]).filter(
      (m) => m.reportado !== true
    );

    const ids = monumentosBase.map((m) => m.id).filter(Boolean);

    const resenasData: ResenaDB[] = [];
    const lugaresFotosData: LugarFotoDB[] = [];

    // Keep PostgREST URLs below the header limit used by the production runtime.
    for (let desde = 0; desde < ids.length; desde += 100) {
      const loteIds = ids.slice(desde, desde + 100);
      const [resenas, fotos] = await Promise.all([
        cargarResenasPublicas(client, loteIds),
        client.from("lugares_fotos").select("id, lugar_id, imagen, orden, created_at")
          .in("lugar_id", loteIds).order("orden", { ascending: true }),
      ]);
      if (resenas.error) throw resenas.error;
      if (fotos.error) throw fotos.error;
      resenasData.push(...((resenas.data || []) as ResenaDB[]).filter(r => r.reportado !== true));
      lugaresFotosData.push(...((fotos.data || []) as LugarFotoDB[]));
    }

    const resenasPorMonumento = new Map<string, ResenaDB[]>();
    const fotosPorLugar = new Map<string, string[]>();

    for (const r of resenasData) {
      const monumentoId = r.monumento_id || "";
      if (!resenasPorMonumento.has(monumentoId)) {
        resenasPorMonumento.set(monumentoId, []);
      }
      resenasPorMonumento.get(monumentoId)!.push({ ...r, foto: publicImage("resenas", r.id, r.foto) });
    }

    for (const foto of lugaresFotosData) {
      const lugarId = foto.lugar_id || "";
      const imagen = foto.imagen || "";

      if (!lugarId || !imagen) continue;

      if (!fotosPorLugar.has(lugarId)) {
        fotosPorLugar.set(lugarId, []);
      }

      fotosPorLugar.get(lugarId)!.push(imagen);
    }

    const resultado: MonumentoUI[] = monumentosBase.map((m) => ({
      id: m.id,
      nombre: m.nombre || "Lugar sin nombre",
      ciudad: nombreCiudad(m.ciudad) || "Ciudad no especificada",
      provincia: m.provincia || null,
      comunidad_autonoma: m.comunidad_autonoma || null,
      rating: typeof m.rating === "number" ? m.rating : null,
      rating_fuente: m.rating_fuente || null,
      rating_consultada_el: m.rating_consultada_el || null,
      precio: m.precio || "No especificado",
      imagen: publicImage("lugares", m.id, m.imagen),
      descripcion: m.descripcion || null,
      created_at: m.created_at || null,
      acepta_mascotas:
        typeof m.acepta_mascotas === "boolean" ? m.acepta_mascotas : null,
      acceso_coche:
        typeof m.acceso_coche === "boolean" ? m.acceso_coche : null,
      parking_cerca:
        typeof m.parking_cerca === "boolean" ? m.parking_cerca : null,
      latitud: typeof m.latitud === "number" ? m.latitud : null,
      longitud: typeof m.longitud === "number" ? m.longitud : null,
      slug: m.slug || null,
      fuente: m.fuente || null,
      es_seed: typeof m.es_seed === "boolean" ? m.es_seed : null,
      reportado: typeof m.reportado === "boolean" ? m.reportado : null,
      resenas: resenasPorMonumento.get(m.id) || [],
      fotosLugar: [...new Set(fotosPorLugar.get(m.id) || [])],
    }));

    return resultado;
  }

export async function cargarTotalEventosPublicados(client: SupabaseClient = supabase) {
    const { count, error } = await client
      .from("eventos")
      .select("id", { count: "exact", head: true })
      .eq("reportado", false);

    if (error) {
      console.error("Error cargando total de eventos:", error);
      throw error;
    }

    return count || 0;
  }

export async function cargarEventosHoy(client: SupabaseClient = supabase) {
    const hoy = diaMadrid();

    // Filtrar sesiones antes de limitar a seis; los primeros candidatos pueden
    // ser ciclos sin sesión hoy. Paginar evita el límite de filas del servidor.
    const resultado: EventoUI[] = [];
    const tamano = 100;
    for (let offset = 0; ; offset += tamano) {
      const { data, error } = await client
        .from("eventos")
        .select(`id,nombre,ciudad,fecha_inicio,fecha_fin,hora_inicio,precio,descripcion,tipo,imagen,slug,comentarios_eventos ( id )`)
        .lte("fecha_inicio", hoy)
        .or(`fecha_fin.gte.${hoy},and(fecha_fin.is.null,fecha_inicio.eq.${hoy})`)
        .eq("reportado", false)
        .order("created_at", { ascending: false })
        .order("id", { ascending: true })
        .range(offset, offset + tamano - 1);

      if (error) {
        console.error("Error cargando eventos de hoy:", error);
        throw error;
      }
      const candidatos = (data || []) as EventoUI[];
      resultado.push(...candidatos.filter((evento) =>
        eventoEnFecha(evento.fecha_inicio, evento.fecha_fin, hoy, calendarioEvento(evento.slug))
      ).map((evento) => ({ ...evento, comentarios_eventos: evento.comentarios_eventos || [] })));
      if (resultado.length >= 6 || candidatos.length < tamano) return resultado.slice(0, 6);
    }
  }

export async function cargarEventosProximosHero(client: SupabaseClient = supabase) {
    const hoy = diaMadrid();
    const candidatos: EventoUI[] = [];
    for (let desde = 0; ; desde += 500) {
      const { data, error } = await client.from("eventos")
        .select("id,nombre,ciudad,fecha_inicio,fecha_fin,tipo,imagen,slug")
        .or(filtroEventosVigentes(hoy))
        .eq("reportado", false)
        .not("imagen", "is", null)
        .order("fecha_inicio", { ascending: true }).order("id", { ascending: true })
        .range(desde, desde + 499);
      if (error) throw error;
      const pagina = (data || []) as EventoUI[];
      candidatos.push(...pagina.filter(e => eventoVigente(e.fecha_inicio, e.fecha_fin, hoy)));
      if (pagina.length < 500) break;
    }
    return candidatos.sort((a, b) => compararAgenda(
      { inicio: a.fecha_inicio, fin: a.fecha_fin },
      { inicio: b.fecha_inicio, fin: b.fecha_fin }, hoy
    )).slice(0, 12);
  }

export async function cargarComentariosEventosConFoto(client: SupabaseClient = supabase) {
    const resultado: ComentarioEventoFotoUI[] = [];
    const hoy = diaMadrid();
    // Filtrar antes de limitar: las últimas seis fotos podrían ser de eventos pasados.
    for (let desde = 0; ; desde += 100) {
      const { data, error } = await client.from("comentarios_eventos")
        .select("id,texto,foto,created_at,eventos(nombre,ciudad,slug,tipo,fecha_inicio,fecha_fin,reportado)")
        .not("foto", "is", null)
        .order("created_at", { ascending: false }).order("id", { ascending: true })
        .range(desde, desde + 99);
      if (error) throw error;
      const pagina = (data || []) as ComentarioEventoFotoUI[];
      resultado.push(...pagina.filter(comentario => {
        const evento = Array.isArray(comentario.eventos) ? comentario.eventos[0] : comentario.eventos;
        return evento && evento.reportado !== true && eventoVigente(evento.fecha_inicio, evento.fecha_fin, hoy);
      }));
      if (resultado.length >= 6 || pagina.length < 100) return resultado.slice(0, 6);
    }
  }

export async function cargarLogosSalasDestacadas(client: SupabaseClient = supabase) {
    const { data, error } = await client
      .from("colaboradores")
      .select("nombre, logo, logo_url, slug")
      .in("nombre", SALAS_DESTACADAS_COLABORADORAS);

    if (error) {
      console.error("Error cargando logos de salas colaboradoras:", error);
      throw error;
    }

    const datosPorNombre = new Map<
      string,
      { logo: string | null; slug: string | null }
    >();

    for (const colaborador of data || []) {
      const nombre = colaborador.nombre as string | null;
      const logo =
        (colaborador.logo_url as string | null) ||
        (colaborador.logo as string | null) ||
        null;
      const slug = (colaborador.slug as string | null) || null;

      if (nombre) {
        datosPorNombre.set(nombre, { logo, slug });
      }
    }

    return SALAS_DESTACADAS_COLABORADORAS.map((nombre) => ({
        nombre,
        logo: datosPorNombre.get(nombre)?.logo || null,
        slug: datosPorNombre.get(nombre)?.slug || null,
      }))
    ;
  }

export async function cargarPartnersExperiencias(client: SupabaseClient = supabase) {
    const { data, error } = await client
      .from("partners_experiencias")
      .select("id, nombre, slug, logo_url, url, descripcion, activo, destacado, orden")
      .eq("activo", true)
      .eq("destacado", true)
      .order("orden", { ascending: true });

    if (error) {
      console.error("Error cargando partners de experiencias:", error);
      throw error;
    }

    return (data || []) as PartnerExperienciaUI[];
  }

export async function cargarMarcasColaboradoras(client: SupabaseClient = supabase) {
    const { data, error } = await client
      .from("marcas_colaboradoras")
      .select(
        "id, nombre, slug, logo_url, web_url, descripcion, descripcion_corta, color, activa, destacada, orden"
      )
      .eq("activa", true)
      .eq("destacada", true)
      .order("orden", { ascending: true });

    if (error) {
      console.error("Error cargando marcas colaboradoras:", error);
      throw error;
    }

    return (data || []) as MarcaColaboradoraUI[];
  }
