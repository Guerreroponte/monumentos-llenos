"use client";

import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { diaMadrid, fechaAgenda } from "@/lib/agenda-ui";
import { grupoPlanGuardado } from "@/lib/planes-guardados";
import { usePlanesGuardados } from "@/lib/use-planes-guardados";
import { supabase } from "@/lib/supabase";

type EventoGuardado = {
  id: string; slug: string | null; nombre: string | null; ciudad: string | null;
  imagen: string | null; fecha_inicio: string | null; fecha_fin: string | null; hora_inicio: string | null;
};
type Resultado = { clave: string; eventos: EventoGuardado[]; error: boolean };

export default function MisPlanesClient() {
  const { planes, listo, disponible, cambiar } = usePlanesGuardados();
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [intento, setIntento] = useState(0);
  const [mensaje, setMensaje] = useState("");
  const ids = planes.map(plan => plan.id).sort().join(",");
  const clave = `${ids}:${intento}`;

  useEffect(() => {
    if (!ids) return;
    let activo = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);
    supabase.from("eventos")
      .select("id,slug,nombre,ciudad,imagen,fecha_inicio,fecha_fin,hora_inicio")
      .in("id", ids.split(",")).or("reportado.is.null,reportado.eq.false")
      .abortSignal(controller.signal)
      .then(({ data, error }) => {
        clearTimeout(timeout);
        if (activo) setResultado({ clave, eventos: error ? [] : (data || []), error: !!error });
      }, () => {
        clearTimeout(timeout);
        if (activo) setResultado({ clave, eventos: [], error: true });
      });
    return () => { activo = false; clearTimeout(timeout); controller.abort(); };
  }, [ids, clave]);

  function quitar(id: string) {
    setMensaje(cambiar(id, false) === "ok" ? "Plan quitado de tus guardados." : "No se ha podido quitar el plan. Inténtalo de nuevo.");
  }

  const cargando = !listo || (!!ids && resultado?.clave !== clave);
  const error = !cargando && !!ids && resultado?.error;
  const eventos = resultado?.clave === clave && !resultado.error ? resultado.eventos : [];
  const hoy = diaMadrid();
  const grupos = [
    { id: "proximos", titulo: "Próximos y en curso" },
    { id: "sin-fecha", titulo: "Fecha por confirmar" },
    { id: "finalizados", titulo: "Finalizados" },
  ] as const;
  const noDisponibles = !cargando && !error ? planes.filter(plan => !eventos.some(evento => evento.id === plan.id && evento.slug)) : [];

  return (
    <main className="min-h-screen bg-[#fffaf3] px-4 py-8 text-slate-800 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">Tus guardados</p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Mis planes</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">Recupera los eventos, conciertos y experiencias que te interesan.</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">Se guardan solo en este navegador, sin registro. Si borras sus datos o utilizas navegación privada, puedes perderlos. No se sincronizan entre dispositivos.</p>
        <Link href="/eventos" className="mt-5 inline-flex min-h-11 items-center rounded-full border border-orange-200 bg-white px-4 py-2 font-semibold text-orange-800 hover:bg-orange-50">Explorar eventos →</Link>
        <p role="status" className="mt-3 text-sm text-slate-600">{mensaje}</p>

        {!disponible ? <div className="mt-5 rounded-3xl border border-orange-200 bg-white p-6"><h2 className="text-xl font-bold">No podemos acceder a tus guardados</h2><p className="mt-2 leading-7 text-slate-600">Comprueba que tu navegador permite almacenar datos para esta web. Mientras tanto, puedes seguir explorando eventos.</p></div>
          : cargando ? <p className="mt-8" role="status">Cargando tus planes…</p>
          : !planes.length ? <div className="mt-5 rounded-3xl border border-orange-100 bg-white p-6 sm:p-8"><Heart className="text-orange-700" aria-hidden="true" size={28} /><h2 className="mt-4 text-xl font-bold">Todavía no has guardado ningún plan</h2><p className="mt-2 leading-7 text-slate-600">Entra en la ficha de un evento y pulsa «Guardar plan». Lo encontrarás aquí cuando quieras volver a consultarlo.</p></div>
          : error ? <div className="mt-5 rounded-3xl border border-orange-200 bg-white p-6"><h2 className="text-xl font-bold">No hemos podido cargar las fichas</h2><p className="mt-2 leading-7 text-slate-600">Tus guardados siguen en este navegador. Comprueba tu conexión e inténtalo de nuevo.</p><button type="button" onClick={() => setIntento(n => n + 1)} className="mt-4 min-h-11 rounded-full bg-orange-600 px-5 py-2 font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600">Intentar de nuevo</button></div>
          : <>
            {grupos.map(grupo => {
              const lista = eventos.filter(evento => evento.slug && grupoPlanGuardado(evento.fecha_inicio, evento.fecha_fin, hoy) === grupo.id)
                .sort((a, b) => (a.fecha_inicio || "9999").localeCompare(b.fecha_inicio || "9999") || (a.hora_inicio || "99").localeCompare(b.hora_inicio || "99") || (a.nombre || "").localeCompare(b.nombre || ""));
              if (!lista.length) return null;
              return <section key={grupo.id} className="mt-8" aria-labelledby={`guardados-${grupo.id}`}>
                <h2 id={`guardados-${grupo.id}`} className="mb-4 text-xl font-bold">{grupo.titulo} <span className="text-base font-normal text-slate-500">({lista.length})</span></h2>
                <ul className="space-y-4">{lista.map(evento => <li key={evento.id} className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm">
                  <Link href={`/eventos/${encodeURIComponent(evento.slug!)}?volver=%2Fmis-planes`} className="flex gap-4 p-4 transition hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-600 sm:p-5">
                    {evento.imagen && <img src={evento.imagen} alt="" className="h-28 w-20 shrink-0 rounded-xl bg-slate-50 object-contain sm:w-24" loading="lazy" />}
                    <div className="min-w-0"><h3 className="break-words text-base font-bold leading-6 sm:text-lg">{evento.nombre || "Evento"}</h3><p className="mt-2 text-sm text-slate-600">{evento.ciudad || "Ciudad por confirmar"}</p><p className="mt-1 text-sm leading-6 text-slate-600">{fechaAgenda(evento.fecha_inicio, evento.fecha_fin, hoy)}{evento.hora_inicio && (!evento.fecha_fin || evento.fecha_fin === evento.fecha_inicio) ? ` · ${evento.hora_inicio.slice(0, 5)}` : ""}</p><span className="mt-2 inline-block text-sm font-bold text-orange-800">Ver ficha →</span></div>
                  </Link>
                  <div className="border-t border-orange-50 px-4 py-1"><button type="button" onClick={() => quitar(evento.id)} aria-label={`Quitar de mis planes: ${evento.nombre || "Evento"}`} className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-semibold text-slate-600 hover:text-orange-800 focus-visible:outline-2 focus-visible:outline-orange-600"><Trash2 size={16} aria-hidden="true" />Quitar</button></div>
                </li>)}</ul>
              </section>;
            })}
            {!!noDisponibles.length && <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-bold">Planes no disponibles</h2><p className="mt-2 text-sm leading-6 text-slate-600">Estas fichas ya no están disponibles. Puedes quitarlas de tus guardados.</p><ul>{noDisponibles.map((plan, i) => <li key={plan.id} className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2"><span className="text-sm">Plan no disponible {i + 1}</span><button type="button" onClick={() => quitar(plan.id)} aria-label={`Quitar plan no disponible ${i + 1}`} className="min-h-11 rounded-full px-4 text-sm font-semibold text-orange-800 focus-visible:outline-2 focus-visible:outline-orange-600">Quitar</button></li>)}</ul></section>}
          </>}
      </div>
    </main>
  );
}
