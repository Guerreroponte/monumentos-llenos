import RutaEstellaInteractiva from "./RutaEstellaInteractiva";

export default function RutaEstella() {
  return <section aria-labelledby="ruta-estella-lizarra-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Estella-Lizarra a pie · 3 paradas</p>
    <h3 id="ruta-estella-lizarra-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Palacio de los Reyes a San Pedro y San Miguel</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la plaza de San Martín, junto al Palacio de los Reyes de Navarra, visita el entorno de San Pedro de la Rúa y continúa hacia San Miguel, al otro lado del Ega. El paseo incluye zonas con desnivel y accesos con escaleras. Revisa las alternativas si necesitas evitarlos y organiza cada interior según su apertura.</p>
    <RutaEstellaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; no dibuja un trazado de navegación. Abre Google Maps para consultar las calles, distancia y tiempo a pie. Las visitas interiores y sus entradas se organizan por separado.</p>
  </section>;
}
