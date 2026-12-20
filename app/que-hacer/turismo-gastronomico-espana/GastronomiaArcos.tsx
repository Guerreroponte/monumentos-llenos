import Link from "next/link";
const sabores = [
  {
    "titulo": "Alboronía y cocina de la huerta",
    "texto": "Turismo municipal destaca la alboronía, los alcauciles rellenos y el ajo molinero. Pregunta por la versión de cada cocina, los ingredientes y la disponibilidad del día antes de pedir."
  },
  {
    "titulo": "Berza, guisos y productos de temporada",
    "texto": "La berza y los arroces caldosos forman parte del recetario arcense. Tagarninas y espárragos trigueros dependen de la temporada. Consulta qué platos se preparan y si requieren encargo."
  },
  {
    "titulo": "Bollo de Arcos y dulces conventuales",
    "texto": "El bollo de Semana Santa, los pestiños y las pastas de las Mercedarias son referencias de la repostería local. Confirma la elaboración disponible, los ingredientes y el horario de venta si quieres comprar para llevar."
  },
  {
    "titulo": "Una comida a tu ritmo",
    "texto": "Elige cuánto tiempo puedes dedicar a la mesa y compara carta, precio y ubicación antes de reservar. Deja margen para el regreso cuesta arriba y comunica tus necesidades alimentarias al establecimiento."
  }
];
export default function GastronomiaArcos({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "arcos-de-la-frontera"} aria-labelledby="gastronomia-arcos-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Arcos de la Frontera</p>
    <h2 id="gastronomia-arcos-titulo" className="mt-3 text-3xl font-bold text-slate-900">Qué comer en Arcos de la Frontera: huerta, guisos y dulces</h2>
    <p className="mt-4 leading-7 text-slate-700">Combina el paseo por el casco antiguo con una pausa para comer. Decide si prefieres una comida tranquila o una parada breve, teniendo en cuenta las visitas interiores y el tiempo de regreso.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta la <a href="https://www.turismoarcos.es/gastronomia/" target="_blank" rel="noopener noreferrer" className={enlace}>información gastronómica de Turismo de Arcos</a> para conocer el recetario local. Confirma carta, ubicación, precio y apertura directamente con el establecimiento. Las comidas, compras y reservas se organizan y pagan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#arcos-de-la-frontera" className={enlace}>Ver Arcos de la Frontera en la guía gastronómica de España</Link> : <Link href="/que-hacer/arcos-de-la-frontera#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Arcos de la Frontera</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 20/12/2026: <a href="https://www.turismoarcos.es/gastronomia/" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo municipal · gastronomía de Arcos</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
