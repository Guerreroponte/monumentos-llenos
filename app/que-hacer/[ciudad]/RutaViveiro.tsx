import RutaViveiroInteractiva from "./RutaViveiroInteractiva";
export default function RutaViveiro() {
  return <section aria-labelledby="ruta-viveiro-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Viveiro a pie · 5 paradas</p>
    <h3 id="ruta-viveiro-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del puente de la Misericordia al casco histórico</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza junto a la ría y el puente de la Misericordia, cruza la Puerta de Carlos V y acércate a San Francisco. Continúa por las calles del casco histórico hacia Santa María do Campo y termina en la Gruta de Lourdes, con tiempo para una pausa gastronómica.</p>
    <RutaViveiroInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El casco histórico tiene pendientes y tramos de piedra. Lleva calzado cómodo y revisa el itinerario si necesitas evitar escaleras. Los números sitúan las cinco paradas; Google Maps calcula las calles, distancia y tiempo a pie, al que debes añadir visitas y descansos. Las iglesias, la exposición de Semana Santa y los espacios de culto pueden tener aperturas diferentes. Confirma las condiciones del día; el paseo no incluye acceso libre al convento de clausura.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://viveiro.gal/storage/GUIA-GENERICA-CASTELLANO.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Guía oficial de Viveiro ↗</a> · <a href="https://amarinalucense.gal/es/convento-de-las-concepcionistas-y-gruta-de-lourdes" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Información de la Gruta de Lourdes ↗</a></p>
  </section>;
}
