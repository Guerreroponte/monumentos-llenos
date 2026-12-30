import Link from "next/link";
const sabores = [
  {
    "titulo": "Papas arrugadas y mojos",
    "texto": "Las papas arrugadas con mojo rojo o verde son una buena forma de empezar a conocer la cocina canaria. Pregunta por las variedades disponibles y los ingredientes de cada salsa. Puedes compartir una ración y ajustar el resto de la comida al apetito y al tiempo que tengas."
  },
  {
    "titulo": "Gofio y cocina canaria",
    "texto": "El gofio se elabora con cereales tostados y aparece en preparaciones dulces y saladas. Busca el escaldón en la carta si quieres probar una elaboración tradicional. Consulta qué caldo e ingredientes utiliza la cocina; la receta y los acompañamientos pueden cambiar según el establecimiento."
  },
  {
    "titulo": "Pescado y producto de La Recova",
    "texto": "El mercado permite descubrir producto local y organizar una compra o una pausa durante su apertura. En las cartas de la isla aparecen pescados como vieja, sama o cherne, según disponibilidad. Pregunta por la captura del día, el precio y la preparación antes de elegir."
  },
  {
    "titulo": "Quesos y un final dulce",
    "texto": "Los quesos de cabra y oveja y la repostería canaria pueden completar la pausa. Consulta la oferta del día: quesillo, fruta o dulces de temporada son opciones para compartir. Si compras para llevar, pregunta por ingredientes y conservación antes de continuar el paseo o acudir a un evento."
  }
];
export default function GastronomiaSantaCruz({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "santa-cruz-de-tenerife"} aria-labelledby="gastronomia-santa-cruz-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Santa Cruz de Tenerife</p>
    <h2 id="gastronomia-santa-cruz-titulo" className="mt-3 text-3xl font-bold text-slate-900">Papas, mojos y sabores de La Recova</h2>
    <p className="mt-4 leading-7 text-slate-700">Completa la visita a Santa Cruz con una pausa para conocer la cocina de Tenerife. Aprovecha el paso por La Recova o elige una mesa en el centro según los horarios y la carta, dejando margen para continuar la ruta o llegar a tu evento.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Las comidas y compras se pagan por separado. Consulta precios, reserva y opciones para tus necesidades alimentarias con el local.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#santa-cruz-de-tenerife" className={enlace}>Ver Santa Cruz en la guía gastronómica de España</Link> : <Link href="/que-hacer/santa-cruz-de-tenerife#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Santa Cruz de Tenerife</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 30/12/2026: <a href="https://www.webtenerife.com/elblog/2026/10/guia-de-gastronomia-vino-y-mercados-locales-de-tenerife" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de Tenerife · gastronomía y mercados locales</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
