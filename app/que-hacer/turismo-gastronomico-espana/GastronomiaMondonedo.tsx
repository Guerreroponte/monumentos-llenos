import Link from "next/link";
const sabores = [
  {
    "titulo": "La tarta de Mondoñedo",
    "texto": "Turismo de Galicia describe una elaboración que combina almendra, cabello de ángel, bizcocho y hojaldre, rematada con fruta confitada. Pregunta por las porciones y formatos disponibles en las confiterías. Si la compras para llevar, consulta ingredientes, conservación y transporte; cada obrador puede ofrecer tamaños y presentaciones diferentes."
  },
  {
    "titulo": "Pan y tradición de hornos",
    "texto": "La guía del paseo dedica una parte a los hornos de las calles Bispo Sarmiento y Guevara y a la tradición panadera de la ciudad. Una compra en el centro permite conocer qué se elabora ese día. Pregunta por las variedades de pan y por su conservación si vas a continuar el viaje después de visitar Os Muíños."
  },
  {
    "titulo": "Empanadas y bollería",
    "texto": "Las empanadas y la bollería aparecen también entre las referencias de la guía turística. Puedes plantearlas como parte de una comida o como compra para llevar, según la oferta del establecimiento. Confirma los rellenos, los ingredientes y el tamaño antes de elegir, especialmente si vas a compartir o tienes alguna necesidad alimentaria."
  },
  {
    "titulo": "Una mesa entre la catedral y Os Muíños",
    "texto": "Organiza la comida según el punto del paseo en el que te encuentres y los horarios de las visitas que quieras añadir. Mira la carta y pregunta por las especialidades disponibles y el horario de cocina. Si eliges un local alejado del final de la ruta, calcula también el tiempo de regreso y confirma si necesitas reservar."
  }
];
export default function GastronomiaMondonedo({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "mondonedo"} aria-labelledby="gastronomia-mondonedo-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Mondoñedo</p>
    <h2 id="gastronomia-mondonedo-titulo" className="mt-3 text-3xl font-bold text-slate-900">Tarta, pan y sabores de Mondoñedo</h2>
    <p className="mt-4 leading-7 text-slate-700">El paseo por la ciudad episcopal también permite acercarse a una tradición de hornos, pan y repostería. La tarta de Mondoñedo es su referencia más conocida, pero puedes combinar la pausa dulce con otras elaboraciones locales y una comida por libre.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta la <a href="https://www.turismo.gal/osdam/filestore/1/6/4/6/7_85d01a10d18b8f3/16467_af9c25ddde661a8.pdf" target="_blank" rel="noopener noreferrer" className={enlace}>guía de Turismo de Galicia</a> para conocer las especialidades locales y elige según ubicación, carta y horario. Confirma precios y reserva con el local. Las comidas y compras se pagan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#mondonedo" className={enlace}>Ver Mondoñedo en la guía gastronómica de España</Link> : <Link href="/que-hacer/mondonedo#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Mondoñedo</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 15/12/2026: <a href="https://www.turismo.gal/osdam/filestore/1/6/4/6/7_85d01a10d18b8f3/16467_af9c25ddde661a8.pdf" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de Galicia · Mondoñedo, un paseo de historia y vida</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
