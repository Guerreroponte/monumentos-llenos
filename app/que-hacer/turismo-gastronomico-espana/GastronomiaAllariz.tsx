import Link from "next/link";
const sabores = [
  {
    "titulo": "Almendrados, torta real y melindres",
    "texto": "La repostería es una buena primera parada. Pregunta en los obradores por los amendoados o almendrados, la torta real y los melindres. Elige porciones para el paseo o formatos para llevar y confirma ingredientes y conservación."
  },
  {
    "titulo": "Queixo do Rexo",
    "texto": "El queso de O Rexo figura entre los productos que destaca Turismo de Allariz. Busca su disponibilidad en comercios o cartas y pregunta por el producto servido. Visitar el lugar de elaboración exige organizar otro desplazamiento; no está incluido en la ruta urbana."
  },
  {
    "titulo": "Miel, castañas y productos de temporada",
    "texto": "La selección municipal incluye miel, derivados de la castaña, productos de huerta y embutidos. Puedes acercarte a esa despensa local mediante una compra o eligiendo un plato de temporada. La oferta cambia: consulta el origen y lo disponible ese día."
  },
  {
    "titulo": "Comer entre el centro y el río",
    "texto": "Decide dónde comer según el punto del paseo en el que estés. Revisa carta, precio y horario de cocina antes de sentarte; deja margen si vas a entrar en el museo. Si necesitas adaptar el menú, pregunta directamente al establecimiento."
  }
];
export default function GastronomiaAllariz({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "allariz"} aria-labelledby="gastronomia-allariz-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Allariz</p>
    <h2 id="gastronomia-allariz-titulo" className="mt-3 text-3xl font-bold text-slate-900">Almendrados, queso y sabores de Allariz</h2>
    <p className="mt-4 leading-7 text-slate-700">Después del casco histórico y del Arnoia, reserva un hueco para la repostería y los productos locales. Esta propuesta por libre te ayuda a elegir una pausa dulce, una compra para llevar o una comida según lo que encuentres abierto.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta <a href="https://www.allariz.gal/turismo/vive-allariz/allariz-sabe/" target="_blank" rel="noopener noreferrer" className={enlace}>Allariz Sabe, de Turismo municipal</a>, para conocer sus productos. Confirma disponibilidad, precios y reserva con el local. Las comidas y compras se pagan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#allariz" className={enlace}>Ver Allariz en la guía gastronómica de España</Link> : <Link href="/que-hacer/allariz#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Allariz</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 16/12/2026: <a href="https://www.allariz.gal/turismo/vive-allariz/allariz-sabe/" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de Allariz · Allariz Sabe</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
