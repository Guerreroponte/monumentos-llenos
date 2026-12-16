import Link from "next/link";
const sabores = [
  {
    "titulo": "El embutido de Requena",
    "texto": "La longaniza, la güeña y la morcilla forman parte de la tradición local. Pregunta por las variedades y su elaboración en carnicerías o restaurantes; puedes elegir una compra para llevar o probarlas en la mesa, según la oferta del día."
  },
  {
    "titulo": "Ajoarriero, morteruelo y cocina de interior",
    "texto": "Valencia Turismo destaca estas elaboraciones junto al arroz de matanza y los bollos con magras y sardinas. Mira la carta antes de elegir y pregunta por los platos disponibles, las raciones y los ingredientes si necesitas adaptar la comida."
  },
  {
    "titulo": "Una pausa dulce",
    "texto": "El turroncillo, el pan bendito y las empanadillas de boniato o chocolate aparecen entre las referencias de la repostería requenense. Consulta qué se elabora ese día y cómo conservarlo si quieres llevar algo a casa."
  },
  {
    "titulo": "La cultura del vino, a tu ritmo",
    "texto": "El Museo del Vino ayuda a conocer la historia de la viticultura local. Si además quieres visitar una bodega o hacer una cata, consulta reserva, ubicación, transporte y condiciones: son planes independientes del paseo. También puedes organizar toda la jornada sin consumir alcohol."
  }
];
export default function GastronomiaRequena({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "requena"} aria-labelledby="gastronomia-requena-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Requena</p>
    <h2 id="gastronomia-requena-titulo" className="mt-3 text-3xl font-bold text-slate-900">Embutidos, cocina de interior y sabores de Requena</h2>
    <p className="mt-4 leading-7 text-slate-700">Una pausa en el barrio de La Villa permite acercarse a los sabores del interior valenciano. Puedes combinar embutidos, platos tradicionales y repostería con la visita cultural, eligiendo por libre dónde comprar o comer.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta la <a href="https://turisme.dival.es/destino/requena/" target="_blank" rel="noopener noreferrer" className={enlace}>información gastronómica de Valencia Turismo</a> para conocer las especialidades locales. Confirma disponibilidad, precios y horarios con cada establecimiento. Las comidas, compras y actividades se pagan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#requena" className={enlace}>Ver Requena en la guía gastronómica de España</Link> : <Link href="/que-hacer/requena#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Requena</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 16/12/2026: <a href="https://turisme.dival.es/destino/requena/" target="_blank" rel="noopener noreferrer" className={enlace}>Valencia Turismo · Requena</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
