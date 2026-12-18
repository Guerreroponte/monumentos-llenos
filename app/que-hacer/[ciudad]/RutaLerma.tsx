import RutaLermaInteractiva from "./RutaLermaInteractiva";
export default function RutaLerma() {
  return <section aria-labelledby="ruta-lerma-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Lerma a pie · 5 paradas</p>
    <h3 id="ruta-lerma-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Arco de la Cárcel a la plaza ducal y la Colegiata</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en el Arco de la Cárcel y sigue por la calle Mayor hasta la Plaza Mayor, presidida por el Palacio Ducal. Acércate a San Blas, continúa hacia el Mirador de los Arcos y termina en la Colegiata de San Pedro. Las cinco paradas combinan la villa medieval con su conjunto cortesano y conventual.</p>
    <RutaLermaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Este paseo enlaza exteriores. Las visitas al Pasadizo, al Centro de Interpretación y a la Colegiata se organizan por separado. El CIT publica el Pasadizo a 2 € y la entrada conjunta con el Centro a 3 €, con cierre los lunes y los domingos por la tarde; confirma posibles cambios, festivos y disponibilidad. San Blas mantiene su uso religioso y la clausura. Lleva calzado cómodo y revisa pendientes y pavimento si necesitas un recorrido adaptado. Los números sitúan las paradas; Google Maps calcula las calles, distancia y tiempo a pie, al que debes añadir visitas y descansos.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.citlerma.com/villa-ducal/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">CIT Lerma · preparar la visita ↗</a> · <a href="https://www.citlerma.com/visitas-sin-guia/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Pasadizo y Centro · condiciones de acceso ↗</a></p>
  </section>;
}
