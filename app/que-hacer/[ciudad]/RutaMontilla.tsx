import RutaMontillaInteractiva from "./RutaMontillaInteractiva";
export default function RutaMontilla() {
  return <section aria-labelledby="ruta-montilla-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Montilla a pie · 5 paradas</p>
    <h3 id="ruta-montilla-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del castillo y la Casa del Inca al Museo Garnelo</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en el castillo, baja hacia la Casa del Inca y pasa por Santa Clara y el Llano de Palacio. Continúa por la basílica de San Juan de Ávila y termina en la Casa de las Aguas, sede del Museo Garnelo.</p>
    <RutaMontillaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Hay desnivel entre la parte alta y el centro. El mapa sitúa las cinco paradas y Google Maps calcula las calles, distancia y tiempo a pie; añade el tiempo de las visitas. La sala del Gran Capitán tiene horario propio. La Casa del Inca cierra lunes y martes en el horario de invierno consultado; el Museo Garnelo cierra los lunes. Santa Clara y las visitas guiadas a la basílica requieren cita previa. El palacio se contempla desde el exterior durante el paso por el Llano de Palacio.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://montillaturismo.es/horario-de-museos-y-monumentos" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Horarios oficiales de Montilla ↗</a> · <a href="https://www.museogarnelo.org/informacion/horario/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Aperturas y cierres del Museo Garnelo ↗</a></p>
  </section>;
}
