import RutaBetanzosInteractiva from "./RutaBetanzosInteractiva";
export default function RutaBetanzos() {
  return <section aria-labelledby="ruta-betanzos-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Betanzos a pie · 5 paradas</p>
    <h3 id="ruta-betanzos-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Museo das Mariñas a las iglesias del casco histórico</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en el Museo das Mariñas, pasa por el monumento a los hermanos García Naveira y sube hacia Santiago. Continúa por Santa María do Azougue y termina en San Francisco, dejando una pausa para conocer la cocina local.</p>
    <RutaBetanzosInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El casco histórico tiene pendientes y tramos empedrados; lleva calzado cómodo y presta atención al suelo si llueve. Los números sitúan las cinco paradas: Google Maps calcula las calles, distancia y tiempo a pie, al que debes añadir las visitas. El museo pide cita previa los fines de semana. Las iglesias tienen aperturas diferentes y las de Santiago y Santa María son orientativas. Confirma las condiciones del día antes de contar con todos los interiores abiertos.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600">El <a href="https://turismo.betanzos.es/betanzos/parque-del-pasatiempo/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Parque del Pasatiempo está cerrado por restauración</a> según Turismo municipal y queda fuera de este paseo.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://bam.betanzos.gal/es/museo-2/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Información oficial del museo ↗</a> · <a href="https://untia.com/horarios-apertura-iglesias/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Aperturas de las iglesias ↗</a></p>
  </section>;
}
