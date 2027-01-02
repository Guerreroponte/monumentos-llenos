import GastronomiaAlcaniz from "../turismo-gastronomico-espana/GastronomiaAlcaniz";
import GastronomiaPenafiel from "../turismo-gastronomico-espana/GastronomiaPenafiel";
import GastronomiaMontblanc from "../turismo-gastronomico-espana/GastronomiaMontblanc";
import GastronomiaVillena from "../turismo-gastronomico-espana/GastronomiaVillena";
import GastronomiaIrun from "../turismo-gastronomico-espana/GastronomiaIrun";
import GastronomiaSantaCruz from "../turismo-gastronomico-espana/GastronomiaSantaCruz";
import GastronomiaLaBaneza from "../turismo-gastronomico-espana/GastronomiaLaBaneza";
import GastronomiaTalavera from "../turismo-gastronomico-espana/GastronomiaTalavera";
import GastronomiaLaLaguna from "../turismo-gastronomico-espana/GastronomiaLaLaguna";
import GastronomiaLlerena from "../turismo-gastronomico-espana/GastronomiaLlerena";
import GastronomiaArcos from "../turismo-gastronomico-espana/GastronomiaArcos";
import GastronomiaGuadix from "../turismo-gastronomico-espana/GastronomiaGuadix";
import GastronomiaHondarribia from "../turismo-gastronomico-espana/GastronomiaHondarribia";
import GastronomiaHaro from "../turismo-gastronomico-espana/GastronomiaHaro";
import GastronomiaAlmagro from "../turismo-gastronomico-espana/GastronomiaAlmagro";
import GastronomiaLerma from "../turismo-gastronomico-espana/GastronomiaLerma";
import GastronomiaOlite from "../turismo-gastronomico-espana/GastronomiaOlite";
import GastronomiaRequena from "../turismo-gastronomico-espana/GastronomiaRequena";
import GastronomiaAllariz from "../turismo-gastronomico-espana/GastronomiaAllariz";
import { enlaceFicha } from "@/lib/ficha-navigation";
import GastronomiaMondonedo from "../turismo-gastronomico-espana/GastronomiaMondonedo";
import GastronomiaViveiro from "../turismo-gastronomico-espana/GastronomiaViveiro";
import GastronomiaMonforteDeLemos from "../turismo-gastronomico-espana/GastronomiaMonforteDeLemos";
import GastronomiaTui from "../turismo-gastronomico-espana/GastronomiaTui";
import GastronomiaRibadavia from "../turismo-gastronomico-espana/GastronomiaRibadavia";
import GastronomiaBetanzos from "../turismo-gastronomico-espana/GastronomiaBetanzos";
import GastronomiaMontilla from "../turismo-gastronomico-espana/GastronomiaMontilla";
import GastronomiaEstepa from "../turismo-gastronomico-espana/GastronomiaEstepa";
import GastronomiaAntequera from "../turismo-gastronomico-espana/GastronomiaAntequera";
import GastronomiaLucena from "../turismo-gastronomico-espana/GastronomiaLucena";
import GastronomiaPriegoDeCordoba from "../turismo-gastronomico-espana/GastronomiaPriegoDeCordoba";
import GastronomiaAlcalaLaReal from "../turismo-gastronomico-espana/GastronomiaAlcalaLaReal";
import GastronomiaMedinaceli from "../turismo-gastronomico-espana/GastronomiaMedinaceli";
import GastronomiaOsuna from "../turismo-gastronomico-espana/GastronomiaOsuna";
import GastronomiaCiudadRodrigo from "../turismo-gastronomico-espana/GastronomiaCiudadRodrigo";
import GastronomiaEcija from "../turismo-gastronomico-espana/GastronomiaEcija";
import GastronomiaCarmona from "../turismo-gastronomico-espana/GastronomiaCarmona";
import GastronomiaManresa from "../turismo-gastronomico-espana/GastronomiaManresa";
import GastronomiaCaceres from "../turismo-gastronomico-espana/GastronomiaCaceres";
import GastronomiaDaroca from "../turismo-gastronomico-espana/GastronomiaDaroca";
import GastronomiaAlmazan from "../turismo-gastronomico-espana/GastronomiaAlmazan";
import GastronomiaEstella from "../turismo-gastronomico-espana/GastronomiaEstella";
import GastronomiaCalatayud from "../turismo-gastronomico-espana/GastronomiaCalatayud";
import { tieneGastronomiaCiudad } from "../turismo-gastronomico-espana/destinos";
import GastronomiaTarazona from "../turismo-gastronomico-espana/GastronomiaTarazona";
import GastronomiaTudela from "../turismo-gastronomico-espana/GastronomiaTudela";
import GastronomiaSiguenza from "../turismo-gastronomico-espana/GastronomiaSiguenza";
import GastronomiaMiranda from "../turismo-gastronomico-espana/GastronomiaMiranda";
import GastronomiaPuerto from "../turismo-gastronomico-espana/GastronomiaPuerto";
import GastronomiaLorca from "../turismo-gastronomico-espana/GastronomiaLorca";
import { contarCategoriasCiudad } from "@/lib/categorias-ciudad";
import { rutasAPie } from "./rutas-a-pie";
import { experiencias, RUTA_GUIA } from "../turismo-gastronomico-espana/experiencias";
import { resumenLugar } from "@/lib/descripcion-lugar";
import { cargarLugaresCiudad } from "@/lib/lugares-ciudad-data";
import { nombreCiudad, claveCiudad } from "@/lib/ciudad-identidad";
import GuiaCiudades, { tieneGuiaCiudad } from "./GuiaCiudades";
import { compararAgenda, fechaAgenda, eventoVigente } from "@/lib/agenda-ui";
import Link from "next/link";
import GuiaValencia from "./GuiaValencia";
import GuiaBilbaoMalaga from "./GuiaBilbaoMalaga";
import GuiaPamplonaZaragoza from "./GuiaPamplonaZaragoza";
import GuiaSevillaMurcia from "./GuiaSevillaMurcia";
import GuiaCorunaGranada from "./GuiaCorunaGranada";
import GuiaVigoSantander from "./GuiaVigoSantander";
import GuiaPontevedra from "./GuiaPontevedra";
import { supabase } from "@/lib/supabase";

type Evento = {
  id: string;
  nombre: string | null;
  slug: string | null;
  ciudad: string | null;
  fecha_inicio: string | null;
  fecha_fin: string | null;
  imagen: string | null;
  subtipo: string | null;
  tipo: string | null;
};

type Colaborador = {
  id: string;
  nombre: string | null;
  ciudad: string | null;
  tipo: string | null;
  descripcion: string | null;
  web: string | null;
  instagram: string | null;
  logo_url: string | null;
  logo: string | null;
  imagen: string | null;
  programacion_url: string | null;
  programacion_enlace: string | null;
};

type Props = {
  searchParams: Promise<{ lugares?: string }>;
  params: Promise<{
    ciudad: string;
  }>;
};

const TAMANO_PAGINA = 1000;

const categorias = [
  { label: "🎵 Conciertos", href: "#eventos", tipo: "Concierto" },
  { label: "🎭 Teatro", href: "#eventos", tipo: "Teatro" },
  { label: "😂 Monólogos", href: "#eventos", tipo: "Monólogo" },
  { label: "🍸 Tardeo", href: "#eventos", tipo: "Tardeo" },
  { label: "🏛️ Lugares y rincones", href: "#lugares" },
  { label: "🤝 Salas colaboradoras", href: "#colaboradores" },
];

function normalizarCiudad(texto: string) {
  return claveCiudad(decodeURIComponent(texto));
}

function formatearCiudadDesdeSlug(slug: string) {
  return decodeURIComponent(slug)
    .split("-")
    .filter(Boolean)
    .map(
      (palabra) =>
        palabra.charAt(0).toUpperCase() +
        palabra.slice(1)
    )
    .join(" ");
}

function obtenerFechaHoyMadrid(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

async function cargarEventosCiudad(
  ciudadNormalizada: string
): Promise<{ items: Evento[]; total: number; categorias: Record<string, number> | null }> {
  const encontrados: Evento[] = [];
  let desde = 0;

  const hoy = obtenerFechaHoyMadrid();

  while (true) {
    const hasta =
      desde + TAMANO_PAGINA - 1;

    const { data, error } = await supabase
      .from("eventos")
      .select(
        "id,nombre,slug,ciudad,fecha_inicio,fecha_fin,imagen,subtipo,tipo"
      )
      .eq("validado", true)
      .eq("reportado", false)
      .order("fecha_inicio", {
        ascending: true,
      })
      .order("id", { ascending: true })
      .range(desde, hasta);

    if (error) {
      console.error(
        "Error cargando eventos de la ciudad:",
        error
      );
      return { items: [], total: 0, categorias: null };
    }

    const pagina = (data || []) as Evento[];

    encontrados.push(
      ...pagina.filter(
        (evento) =>
          evento.ciudad &&
          normalizarCiudad(evento.ciudad) ===
            ciudadNormalizada &&
          eventoVigente(evento.fecha_inicio, evento.fecha_fin, hoy)
      )
    );

    if (pagina.length < TAMANO_PAGINA) {
      break;
    }

    desde += TAMANO_PAGINA;
  }

  return { items: encontrados.sort((a, b) => compararAgenda({ inicio: a.fecha_inicio, fin: a.fecha_fin }, { inicio: b.fecha_inicio, fin: b.fecha_fin })).slice(0, 8), total: encontrados.length, categorias: contarCategoriasCiudad(encontrados, hoy) };
}

async function cargarColaboradoresCiudad(
  ciudadNormalizada: string
): Promise<{ items: Colaborador[]; total: number }> {
  const encontrados: Colaborador[] = [];
  let desde = 0;

  while (true) {
    const hasta =
      desde + TAMANO_PAGINA - 1;

    const { data, error } = await supabase
      .from("colaboradores")
      .select(
        "id,nombre,ciudad,tipo,descripcion,web,instagram,logo_url,logo,imagen,programacion_url,programacion_enlace"
      )
      .order("nombre", {
        ascending: true,
      })
      .order("id", { ascending: true })
      .range(desde, hasta);

    if (error) {
      console.error(
        "Error cargando colaboradores de la ciudad:",
        error
      );
      break;
    }

    const pagina =
      (data || []) as Colaborador[];

    encontrados.push(
      ...pagina.filter(
        (colaborador) =>
          colaborador.ciudad &&
          normalizarCiudad(
            colaborador.ciudad
          ) === ciudadNormalizada
      )
    );

    if (pagina.length < TAMANO_PAGINA) {
      break;
    }

    desde += TAMANO_PAGINA;
  }

  return { items: encontrados.slice(0, 8), total: encontrados.length };
}

export default async function CiudadPage({
  params, searchParams,
}: Props) {
  const { ciudad } = await params;
  const mostrarTodosLugares = (await searchParams).lugares === "todos";

  const ciudadSlug =
    normalizarCiudad(ciudad);

  const [
    eventosCiudad,
    lugaresCiudad,
    colaboradoresCiudad,
  ] = await Promise.all([
    cargarEventosCiudad(ciudadSlug),
    cargarLugaresCiudad(ciudadSlug, mostrarTodosLugares).then((resultado) => ({ ...resultado, error: false })).catch((error) => {
      console.error("Error cargando lugares de la ciudad:", error);
      return { items: [], total: 0, error: true };
    }),
    cargarColaboradoresCiudad(
      ciudadSlug
    ),
  ]);
  const errorLugares = lugaresCiudad.error;

  const eventos = eventosCiudad.items;
  const lugares = lugaresCiudad.items;
  const colaboradores = colaboradoresCiudad.items;

  const ciudadReal =
    eventos.find(
      (evento) => evento.ciudad
    )?.ciudad ||
    lugares.find(
      (lugar) => lugar.ciudad
    )?.ciudad ||
    colaboradores.find(
      (colaborador) =>
        colaborador.ciudad
    )?.ciudad;

  const RutaAPie = rutasAPie.get(ciudadSlug)?.Componente;
  const experienciaGastronomica = experiencias.find(
    experiencia => experiencia.guia === ciudadSlug && claveCiudad(experiencia.ciudad) === ciudadSlug
  );
  const ciudadFormateada = nombreCiudad(ciudadReal || formatearCiudadDesdeSlug(ciudadSlug));
  const categoriasDisponibles = categorias
    .filter(categoria => categoria.href !== "#colaboradores" || colaboradores.length > 0)
    .map(categoria => ({
      ...categoria,
      cantidad: categoria.tipo ? eventosCiudad.categorias?.[categoria.tipo] :
        categoria.href === "#lugares" ? (errorLugares ? undefined : lugaresCiudad.total) : colaboradoresCiudad.total,
    }))
    .filter(categoria => categoria.cantidad !== 0);


  const seccionEventos = (
        <section
          id="eventos"
          className="scroll-mt-32 mt-14"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-orange-600 font-bold uppercase tracking-[0.18em] text-xs">
                Agenda local
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                🎵 Próximos eventos en{" "}
                {ciudadFormateada}
              </h2>
            </div>

            <Link
              href={`/eventos?ciudad=${encodeURIComponent(
                ciudadFormateada
              )}`}
              className="text-sm font-bold text-orange-600 hover:text-orange-700"
            >
              Ver todos los eventos →
            </Link>
          </div>

          {eventos.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-orange-200 bg-white p-6">
              <p className="font-bold text-slate-900">
                Todavía no hay próximos
                eventos publicados en{" "}
                {ciudadFormateada}.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {eventos.map(
                (evento) => (
                  <Link
                    key={evento.id}
                    href={enlaceFicha(`/eventos/${evento.slug}`, `/que-hacer/${ciudadSlug}${mostrarTodosLugares ? "?lugares=todos" : ""}#eventos`)}
                    className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <img
                      src={
                        evento.imagen ||
                        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80"
                      }
                      alt={
                        evento.nombre ||
                        "Evento"
                      }
                      className="h-40 w-full object-cover"
                    />

                    <div className="p-5">
                      {evento.subtipo && (
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
                          {
                            evento.subtipo
                          }
                        </p>
                      )}

                      <h3 className="text-lg font-bold text-slate-900">
                        {evento.nombre ||
                          "Evento"}
                      </h3>

                      <p className="mt-3 text-sm text-slate-600">
                        📅{" "}
                        {fechaAgenda(evento.fecha_inicio, evento.fecha_fin)}
                      </p>

                      <p className="mt-4 text-sm font-semibold text-orange-600">
                        Ver evento →
                      </p>
                    </div>
                  </Link>
                )
              )}
            </div>
          )}
        </section>
  );

  return (
    <main className="bg-[#fff7ed] min-h-screen">
      <section className="max-w-6xl mx-auto px-4 py-16">
        <nav className="mb-8 text-sm font-semibold text-slate-500">
          <Link
            href="/"
            className="hover:text-orange-600"
          >
            Inicio
          </Link>

          <span className="mx-2">
            /
          </span>

          <Link
            href="/que-hacer"
            className="hover:text-orange-600"
          >
            Qué hacer
          </Link>

          <span className="mx-2">
            /
          </span>

          <span className="text-slate-800">
            {ciudadFormateada}
          </span>
        </nav>

        <p className="text-orange-600 font-bold uppercase tracking-[0.25em] text-sm">
          Guía por ciudades
        </p>

        <h1 className="mt-4 text-5xl font-extrabold text-slate-900">
          ¿Qué hacer en{" "}
          {ciudadFormateada}?
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
          Descubre qué hacer en{" "}
          {ciudadFormateada} hoy, este
          fin de semana o cuando tú
          quieras. Encuentra
          conciertos, lugares
          especiales, planes
          diferentes y salas
          colaboradoras de la ciudad.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {eventosCiudad.total > 0 && <a
            href="#eventos"
            className="rounded-full border border-orange-100 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            🎵 {eventosCiudad.total} {eventosCiudad.total === 1 ? "próximo evento" : "próximos eventos"}
          </a>}

          {lugaresCiudad.total > 0 && <a
            href="#lugares"
            className="rounded-full border border-orange-100 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            🏛️ {lugaresCiudad.total} {lugaresCiudad.total === 1 ? "lugar" : "lugares"}
          </a>}

          {colaboradores.length > 0 && <a
            href="#colaboradores"
            className="rounded-full border border-orange-100 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            🤝 {colaboradoresCiudad.total} {colaboradoresCiudad.total === 1 ? "sala colaboradora" : "salas colaboradoras"}
          </a>}
          <a href={RutaAPie ? "#ruta-a-pie" : "#guia-local"} className="rounded-full border border-orange-100 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            📖 {RutaAPie ? "Guía y ruta a pie" : "Guía local"}
          </a>
          {tieneGastronomiaCiudad(ciudadSlug) && <a href="#gastronomia" className="rounded-full border border-orange-100 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            🍴 Gastronomía
          </a>}
        </div>

        {categoriasDisponibles.length > 0 && <section className="mt-12 rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            ¿Qué buscas hoy en{" "}
            {ciudadFormateada}?
          </h2>

          <div className="mt-5 flex flex-wrap gap-3">
            {categoriasDisponibles.map(categoria => {
              const { cantidad } = categoria;
              const etiqueta = <>{categoria.label}{cantidad !== undefined && <span className="ml-1">· {cantidad}</span>}</>;
              return (
                <a key={categoria.label}
                  href={categoria.tipo ? `/eventos?ciudad=${encodeURIComponent(ciudadFormateada)}&tipo=${encodeURIComponent(categoria.tipo)}#seccion-todos` : categoria.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-orange-100 bg-[#fff7ed] px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-orange-50 hover:text-orange-600">
                  {etiqueta}
                </a>
              );
            })}
          </div>
        </section>}

        {eventos.length > 0 && seccionEventos}

        <section
          id="lugares"
          className="scroll-mt-32 mt-20"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-orange-600 font-bold uppercase tracking-[0.18em] text-xs">
                Lugares para descubrir
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                🏛️ Lugares especiales en{" "}
                {ciudadFormateada}
              </h2>
            </div>

            {!errorLugares && <Link
              href={`/que-hacer/${ciudadSlug}${mostrarTodosLugares ? "" : "?lugares=todos"}#lugares`}
              className="text-sm font-bold text-orange-600 hover:text-orange-700"
            >
              {mostrarTodosLugares ? "Ver selección de lugares →" : `Ver los ${lugaresCiudad.total} lugares →`}
            </Link>}
          </div>

          {errorLugares && <p role="status" className="mt-6 text-slate-600">
            No hemos podido cargar los lugares en este momento. <a className="font-semibold text-orange-600 underline" href={`/que-hacer/${ciudadSlug}${mostrarTodosLugares ? "?lugares=todos" : ""}#lugares`}>Volver a intentarlo</a>
          </p>}

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {lugares.map(
              (lugar) => (
                <Link
                  key={lugar.id}
                  href={enlaceFicha(`/lugar/${lugar.slug}`, `/que-hacer/${ciudadSlug}${mostrarTodosLugares ? "?lugares=todos" : ""}#lugares`)}
                  className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <img
                    src={
                      lugar.imagen ||
                      lugar.imagen_fullback ||
                      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
                    }
                    alt={
                      lugar.nombre ||
                      "Lugar"
                    }
                    className="h-40 w-full object-cover"
                  />

                  <div className="p-5">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
                      Lugar destacado
                    </p>

                    <h3 className="text-lg font-bold text-slate-900">
                      {lugar.nombre ||
                        "Lugar"}
                    </h3>

                    {resumenLugar(lugar.descripcion) && (
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                        {
                          resumenLugar(lugar.descripcion)
                        }
                      </p>
                    )}

                    {lugar.rating && (
                      <p className="mt-3 text-sm font-semibold text-slate-700">
                        ⭐ {lugar.rating}{lugar.rating_fuente === "Google Maps" ? " · Google Maps" : ""}
                      </p>
                    )}

                    <p className="mt-4 text-sm font-semibold text-orange-600">
                      Ver lugar →
                    </p>
                  </div>
                </Link>
              )
            )}
          </div>
        </section>

        {colaboradores.length > 0 && <section
          id="colaboradores"
          className="scroll-mt-32 mt-20"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-orange-600 font-bold uppercase tracking-[0.18em] text-xs">
                Comunidad cultural
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                🤝 Salas colaboradoras en{" "}
                {ciudadFormateada}
              </h2>
            </div>

            <Link
              href={`/colaboradores?ciudad=${encodeURIComponent(ciudadFormateada)}`}
              className="text-sm font-bold text-orange-600 hover:text-orange-700"
            >
              Ver todos los colaboradores →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {colaboradores.map(
              (colaborador) => {
                const imagenPrincipal =
                  colaborador.imagen ||
                  colaborador.logo_url ||
                  colaborador.logo ||
                  "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80";

                const logoPrincipal =
                  colaborador.logo_url ||
                  colaborador.logo ||
                  null;

                const enlaceProgramacion =
                  colaborador.programacion_enlace ||
                  colaborador.programacion_url ||
                  colaborador.web ||
                  colaborador.instagram ||
                  null;

                return (
                  <article
                    key={
                      colaborador.id
                    }
                    className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <img
                      src={
                        imagenPrincipal
                      }
                      alt={
                        colaborador.nombre ||
                        "Sala colaboradora"
                      }
                      className="h-40 w-full object-cover"
                    />

                    <div className="p-5">
                      <div className="mb-4 flex items-center gap-3">
                        {logoPrincipal && (
                          <img
                            src={
                              logoPrincipal
                            }
                            alt={
                              colaborador.nombre ||
                              "Logo colaborador"
                            }
                            className="h-12 w-12 rounded-xl border border-orange-100 bg-white object-contain p-1"
                          />
                        )}

                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.12em] text-orange-600">
                            Sala colaboradora
                          </p>

                          <h3 className="mt-1 text-lg font-bold text-slate-900">
                            {
                              colaborador.nombre
                            }
                          </h3>
                        </div>
                      </div>

                      {colaborador.descripcion && (
                        <p className="line-clamp-3 text-sm leading-6 text-slate-600">
                          {
                            colaborador.descripcion
                          }
                        </p>
                      )}

                      <p className="mt-3 text-sm text-slate-600">
                        📍{" "}
                        {colaborador.ciudad ||
                          ciudadFormateada}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {enlaceProgramacion && (
                          <a
                            href={
                              enlaceProgramacion
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-orange-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-orange-700"
                          >
                            Ver programación →
                          </a>
                        )}

                        {colaborador.instagram && (
                          <a
                            href={
                              colaborador.instagram
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-orange-200 px-4 py-2 text-sm font-bold text-orange-600 transition hover:bg-orange-50"
                          >
                            Instagram
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              }
            )}
          </div>
        </section>}

        {ciudadSlug === "llerena" && <GastronomiaLlerena ciudad />}
        {ciudadSlug === "arcos-de-la-frontera" && <GastronomiaArcos ciudad />}
        {ciudadSlug === "guadix" && <GastronomiaGuadix ciudad />}
        {ciudadSlug === "hondarribia" && <GastronomiaHondarribia ciudad />}
        {ciudadSlug === "haro" && <GastronomiaHaro ciudad />}
        {ciudadSlug === "almagro" && <GastronomiaAlmagro ciudad />}
        {ciudadSlug === "lerma" && <GastronomiaLerma ciudad />}
        {ciudadSlug === "olite" && <GastronomiaOlite ciudad />}
        {ciudadSlug === "requena" && <GastronomiaRequena ciudad />}
        {ciudadSlug === "allariz" && <GastronomiaAllariz ciudad />}
        {ciudadSlug === "mondonedo" && <GastronomiaMondonedo ciudad />}
        {ciudadSlug === "alcaniz" && <GastronomiaAlcaniz ciudad />}
        {ciudadSlug === "penafiel" && <GastronomiaPenafiel ciudad />}
        {ciudadSlug === "montblanc" && <GastronomiaMontblanc ciudad />}
        {ciudadSlug === "villena" && <GastronomiaVillena ciudad />}
        {ciudadSlug === "irun" && <GastronomiaIrun ciudad />}
        {ciudadSlug === "santa-cruz-de-tenerife" && <GastronomiaSantaCruz ciudad />}
        {ciudadSlug === "la-baneza" && <GastronomiaLaBaneza ciudad />}
        {ciudadSlug === "talavera-de-la-reina" && <GastronomiaTalavera ciudad />}
        {ciudadSlug === "san-cristobal-de-la-laguna" && <GastronomiaLaLaguna ciudad />}
        {ciudadSlug === "viveiro" && <GastronomiaViveiro ciudad />}
        {ciudadSlug === "monforte-de-lemos" && <GastronomiaMonforteDeLemos ciudad />}
        {ciudadSlug === "tui" && <GastronomiaTui ciudad />}
        {ciudadSlug === "ribadavia" && <GastronomiaRibadavia ciudad />}
        {ciudadSlug === "betanzos" && <GastronomiaBetanzos ciudad />}
        {ciudadSlug === "montilla" && <GastronomiaMontilla ciudad />}
        {ciudadSlug === "estepa" && <GastronomiaEstepa ciudad />}
        {ciudadSlug === "antequera" && <GastronomiaAntequera ciudad />}
        {ciudadSlug === "lucena" && <GastronomiaLucena ciudad />}
        {ciudadSlug === "priego-de-cordoba" && <GastronomiaPriegoDeCordoba ciudad />}
        {ciudadSlug === "alcala-la-real" && <GastronomiaAlcalaLaReal ciudad />}
        {ciudadSlug === "medinaceli" && <GastronomiaMedinaceli ciudad />}
        {ciudadSlug === "osuna" && <GastronomiaOsuna ciudad />}
        {ciudadSlug === "ciudad-rodrigo" && <GastronomiaCiudadRodrigo ciudad />}
        {ciudadSlug === "ecija" && <GastronomiaEcija ciudad />}
        {ciudadSlug === "carmona" && <GastronomiaCarmona ciudad />}
        {ciudadSlug === "manresa" && <GastronomiaManresa ciudad />}
        {ciudadSlug === "caceres" && <GastronomiaCaceres ciudad />}
        {ciudadSlug === "daroca" && <GastronomiaDaroca ciudad />}
        {ciudadSlug === "almazan" && <GastronomiaAlmazan ciudad />}
        {ciudadSlug === "estella-lizarra" && <GastronomiaEstella ciudad />}
        {ciudadSlug === "calatayud" && <GastronomiaCalatayud ciudad />}
        {ciudadSlug === "tarazona" && <GastronomiaTarazona ciudad />}
        {ciudadSlug === "tudela" && <GastronomiaTudela ciudad />}
        {ciudadSlug === "siguenza" && <GastronomiaSiguenza ciudad />}
        {ciudadSlug === "miranda-de-ebro" && <GastronomiaMiranda ciudad />}

        {ciudadSlug === "lorca" && <GastronomiaLorca ciudad />}

        {ciudadSlug === "el-puerto-de-santa-maria" && <GastronomiaPuerto ciudad />}
        {experienciaGastronomica && <section id="gastronomia" aria-labelledby="gastronomia-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">Gastronomía · {experienciaGastronomica.tipo}</p>
          <h2 id="gastronomia-titulo" className="mt-3 text-3xl font-bold text-slate-900">Saborea {ciudadFormateada}</h2>
          <p className="mt-4 text-lg font-semibold text-slate-800">{experienciaGastronomica.titulo}</p>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">Completa tu visita con una experiencia gastronómica. En nuestra guía encontrarás qué propone esta actividad, consejos para organizarla y las condiciones que conviene revisar antes de reservar.</p>
          <Link href={`${RUTA_GUIA}#${experienciaGastronomica.id}`} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-orange-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700">Ver experiencia gastronómica →</Link>
          <p className="mt-3 text-xs leading-5 text-slate-500">La guía incluye enlaces de afiliación. Las reservas se realizan en la plataforma del proveedor.</p>
        </section>}

        <section id="guia-local" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-100 bg-white p-8 shadow-sm">
          <p className="text-orange-600 font-bold uppercase tracking-[0.18em] text-xs">
            Guía local
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Qué hacer en{" "}
            {ciudadFormateada}
          </h2>

          {lugares.length > 0 && (
            <Link href={`/?${new URLSearchParams({ ciudad: ciudadFormateada })}#mapa`} className="mt-4 inline-flex font-semibold text-orange-700 underline underline-offset-4">
              Ver lugares de {ciudadFormateada} en el mapa general →
            </Link>
          )}

          {RutaAPie && <div id="ruta-a-pie" className="scroll-mt-28"><RutaAPie /></div>}

          {tieneGuiaCiudad(ciudadSlug) ? <GuiaCiudades ciudad={ciudadSlug} /> : ciudadSlug === "valencia" ? <GuiaValencia /> : ciudadSlug === "bilbao" || ciudadSlug === "malaga" ? <GuiaBilbaoMalaga ciudad={ciudadSlug} /> : ciudadSlug === "pamplona" || ciudadSlug === "zaragoza" ? <GuiaPamplonaZaragoza ciudad={ciudadSlug} /> : ciudadSlug === "sevilla" || ciudadSlug === "murcia" ? <GuiaSevillaMurcia ciudad={ciudadSlug} /> : ciudadSlug === "a-coruna" || ciudadSlug === "granada" ? <GuiaCorunaGranada ciudad={ciudadSlug} /> : ciudadSlug === "vigo" || ciudadSlug === "santander" ? <GuiaVigoSantander ciudad={ciudadSlug} /> : ciudadSlug === "pontevedra" ? <GuiaPontevedra /> : <>
          <p className="mt-5 text-base leading-8 text-slate-600">
            {ciudadFormateada} ofrece una
            gran variedad de planes para
            todos los gustos: conciertos,
            salas de música en directo,
            monumentos, lugares especiales
            y propuestas culturales para
            descubrir la ciudad de una
            forma diferente. En Lugares
            Llenos reunimos eventos
            próximos, espacios
            colaboradores y lugares
            recomendados para que puedas
            encontrar planes reales en un
            solo sitio.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-600">
            Esta página se actualiza con
            nuevos eventos y lugares
            publicados en la comunidad,
            para que puedas consultar qué
            hacer en {ciudadFormateada}{" "}
            hoy, mañana, este fin de semana
            o en tus próximas visitas.
          </p>
          </>}
        </section>

        {eventos.length === 0 && seccionEventos}

        <section className="mt-10 rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-orange-600 font-bold uppercase tracking-[0.18em] text-xs">
                Comunidad real
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                ¿Organizas planes en{" "}
                {ciudadFormateada}?
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Publica gratis eventos,
                lugares o planes locales
                para que más personas los
                descubran.
              </p>
            </div>

            <Link
              href="/participa"
              className="inline-flex rounded-full bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
            >
              Publicar gratis →
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
