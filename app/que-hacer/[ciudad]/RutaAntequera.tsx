import RutaAntequeraInteractiva from "./RutaAntequeraInteractiva";
export default function RutaAntequera() {
  return <section aria-labelledby="ruta-antequera-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Antequera a pie · 5 paradas</p>
    <h3 id="ruta-antequera-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Carmen a la Alcazaba y las plazas del centro</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza en el Carmen, continúa por la Real Colegiata y la Alcazaba, y baja hacia el museo de Coso Viejo y San Sebastián. El recorrido termina en el centro, donde puedes organizar la pausa gastronómica.</p>
    <RutaAntequeraInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Hay pendientes en el acceso a la parte alta y escaleras en algunos espacios. El mapa sitúa cinco paradas y Google Maps calcula las calles, distancia y tiempo a pie; añade el tiempo de las visitas interiores. El Carmen publica apertura turística de mañana de martes a domingo; el lunes se propone como parada exterior. San Sebastián tiene horarios diferentes y puede requerir volver por la tarde. Comprueba las entradas y las excepciones de Navidad antes de salir.</p>
    <a href="https://turismo.antequera.es/informacion-practica/antes-de-viajar/horarios-de-monumentos-de-antequera-informacion-actualizada/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline">Consultar horarios oficiales de los monumentos de Antequera ↗</a>
  </section>;
}
