import RutaOliteInteractiva from "./RutaOliteInteractiva";
export default function RutaOlite() {
  return <section aria-labelledby="ruta-olite-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Olite a pie · 5 paradas</p>
    <h3 id="ruta-olite-titulo" className="mt-2 text-2xl font-bold text-slate-900">De San Pedro al Palacio Real, pasando por el Chapitel y los Teobaldos</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza junto a San Pedro y continúa por la Rúa Mayor hasta la Torre del Chapitel. Acércate a Enozentrum en los Teobaldos, observa Santa María la Real y termina ante el Palacio Real. El paseo enlaza cinco paradas del casco histórico; añade las visitas interiores que estén disponibles y el tiempo para comer.</p>
    <RutaOliteInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El paseo por los exteriores no incluye entradas, catas ni visitas guiadas. Confirma la apertura de iglesias y Enozentrum: en invierno el centro tiene un calendario limitado. Para el Palacio Real, consulta entrada, obras y último acceso; el gestor publica cierres el 25 de diciembre y el 1 y 6 de enero. El palacio es parcialmente accesible y no admite silletas o carritos de bebé según su web. Lleva calzado cómodo para el pavimento histórico. Los números sitúan las paradas; Google Maps calcula las calles, distancia y tiempo a pie, al que debes añadir visitas y descansos.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.visitnavarra.es/es/olite" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Visit Navarra · preparar la visita ↗</a> · <a href="https://palaciorealolite.com/es/lugar/castillo-de-olite-palacio-real-de-olite" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Palacio Real · condiciones de acceso ↗</a></p>
  </section>;
}
