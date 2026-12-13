import RutaMedinaceliInteractiva from "./RutaMedinaceliInteractiva";
export default function RutaMedinaceli() {
  return <section aria-labelledby="ruta-medinaceli-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Medinaceli a pie · 5 paradas</p>
    <h3 id="ruta-medinaceli-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Arco Romano a la Plaza Mayor y sus museos</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza en el arco, continúa por la Colegiata y pasea por la Plaza Mayor. El Palacio Ducal y el Aula Arqueológica permiten completar el recorrido según las aperturas y las reservas del día.</p>
    <RutaMedinaceliInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; Google Maps calcula las calles, distancia y tiempo a pie. El itinerario recorre la villa alta y no incluye el barrio de la Estación. Añade el tiempo de las visitas interiores y comprueba la reserva del Aula antes de salir. La Colegiata se propone como parada exterior hasta confirmar su apertura. Hay pavimento de piedra y desniveles en el paseo.</p>
    <a href="https://www.sorianitelaimaginas.com/localidades/medinaceli/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline">Consultar información turística de Medinaceli ↗</a>
  </section>;
}
