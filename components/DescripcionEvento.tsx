import { bloquesDescripcionEvento } from "@/lib/descripcion-evento";

export default function DescripcionEvento({ texto }: { texto: string }) {
  return (
    <section aria-label="Descripción del evento" className="mt-6 space-y-4 break-words">
      {bloquesDescripcionEvento(texto).map((bloque, indice) =>
        bloque.tipo === "subtitulo" ? (
          <h2 key={indice} className="pt-3 text-lg font-bold leading-7 text-[#334155] first:pt-0">
            {bloque.texto}
          </h2>
        ) : (
          <p key={indice} className="whitespace-pre-line text-base leading-7 text-[#475569]">
            {bloque.texto}
          </p>
        )
      )}
    </section>
  );
}
