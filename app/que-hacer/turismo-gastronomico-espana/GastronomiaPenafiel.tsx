import Link from "next/link";

const sabores = [
  { titulo: "Lechazo asado al horno de leña", texto: "ACEVIN destaca el lechazo asado como una de las señas gastronómicas de Peñafiel. Si quieres dedicarle la comida, consulta el asador, la ración, el precio y la reserva antes de organizar las visitas. Deja tiempo para disfrutarlo sin tener que correr al siguiente plan." },
  { titulo: "La cultura de la Ribera del Duero", texto: "Peñafiel permite acercarse al mundo del vino a través del Museo Provincial del Vino, instalado en el castillo. Las visitas a bodegas y sus actividades tienen reservas y ubicaciones propias. Puedes conocer el patrimonio y la elaboración sin incluir una degustación; comprueba las modalidades con el organizador." },
  { titulo: "Una pausa según tu día", texto: "Para un paseo breve, elige una tapa, una comida o una compra local según la oferta del día. Pregunta por los ingredientes y las opciones alimentarias en cada establecimiento. Reserva margen para volver al centro desde el castillo o llegar a tu evento; las consumiciones y las entradas se organizan por separado." },
];

export default function GastronomiaPenafiel({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "penafiel"} aria-labelledby="gastronomia-penafiel-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Peñafiel</p>
    <h2 id="gastronomia-penafiel-titulo" className="mt-3 text-3xl font-bold text-slate-900">Lechazo y cultura de la Ribera del Duero</h2>
    <p className="mt-4 leading-7 text-slate-700">Completa el paseo por Peñafiel con una comida tranquila o una pausa entre visitas. La cocina local y el patrimonio del vino ofrecen dos formas de conocer la villa, con tiempos y reservas que conviene planificar por separado.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#penafiel" className={enlace}>Ver Peñafiel en la guía gastronómica de España</Link> : <Link href="/que-hacer/penafiel#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Peñafiel</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 02/01/2027: <a href="https://www.acevin.es/penafiel" target="_blank" rel="noopener noreferrer" className={enlace}>ACEVIN · Peñafiel y gastronomía</a> y <a href="https://www.penafiel.es/castillo-de-penafiel" target="_blank" rel="noopener noreferrer" className={enlace}>Ayuntamiento · Castillo y Museo Provincial del Vino</a>. Los consejos de organización son propuestas de Lugares Llenos.</p>
  </section>;
}
