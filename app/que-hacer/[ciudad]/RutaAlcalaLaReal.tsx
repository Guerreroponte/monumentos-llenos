import RutaAlcalaLaRealInteractiva from "./RutaAlcalaLaRealInteractiva";
export default function RutaAlcalaLaReal() {
  return <section aria-labelledby="ruta-alcala-la-real-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Alcalá la Real a pie · 5 paradas</p>
    <h3 id="ruta-alcala-la-real-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Fortaleza de la Mota al Paseo de los Álamos</h3>
    <p className="mt-3 leading-7 text-slate-600">Visita primero La Mota y continúa hacia Consolación, el Palacio Abacial, el Pilar y San Antón. El paseo enlaza el conjunto de la parte alta con el centro y deja la pausa gastronómica para el final.</p>
    <RutaAlcalaLaRealInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa cinco paradas; Google Maps calcula las calles, distancia y tiempo a pie. Hay desnivel entre la fortaleza y el centro: lleva calzado cómodo y contempla por separado la subida inicial a La Mota si partes de la zona baja. El tiempo de las visitas interiores se añade al paseo. Confirma la entrada combinada y la apertura de los templos antes de salir.</p>
    <a href="https://turismo.alcalalareal.es/conjunto-historico/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline">Consultar información turística de Alcalá la Real ↗</a>
  </section>;
}
