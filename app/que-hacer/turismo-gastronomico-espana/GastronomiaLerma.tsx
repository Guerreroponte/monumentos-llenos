import Link from "next/link";
const sabores = [
  {
    "titulo": "Lechazo asado en horno de leña",
    "texto": "El directorio del CIT y la información gastronómica de Bodegas Lerma destacan este plato. Consulta si necesita reserva o encargo, cómo se sirven las raciones, el acompañamiento y el precio antes de sentarte."
  },
  {
    "titulo": "Morcilla y cocina de Burgos",
    "texto": "La morcilla de Burgos aparece entre las referencias gastronómicas de la zona. Busca su elaboración en la carta o en comercios y pregunta por ingredientes, preparación y conservación si quieres llevar producto a casa."
  },
  {
    "titulo": "Una pausa dulce",
    "texto": "Deja espacio para un postre o una compra en los comercios del casco histórico. El restaurante del Parador anuncia dulcería artesanal propia; confirma la oferta del día y los ingredientes, sin dar por hecho que cualquier elaboración esté siempre disponible."
  },
  {
    "titulo": "La tradición del Arlanza",
    "texto": "El Consejo Regulador recoge bodegas de la zona que reciben visitas. Consulta ubicación, reserva y condiciones si quieres añadir una bodega o una cata: exigen su propio tiempo y desplazamiento y no forman parte del recorrido urbano. También puedes organizar toda la jornada sin consumir alcohol."
  }
];
export default function GastronomiaLerma({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "lerma"} aria-labelledby="gastronomia-lerma-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Lerma</p>
    <h2 id="gastronomia-lerma-titulo" className="mt-3 text-3xl font-bold text-slate-900">Lechazo, cocina burgalesa y vinos del Arlanza en Lerma</h2>
    <p className="mt-4 leading-7 text-slate-700">Combina el paseo por la villa ducal con una comida por libre. Los asados, la morcilla y la tradición de los vinos del Arlanza permiten acercarse a los sabores de Lerma, eligiendo dónde comer o comprar según la carta, el presupuesto y el tiempo disponible.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta el <a href="https://www.citlerma.com/donde-comer/" target="_blank" rel="noopener noreferrer" className={enlace}>directorio de establecimientos del CIT</a> y la <a href="https://bodegaslerma.com/gastronomia/" target="_blank" rel="noopener noreferrer" className={enlace}>información gastronómica de Bodegas Lerma</a>. Confirma carta, disponibilidad, precios y reserva con el local. Las comidas, compras y actividades se pagan y organizan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#lerma" className={enlace}>Ver Lerma en la guía gastronómica de España</Link> : <Link href="/que-hacer/lerma#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Lerma</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 18/12/2026: CIT Lerma, Bodegas Lerma, <a href="https://arlanza.org/bodegas-productores/tinto-lerma/" target="_blank" rel="noopener noreferrer" className={enlace}>Consejo Regulador D.O. Arlanza</a> y <a href="https://paradores.es/es/restaurante-mayorazgo-parador-de-lerma" target="_blank" rel="noopener noreferrer" className={enlace}>restaurante del Parador</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
