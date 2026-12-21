import Link from "next/link";
const sabores = [
  {
    "titulo": "Migas e ibéricos",
    "texto": "Las migas y los embutidos forman parte del recetario que presenta Turismo de Llerena. Busca jamón, chorizo, salchichón o morcón en la carta y pregunta por el tamaño de las raciones antes de pedir para compartir."
  },
  {
    "titulo": "Caldereta y guisos",
    "texto": "La caldereta extremeña de cordero o cabrito es una de las referencias locales, junto a cocidos y potajes. Son platos para una pausa tranquila; confirma cuáles se preparan ese día y si requieren encargo."
  },
  {
    "titulo": "Los corazones de Santa Clara",
    "texto": "Turismo municipal destaca los dulces de las monjas de Santa Clara, con huevo, miel y almendra. Pregunta por la venta y la disponibilidad antes de acercarte al convento; confirma ingredientes y alérgenos directamente."
  },
  {
    "titulo": "Organizar la pausa",
    "texto": "Combina el paseo con una comida cerca del casco histórico. Revisa carta, precio, horario y ubicación antes de reservar. Si necesitas una opción vegetariana o una adaptación alimentaria, consulta qué pueden preparar y en qué condiciones."
  }
];
export default function GastronomiaLlerena({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "llerena"} aria-labelledby="gastronomia-llerena-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Llerena</p>
    <h2 id="gastronomia-llerena-titulo" className="mt-3 text-3xl font-bold text-slate-900">Qué comer en Llerena: ibéricos, guisos y dulces de Santa Clara</h2>
    <p className="mt-4 leading-7 text-slate-700">Combina el paseo por el casco histórico con una pausa para descubrir la cocina extremeña. Decide dónde comer después de confirmar las visitas interiores que quieras añadir al recorrido.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta la <a href="https://turismo.llerena.org/gastronomia/" target="_blank" rel="noopener noreferrer" className={enlace}>información gastronómica de Turismo de Llerena</a>. Las comidas, compras y reservas se organizan y pagan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#llerena" className={enlace}>Ver Llerena en la guía gastronómica de España</Link> : <Link href="/que-hacer/llerena#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Llerena</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 21/12/2026: <a href="https://turismo.llerena.org/gastronomia/" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo municipal · gastronomía de Llerena</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
