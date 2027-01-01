"use client";

import { useEffect, useId, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { autorComentario, type Comentario } from "@/lib/comentarios-hilos";

export default function ResponderComentario({ eventoId, comentario, onRespuesta }: {
  eventoId: string;
  comentario: Comentario;
  onRespuesta: (respuesta: Comentario) => void;
}) {
  const id = useId();
  const boton = useRef<HTMLButtonElement>(null);
  const pendiente = useRef(false);
  const [abierto, setAbierto] = useState(false);
  const [autor, setAutor] = useState("");
  const [texto, setTexto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);

  useEffect(() => {
    if (enviado && !enviando) boton.current?.focus();
  }, [enviado, enviando]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (pendiente.current) return;
    if (!texto.trim()) {
      setError("Escribe una respuesta antes de publicar.");
      return;
    }
    pendiente.current = true;
    setEnviando(true);
    setError("");
    try {
      const { data, error: fallo } = await supabase.from("comentarios_eventos").insert({
        evento_id: eventoId,
        parent_id: comentario.id,
        texto: texto.trim(),
        autor: autor.trim() || null,
      }).select("id,texto,autor,created_at,foto,video_url,parent_id,es_equipo").single();
      if (fallo || !data) {
        setError("No se pudo publicar la respuesta. Tu texto sigue aquí para volver a intentarlo.");
        return;
      }
      onRespuesta(data);
      setTexto("");
      setAutor("");
      setAbierto(false);
      setEnviado(true);
    } catch {
      setError("No se pudo conectar. Tu texto sigue aquí para volver a intentarlo.");
    } finally {
      pendiente.current = false;
      setEnviando(false);
    }
  }

  return (
    <div className="mt-1">
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls={abierto ? id : undefined}
        aria-label={`Responder a ${autorComentario(comentario)}`}
        disabled={enviando}
        onClick={() => { setAbierto(!abierto); setEnviado(false); setError(""); }}
        className="min-h-10 rounded-md py-2 pr-3 text-xs font-medium text-[#64748b] underline-offset-4 transition hover:text-[#334155] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#64748b] disabled:opacity-60"
      >
        Responder
      </button>
      {enviado && <p role="status" className="text-xs text-[#166534]">Respuesta publicada.</p>}
      {abierto && (
        <form id={id} onSubmit={enviar} aria-label={`Respuesta a ${autorComentario(comentario)}`} className="mt-1 space-y-3 rounded-xl border border-[#e2e8f0] bg-white p-3">
          <p className="text-xs text-[#64748b]">En respuesta a {autorComentario(comentario)}</p>
          <label className="block text-xs text-[#475569]">
            Nombre o alias (opcional)
            <input value={autor} onChange={e => setAutor(e.target.value)} disabled={enviando} maxLength={100} autoComplete="nickname" className="mt-1 w-full rounded-lg border border-[#e2e8f0] px-3 py-2 text-base outline-none focus:border-[#94a3b8]" />
          </label>
          <label className="block text-xs text-[#475569]">
            Tu respuesta
            <textarea autoFocus value={texto} onChange={e => setTexto(e.target.value)} disabled={enviando} rows={3} maxLength={5000} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className="mt-1 w-full resize-y rounded-lg border border-[#e2e8f0] px-3 py-2 text-base outline-none focus:border-[#94a3b8]" />
          </label>
          {error && <p id={`${id}-error`} role="alert" className="text-xs text-[#b91c1c]">{error}</p>}
          <div className="flex flex-wrap gap-2">
            <button type="submit" disabled={enviando} className="min-h-10 rounded-lg bg-[#334155] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1e293b] disabled:opacity-60">{enviando ? "Publicando…" : "Publicar respuesta"}</button>
            <button type="button" disabled={enviando} onClick={() => { setAbierto(false); boton.current?.focus(); }} className="min-h-10 rounded-lg px-3 py-2 text-xs text-[#64748b] hover:bg-[#f8fafc] disabled:opacity-60">Cancelar</button>
          </div>
        </form>
      )}
    </div>
  );
}
