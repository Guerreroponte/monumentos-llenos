import Link from "next/link";
const sabores = [
  {
    "titulo": "Merluza del pincho y cocina de pescado",
    "texto": "La guía municipal incluye la merluza del pincho, las caldeiradas y el bonito en rollo entre sus referencias gastronómicas. Pregunta por el pescado disponible y por la elaboración del día. Confirma si el precio corresponde a una ración, a una pieza o al peso antes de pedir, y deja tiempo para comer sin apurar una visita con horario."
  },
  {
    "titulo": "Marisco según disponibilidad",
    "texto": "El marisco es otra de las propuestas de la cocina local, con preparaciones como el salpicón recogidas en la guía turística. Compara la carta y pregunta qué productos hay ese día, cómo se sirven y cuál es su precio. La oferta cambia según la temporada y el establecimiento; la ruta monumental no incluye ninguna degustación."
  },
  {
    "titulo": "Empanadas y pastelones",
    "texto": "Las empanadas de distintos rellenos y los pastelones de pollo forman parte de las especialidades señaladas por el Concello. Pueden encajar en una comida o en una compra para llevar. Pregunta por los ingredientes, el tamaño y las condiciones de conservación, especialmente si vas a continuar el viaje después del paseo."
  },
  {
    "titulo": "Tartas y pan de los Apóstoles",
    "texto": "La tradición repostera incluye tartas de almendra, colinetas, rosquillas y almendrados. El pan de los Apóstoles está vinculado a la Semana Santa, por lo que conviene consultar su disponibilidad. Visitar una dulcería permite elegir según lo que se elabore ese día; comprueba ingredientes y conservación si compras para compartir o regalar."
  }
];
export default function GastronomiaViveiro({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "viveiro"} aria-labelledby="gastronomia-viveiro-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Viveiro</p>
    <h2 id="gastronomia-viveiro-titulo" className="mt-3 text-3xl font-bold text-slate-900">Pescado, empanadas y dulces de Viveiro</h2>
    <p className="mt-4 leading-7 text-slate-700">Combina el paseo por el casco histórico con una mesa de cocina marinera o una parada en las dulcerías de Viveiro. La guía municipal permite acercarse a una gastronomía que reúne productos del mar, elaboraciones saladas y repostería local.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta la <a href="https://viveiro.gal/storage/GUIA-GENERICA-CASTELLANO.pdf" target="_blank" rel="noopener noreferrer" className={enlace}>guía turística del Concello</a> para conocer las especialidades locales y elige según ubicación, carta y horario. Confirma precios y reserva con el local. Las comidas y compras se pagan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#viveiro" className={enlace}>Ver Viveiro en la guía gastronómica de España</Link> : <Link href="/que-hacer/viveiro#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Viveiro</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 15/12/2026: <a href="https://viveiro.gal/storage/GUIA-GENERICA-CASTELLANO.pdf" target="_blank" rel="noopener noreferrer" className={enlace}>Concello de Viveiro · guía turística, gastronomía en la página 34</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
