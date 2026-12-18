import Link from "next/link";
const sabores = [
  {
    "titulo": "Verduras y cocina de temporada",
    "texto": "El recetario del Ayuntamiento incluye cardo y berza. Busca las elaboraciones que se ofrezcan ese día y pregunta por los ingredientes y la temporada; no todas las recetas tradicionales tienen por qué estar disponibles en cualquier carta."
  },
  {
    "titulo": "Guisos y sabores del recetario local",
    "texto": "El ajoarriero con caracoles y el calderete aparecen entre las recetas municipales. Puedes tomarlos como referencia para elegir una comida por libre, comprobando antes la oferta, el precio y las raciones de cada establecimiento."
  },
  {
    "titulo": "Una pausa dulce",
    "texto": "Los buñuelos de caña forman parte del recetario publicado por el municipio. Pregunta en pastelerías y comercios por las elaboraciones del día y sus ingredientes si quieres llevar algo para el camino o terminar la comida con un dulce."
  },
  {
    "titulo": "La cultura del vino de Navarra",
    "texto": "Enozentrum permite acercarse a esta tradición desde el casco histórico. Visitar una bodega o participar en una cata exige comprobar ubicación, calendario, reserva y condiciones; no está incluido en el paseo. También puedes organizar toda la jornada sin consumir alcohol."
  }
];
export default function GastronomiaOlite({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "olite"} aria-labelledby="gastronomia-olite-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Olite</p>
    <h2 id="gastronomia-olite-titulo" className="mt-3 text-3xl font-bold text-slate-900">Verduras, guisos y cultura del vino en Olite</h2>
    <p className="mt-4 leading-7 text-slate-700">Haz una pausa entre las iglesias, las plazas y el palacio para conocer la cocina de Olite. El recetario municipal y la cultura del vino de Navarra sirven de punto de partida para elegir por libre dónde comer o comprar, según la oferta del día.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta el <a href="https://www.olite.es/turismo/gastronomia/" target="_blank" rel="noopener noreferrer" className={enlace}>recetario del Ayuntamiento</a> y su <a href="https://www.olite.es/turismo/comer-y-dormir/donde-comer/" target="_blank" rel="noopener noreferrer" className={enlace}>directorio de establecimientos</a>. Confirma carta, disponibilidad, precios y reserva con el local. Las comidas, compras y actividades se pagan y organizan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#olite" className={enlace}>Ver Olite en la guía gastronómica de España</Link> : <Link href="/que-hacer/olite#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Olite</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 18/12/2026: Ayuntamiento de Olite y <a href="https://www.rutadelvinodenavarra.com/lugares/museo-de-la-vina-y-el-vino-de-navarra/" target="_blank" rel="noopener noreferrer" className={enlace}>Ruta del Vino de Navarra · Enozentrum</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
