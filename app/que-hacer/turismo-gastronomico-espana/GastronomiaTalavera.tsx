import Link from "next/link";
const sabores = [
  {
    "titulo": "Carillas y migas",
    "texto": "Las carillas, pequeñas judías que se preparan en guisos, y las migas son dos referencias de la cocina talaverana. Pregunta por la elaboración del día y por sus ingredientes, especialmente si llevan embutidos o si necesitas adaptar la comida."
  },
  {
    "titulo": "Huerta y quesos de la zona",
    "texto": "La huerta y los quesos frescos o curados forman parte de la oferta gastronómica recogida por Turismo municipal. Elige según la temporada y la carta. Una compra para llevar puede encajar al finalizar el paseo; consulta conservación e ingredientes."
  },
  {
    "titulo": "Asados y platos de caza",
    "texto": "En las propuestas tradicionales aparecen asados y preparaciones de venado, conejo o perdiz. Su disponibilidad depende de cada establecimiento. Comprueba la carta, el precio y el tamaño de las raciones antes de pedir; no se garantiza un menú concreto con el recorrido."
  },
  {
    "titulo": "Caridades y dulces de Mondas",
    "texto": "Las caridades y los dulces de Mondas son referencias de la repostería local. Busca una pastelería y consulta qué especialidades tiene ese día. Las elaboraciones ligadas a una fiesta pueden tener disponibilidad limitada; pregunta antes de contar con ellas para una compra."
  }
];
export default function GastronomiaTalavera({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "talavera-de-la-reina"} aria-labelledby="gastronomia-talavera-de-la-reina-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Talavera de la Reina</p>
    <h2 id="gastronomia-talavera-de-la-reina-titulo" className="mt-3 text-3xl font-bold text-slate-900">Carillas, cocina de la tierra y dulces de Mondas</h2>
    <p className="mt-4 leading-7 text-slate-700">Completa el paseo entre el Prado y la Plaza del Pan con una mesa de cocina talaverana o una parada en una pastelería. Organiza la comida según la carta y el horario de cada local.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Las comidas y compras se pagan por separado. Consulta precios, reserva y opciones para tus necesidades alimentarias con el local.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#talavera-de-la-reina" className={enlace}>Ver Talavera de la Reina en la guía gastronómica de España</Link> : <Link href="/que-hacer/talavera-de-la-reina#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Talavera de la Reina</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 29/12/2026: <a href="https://turismotalavera.com/wp-content/uploads/2025/08/LIBRO-CONJUNTO-HISTORICO-TALAVERA.pdf" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de Talavera · guía del conjunto histórico, gastronomía</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
