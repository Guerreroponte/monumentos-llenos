"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { enlaceFicha } from "@/lib/ficha-navigation";
import { useState } from "react";
import { paradasAlmagro } from "./ruta-almagro-datos";

const MapaRuta = dynamic(() => import("./MapaRutaAlmagro"), {
  ssr: false,
  loading: () => <p className="flex h-80 items-center justify-center rounded-xl bg-white text-slate-600" role="status">Cargando mapa…</p>,
});


// Nombres de las cinco fichas comprobados en Google Maps para el paseo por el casco histórico de Almagro.
const consultasGoogle = [
  "Museo Nacional de Artes Escénicas, Almagro",
  "Corral de Comedias, Almagro",
  "Iglesia de San Agustín, Almagro",
  "Teatro Municipal de Almagro",
  "Casa-Palacio de Juan Jédler (Palacio Fúcares), Almagro"
];
const recorrido = new URLSearchParams({
  api: "1",
  origin: consultasGoogle[0],
  destination: consultasGoogle[consultasGoogle.length - 1],
  waypoints: consultasGoogle.slice(1, -1).join("|"),
  travelmode: "walking",
});

export default function RutaAlmagroInteractiva() {
  const [visible, setVisible] = useState(false);
  const [seleccionada, setSeleccionada] = useState<number | null>(null);
  const [revision, setRevision] = useState(0);
  function seleccionar(indice: number | null) {
    setSeleccionada(indice);
    setRevision(valor => valor + 1);
  }
  return <>
    <div className="mt-5 flex flex-wrap gap-3">
      <button type="button" aria-expanded={visible} aria-controls="mapa-ruta-almagro" onClick={() => { setVisible(!visible); seleccionar(null); }} className="rounded-full bg-orange-600 px-5 py-3 font-bold text-white hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600">{visible ? "Ocultar mapa" : "Ver mapa de la ruta"}</button>
      <a href={`https://www.google.com/maps/dir/?${recorrido}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-orange-300 bg-white px-5 py-3 font-bold text-orange-700 hover:bg-orange-50">Seguir ruta en Google Maps ↗</a>
    </div>
    <div className={visible ? "mt-6 grid gap-5 lg:grid-cols-2" : "mt-6"}>
      <ol className={visible ? "space-y-3" : "grid gap-3 sm:grid-cols-2"} aria-label="Paradas de la ruta">
        {paradasAlmagro.map((parada, i) => <li key={parada.nombre} className="flex gap-3 rounded-xl border border-orange-100 bg-white p-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-600 font-bold text-white">{i + 1}</span>
          <div className="min-w-0"><h4 className="font-bold text-slate-900">{parada.nombre}</h4><p className="mt-1 text-sm leading-6 text-slate-600">{parada.descripcion}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-orange-700"><button type="button" onClick={() => { setVisible(true); seleccionar(i); }} className="underline">Ver parada en el mapa</button>{parada.ficha && <Link href={enlaceFicha(parada.ficha, "/que-hacer/almagro#ruta-a-pie")} className="underline">Ver ficha</Link>}<a href={parada.enlace} target="_blank" rel="noopener noreferrer" className="underline">Información oficial ↗</a></div></div>
        </li>)}
      </ol>
      <div id="mapa-ruta-almagro" className={visible ? "order-first min-w-0 lg:order-last" : "hidden"}>
        {visible && <><button type="button" onClick={() => seleccionar(null)} className="mb-3 text-sm font-semibold text-orange-700 underline">Ver ruta completa</button><MapaRuta seleccionada={seleccionada} revision={revision} /><p className="mt-2 text-xs leading-5 text-slate-600">Los números indican el orden de visita. Abre Google Maps para consultar el trazado a pie, la distancia y la duración estimada.</p></>}
      </div>
    </div>
  </>;
}
