import RutaEcijaInteractiva from "./RutaEcijaInteractiva";
export default function RutaEcija() {
  return <section aria-labelledby="ruta-ecija-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Écija a pie · 5 paradas</p>
    <h3 id="ruta-ecija-titulo" className="mt-2 text-2xl font-bold text-slate-900">Entre palacios y torres del casco histórico</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza en el museo de Benamejí, continúa hacia Santa María y Santa Cruz y termina junto a San Juan y el Palacio de Peñaflor. En el tramo entre Benamejí y Santa María puedes acercarte a la Plaza de España, conocida como El Salón.</p>
    <RutaEcijaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Los marcadores sitúan las cinco visitas; Google Maps calcula las indicaciones a pie, la distancia y la duración. Añade el tiempo de interiores y comidas. En verano evita las horas de más calor y lleva agua. Confirma los accesos si necesitas evitar escalones y adapta el paseo a las aperturas.</p>
    <a href="https://turismoecija.com/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline">Consultar Turismo de Écija ↗</a>
  </section>;
}
