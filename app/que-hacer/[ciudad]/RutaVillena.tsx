import RutaVillenaInteractiva from "./RutaVillenaInteractiva";
export default function RutaVillena() {
  return <section aria-labelledby="ruta-villena-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Villena a pie · 5 paradas</p>
    <h3 id="ruta-villena-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Teatro Chapí al Castillo de la Atalaya</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza ante el Teatro Chapí y continúa hasta la iglesia de Santiago. Sigue por Plaza Mayor y El Rabal hasta Santa María, y termina en el entorno del Castillo de la Atalaya. Un paseo por libre para combinar patrimonio y una pausa gastronómica.</p>
    <RutaVillenaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El recorrido propone los exteriores. Google Maps calcula las calles, distancia y tiempo a pie; la consulta del 31/12/2026 daba 1,1 km y 17 minutos de marcha, sin visitas ni descansos. Deja margen para la subida final al castillo y adapta el paseo al calor. Los interiores del castillo, los templos y el teatro tienen apertura, entradas o reservas propias. Respeta las celebraciones religiosas y consulta las condiciones antes de salir. No se garantiza un itinerario accesible para todas las necesidades de movilidad.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://turismovillena.com/portfolio/villena-en-1-dia/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Villena Turismo · organiza tu visita ↗</a></p>
  </section>;
}
