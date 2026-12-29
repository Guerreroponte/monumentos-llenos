import RutaLaBanezaInteractiva from "./RutaLaBanezaInteractiva";
export default function RutaLaBaneza() {
  return <section aria-labelledby="ruta-la-baneza-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">La Bañeza a pie · 5 paradas</p>
    <h3 id="ruta-la-baneza-titulo" className="mt-2 text-2xl font-bold text-slate-900">De San Salvador a la Plaza Mayor</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en San Salvador, continúa por la capilla de las Angustias y acércate a la del Nazareno. Termina junto a Santa María y el Ayuntamiento, en el entorno de la Plaza Mayor. Un paseo por libre para descubrir el patrimonio del centro y reservar tiempo para comer.</p>
    <RutaLaBanezaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El recorrido propone los exteriores y no incluye entradas ni visitas guiadas. Organiza los interiores de iglesias y capillas según la apertura y sus celebraciones; la visita a los pasos procesionales requiere confirmación. Deja margen para los cruces urbanos, las visitas y los descansos. Los números sitúan las cinco paradas; Google Maps calcula las calles, distancia y tiempo a pie.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.aytobaneza.es/turismo-y-ocio/monumentos/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Ayuntamiento de La Bañeza · patrimonio ↗</a></p>
  </section>;
}
