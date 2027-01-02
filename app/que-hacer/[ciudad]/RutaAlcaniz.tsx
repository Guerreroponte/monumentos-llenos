import RutaAlcanizInteractiva from "./RutaAlcanizInteractiva";

export default function RutaAlcaniz() {
  return <section aria-labelledby="ruta-alcaniz-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Alcañiz a pie · 5 paradas en el centro</p>
    <h3 id="ruta-alcaniz-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Plaza de España a la Glorieta</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la Plaza de España, observa el Ayuntamiento y la Lonja, acércate a Santa María y termina ante la Fuente de los 72 Caños. Google Maps calcula unos 700 metros y 10 minutos de marcha entre estas cinco paradas, sin visitas ni descansos. Las tres primeras están juntas en la plaza: dedica tiempo a observar cada edificio.</p>
    <RutaAlcanizInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El paseo propone exteriores. La iglesia, la sacristía, la torre gótica y los pasadizos tienen condiciones de acceso diferentes; consulta con Turismo y reserva las visitas guiadas. Los números sitúan las paradas y Google Maps actualiza el trazado a pie, la distancia y el tiempo. En la Glorieta, contempla la fuente como patrimonio, sin dar por potable el agua.</p>
    <div className="mt-5 rounded-xl border border-orange-200 bg-white p-4">
      <h4 className="font-bold text-slate-900">Amplía la visita: Castillo de los Calatravos</h4>
      <p className="mt-2 text-sm leading-6 text-slate-600">El castillo ocupa la loma de Pui Pinos y queda fuera de los 700 metros del paseo. La subida tiene pendiente. Para conocer las pinturas góticas y el conjunto patrimonial, consulta las visitas y reserva con la oficina municipal de Turismo, 978 83 12 13. El alojamiento y los servicios del Parador se gestionan por separado.</p>
      <a href="https://turismo.alcaniz.es/es/p/10-castillo-de-la-orden-de-calatrava" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-orange-700 underline">Visitas e información oficial del castillo ↗</a>
    </div>
  </section>;
}
