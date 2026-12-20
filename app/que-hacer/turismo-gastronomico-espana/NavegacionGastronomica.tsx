"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Destino = { id: string; ciudad: string };

export default function NavegacionGastronomica({ destinos }: { destinos: Destino[] }) {
  const [destino, setDestino] = useState("");
  const navegacion = useRef<HTMLElement>(null);
  const desplazamiento = useRef<number | null>(null);

  const abrirDestino = useCallback((fragmento: string, cerrarOtros = false) => {
    let id: string;
    // Al volver desde otra guía, la navegación puede conservar un fragmento anterior.
    // El último identifica el apartado solicitado; solo se abre si existe en este artículo.
    try { id = decodeURIComponent(fragmento).split("#").filter(Boolean).pop() || ""; } catch { return false; }
    if (!id) return false;
    const objetivo = document.getElementById(id);
    const apartado = objetivo?.closest<HTMLDetailsElement>("details[data-destino-gastronomico]");
    const articulo = navegacion.current?.closest("article");
    if (!objetivo || !apartado || !articulo?.contains(apartado)) return false;
    if (cerrarOtros) {
      articulo.querySelectorAll<HTMLDetailsElement>("details[data-destino-gastronomico][open]").forEach(otro => {
        if (otro !== apartado) otro.open = false;
      });
    }
    apartado.open = true;
    if (desplazamiento.current !== null) cancelAnimationFrame(desplazamiento.current);
    desplazamiento.current = requestAnimationFrame(() => {
      setDestino(apartado.dataset.destinoGastronomico || "");
      (id === apartado.dataset.destinoGastronomico ? apartado : objetivo).scrollIntoView({ block: "start" });
      desplazamiento.current = null;
    });
    return true;
  }, []);

  useEffect(() => {
    const articulo = navegacion.current?.closest("article");
    function seguirHash() { abrirDestino(window.location.hash); }
    function seguirEnlace(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const enlace = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      const fragmento = enlace?.getAttribute("href");
      if (!fragmento || !articulo?.contains(enlace) || !abrirDestino(fragmento, true)) return;
      event.preventDefault();
      if (window.location.hash !== fragmento) window.location.hash = fragmento;
    }
    seguirHash();
    window.addEventListener("hashchange", seguirHash);
    articulo?.addEventListener("click", seguirEnlace);
    return () => {
      window.removeEventListener("hashchange", seguirHash);
      articulo?.removeEventListener("click", seguirEnlace);
      if (desplazamiento.current !== null) cancelAnimationFrame(desplazamiento.current);
    };
  }, [abrirDestino]);

  function elegirDestino(id: string) {
    setDestino(id);
    if (!id) return;
    abrirDestino(id, true);
    if (window.location.hash !== `#${id}`) window.location.hash = id;
  }

  return <nav ref={navegacion} aria-label="Navegación rápida de gastronomía" className="sticky top-20 z-30 mt-8 flex items-center gap-2 rounded-2xl border border-orange-200 bg-white p-3 shadow-sm">
    <label htmlFor="destino-gastronomico" className="sr-only">Elige un destino gastronómico</label>
    <select id="destino-gastronomico" value={destino} onChange={event => elegirDestino(event.target.value)} className="min-h-11 min-w-0 flex-1 rounded-xl border border-orange-200 bg-white px-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-orange-700">
      <option value="">Elige un destino</option>
      {destinos.map(item => <option key={item.id} value={item.id}>{item.ciudad}</option>)}
    </select>
    {destino ? <a href={`#${destino}`} className="inline-flex min-h-11 items-center rounded-xl bg-orange-700 px-3 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">Ir</a> : <button disabled className="min-h-11 rounded-xl bg-slate-100 px-3 text-sm text-slate-500">Ir</button>}
    <a href="#indice-gastronomico" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-orange-800 underline underline-offset-4">Índice ↑</a>
  </nav>;
}
