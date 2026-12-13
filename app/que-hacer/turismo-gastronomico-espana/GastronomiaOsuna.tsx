import Link from "next/link";
export default function GastronomiaOsuna({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "osuna"} aria-labelledby="gastronomia-osuna-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Osuna</p>
    <h2 id="gastronomia-osuna-titulo" className="mt-3 text-3xl font-bold text-slate-900">Ardoria, cocina de cuchara y dulces conventuales</h2>
    <p className="mt-4 leading-7 text-slate-700">Combina el paseo monumental con una comida en el centro. La cocina de Osuna tiene platos que ayudan a conocer la localidad a través de sus productos y elaboraciones. Elige según la temporada y la carta del establecimiento.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      <div><h3 className="text-xl font-bold text-slate-900">Ardoria y aceite de oliva</h3><p className="mt-2 leading-7 text-slate-700">La ardoria figura entre las especialidades que destaca Turismo de Osuna, junto al aceite de oliva de la localidad. Pregunta por la versión de la casa y aprovecha la comida para conocer qué aceite utilizan y de dónde procede.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Cocido y tagarninas</h3><p className="mt-2 leading-7 text-slate-700">El cocido ursaonés y el guiso de tagarninas son dos propuestas de la cocina tradicional recogidas por el Ayuntamiento. Busca si aparecen en el menú del día: su presencia depende de la temporada y de cada cocina.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Repapalillas de bacalao</h3><p className="mt-2 leading-7 text-slate-700">Las repapalillas de bacalao son otra especialidad local señalada por Turismo. Pueden ser una forma de empezar la comida o compartir sabores; confirma la elaboración y el tamaño de la ración al pedir.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Dulces de convento</h3><p className="mt-2 leading-7 text-slate-700">La tradición dulce incluye las gachas de San Arcadio, las aldeanas y las especialidades de los conventos de la Encarnación, la Concepción y San Pedro. Consulta horarios de venta y productos disponibles si quieres llevar algo del paseo.</p></div>
    </div>
    <p className="mt-6 leading-7 text-slate-700">El <a href="https://turismodeosuna.es/donde-comer-2-2/" target="_blank" rel="noopener noreferrer" className={enlace}>directorio municipal de dónde comer</a> permite elegir restaurante y contactar directamente. Las comidas y las compras se pagan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#osuna" className={enlace}>Ver Osuna en la guía gastronómica de España</Link> : <Link href="/que-hacer/osuna#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Osuna</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 13/12/2026: <a href="https://turismodeosuna.es/osuna-artesana-y-gastronomica/" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de Osuna</a> y <a href="https://www.osuna.es/es/turismo/conoce-osuna/osuna-artesana-y-gastronomica/" target="_blank" rel="noopener noreferrer" className={enlace}>Ayuntamiento · gastronomía y dulces tradicionales</a>.</p>
  </section>;
}
