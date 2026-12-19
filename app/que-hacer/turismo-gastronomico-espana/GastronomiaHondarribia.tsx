import Link from "next/link";
const sabores = [
  {
    "titulo": "Pintxos para descubrir a tu ritmo",
    "texto": "Los pintxos forman parte de la oferta gastronómica de Hondarribia. Compara las propuestas de cada barra y pregunta por las elaboraciones disponibles antes de pedir."
  },
  {
    "titulo": "Cocina ligada al mar",
    "texto": "La tradición marinera se refleja en la cocina local. Consulta qué pescados ofrece cada restaurante ese día y cómo los prepara, sin dar por supuesto un plato fijo todo el año."
  },
  {
    "titulo": "Producto de temporada",
    "texto": "La información turística también destaca carnes, verduras y postres. Revisa la carta del día, confirma los ingredientes y pregunta por las opciones que encajen con tus necesidades."
  },
  {
    "titulo": "Una pausa después del paseo",
    "texto": "Puedes buscar una comida tranquila o una parada breve en La Marina. Comprueba horarios, precios y disponibilidad con el establecimiento; en días concurridos conviene consultar si necesitas reservar."
  }
];
export default function GastronomiaHondarribia({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "hondarribia"} aria-labelledby="gastronomia-hondarribia-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Hondarribia</p>
    <h2 id="gastronomia-hondarribia-titulo" className="mt-3 text-3xl font-bold text-slate-900">Qué comer en Hondarribia: pintxos y cocina marinera</h2>
    <p className="mt-4 leading-7 text-slate-700">Combina el paseo con una pausa gastronómica a tu medida. Elige cuánto tiempo y presupuesto quieres dedicar a la comida antes de comparar las opciones.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta <a href="https://www.bidasoaturismo.com/donde-comer-hondarribia/" target="_blank" rel="noopener noreferrer" className={enlace}>dónde comer en Hondarribia en Bidasoa Turismo</a> para explorar la oferta local. Las comidas, compras y reservas se pagan y organizan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#hondarribia" className={enlace}>Ver Hondarribia en la guía gastronómica de España</Link> : <Link href="/que-hacer/hondarribia#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Hondarribia</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 19/12/2026: <a href="https://www.bidasoaturismo.com/donde-comer-hondarribia/" target="_blank" rel="noopener noreferrer" className={enlace}>Bidasoa Turismo</a> y <a href="https://hondarribiaturismo.com/" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de Hondarribia</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
