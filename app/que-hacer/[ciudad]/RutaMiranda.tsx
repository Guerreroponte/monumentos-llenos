import RutaMirandaInteractiva from "./RutaMirandaInteractiva";
export default function RutaMiranda() {
  return <section aria-labelledby="ruta-miranda-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Miranda de Ebro a pie · 3 paradas</p>
    <h3 id="ruta-miranda-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del castillo a las dos orillas del Ebro</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza por CIMA, en San Francisco, 10, para visitar los restos del castillo. Después baja al casco histórico de Aquende, cruza el Puente de Carlos III y termina junto a la Iglesia del Espíritu Santo, en Allende. El tramo del castillo tiene desnivel: consulta los accesos si necesitas evitar escaleras. Si el recinto está cerrado, puedes hacer el paseo entre el puente y la iglesia.</p>
    <RutaMirandaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa localiza las paradas, no dibuja un itinerario de navegación. Consulta en Google Maps las calles, distancia y tiempo a pie; para entrar en el castillo sigue el acceso indicado por CIMA. Las visitas interiores dependen de horarios y condiciones de cada lugar.</p>
  </section>;
}
