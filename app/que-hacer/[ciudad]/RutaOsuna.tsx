import RutaOsunaInteractiva from "./RutaOsunaInteractiva";
export default function RutaOsuna() {
  return <section aria-labelledby="ruta-osuna-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Osuna a pie · 5 paradas</p>
    <h3 id="ruta-osuna-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la calle San Pedro a la Colegiata</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza ante el Palacio del Marqués de la Gomera, pasea hacia el Museo de Osuna y la Plaza Mayor, y sube al Monasterio de la Encarnación y la Colegiata. Ajusta el orden si tienes una visita guiada reservada.</p>
    <RutaOsunaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; Google Maps calcula las calles, distancia y tiempo a pie. Añade el tiempo de las visitas interiores. La subida a la zona monumental tiene pendientes y pavimento de piedra. La Antigua Universidad puede contemplarse como extensión exterior desde los espacios públicos habilitados: su visita turística figura cerrada temporalmente en el horario municipal revisado el 13/12/2026.</p>
    <a href="https://turismodeosuna.es/wp-content/uploads/2026/09/01-Horario-invierno-monumentos.pdf" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline">Consultar horarios y precios municipales ↗</a>
  </section>;
}
