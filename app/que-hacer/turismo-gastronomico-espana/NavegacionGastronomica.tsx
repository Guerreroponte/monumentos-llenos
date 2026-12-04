"use client";

import { useState } from "react";

type Destino = { id: string; ciudad: string };

export default function NavegacionGastronomica({ destinos }: { destinos: Destino[] }) {
  const [destino, setDestino] = useState("");
  return <nav aria-label="Navegación rápida de gastronomía" className="sticky top-20 z-30 mt-8 flex items-center gap-2 rounded-2xl border border-orange-200 bg-white p-3 shadow-sm">
    <label htmlFor="destino-gastronomico" className="sr-only">Elige un destino gastronómico</label>
    <select id="destino-gastronomico" value={destino} onChange={event => setDestino(event.target.value)} className="min-h-11 min-w-0 flex-1 rounded-xl border border-orange-200 bg-white px-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-orange-700">
      <option value="">Elige un destino</option>
      {destinos.map(item => <option key={item.id} value={item.id}>{item.ciudad}</option>)}
    </select>
    {destino ? <a href={`#${destino}`} className="inline-flex min-h-11 items-center rounded-xl bg-orange-700 px-3 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">Ir</a> : <button disabled className="min-h-11 rounded-xl bg-slate-100 px-3 text-sm text-slate-500">Ir</button>}
    <a href="#indice-gastronomico" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-orange-800 underline underline-offset-4">Índice ↑</a>
  </nav>;
}
