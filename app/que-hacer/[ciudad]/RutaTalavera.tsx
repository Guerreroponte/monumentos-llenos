import RutaTalaveraInteractiva from "./RutaTalaveraInteractiva";
export default function RutaTalavera() {
  return <section aria-labelledby="ruta-talavera-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Talavera a pie · 5 paradas</p>
    <h3 id="ruta-talavera-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Prado a la cerámica y la Plaza del Pan</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la Basílica, recorre los Jardines del Prado y continúa hacia las murallas de Carnicerías. Sigue por el Museo Ruiz de Luna y termina junto a La Colegial en la Plaza del Pan. Es un paseo por libre para combinar cerámica, patrimonio y una pausa para comer.</p>
    <RutaTalaveraInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El recorrido exterior no incluye entradas ni visitas guiadas. Organiza los interiores según la apertura y las condiciones de cada espacio, y deja margen para las visitas y los cruces urbanos. Los números sitúan las cinco paradas; Google Maps calcula las calles, distancia y tiempo a pie. El itinerario no cruza el Puente Viejo o Romano, afectado por obras de restauración. Si quieres acercarte a la ribera, respeta la señalización y las restricciones del día.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://turismotalavera.com/rutas-en-talavera-de-la-reina.htm" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de Talavera · rutas por la ciudad ↗</a></p>
  </section>;
}
