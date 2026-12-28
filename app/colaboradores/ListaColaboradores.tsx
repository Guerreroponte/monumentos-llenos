"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";

const INICIALES = 6;
const ESTILO_GRID = "grid gap-5 md:grid-cols-3";

export default function ListaColaboradores({ children }: { children: ReactNode }) {
  const tarjetas = Children.toArray(children);
  const adicionales = tarjetas.slice(INICIALES);
  const detalles = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const revelarDestino = () => {
      let id: string;
      try { id = decodeURIComponent(window.location.hash.slice(1)); }
      catch { return; }
      const destino = id ? document.getElementById(id) : null;
      if (destino && detalles.current?.contains(destino)) {
        detalles.current.open = true;
        requestAnimationFrame(() => destino.scrollIntoView({ block: "start" }));
      }
    };
    revelarDestino();
    window.addEventListener("hashchange", revelarDestino);
    return () => window.removeEventListener("hashchange", revelarDestino);
  }, []);

  return (
    <div className="mt-5 md:mt-7">
      <div className={ESTILO_GRID}>{tarjetas.slice(0, INICIALES)}</div>
      {adicionales.length > 0 && (
        <details ref={detalles} className="group/lista mt-5">
          <summary className="flex min-h-12 w-fit cursor-pointer list-none items-center rounded-full border border-orange-200 bg-white px-5 py-3 text-sm font-bold text-orange-800 shadow-sm hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 [&::-webkit-details-marker]:hidden">
            <span className="group-open/lista:hidden">Ver más colaboradores ({adicionales.length}) ↓</span>
            <span className="hidden group-open/lista:inline">Mostrar menos colaboradores ↑</span>
          </summary>
          <div className={`mt-5 ${ESTILO_GRID}`}>{adicionales}</div>
        </details>
      )}
    </div>
  );
}
