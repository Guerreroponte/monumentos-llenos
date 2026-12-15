import Link from "next/link";
const sabores = [
  {
    "titulo": "Empanadas y pan",
    "texto": "La información municipal destaca las empanadas y el pan cocido en horno de leña, y menciona la empanada de iscos o de huesos entre las especialidades locales. Pregunta por los rellenos y las elaboraciones del día. Si compras una pieza para llevar, consulta ingredientes, conservación y tamaño para elegir la que encaje con tu viaje."
  },
  {
    "titulo": "Pulpo á feira",
    "texto": "El pulpo á feira forma parte de las referencias gastronómicas de Monforte. Busca dónde lo sirven ese día y confirma el formato de la ración y sus acompañamientos. Una pausa para comer puede encajar después del paseo por el Cabe; deja tiempo suficiente si quieres continuar con un pase guiado en los Escolapios."
  },
  {
    "titulo": "Tapas y producto de temporada",
    "texto": "El turismo municipal también destaca la tradición de las tapas y una cocina con carnes, verduras, quesos y setas. La propuesta concreta cambia según la estación y el local. Mira la carta, pregunta por las especialidades de la casa y confirma las condiciones de las tapas antes de pedir; no todos los establecimientos funcionan de la misma manera."
  },
  {
    "titulo": "Larpeira para la pausa dulce",
    "texto": "La larpeira es una de las elaboraciones dulces que recoge la información gastronómica de la ciudad. Puedes preguntar por ella en los establecimientos que elaboren repostería y comprobar su disponibilidad. Si la compras para compartir o llevar, consulta el tamaño y los ingredientes, especialmente cuando haya alergias o necesidades alimentarias."
  }
];
export default function GastronomiaMonforteDeLemos({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "monforte-de-lemos"} aria-labelledby="gastronomia-monforte-de-lemos-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Monforte de Lemos</p>
    <h2 id="gastronomia-monforte-de-lemos-titulo" className="mt-3 text-3xl font-bold text-slate-900">Empanadas, pulpo y larpeira en Monforte de Lemos</h2>
    <p className="mt-4 leading-7 text-slate-700">Combina las calles históricas y los museos de Monforte con una pausa para conocer su cocina. Las empanadas, el pulpo y la repostería local ofrecen varias formas de sentarse a la mesa o llevarse un sabor del viaje.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta la <a href="https://www.monfortedelemos.es/turismo/?q=es/gastronomia" target="_blank" rel="noopener noreferrer" className={enlace}>información gastronómica de Turismo municipal</a> y elige según ubicación, carta y horario. Confirma precios y reserva con el local. Las comidas, compras y entradas de los monumentos se pagan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#monforte-de-lemos" className={enlace}>Ver Monforte de Lemos en la guía gastronómica de España</Link> : <Link href="/que-hacer/monforte-de-lemos#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Monforte de Lemos</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 15/12/2026: <a href="https://www.monfortedelemos.es/turismo/?q=es/gastronomia" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de Monforte de Lemos · gastronomía</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
