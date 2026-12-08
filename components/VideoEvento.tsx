"use client";

import { useState } from "react";
import { videoEvento } from "@/lib/evento-video";

export default function VideoEvento({ url, titulo }: { url: string; titulo: string }) {
  const [activado, setActivado] = useState(false);
  const video = videoEvento(url);
  if (!video) return <p className="px-5 pb-5 text-sm text-white">El enlace del vídeo no es válido.</p>;
  if (video.tipo === "archivo") return (
    <video controls playsInline preload="metadata" className="max-h-[720px] w-full bg-black object-contain">
      <source src={video.src} />
      Tu navegador no puede reproducir este vídeo.
    </video>
  );
  return (
    <>
      {activado ? (
        <iframe
          src={video.src}
          title={titulo}
          className="aspect-video max-h-[720px] w-full border-0 bg-black"
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="px-5 pb-4 text-sm text-[#cbd5e1]">
          <button type="button" onClick={() => setActivado(true)} className="rounded-xl bg-white px-4 py-2 font-bold text-[#0f172a]">
            Cargar vídeo de YouTube
          </button>
          <p className="mt-2">Al cargar el vídeo, te conectarás con YouTube.</p>
        </div>
      )}
      <p className="px-5 py-4 text-sm text-[#cbd5e1]">
        Si el vídeo no se reproduce, <a href={video.enlace} target="_blank" rel="noopener noreferrer" className="underline">ver en YouTube</a>.
      </p>
    </>
  );
}
