import RutaMondonedoInteractiva from "./RutaMondonedoInteractiva";
export default function RutaMondonedo() {
  return <section aria-labelledby="ruta-mondonedo-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Mondoñedo a pie · 5 paradas</p>
    <h3 id="ruta-mondonedo-titulo" className="mt-2 text-2xl font-bold text-slate-900">De los Remedios a la catedral y Os Muíños</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza junto a la alameda y el Santuario de los Remedios, pasa por el Hospital de San Pablo y recorre la plaza de la catedral. Continúa por Fonte Vella y termina en el Puente del Pasatiempo, dentro del barrio de Os Muíños, con margen para una pausa gastronómica.</p>
    <RutaMondonedoInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El recorrido tiene pendientes, tramos de piedra y cruces urbanos. Lleva calzado cómodo y revisa las indicaciones si necesitas evitar escaleras. Los números sitúan las cinco paradas; Google Maps calcula las calles, distancia y tiempo a pie, al que debes añadir visitas y descansos. El hospital se contempla desde el exterior. Confirma el calendario de invierno de la visita cultural a la catedral: el acceso para el culto o el belén no equivale al recorrido completo con audioguía.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.turismo.gal/osdam/filestore/1/6/4/6/7_85d01a10d18b8f3/16467_af9c25ddde661a8.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Guía oficial de Mondoñedo ↗</a> · <a href="https://xn--catedralmondoedo-jub.com/visita-cultural/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Visita cultural de la catedral ↗</a></p>
  </section>;
}
