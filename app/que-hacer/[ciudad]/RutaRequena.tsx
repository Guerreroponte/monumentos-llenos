import RutaRequenaInteractiva from "./RutaRequenaInteractiva";
export default function RutaRequena() {
  return <section aria-labelledby="ruta-requena-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Requena a pie · 5 paradas</p>
    <h3 id="ruta-requena-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la fortaleza a las cuevas y al Museo del Vino</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza junto a la Torre del Homenaje, baja hacia las Cuevas de la Villa y continúa por las portadas de Santa María y San Nicolás. Termina ante el Palacio del Cid, sede del Museo del Vino. El paseo enlaza cinco exteriores cercanos del barrio de La Villa; puedes añadir los interiores que estén abiertos y una pausa gastronómica.</p>
    <RutaRequenaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Las visitas interiores se pagan y organizan aparte del paseo. Santa María figura como cerrada temporalmente en Google Maps en la consulta del 16/12/2026: se contempla desde la calle. Confirma con Tourist Info los horarios de cuevas, torre y museos, los bonos disponibles y los cierres de Navidad. Lleva calzado cómodo y revisa pendientes, escalones y accesos si necesitas un recorrido adaptado; las cuevas son subterráneas. Los números sitúan las paradas; Google Maps calcula las calles, distancia y tiempo a pie, al que debes añadir visitas y descansos.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.comunitatvalenciana.com/es/itinerarios/que-ver-en-requena-y-alrededores" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Qué ver en Requena ↗</a> · <a href="https://www.requena.es/oficina-turismo-tourist-info" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Tourist Info: confirmar visitas ↗</a></p>
  </section>;
}
