import Link from "next/link";

const sabores = [
  { titulo: "Torta de pimiento y cocina local", texto: "La torta de pimiento, que puede acompañarse de atún o jamón, es una de las especialidades que destaca Turismo municipal. Para una comida más larga, pregunta por propuestas como el cordero a la pastora, las alubias con perdiz o los platos de la huerta, según la oferta del día." },
  { titulo: "Tortas de alma y pastas tradicionales", texto: "La repostería local incluye tortas de alma, mantecados y almendrados. Algunas elaboraciones están ligadas a fiestas concretas, como la torta de Pascua o las tetas de Santa Águeda. Consulta la disponibilidad de temporada y los ingredientes en cada obrador." },
  { titulo: "Productos del Bajo Aragón", texto: "El aceite de oliva del Bajo Aragón, el jamón de Teruel y el melocotón de Calanda permiten conocer el territorio a través de sus productos. Pregunta por el origen y la temporada cuando compres o elijas un plato. Organiza las reservas y la comida con margen si después tienes una visita guiada o un evento." },
];

export default function GastronomiaAlcaniz({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "alcaniz"} aria-labelledby="gastronomia-alcaniz-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Alcañiz</p>
    <h2 id="gastronomia-alcaniz-titulo" className="mt-3 text-3xl font-bold text-slate-900">Tortas, huerta y sabores del Bajo Aragón</h2>
    <p className="mt-4 leading-7 text-slate-700">Completa el paseo por Alcañiz con una pausa de panadería, una compra de producto local o una comida tranquila. Elige según tu tiempo y consulta las opciones alimentarias en cada establecimiento.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- El regreso completo evita duplicar el fragmento al volver desde el artículo. */}
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#alcaniz" className={enlace}>Ver Alcañiz en la guía gastronómica de España</Link> : <a href="/que-hacer/alcaniz#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Alcañiz</a>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 02/01/2027: <a href="https://turismo.alcaniz.es/es/p/18-gastronomia" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo municipal · Gastronomía de Alcañiz</a>. Los consejos de organización son propuestas de Lugares Llenos.</p>
  </section>;
}
