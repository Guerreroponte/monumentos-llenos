import RutaMontblancInteractiva from "./RutaMontblancInteractiva";

export default function RutaMontblanc() {
  return <section aria-labelledby="ruta-montblanc-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Montblanc a pie · 5 paradas</p>
    <h3 id="ruta-montblanc-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Portal de Sant Jordi al Pont Vell</h3>
    <p className="mt-3 leading-7 text-slate-600">Entra en la historia de Montblanc junto al Portal de Sant Jordi, continúa hacia Sant Miquel y la Plaça Major, y acércate a Santa Maria la Major antes de terminar junto al río Francolí. Un paseo por libre para combinar la villa medieval con una pausa gastronómica.</p>
    <RutaMontblancInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El itinerario propone los exteriores. Las torres, el paso de ronda y los interiores de las iglesias tienen apertura y condiciones propias. Reserva tiempo para la escalinata de Santa Maria, las visitas y los descansos. Los números sitúan las cinco paradas; Google Maps calcula las calles, la distancia y el tiempo a pie.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://concadebarberaturisme.cat/pobles/montblanc/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de la Conca de Barberà · Montblanc ↗</a></p>
  </section>;
}
