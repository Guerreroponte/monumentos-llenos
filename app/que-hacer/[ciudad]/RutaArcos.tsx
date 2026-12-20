import RutaArcosInteractiva from "./RutaArcosInteractiva";
export default function RutaArcos() {
  return <section aria-labelledby="ruta-arcos-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Arcos de la Frontera a pie · 5 paradas</p>
    <h3 id="ruta-arcos-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Cabildo a los miradores y la Puerta de Matrera</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza junto a Santa María y la plaza del Cabildo, continúa por el Mayorazgo y San Pedro, y haz una pausa en Abades. El recorrido termina en la Puerta de Matrera, junto al acceso al Barrio Bajo.</p>
    <RutaArcosInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">La ruta no es circular: regresar al Cabildo implica subir de nuevo. Hay cuestas, empedrado y tramos con escaleras; adapta el recorrido a tu movilidad, lleva agua y comprueba la previsión meteorológica. No se garantiza un itinerario accesible. Las entradas a los templos y las torres se organizan y pagan por separado; confirma la apertura de patios, exposiciones y capillas. Los números sitúan las paradas: Google Maps calcula las calles y el tiempo a pie, al que debes añadir visitas, descansos y el regreso.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.turismoarcos.es/arcos-en-2-dias/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de Arcos · paseo monumental ↗</a> · <a href="https://www.turismoarcos.es/rincones-y-miradores/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de Arcos · miradores ↗</a></p>
  </section>;
}
