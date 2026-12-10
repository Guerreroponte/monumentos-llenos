import RutaCarmonaInteractiva from "./RutaCarmonaInteractiva";
export default function RutaCarmona() {
  return <section aria-labelledby="ruta-carmona-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Carmona a pie · 5 paradas</p>
    <h3 id="ruta-carmona-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Puerta de Sevilla a la Puerta de Córdoba</h3>
    <p className="mt-3 leading-7 text-slate-600">Entra por el alcázar, continúa hacia San Fernando y enlaza el museo con Santa María antes de terminar ante la Puerta de Córdoba.</p>
    <RutaCarmonaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Hay pendientes y pavimento irregular. El mapa sitúa las paradas; Google Maps permite consultar el trazado peatonal, la distancia y la duración. Añade el tiempo de visitas y comidas y adapta los interiores a sus aperturas. Consulta con Turismo si necesitas evitar escalones.</p>
    <a href="https://turismo.carmona.org/rutas/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline">Consultar rutas e información turística ↗</a>
  </section>;
}
