import { enlaceFicha } from "@/lib/ficha-navigation";
import { getEntidades } from "@/lib/entidades-data";
import EntidadesColaboradoras from "@/components/EntidadesColaboradoras";
import { diaMadrid, fechaAgenda, filtroEventosVigentes } from "@/lib/agenda-ui";
import { proximosPorColaborador, type EventoColaborador } from "@/lib/colaboradores-eventos";
import DescripcionColaborador from "./DescripcionColaborador";
import FiltrosColaboradores from "./FiltrosColaboradores";
import Link from "next/link";
import type { Metadata } from "next";
import { seoListado } from "@/lib/listado-seo";
import { supabase } from "@/lib/supabase";

type CategoriaColaborador =
  | "sala"
  | "promotora"
  | "medio"
  | "proyecto"
  | "festival"
  | "institucion";

type Colaborador = {
  id: string;
  slug: string | null;
  nombre: string;
  ciudad: string | null;
  tipo: string | null;
  categoria_colaborador: CategoriaColaborador | null;
  estado: string | null;
  descripcion: string | null;
  icono: string | null;
  web: string | null;
  instagram: string | null;
  email: string | null;
  destacado: boolean | null;
  logo: string | null;
  logo_url: string | null;
  imagen: string | null;
  sorteo_activo: boolean | null;
  titulo_sorteo: string | null;
  descripcion_sorteo: string | null;
  fecha_sorteo: string | null;
};

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const seo = seoListado("/colaboradores");
  return {
    title: "Salas, entidades y colaboradores",
    alternates: { canonical: seo.canonical },
    robots: { index: seo.index, follow: true },
  };
}


function etiquetaCategoria(categoria: CategoriaColaborador | null) {
  switch (categoria) {
    case "medio":
      return "📰 Medio colaborador";
    case "proyecto":
      return "🤝 Proyecto colaborador";
    case "promotora":
      return "🎟️ Promotora colaboradora";
    case "festival":
      return "🎪 Festival colaborador";
    case "institucion":
      return "🏛️ Institución colaboradora";
    default:
      return "🎵 Sala colaboradora";
  }
}

function iconoPorCategoria(categoria: CategoriaColaborador | null) {
  switch (categoria) {
    case "medio":
      return "📰";
    case "proyecto":
      return "🤝";
    case "promotora":
      return "🎟️";
    case "festival":
      return "🎪";
    case "institucion":
      return "🏛️";
    default:
      return "🎵";
  }
}

async function getProximosEventos(ids: string[], hoy: string) {
  if (!ids.length) return new Map<string, EventoColaborador[]>();
  const eventos: EventoColaborador[] = [];
  const lote = 500;
  for (let desde = 0; ; desde += lote) {
    const { data, error } = await supabase.from("eventos")
      .select("id,colaborador_id,nombre,slug,fecha_inicio,fecha_fin,hora_inicio")
      .in("colaborador_id", ids)
      .eq("reportado", false)
      .or(filtroEventosVigentes(hoy))
      .order("fecha_inicio", { ascending: true })
      .order("id", { ascending: true })
      .range(desde, desde + lote - 1);
    if (error) {
      console.error("No se pudo cargar la programación de colaboradores", error.message);
      return new Map<string, EventoColaborador[]>();
    }
    eventos.push(...(data || []));
    if (!data || data.length < lote) break;
  }
  return proximosPorColaborador(eventos, hoy);
}

function ColaboradorCard({
  colaborador,
  fichaHref,
  eventosHref,
  eventos,
  hoy,
  regreso,
}: {
  colaborador: Colaborador;
  fichaHref?: string;
  eventosHref?: string;
  eventos: EventoColaborador[];
  hoy: string;
  regreso: string;
}) {
  const categoria = colaborador.categoria_colaborador || "sala";
  const logo = colaborador.logo_url || colaborador.logo;

  return (
    <article id={`colaborador-${colaborador.id}`} className="scroll-mt-28 overflow-hidden rounded-3xl border border-orange-100 bg-white/95 shadow-lg shadow-orange-100">
      {colaborador.imagen && (
        <img
          src={colaborador.imagen}
          alt={colaborador.nombre}
          className="h-44 w-full object-cover"
        />
      )}

      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
            {etiquetaCategoria(categoria)}
          </span>

          {colaborador.ciudad && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
              📍 {colaborador.ciudad}
            </span>
          )}
        </div>

        <div className="mt-6 flex items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white text-3xl shadow-sm ring-1 ring-orange-100">
            {logo ? (
              <img
                src={logo}
                alt={`Logo de ${colaborador.nombre}`}
                className="h-full w-full object-contain p-2"
              />
            ) : (
              colaborador.icono || iconoPorCategoria(categoria)
            )}
          </div>

          <div>
            {fichaHref ? (
              <Link
                href={fichaHref}
                className="text-2xl font-extrabold text-slate-900 transition hover:text-orange-700"
              >
                {colaborador.nombre}
              </Link>
            ) : (
              <h2 className="text-2xl font-extrabold text-slate-900">
                {colaborador.nombre}
              </h2>
            )}

            <p className="mt-1 font-semibold text-orange-700">
              {colaborador.tipo || "Colaborador de Lugares Llenos"}
            </p>
          </div>
        </div>

        <DescripcionColaborador
          texto={colaborador.descripcion || "Colaborador de la comunidad Lugares Llenos."}
          nombre={colaborador.nombre}
        />

        {eventos.length > 0 && (
          <div className="mt-5 rounded-2xl border border-orange-100 bg-orange-50/60 p-4">
            <h3 className="text-sm font-bold text-orange-800">Próximos eventos</h3>
            <ul className="mt-2 divide-y divide-orange-100">
              {eventos.map(evento => (
                <li key={evento.id}>
                  <Link href={enlaceFicha(`/eventos/${evento.slug}`, `${regreso}#colaborador-${colaborador.id}`)}
                    className="block rounded-lg py-3 text-sm transition hover:text-orange-700 focus-visible:outline-2 focus-visible:outline-orange-600">
                    <span className="block font-bold break-words">{evento.nombre} →</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-600">
                      {fechaAgenda(evento.fecha_inicio, evento.fecha_fin, hoy)}
                      {(!evento.fecha_fin || evento.fecha_fin === evento.fecha_inicio) && evento.hora_inicio && ` · ${evento.hora_inicio.slice(0, 5)}`}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {fichaHref && (
            <Link
              href={fichaHref}
              className="inline-flex font-bold text-orange-600 hover:text-orange-700"
            >
              Ver ficha →
            </Link>
          )}

          {eventosHref && (
            <Link
              href={eventosHref}
              className="inline-flex font-bold text-orange-600 hover:text-orange-700"
            >
              Ver eventos →
            </Link>
          )}

          {colaborador.web && (
            <a
              href={colaborador.web}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex font-bold text-slate-600 hover:text-orange-700"
            >
              Web oficial →
            </a>
          )}

          {colaborador.instagram && (
            <a
              href={colaborador.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex font-bold text-slate-600 hover:text-orange-700"
            >
              Instagram →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default async function ColaboradoresPage({
  searchParams,
}: {
  searchParams: Promise<{ ciudad?: string | string[]; nombre?: string | string[] }>;
}) {
  const entidades = await getEntidades();
  const params = await searchParams;
  const ciudadSeleccionada = (typeof params.ciudad === "string" ? params.ciudad : "").trim();
  const nombreBuscado = (typeof params.nombre === "string" ? params.nombre : "").trim();
  const filtrosRegreso = new URLSearchParams();
  if (ciudadSeleccionada) filtrosRegreso.set("ciudad", ciudadSeleccionada);
  if (nombreBuscado) filtrosRegreso.set("nombre", nombreBuscado);
  const regreso = `/colaboradores${filtrosRegreso.size ? `?${filtrosRegreso}` : ""}`;
  const normalizarTexto = (texto: string) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().replace(/\s+/g, " ").toLowerCase();
  const { data, error } = await supabase
    .from("colaboradores")
    .select(`
      id,
      slug,
      nombre,
      ciudad,
      tipo,
      categoria_colaborador,
      estado,
      descripcion,
      icono,
      web,
      instagram,
      email,
      destacado,
      logo,
      logo_url,
      imagen,
      sorteo_activo,
      titulo_sorteo,
      descripcion_sorteo,
      fecha_sorteo
    `)
    .eq("destacado", true)
    .order("created_at", { ascending: true });

  const todosColaboradores = ((data || []) as Colaborador[]).filter(Boolean);
  const ciudades = [...new Set(todosColaboradores.map(c => c.ciudad?.trim()).filter((c): c is string => Boolean(c)))].sort((a, b) => a.localeCompare(b, "es"));
  const ciudadVisible = ciudades.find(c => normalizarTexto(c) === normalizarTexto(ciudadSeleccionada)) || ciudadSeleccionada;
  const colaboradores = todosColaboradores.filter(colaborador =>
    (!ciudadSeleccionada || normalizarTexto(colaborador.ciudad || "") === normalizarTexto(ciudadSeleccionada)) &&
    normalizarTexto(colaborador.nombre).includes(normalizarTexto(nombreBuscado))
  );

  const hoy = diaMadrid();
  const eventosPorColaborador = await getProximosEventos(colaboradores.map(c => c.id), hoy);

  const colaboradoresMusicales = colaboradores.filter(
    (colaborador) =>
      !colaborador.categoria_colaborador ||
      colaborador.categoria_colaborador === "sala" ||
      colaborador.categoria_colaborador === "promotora" ||
      colaborador.categoria_colaborador === "festival" ||
      colaborador.categoria_colaborador === "institucion",
  );

  const mediosYProyectos = colaboradores.filter(
    (colaborador) =>
      colaborador.categoria_colaborador === "medio" ||
      colaborador.categoria_colaborador === "proyecto",
  );


  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-white text-slate-900">
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 md:py-20">
        <Link
          href="/"
          className="inline-flex rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:text-orange-600"
        >
          ← Volver al inicio
        </Link>

        <div className="mt-5 max-w-4xl md:mt-8">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-600">
            Comunidad colaboradora
          </p>

          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 md:text-6xl">
            {ciudadSeleccionada ? `Colaboradores en ${ciudadVisible}` : `${todosColaboradores.length + entidades.length} colaboradores que ayudan a mover planes reales`}
          </h1>

          <p className="mt-3 text-base leading-6 text-slate-600 md:hidden">
            Encuentra salas, medios y proyectos por nombre o ciudad y consulta su programación.
          </p>
          <p className="mt-6 hidden text-lg leading-8 text-slate-600 md:block">
            Salas, entidades, instituciones, medios, proyectos, promotoras y espacios que comparten
            programación, recomendaciones, sorteos o eventos destacados para que
            más personas descubran música y planes con ambiente.
          </p>
        </div>

        <div className="mt-6 md:mt-12"><h2 className="text-xl font-extrabold md:text-2xl">Salas, medios y proyectos</h2><p className="mt-2 hidden text-sm text-slate-600 md:block">Filtra los colaboradores de programación por nombre o ciudad.</p></div>
        <FiltrosColaboradores
          key={JSON.stringify([nombreBuscado, ciudadVisible])}
          opciones={todosColaboradores.map(({ id, nombre, ciudad }) => ({ id, nombre, ciudad }))}
          ciudades={ciudades}
          nombreInicial={nombreBuscado}
          ciudadInicial={ciudadVisible}
          total={colaboradores.length}
        />

        {error && (
          <div className="mt-8 rounded-3xl border border-red-100 bg-red-50 p-5 text-sm font-semibold text-red-700">
            No se han podido cargar los colaboradores ahora mismo.
          </div>
        )}

        {colaboradoresMusicales.length > 0 && (
          <section className="mt-8 md:mt-12">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                🎵 Colaboradores musicales
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 md:text-3xl">
                Espacios y organizaciones donde la música sucede
              </h2>
              <p className="mt-3 hidden text-base leading-7 text-slate-600 md:block">
                Salas, ciclos, festivales, promotoras e instituciones que comparten
                conciertos y programación con la comunidad de Lugares Llenos.
              </p>
            </div>

            <div className="mt-5 grid gap-5 md:mt-7 md:grid-cols-3">
              {colaboradoresMusicales.map((colaborador) => (
                <ColaboradorCard
                  key={colaborador.id}
                  colaborador={colaborador}
                  eventos={eventosPorColaborador.get(colaborador.id) || []}
                  hoy={hoy}
                  regreso={regreso}
                  fichaHref={
                    colaborador.slug
                      ? `/colaboradores/${colaborador.slug}?volver=${encodeURIComponent(`${regreso}#colaborador-${colaborador.id}`)}`
                      : undefined
                  }
                  eventosHref={`/eventos?colaborador=${colaborador.id}`}
                />
              ))}
            </div>
          </section>
        )}

        {mediosYProyectos.length > 0 && (
          <section className="mt-10 md:mt-16">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                📰 Medios y proyectos colaboradores
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 md:text-3xl">
                Comunidades que impulsan y recomiendan música
              </h2>
              <p className="mt-3 hidden text-base leading-7 text-slate-600 md:block">
                Medios, comunidades y proyectos que dan visibilidad a artistas,
                festivales, salas y nuevas propuestas musicales.
              </p>
            </div>

            <div className="mt-5 grid gap-5 md:mt-7 md:grid-cols-3">
              {mediosYProyectos.map((colaborador) => (
                <ColaboradorCard
                  key={colaborador.id}
                  colaborador={colaborador}
                  eventos={eventosPorColaborador.get(colaborador.id) || []}
                  hoy={hoy}
                  regreso={regreso}
                  fichaHref={
                    colaborador.slug
                      ? `/colaboradores/${colaborador.slug}?volver=${encodeURIComponent(`${regreso}#colaborador-${colaborador.id}`)}`
                      : undefined
                  }
                />
              ))}
            </div>
          </section>
        )}

        {colaboradores.length === 0 && !error && (
          <div className="mt-10 rounded-3xl border border-orange-100 bg-white/95 p-6 text-slate-600 shadow-lg shadow-orange-100">
            {nombreBuscado || ciudadSeleccionada ? "No encontramos colaboradores con esos filtros. Prueba otro nombre o ciudad, o limpia los filtros para verlos todos." : "Todavía no hay colaboradores destacados visibles."}
            {(nombreBuscado || ciudadSeleccionada) && <Link href="/colaboradores" className="mt-3 block font-semibold text-orange-700 underline">Ver todos los colaboradores →</Link>}
          </div>
        )}

        <div className="mt-16"><EntidadesColaboradoras entidades={entidades} /></div>

        <div className="mt-16 rounded-3xl border border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 p-6 shadow-lg shadow-orange-100">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎁</span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Beneficios exclusivos para la comunidad
            </h2>
          </div>

          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
            Sorteos, entradas, descuentos, merchandising y experiencias
            especiales compartidas por salas, marcas y colaboradores de Lugares
            Llenos.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-wide text-orange-600">
                🎟️ Entradas
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                Entradas, sorteos y experiencias
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Muy pronto lanzaremos sorteos, invitaciones y experiencias
                exclusivas junto a nuestras salas y marcas colaboradoras.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-wide text-orange-600">
                👕 Merchandising
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                Colección oficial de Lugares Llenos
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Descubre las primeras camisetas y gorras oficiales inspiradas en
                la música en directo, los viajes y los lugares únicos.
              </p>
              <Link
                href="/merchandising"
                className="mt-4 inline-flex rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-100 transition hover:scale-105"
              >
                Ver colección →
              </Link>
            </div>

            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-wide text-orange-600">
                🍸 Marcas
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                Acciones con marcas colaboradoras
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Activaciones especiales con marcas que apoyan la música, los
                planes locales y las experiencias reales.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-wide text-orange-600">
                ⭐ Comunidad
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                Concursos y ventajas exclusivas
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Concursos, retos, invitaciones y beneficios pensados para las
                personas que participan en Lugares Llenos.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-orange-100 bg-white/80 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Próximamente con salas, marcas y partners
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-slate-700 ring-1 ring-orange-100">
                🎵 Salas colaboradoras
              </span>
              <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-slate-700 ring-1 ring-orange-100">
                📰 Medios colaboradores
              </span>
              <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-slate-700 ring-1 ring-orange-100">
                🍸 Vermut Zarro
              </span>
              <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-slate-700 ring-1 ring-orange-100">
                🌍 GetYourGuide
              </span>
              <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-slate-700 ring-1 ring-orange-100">
                🎟️ Entradas
              </span>
              <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-slate-700 ring-1 ring-orange-100">
                👕 Merchandising
              </span>
              <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-slate-700 ring-1 ring-orange-100">
                🎁 Regalos
              </span>
            </div>
          </div>
        </div>


        <div className="mt-10 rounded-3xl border border-orange-100 bg-white/95 p-8 shadow-lg shadow-orange-100">
          <h2 className="text-3xl font-bold text-slate-900">
            ¿Tienes una sala, promotora, medio o proyecto cultural?
          </h2>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
            En Lugares Llenos ayudamos a dar visibilidad a espacios, medios y
            proyectos que impulsan la música, la cultura y los planes reales. Si
            organizas conciertos, compartes recomendaciones o apoyas la escena
            cultural, podemos colaborar para que más personas te descubran.
          </p>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
            También estamos abiertos a compartir programación, sorteos,
            invitaciones, promociones especiales, contenidos y eventos
            destacados para la comunidad.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
              🎟️ Sorteos
            </span>
            <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
              🎵 Programación
            </span>
            <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
              📰 Contenido musical
            </span>
            <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
              🎫 Invitaciones
            </span>
            <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
              👕 Merchandising
            </span>
            <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
              📣 Promoción de eventos
            </span>
          </div>

          <a
            href="mailto:contacto@monumentosllenos.com?subject=Quiero%20colaborar%20con%20Lugares%20Llenos"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 font-bold text-white shadow-md shadow-orange-100 transition hover:scale-105"
          >
            Quiero colaborar
          </a>
        </div>
      </section>
    </main>
  );
}
