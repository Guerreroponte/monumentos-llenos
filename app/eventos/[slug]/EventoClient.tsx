"use client";

import { etiquetaRegresoContexto } from "@/lib/ficha-navigation";
import { formatearPrecio } from "@/lib/precio";
import { useEffect, useMemo, useRef, useState } from "react";
import { diaMadrid, eventoVigente, etiquetaEnlace, faseComentariosEvento } from "@/lib/agenda-ui";
import Link from "next/link";
import { claveCiudad, nombreCiudad } from "@/lib/ciudad-identidad";
import VideoEvento from "@/components/VideoEvento";
import OpcionesTransporte from "@/components/OpcionesTransporte";
import GuardarPlan from "@/components/GuardarPlan";
import BarraAccionesEvento from "@/components/BarraAccionesEvento";
import { enlaceComoLlegarEvento } from "@/lib/eventos-directions";
import { supabase } from "@/lib/supabase";

export type Comentario = {
  id: string;
  texto: string;
  autor?: string | null;
  created_at: string;
  foto?: string | null;
  video_url?: string | null;
};

export type ColaboradorEvento = {
  id: string;
  slug?: string | null;
  nombre: string;
  categoria_colaborador?: string | null;
  logo?: string | null;
  logo_url?: string | null;
};

export type Evento = {
  id: string;
  slug?: string | null;
  nombre?: string | null;
  ciudad?: string | null;
  ubicacion_detalle?: string | null;
  latitud?: number | null;
  longitud?: number | null;
  fecha_inicio?: string | null;
  fecha_fin?: string | null;
  hora_inicio?: string | null;
  hora_fin?: string | null;
  descripcion?: string | null;
  imagen?: string | null;
  enlace?: string | null;
  fever_url_afiliado?: string | null;
  tipo?: string | null;
  subtipo?: string | null;
  categoria_evento?: string | null;
  precio?: string | null;
  ambiente?: string | null;
  dificil_bebida?: boolean | null;
  parking?: boolean | null;
  recomendable?: boolean | null;
  colaborador_id?: string | null;
  creado_por?: string | null;
  video_url?: string | null;
};

const STORAGE_BUCKET = "imagenes";

const COMENTARIOS_RAPIDOS_EVENTO = [
  "🔥 Llenísimo, mejor ir pronto",
  "👌 Buen ambiente sin agobios",
  "😌 Tranquilo, perfecto para hoy",
  "😐 Normal, ni fu ni fa",
  "❌ No merece mucho la pena",
  "🎶 Buen rollo y ambiente",
];

const COMENTARIOS_DESPUES = [
  "🔥 Estuvo llenísimo",
  "👌 Hubo buen ambiente sin agobios",
  "😌 Estuvo tranquilo",
  "😐 Normal, ni fu ni fa",
  "❌ No mereció mucho la pena",
  "🎶 Hubo buen rollo y ambiente",
];

const TEXTOS_COMENTARIOS = {
  antes: {
    titulo: "¿Tienes alguna pregunta sobre este plan?",
    ayuda: "El evento todavía no ha empezado. Comparte dudas o información útil para preparar la visita.",
    ejemplo: "Ej: ¿A qué hora abren las puertas?",
    boton: "Publicar comentario",
  },
  hoy: {
    titulo: "¿Cómo está este plan?",
    ayuda: "Si ya estás allí, cuenta cómo está el ambiente. Si todavía no has ido, puedes dejar una pregunta.",
    ejemplo: "Ej: Estoy aquí y hay buen ambiente sin agobios",
    boton: "Contar cómo está",
  },
  despues: {
    titulo: "¿Qué tal estuvo?",
    ayuda: "Comparte tu experiencia si asististe: el ambiente, la organización o lo que más te gustó.",
    ejemplo: "Ej: Fui y hubo buen ambiente, aunque la entrada fue lenta",
    boton: "Contar mi experiencia",
  },
  "sin-confirmar": {
    titulo: "Comentarios y preguntas sobre este plan",
    ayuda: "Comparte dudas o información útil. Si asististe a una sesión, indica qué día fue.",
    ejemplo: "Escribe tu pregunta o indica la fecha de tu experiencia",
    boton: "Publicar comentario",
  },
};

function formatearFecha(fecha?: string | null) {
  if (!fecha) return "Fecha por confirmar";

  const d = new Date(fecha);
  if (Number.isNaN(d.getTime())) return "Fecha por confirmar";

  return d.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatearHora(hora?: string | null) {
  if (!hora) return "";
  return String(hora).slice(0, 5);
}

function textoFechaEvento(evento: Evento) {
  const inicio = formatearFecha(evento.fecha_inicio);
  const fin = formatearFecha(evento.fecha_fin);

  if (
    evento.fecha_inicio &&
    evento.fecha_fin &&
    evento.fecha_inicio !== evento.fecha_fin
  ) {
    return `${inicio} - ${fin}`;
  }

  return inicio;
}

function limpiarNombreArchivo(nombre: string) {
  return nombre
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function resizeImageToBlob(file: File): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);

      const maxSize = 1200;
      let { width, height } = img;

      if (width > height && width > maxSize) {
        height = Math.round((height * maxSize) / width);
        width = maxSize;
      } else if (height > maxSize) {
        width = Math.round((width * maxSize) / height);
        height = maxSize;
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("No se pudo procesar la imagen."));
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error("No se pudo comprimir la imagen."));
            return;
          }

          resolve(blob);
        },
        "image/jpeg",
        0.8
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("No se pudo leer la imagen."));
    };

    img.src = url;
  });
}

export default function EventoPage({ initialData, regreso = "/eventos" }: { initialData: { evento: Evento; comentarios: Comentario[]; colaborador: ColaboradorEvento | null }; regreso?: string }) {
  const accionesRef = useRef<HTMLDivElement | null>(null);
  const botonPublicarRef = useRef<HTMLButtonElement | null>(null);
  const inputFotoRef = useRef<HTMLInputElement | null>(null);
  const inputVideoRef = useRef<HTMLInputElement | null>(null);

  const evento = initialData.evento;
  const urlAccion = evento.fever_url_afiliado?.trim() || evento.enlace?.trim() || "";
  const etiquetaAccion = evento.fever_url_afiliado?.trim() ? "Ver entradas" : etiquetaEnlace(urlAccion);
  const tipo = evento.tipo?.trim();
  const subtipo = evento.subtipo?.trim();
  const mostrarTipo = tipo && tipo.toLocaleLowerCase("es") !== subtipo?.toLocaleLowerCase("es");
  const ciudad = nombreCiudad(evento.ciudad);
  const ciudadSlug = claveCiudad(ciudad);
  const comoLlegar = enlaceComoLlegarEvento(evento);
  const ubicacionTransporte = evento.ubicacion_detalle?.trim() || "";
  const destinoTransporte = ubicacionTransporte
    ? [ubicacionTransporte, evento.ciudad && !ubicacionTransporte.toLocaleLowerCase().includes(evento.ciudad.toLocaleLowerCase()) ? evento.ciudad : null].filter(Boolean).join(", ")
    : "";
  const colaborador = initialData.colaborador;
  const [hoy, setHoy] = useState<string | null>(null);
  const mostrarAccion = Boolean(hoy && eventoVigente(evento.fecha_inicio, evento.fecha_fin, hoy) && urlAccion);
  const fase = faseComentariosEvento(evento, hoy);
  const textos = TEXTOS_COMENTARIOS[fase];
  const respuestasRapidas = fase === "hoy" ? COMENTARIOS_RAPIDOS_EVENTO : fase === "despues" ? COMENTARIOS_DESPUES : [];

  useEffect(() => {
    const actualizarDia = () => setHoy(diaMadrid());
    actualizarDia();
    const intervalo = setInterval(actualizarDia, 30_000);
    window.addEventListener("focus", actualizarDia);
    return () => {
      clearInterval(intervalo);
      window.removeEventListener("focus", actualizarDia);
    };
  }, []);

  const [comentarios, setComentarios] = useState<Comentario[]>(initialData.comentarios);
  const [textoComentario, setTextoComentario] = useState("");
  const [comentarioRapidoActivo, setComentarioRapidoActivo] = useState("");
  const [autorComentario, setAutorComentario] = useState("");
  const [fotoComentario, setFotoComentario] = useState<File | null>(null);
  const [previewFotoComentario, setPreviewFotoComentario] = useState("");
  const [videoComentario, setVideoComentario] = useState<File | null>(null);
  const [enviandoComentario, setEnviandoComentario] = useState(false);
  const [errorComentario, setErrorComentario] = useState("");
  const [comentarioEnviado, setComentarioEnviado] = useState(false);
  const [mensajeCompartir, setMensajeCompartir] = useState("");

  const comentariosOrdenados = useMemo(() => {
    return [...comentarios].sort((a, b) => {
      const aTieneMedia = !!a.foto || !!a.video_url;
      const bTieneMedia = !!b.foto || !!b.video_url;

      if (aTieneMedia && !bTieneMedia) return -1;
      if (!aTieneMedia && bTieneMedia) return 1;

      return (
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    });
  }, [comentarios]);

  useEffect(() => {
    if (!fotoComentario) {
      setPreviewFotoComentario("");
      return;
    }

    const url = URL.createObjectURL(fotoComentario);
    setPreviewFotoComentario(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [fotoComentario]);

  useEffect(() => {
    if (!mensajeCompartir) return;

    const timeout = setTimeout(() => {
      setMensajeCompartir("");
    }, 2500);

    return () => clearTimeout(timeout);
  }, [mensajeCompartir]);

  const compartirWhatsApp = () => {
    if (!evento) return;

    const url = window.location.origin + window.location.pathname;
    const texto = `Mira este plan: ${evento.nombre} (${evento.ciudad}) 👉 ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, "_blank");
  };

  const compartirGeneral = async () => {
    if (!evento) return;

    const url = window.location.origin + window.location.pathname;
    const titulo = evento.nombre || "Plan en Lugares Llenos";
    const texto = `Mira este plan en Lugares Llenos${
      evento.ciudad ? ` (${evento.ciudad})` : ""
    }`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: titulo,
          text: texto,
          url,
        });
        return;
      } catch (error: unknown) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }

    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard &&
        document.hasFocus()
      ) {
        await navigator.clipboard.writeText(url);
        setMensajeCompartir("Enlace copiado para compartir");
      } else {
        setMensajeCompartir("Copia el enlace desde la barra del navegador");
      }
    } catch (error) {
      console.error("No se pudo compartir:", error);
      setMensajeCompartir("Copia el enlace desde la barra del navegador");
    }
  };

  const subirFotoComentario = async () => {
    if (!fotoComentario || !evento?.id) return null;

    const nombreLimpio = limpiarNombreArchivo(fotoComentario.name || "foto");
    const ruta = `comentarios-eventos/${evento.id}/${Date.now()}-${nombreLimpio}.jpg`;

    const blob = await resizeImageToBlob(fotoComentario);

    const { error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(ruta, blob, {
        contentType: "image/jpeg",
        upsert: false,
      });

    if (error) {
      throw error;
    }

    const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(ruta);

    return data.publicUrl;
  };

  const subirVideoComentario = async () => {
    if (!videoComentario || !evento?.id) return null;

    const nombreLimpio = limpiarNombreArchivo(
      videoComentario.name || "video-comentario"
    );
    const ruta = `comentarios-eventos/${evento.id}/${Date.now()}-${nombreLimpio}`;

    const { error } = await supabase.storage
      .from("videos")
      .upload(ruta, videoComentario, {
        contentType: videoComentario.type || undefined,
        upsert: false,
      });

    if (error) {
      throw error;
    }

    const { data } = supabase.storage.from("videos").getPublicUrl(ruta);

    return data.publicUrl;
  };

  const limpiarFormularioComentario = () => {
    setTextoComentario("");
    setComentarioRapidoActivo("");
    setAutorComentario("");
    setFotoComentario(null);
    setPreviewFotoComentario("");
    setVideoComentario(null);

    if (inputFotoRef.current) {
      inputFotoRef.current.value = "";
    }

    if (inputVideoRef.current) {
      inputVideoRef.current.value = "";
    }
  };

  const usarComentarioRapido = (texto: string) => {
    if (!evento?.id || enviandoComentario || comentarioRapidoActivo === texto) return;
    const faseActual = faseComentariosEvento(evento, diaMadrid());
    const opciones = faseActual === "hoy" ? COMENTARIOS_RAPIDOS_EVENTO : faseActual === "despues" ? COMENTARIOS_DESPUES : [];
    if (!opciones.includes(texto)) {
      setHoy(diaMadrid());
      return;
    }
    // Las sugerencias solo preparan el borrador; publica el formulario.
    setTextoComentario((actual) => actual === comentarioRapidoActivo || !actual.trim()
      ? texto
      : `${actual.trimEnd()}\n${texto}`);
    setComentarioRapidoActivo(texto);
    setErrorComentario("");
    setComentarioEnviado(false);
  };

  const enviarComentario = async (e: React.FormEvent) => {
    e.preventDefault();

    const textoLimpio = textoComentario.trim();
    const autorLimpio = autorComentario.trim();

    setErrorComentario("");
    setComentarioEnviado(false);

    if (!textoLimpio) {
      setErrorComentario("Escribe una pregunta o un comentario antes de publicar.");
      return;
    }

    if (!evento?.id) {
      setErrorComentario("No se encontró el evento.");
      return;
    }

    setEnviandoComentario(true);

    try {
      let urlFoto: string | null = null;
      let urlVideo: string | null = null;

      if (fotoComentario) {
        urlFoto = await subirFotoComentario();
      }

      if (videoComentario) {
        urlVideo = await subirVideoComentario();
      }

      const { data, error } = await supabase
        .from("comentarios_eventos")
        .insert([
          {
            evento_id: evento.id,
            texto: textoLimpio,
            autor: autorLimpio || null,
            foto: urlFoto,
            video_url: urlVideo,
          },
        ])
        .select()
        .single();

      if (error) {
        setErrorComentario("No se pudo enviar el comentario.");
        return;
      }

      if (data) {
        setComentarios((prev) => [data, ...prev]);
        limpiarFormularioComentario();
        setComentarioEnviado(true);
      }
    } catch {
      setErrorComentario(
        "No se pudo subir la foto o el vídeo. Prueba con otro archivo."
      );
    } finally {
      setEnviandoComentario(false);
    }
  };

  function formatearFechaComentario(fecha: string) {
    const d = new Date(fecha);
    if (Number.isNaN(d.getTime())) return "";

    return d.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }


  return (
    <main className="min-h-screen bg-[#fffaf3] px-4 py-8 text-[#1f2937]">
      <div className="mx-auto max-w-3xl">
        <div className="mb-4">
          <Link
            href={regreso}
            className="inline-flex rounded-full border border-[#e2e8f0] bg-white px-4 py-2 text-sm font-semibold text-[#475569] transition hover:bg-[#f8fafc]"
          >
            ← {etiquetaRegresoContexto(regreso) || (regreso.startsWith("/eventos") ? "Volver a eventos" : "Volver a Lugares Llenos")}
          </Link>
        </div>

        <div className="flex flex-col overflow-hidden rounded-3xl border border-[#e5e7eb] bg-white shadow-sm">
          <a href={/^https?:\/\//i.test(evento.imagen || "") ? evento.imagen! : undefined} className="order-2 block md:order-none" target="_blank" rel="noopener noreferrer" aria-label="Abrir imagen del evento a tamaño completo (se abre en otra pestaña)">
          <img
            src={
              evento.imagen ||
              "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80"
            }
            alt={evento.nombre || "Evento"}
            className="max-h-[70vh] w-full bg-slate-50 object-contain"
          />

            {/^https?:\/\//i.test(evento.imagen || "") && <span className="block bg-slate-50 py-2 text-center text-sm font-semibold text-orange-700 underline">Ampliar imagen ↗</span>}
          </a>

          <div className="contents md:block md:p-8">
          <div className="order-1 p-5 md:p-0">
            <div className="mb-3 flex flex-wrap gap-2">
              {subtipo && (
                <span className="rounded-full bg-[#fff7ed] px-3 py-1 text-xs font-bold text-[#ea580c]">
                  {subtipo}
                </span>
              )}

              {mostrarTipo && (
                <span className="rounded-full bg-[#f8fafc] px-3 py-1 text-xs font-bold text-[#475569]">
                  {tipo}
                </span>
              )}

              {evento.ciudad && (
                <span className="rounded-full bg-[#f8fafc] px-3 py-1 text-xs font-bold text-[#475569]">
                  {evento.ciudad}
                </span>
              )}

              {evento.categoria_evento && (
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    evento.categoria_evento === "local"
                      ? "bg-[#ecfeff] text-[#155e75]"
                      : "bg-[#fef3c7] text-[#92400e]"
                  }`}
                >
                  {evento.categoria_evento === "local"
                    ? "Plan local"
                    : "Evento grande"}
                </span>
              )}
            </div>

            <h1 className="text-3xl font-extrabold leading-tight text-[#334155]">
              {evento.nombre || "Evento"}
            </h1>

            <div className="mt-3 space-y-2 text-sm text-[#64748b]">
              <p>
                📍 {evento.ciudad || "Ciudad por confirmar"}
                {evento.ubicacion_detalle
                  ? ` · ${evento.ubicacion_detalle}`
                  : ""}
              </p>

              <p>
                📅 {textoFechaEvento(evento)}
                {evento.hora_inicio
                  ? ` · 🕒 ${formatearHora(evento.hora_inicio)}`
                  : ""}
                {evento.hora_fin
                  ? ` - ${formatearHora(evento.hora_fin)}`
                  : ""}
              </p>
              {evento.precio && <p className="font-semibold text-slate-800">💶 {formatearPrecio(evento.precio)}</p>}
              <div ref={accionesRef} className="flex flex-wrap gap-2">
              {mostrarAccion && (
                <a href={urlAccion}
                  target="_blank" rel="noopener noreferrer sponsored"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-orange-600 px-5 py-3 text-sm font-bold text-white hover:bg-orange-700 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600">
                  {etiquetaAccion} ↗
                </a>
              )}
              {comoLlegar && (
                <a href={comoLlegar} target="_blank" rel="noopener noreferrer"
                  aria-label="Cómo llegar en Google Maps (se abre en otra pestaña)"
                  className="inline-flex min-h-11 items-center rounded-full border border-orange-200 bg-orange-50 px-4 py-2 font-semibold text-orange-700 transition hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600">
                  Cómo llegar ↗
                </a>
              )}
              <GuardarPlan id={evento.id} />
              </div>
            </div>
          </div>
          <div className="order-3 p-5 md:p-0">
            {(colaborador || evento.creado_por?.trim()) && (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-[#fed7aa] bg-[#fff7ed] px-4 py-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-[#fed7aa]">
                  {colaborador && (colaborador.logo_url || colaborador.logo) ? (
                    <img
                      src={colaborador.logo_url || colaborador.logo || ""}
                      alt={`Logo de ${colaborador.nombre}`}
                      className="h-full w-full object-contain p-1.5"
                    />
                  ) : (
                    <span className="text-xl">📢</span>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#ea580c]">
                    Publicado por
                  </p>
                  <p className="font-extrabold text-[#334155]">
                    {colaborador?.nombre || evento.creado_por?.trim()}
                  </p>
                </div>

                {colaborador && (
                  <Link
                    href={colaborador.slug ? `/colaboradores/${encodeURIComponent(colaborador.slug)}` : `/eventos?colaborador=${encodeURIComponent(colaborador.id)}`}
                    className="ml-auto inline-flex rounded-full border border-[#fed7aa] bg-white px-4 py-2 text-xs font-bold text-[#ea580c] transition hover:bg-[#ffedd5]"
                  >
                    Ver colaborador →
                  </Link>
                )}
              </div>
            )}

            <OpcionesTransporte comoLlegar={comoLlegar} nombreDestino={destinoTransporte} />

            {ciudadSlug && (
              <nav aria-label={`Descubrir ${ciudad}`} className="mt-5 flex flex-wrap">
                <Link href={`/que-hacer/${ciudadSlug}`} prefetch={false}
                  className="inline-flex min-h-11 items-center rounded-full border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-800 transition hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600">
                  Más planes y lugares en {ciudad} →
                </Link>
              </nav>
            )}

            <p className="mt-5 whitespace-pre-line break-words text-base leading-7 text-[#475569]">
              {evento.descripcion || "Sin descripción disponible."}
            </p>

            {evento.video_url?.trim() && (
              <section className="mt-7 overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#0f172a] shadow-sm">
                <div className="px-5 pb-4 pt-5 md:px-6">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#fb923c]">
                    🎥 Vídeo del evento
                  </p>
                  <h2 className="mt-2 text-xl font-extrabold text-white">
                    {evento.slug === "brisa-festival-malaga-2026"
                      ? "Corazón Inverso en Brisa Festival"
                      : evento.nombre || "Vídeo del evento"}
                  </h2>
                  {evento.creado_por?.trim() && (
                    <p className="mt-2 text-sm text-[#cbd5e1]">
                      Vídeo compartido por {evento.creado_por.trim()}
                    </p>
                  )}
                </div>

                <VideoEvento
                  key={evento.video_url.trim()}
                  url={evento.video_url.trim()}
                  titulo={evento.nombre || "Vídeo del evento"}
                />
              </section>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {evento.ambiente && (
                <span className="rounded-full bg-[#f8fafc] px-3 py-1 text-xs font-semibold text-[#475569]">
                  {evento.ambiente}
                </span>
              )}

              {evento.dificil_bebida && (
                <span className="rounded-full bg-[#fee2e2] px-3 py-1 text-xs font-semibold text-[#991b1b]">
                  Difícil pedir bebida
                </span>
              )}

              {evento.parking && (
                <span className="rounded-full bg-[#ecfccb] px-3 py-1 text-xs font-semibold text-[#3f6212]">
                  Parking fácil
                </span>
              )}

              {evento.recomendable && (
                <span className="rounded-full bg-[#fef3c7] px-3 py-1 text-xs font-semibold text-[#92400e]">
                  Recomendado
                </span>
              )}
            </div>

            {fase === "despues" && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="font-bold text-slate-800">Este evento ya ha finalizado.</p>
                <Link href="/eventos" className="mt-2 inline-block font-semibold text-orange-700 underline">Descubrir eventos en curso y próximos</Link>
              </div>
            )}

            {(() => {
              if (!hoy || !eventoVigente(evento.fecha_inicio, evento.fecha_fin, hoy)) return null;
              const urlEntradas = urlAccion;

              const urlNormalizada = urlEntradas.toLowerCase();

              const nombrePartner = urlNormalizada.includes("taquilla.com")
                ? "Taquilla.com"
                : urlNormalizada.includes("getyourguide")
                ? "GetYourGuide"
                : urlNormalizada.includes("booking.com")
                ? "Booking.com"
                : urlNormalizada.includes("fever") ||
                  urlNormalizada.includes("pxf.io")
                ? "Fever"
                : "Lugares Llenos";

              const esPartnerConocido =
                urlNormalizada.includes("taquilla.com") ||
                urlNormalizada.includes("getyourguide") ||
                urlNormalizada.includes("booking.com") ||
                urlNormalizada.includes("fever") ||
                urlNormalizada.includes("pxf.io");

              if (!urlEntradas || !esPartnerConocido) return null;

              return (
                <section className="mt-7 rounded-3xl border border-[#fed7aa] bg-[#fff7ed] p-6 shadow-sm">
                  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#ea580c]">
                        {etiquetaAccion === "Ver entradas" ? "🎟️ Entradas recomendadas" : "🔗 Disponibilidad y reservas"}
                      </p>

                      <h2 className="mt-3 text-2xl font-extrabold text-[#0f172a]">
                        {etiquetaAccion === "Ver entradas" ? "Entradas para este evento" : "Consulta disponibilidad"}
                      </h2>

                      <p className="mt-3 max-w-xl text-sm leading-6 text-[#475569]">
                        Consulta disponibilidad, precios y condiciones en la web del proveedor.
                      </p>

                      <p className="mt-2 text-xs font-semibold text-[#94a3b8]">
                        Partner oficial: {nombrePartner}
                      </p>
                    </div>

                    <a
                      href={urlEntradas}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#f97316] px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#ea580c] hover:shadow-lg"
                    >
                      {etiquetaAccion} →
                    </a>
                  </div>
                </section>
              );
            })()}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={compartirWhatsApp}
                className="inline-flex rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
              >
                Compartir por WhatsApp
              </button>

              <button
                onClick={compartirGeneral}
                className="inline-flex rounded-full bg-[#0f172a] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
              >
                Compartir
              </button>

              {!evento.fever_url_afiliado &&
                evento.enlace &&
                !evento.enlace.toLowerCase().includes("taquilla.com") &&
                !evento.enlace.toLowerCase().includes("getyourguide") &&
                !evento.enlace.toLowerCase().includes("booking.com") &&
                !evento.enlace.toLowerCase().includes("fever") &&
                !evento.enlace.toLowerCase().includes("pxf.io") && (
                  <a
                    href={evento.enlace}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-full border border-[#fed7aa] px-5 py-3 text-sm font-semibold text-[#ea580c] transition hover:bg-[#fff7ed]"
                  >
                    {fase === "despues" ? "Consultar fuente original" : etiquetaEnlace(evento.enlace)}
                  </a>
                )}
            </div>

            {mensajeCompartir && (
              <div className="mt-3 rounded-2xl border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 text-sm font-semibold text-[#166534]">
                {mensajeCompartir}
              </div>
            )}
          </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-[#fde7d7] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#334155]">
            {textos.titulo}
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#64748b]">
            {textos.ayuda}
          </p>

          <form onSubmit={enviarComentario} className="mt-5 space-y-4">
            {respuestasRapidas.length > 0 && <div>
              <p className="text-sm font-bold text-[#334155]">
                Respuesta rápida
              </p>
              <p className="mt-1 text-sm text-[#64748b]">
                Elige una frase, revísala y pulsa el botón de publicar cuando esté lista.
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {respuestasRapidas.map((texto) => (
                  <button
                    key={texto}
                    type="button"
                    disabled={enviandoComentario}
                    aria-pressed={comentarioRapidoActivo === texto}
                    onClick={() => usarComentarioRapido(texto)}
                    className={`rounded-full border px-3 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-70 ${
                      comentarioRapidoActivo === texto
                        ? "border-[#f97316] bg-[#f97316] text-white shadow-sm"
                        : "border-[#fed7aa] bg-[#fff7ed] text-[#9a3412] hover:bg-[#ffedd5]"
                    }`}
                  >
                    {texto}
                  </button>
                ))}
              </div>
            </div>}

            <input
              type="text"
              value={autorComentario}
              onChange={(e) => setAutorComentario(e.target.value)}
              placeholder="Tu nombre (opcional)"
              className="w-full rounded-2xl border border-[#e2e8f0] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#fb923c]"
            />

            <textarea
              value={textoComentario}
              onChange={(e) => {
                setTextoComentario(e.target.value);
                setComentarioRapidoActivo("");
              }}
              placeholder={textos.ejemplo}
              rows={4}
              className="w-full rounded-2xl border border-[#e2e8f0] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#fb923c]"
            />

            <div className="rounded-2xl border border-dashed border-[#fed7aa] bg-[#fff7ed] p-4">
              <p className="text-sm font-bold text-[#334155]">
                📸 Añadir foto (opcional)
              </p>
              <p className="mt-1 text-sm leading-6 text-[#64748b]">
                Añade una foto relacionada con tu comentario. Si es de una visita, indica cuándo fue.
              </p>

              <input
                ref={inputFotoRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  setFotoComentario(file);
                }}
                className="mt-3 w-full text-sm text-[#475569] file:mr-3 file:rounded-full file:border-0 file:bg-[#f97316] file:px-4 file:py-2 file:text-sm file:font-bold file:text-white"
              />

              {previewFotoComentario && (
                <div className="mt-4">
                  <img
                    src={previewFotoComentario}
                    alt="Vista previa de la foto"
                    className="max-h-80 w-full rounded-2xl object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setFotoComentario(null);
                      setPreviewFotoComentario("");
                      if (inputFotoRef.current) {
                        inputFotoRef.current.value = "";
                      }
                    }}
                    className="mt-3 rounded-full border border-[#fecaca] bg-white px-4 py-2 text-xs font-bold text-[#b91c1c] transition hover:bg-[#fef2f2]"
                  >
                    Quitar foto
                  </button>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-dashed border-[#fed7aa] bg-[#fff7ed] p-4">
              <p className="text-sm font-bold text-[#334155]">
                🎥 Añadir vídeo (opcional)
              </p>
              <p className="mt-1 text-sm leading-6 text-[#64748b]">
                Añade un vídeo relacionado con tu comentario. Si es de una visita, indica cuándo fue. Máximo 50 MB.
              </p>

              <input
                ref={inputVideoRef}
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;

                  if (file && file.size > 50 * 1024 * 1024) {
                    setErrorComentario("El vídeo no puede superar los 50 MB.");
                    e.currentTarget.value = "";
                    setVideoComentario(null);
                    return;
                  }

                  setErrorComentario("");
                  setVideoComentario(file);
                }}
                className="mt-3 w-full text-sm text-[#475569] file:mr-3 file:rounded-full file:border-0 file:bg-[#0f172a] file:px-4 file:py-2 file:text-sm file:font-bold file:text-white"
              />

              {videoComentario && (
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <p className="text-xs font-semibold text-[#166534]">
                    Vídeo seleccionado: {videoComentario.name}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setVideoComentario(null);
                      if (inputVideoRef.current) {
                        inputVideoRef.current.value = "";
                      }
                    }}
                    className="rounded-full border border-[#fecaca] bg-white px-4 py-2 text-xs font-bold text-[#b91c1c] transition hover:bg-[#fef2f2]"
                  >
                    Quitar vídeo
                  </button>
                </div>
              )}
            </div>

            {errorComentario && (
              <p className="text-sm font-medium text-[#b91c1c]">
                {errorComentario}
              </p>
            )}

            {comentarioEnviado && (
              <div className="rounded-2xl border border-[#bbf7d0] bg-[#f0fdf4] p-4">
                <p className="text-sm font-semibold text-[#166534]">
                  Comentario enviado. Gracias por ayudar a decidir 🙌
                </p>
                <p className="mt-1 text-sm text-[#64748b]">
                  Tu aportación ya aparece en los comentarios del plan.
                </p>
              </div>
            )}

            <button
              ref={botonPublicarRef}
              type="submit"
              disabled={enviandoComentario}
              className="inline-flex rounded-full bg-[#f97316] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#ea580c] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {enviandoComentario ? "Enviando..." : textos.boton}
            </button>
          </form>
        </div>

        <div className="mt-6 rounded-3xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#ea580c]">
                🔴 Comentarios recientes del plan
              </p>
              <h2 className="text-xl font-bold text-[#334155]">
                Comentarios del plan
              </h2>
            </div>

            <span className="rounded-full bg-[#fff7ed] px-3 py-1 text-xs font-semibold text-[#ea580c]">
              {comentarios.length} comentario(s)
            </span>
          </div>

          {comentarios.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#fed7aa] bg-[#fff7ed] p-4">
              <p className="text-sm font-semibold text-[#334155]">
                Todavía no hay comentarios.
              </p>
              <p className="mt-1 text-sm leading-6 text-[#64748b]">
                {textos.ayuda}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {comentariosOrdenados.map((comentario, index) => (
                <article
                  key={comentario.id}
                  className={`rounded-2xl border p-4 ${
                    comentario.foto || comentario.video_url
                      ? "border-[#fed7aa] bg-[#fff7ed]"
                      : "border-[#f1f5f9] bg-[#fffaf7]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#334155]">
                      {comentario.autor?.trim() || "Anónimo"}

                      {comentario.foto && (
                        <span className="ml-2 rounded-full bg-[#dbeafe] px-2 py-1 text-xs font-bold text-[#1d4ed8]">
                          📸 Con foto
                        </span>
                      )}

                      {comentario.video_url && (
                        <span className="ml-2 rounded-full bg-[#ede9fe] px-2 py-1 text-xs font-bold text-[#6d28d9]">
                          🎥 Con vídeo
                        </span>
                      )}

                      {index === 0 && (
                        <span className="ml-2 rounded-full bg-[#fee2e2] px-2 py-1 text-xs font-bold text-[#b91c1c]">
                          🔥 Destacado
                        </span>
                      )}

                      {comentarios.length === 1 && (
                        <span className="ml-2 rounded-full bg-[#ecfccb] px-2 py-1 text-xs font-bold text-[#3f6212]">
                          🥇 Primero
                        </span>
                      )}
                    </p>

                    <p className="text-xs text-[#64748b]">
                      {formatearFechaComentario(comentario.created_at)}
                    </p>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    {comentario.texto}
                  </p>

                  {comentario.foto && (
                    <img
                      src={comentario.foto}
                      alt="Foto subida en el comentario"
                      className="mt-3 max-h-[520px] w-full rounded-2xl object-cover"
                    />
                  )}

                  {comentario.video_url?.trim() && (
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      className="mt-3 max-h-[640px] w-full rounded-2xl bg-black object-contain"
                    >
                      <source src={comentario.video_url.trim()} />
                      Tu navegador no puede reproducir este vídeo.
                    </video>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
        {mostrarAccion && (
          <BarraAccionesEvento id={evento.id} url={urlAccion} etiqueta={etiquetaAccion} accionesRef={accionesRef} />
        )}
      </div>
    </main>
  );
}
