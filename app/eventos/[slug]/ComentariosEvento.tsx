"use client";

import { useMemo } from "react";
import { agruparComentarios, autorComentario, type Comentario } from "@/lib/comentarios-hilos";
import ResponderComentario from "./ResponderComentario";

function fechaComentario(fecha: string) {
  const d = new Date(fecha);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
}

export default function ComentariosEvento({ eventoId, comentarios, ayuda, onRespuesta }: {
  eventoId: string;
  comentarios: Comentario[];
  ayuda: string;
  onRespuesta: (respuesta: Comentario) => void;
}) {
  const grupos = useMemo(() => agruparComentarios(comentarios), [comentarios]);
  const porId = useMemo(() => new Map(comentarios.map(comentario => [comentario.id, comentario])), [comentarios]);

  function contenido(comentario: Comentario, destacado = false, esRespuesta = false) {
    const padre = comentario.parent_id ? porId.get(comentario.parent_id) : null;
    return (
      <>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="min-w-0 break-words text-sm font-bold text-[#334155]">
            {autorComentario(comentario)}
            {comentario.es_equipo && <span className="ml-2 inline-block rounded-full bg-[#f1f5f9] px-2 py-0.5 text-[10px] font-medium text-[#475569]">Equipo oficial</span>}
            {comentario.foto && <span className="ml-2 rounded-full bg-[#dbeafe] px-2 py-1 text-xs font-bold text-[#1d4ed8]">📸 Con foto</span>}
            {comentario.video_url && <span className="ml-2 rounded-full bg-[#ede9fe] px-2 py-1 text-xs font-bold text-[#6d28d9]">🎥 Con vídeo</span>}
            {destacado && <span className="ml-2 rounded-full bg-[#fee2e2] px-2 py-1 text-xs font-bold text-[#b91c1c]">🔥 Destacado</span>}
            {comentarios.length === 1 && <span className="ml-2 rounded-full bg-[#ecfccb] px-2 py-1 text-xs font-bold text-[#3f6212]">🥇 Primero</span>}
          </p>
          <time dateTime={comentario.created_at} className="text-xs text-[#64748b]">{fechaComentario(comentario.created_at)}</time>
        </div>
        {esRespuesta && padre?.parent_id && <p className="mt-2 break-words text-xs text-[#64748b]">En respuesta a {autorComentario(padre)}</p>}
        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#475569]">{comentario.texto}</p>
        {comentario.foto && <img src={comentario.foto} alt="Foto subida en el comentario" className="mt-3 max-h-[520px] w-full rounded-2xl object-cover" />}
        {comentario.video_url?.trim() && (
          <video controls playsInline preload="metadata" className="mt-3 max-h-[640px] w-full rounded-2xl bg-black object-contain">
            <source src={comentario.video_url.trim()} />Tu navegador no puede reproducir este vídeo.
          </video>
        )}
        <ResponderComentario eventoId={eventoId} comentario={comentario} onRespuesta={onRespuesta} />
      </>
    );
  }

  return (
    <section aria-label="Comentarios del plan" className="mt-6 rounded-3xl border border-[#e5e7eb] bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#ea580c]">🔴 Comentarios recientes del plan</p>
          <h2 className="text-xl font-bold text-[#334155]">Comentarios del plan</h2>
        </div>
        <span className="rounded-full bg-[#fff7ed] px-3 py-1 text-xs font-semibold text-[#ea580c]">{comentarios.length} comentario(s)</span>
      </div>
      {comentarios.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#fed7aa] bg-[#fff7ed] p-4">
          <p className="text-sm font-semibold text-[#334155]">Todavía no hay comentarios.</p>
          <p className="mt-1 text-sm leading-6 text-[#64748b]">{ayuda}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {grupos.map(({ comentario, respuestas }, index) => (
            <div key={comentario.id} className="min-w-0">
              <article id={`comentario-${comentario.id}`} className={`rounded-2xl border p-4 ${comentario.foto || comentario.video_url ? "border-[#fed7aa] bg-[#fff7ed]" : "border-[#f1f5f9] bg-[#fffaf7]"}`}>
                {contenido(comentario, index === 0)}
              </article>
              {respuestas.length > 0 && (
                <div role="group" aria-label={`Respuestas a ${autorComentario(comentario)}`} className="ml-3 mt-2 space-y-3 border-l border-[#e2e8f0] pl-3 sm:ml-5 sm:pl-4">
                  {respuestas.map(respuesta => (
                    <article key={respuesta.id} id={`comentario-${respuesta.id}`} className="min-w-0 py-2">
                      {contenido(respuesta, false, true)}
                    </article>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
