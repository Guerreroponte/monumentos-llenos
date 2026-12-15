import RutaMonforteDeLemosInteractiva from "./RutaMonforteDeLemosInteractiva";
export default function RutaMonforteDeLemos() {
  return <section aria-labelledby="ruta-monforte-de-lemos-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Monforte de Lemos a pie · 5 paradas</p>
    <h3 id="ruta-monforte-de-lemos-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Torre del Homenaje al Cabe y los Escolapios</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en el entorno de San Vicente, contempla el exterior de la Torre del Homenaje y baja por Santa María da Régoa hacia el Puente Viejo. Continúa por el Museo de Arte Sacro de las Clarisas y termina en los Escolapios, con margen para una pausa gastronómica.</p>
    <RutaMonforteDeLemosInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">La Torre del Homenaje figura cerrada temporalmente en Turismo Ribeira Sacra: esta ruta propone su exterior y no incluye subida. El descenso desde San Vicente tiene pendientes y tramos de piedra; revisa el itinerario si necesitas evitar escaleras. Los números sitúan las cinco paradas y Google Maps calcula las calles, distancia y tiempo a pie; añade las visitas y descansos. El museo de las Clarisas cierra los lunes y los Escolapios tienen pases guiados limitados en invierno. Confirma las aperturas antes de salir.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://turismo.ribeirasacra.org/museo-torre-del-homenaje" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Aviso de la torre ↗</a> · <a href="https://clarisasmonforte.es/es/contacto" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Horarios de las Clarisas ↗</a> · <a href="https://www.fundacioncolegionsdelaantigua.org/visita-a-la-zona-monumental/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Visitas a los Escolapios ↗</a></p>
  </section>;
}
