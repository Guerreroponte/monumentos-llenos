import RutaIrunInteractiva from "./RutaIrunInteractiva";
export default function RutaIrun() {
  return <section aria-labelledby="ruta-irun-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Irun a pie · 5 paradas</p>
    <h3 id="ruta-irun-titulo" className="mt-2 text-2xl font-bold text-slate-900">De Santa Elena a la ciudad romana de Oiasso</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza junto a Santa Elena, continúa hasta la Plaza San Juan Harria y observa la fachada del Ayuntamiento. Sigue hacia el Palacio de Arbelaiz y El Juncal, y termina junto al Museo Romano Oiasso. Un paseo por libre para enlazar el patrimonio del centro con una pausa gastronómica.</p>
    <RutaIrunInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El recorrido propone los exteriores. Las entradas al Museo Oiasso, las termas y Santa Elena se organizan por separado; la visita a la necrópolis se gestiona con el museo. Consulta su apertura y modalidades antes de salir. Respeta las celebraciones del templo y deja margen para cruces, visitas y descansos. Los números sitúan las cinco paradas; Google Maps calcula las calles, distancia y tiempo a pie.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.irun.org/es/turismo-ciudad/turismo-ven-irun/cultura/patrimonio-historico" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Ayuntamiento de Irun · patrimonio histórico ↗</a></p>
  </section>;
}
