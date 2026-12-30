import RutaSantaCruzInteractiva from "./RutaSantaCruzInteractiva";
export default function RutaSantaCruz() {
  return <section aria-labelledby="ruta-santa-cruz-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Santa Cruz de Tenerife a pie · 5 paradas</p>
    <h3 id="ruta-santa-cruz-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Auditorio a La Recova y los jardines del centro</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza junto al Auditorio, continúa hasta el Mercado de Nuestra Señora de África y acércate a la iglesia de la Concepción. Cruza el centro hacia la Plaza de España y termina en el Parque García Sanabria. Un paseo por libre para combinar arquitectura, vida de mercado y una pausa gastronómica.</p>
    <RutaSantaCruzInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Planifica la salida por la mañana si quieres recorrer La Recova con sus puestos abiertos y comprueba los horarios del día. El recorrido propone los exteriores; las visitas al Auditorio, los espectáculos y otros interiores tienen condiciones propias. Respeta las celebraciones del templo y deja tiempo para cruces, visitas y descansos. Los números sitúan las cinco paradas; Google Maps calcula las calles, distancia y tiempo a pie.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.webtenerife.com/que-visitar/lugares-historicos/centros-historicos/centro-historico-de-santa-cruz/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de Tenerife · centro histórico de Santa Cruz ↗</a></p>
  </section>;
}
