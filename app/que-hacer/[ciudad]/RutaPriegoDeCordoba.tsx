import RutaPriegoDeCordobaInteractiva from "./RutaPriegoDeCordobaInteractiva";
export default function RutaPriegoDeCordoba() {
  return <section aria-labelledby="ruta-priego-de-cordoba-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Priego de Córdoba a pie · 5 paradas</p>
    <h3 id="ruta-priego-de-cordoba-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Fuente del Rey al Barrio de la Villa</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza junto al agua y continúa hacia las Carnicerías Reales, el castillo y la Asunción. El Barrio de la Villa cierra las cinco paradas; desde allí puedes acercarte al Balcón del Adarve antes de la pausa para comer.</p>
    <RutaPriegoDeCordobaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas y Google Maps calcula las calles, distancia y tiempo a pie. El itinerario de navegación termina en el punto del Barrio de la Villa; añade el paseo por sus callejuelas y hacia el Adarve, además del tiempo de las visitas interiores. Hay pavimentos de piedra y desniveles; las torres del castillo y la planta inferior de las Carnicerías tienen escaleras. Confirma los horarios y las modalidades de entrada en Turismo municipal.</p>
    <a href="https://turismodepriego.com/mas-informacion/area-de-descargas/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline">Consultar planos y folletos de Turismo de Priego ↗</a>
  </section>;
}
