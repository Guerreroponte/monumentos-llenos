import RutaGuadixInteractiva from "./RutaGuadixInteractiva";
export default function RutaGuadix() {
  return <section aria-labelledby="ruta-guadix-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Guadix a pie · 5 paradas</p>
    <h3 id="ruta-guadix-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del casco histórico al barrio de las cuevas</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la Catedral, sube al mirador de la Magdalena y continúa por la Alcazaba y Santiago. El recorrido termina junto a la Cueva Museo, donde puedes añadir una visita según la apertura y el tiempo disponible.</p>
    <RutaGuadixInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El paseo tiene cuestas y tramos con escaleras. Adapta el acceso a tu movilidad, lleva agua y comprueba la previsión meteorológica. No se garantiza un itinerario accesible. Las entradas a la Catedral, la Alcazaba y el museo se reservan y pagan por separado; Santiago depende de la apertura del templo. Los números sitúan las paradas: Google Maps calcula las calles y el tiempo a pie, al que debes añadir visitas y descansos. Respeta las cuevas habitadas y permanece en los espacios públicos.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://guadix.es/turismo/que-ver-guadix/miradores/mirador-de-la-magdalena/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Ayuntamiento · mirador de la Magdalena ↗</a> · <a href="https://guadix.es/turismo/barrio-de-cuevas/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Ayuntamiento · barrio de cuevas ↗</a></p>
  </section>;
}
