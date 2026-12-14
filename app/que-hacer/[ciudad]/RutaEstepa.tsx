import RutaEstepaInteractiva from "./RutaEstepaInteractiva";
export default function RutaEstepa() {
  return <section aria-labelledby="ruta-estepa-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Estepa a pie · 5 paradas</p>
    <h3 id="ruta-estepa-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Torre de la Victoria al Cerro de San Cristóbal</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la Torre de la Victoria, sube hacia San Francisco y continúa por la Alcazaba y Santa María hasta Santa Clara. El paseo termina en la parte alta; puedes volver después al centro para comer o visitar un obrador.</p>
    <RutaEstepaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Hay pendientes entre el centro y el cerro y puede haber escaleras en los monumentos. Google Maps calcula las calles, distancia y tiempo a pie; añade el tiempo de visitas y pausas. El recorrido exterior y las entradas se organizan por separado. Confirma los horarios estacionales, la reserva de visitas guiadas y las inclusiones del bono turístico: Santa Clara y San Francisco tienen condiciones propias.</p>
    <a href="https://www.estepa.es/export/sites/estepa/.galleries/DOCUMENTOS-general/Turismoplanos/Oferta-turistica-Estepa.pdf" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline">Consultar la oferta y los horarios oficiales de Estepa ↗</a>
  </section>;
}
