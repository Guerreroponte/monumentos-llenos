import Link from "next/link";
import RutaPenafielInteractiva from "./RutaPenafielInteractiva";

export default function RutaPenafiel() {
  return <section aria-labelledby="ruta-penafiel-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Peñafiel a pie · 5 paradas en el centro</p>
    <h3 id="ruta-penafiel-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Coso a la Torre del Reloj</h3>
    <p className="mt-3 leading-7 text-slate-600">Pasea desde la Plaza del Coso hasta San Pablo, continúa hacia Santa María y la Casa de la Ribera y termina junto a la Torre del Reloj. Son aproximadamente 1,1 km y 17 minutos de marcha según Google Maps, sin contar visitas, fotografías ni descansos. Reserva más tiempo para disfrutarlo.</p>
    <RutaPenafielInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">La propuesta recorre exteriores. La Casa de la Ribera tiene visitas teatralizadas con reserva y cierre invernal anunciado desde mediados de diciembre hasta febrero; confirma la reapertura. El museo y San Pablo tienen condiciones propias. La Torre del Reloj se contempla desde fuera. Los números sitúan las paradas; Google Maps calcula las calles y actualiza la distancia y el tiempo.</p>
    <div className="mt-5 rounded-xl border border-orange-200 bg-white p-4">
      <h4 className="font-bold text-slate-900">Amplía la visita: Castillo de Peñafiel</h4>
      <p className="mt-2 text-sm leading-6 text-slate-600">El castillo y el Museo Provincial del Vino están en lo alto del cerro y quedan fuera de los 1,1 km del paseo. La subida tiene pendiente: consulta el acceso y la apertura, lleva calzado cómodo y organiza la visita con tiempo. Las entradas se reservan por separado.</p>
      <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-orange-700"><Link href="/lugar/castillo-penafiel" className="underline">Ver ficha del castillo</Link><a href="https://www.penafiel.es/castillo-de-penafiel" target="_blank" rel="noopener noreferrer" className="underline">Visitas e información oficial ↗</a></div>
    </div>
  </section>;
}
