import RutaTarazonaInteractiva from "./RutaTarazonaInteractiva";

export default function RutaTarazona() {
  return <section aria-labelledby="ruta-tarazona-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Tarazona a pie · 3 paradas</p>
    <h3 id="ruta-tarazona-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la catedral al Palacio Episcopal y la Magdalena</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la plaza de la Seo, junto a la catedral, y continúa hacia el barrio alto del Cinto para visitar el entorno del Palacio Episcopal y la Magdalena. Hay desnivel entre ambas zonas; consulta los accesos si necesitas evitar escaleras. El recorrido enlaza exteriores y cada visita interior se organiza según sus horarios y entradas.</p>
    <RutaTarazonaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; no dibuja un trazado de navegación. Abre Google Maps para consultar las calles, distancia y tiempo a pie. Las visitas interiores y sus entradas se organizan por separado.</p>
  </section>;
}
