import Link from "next/link";
const sabores = [
  {
    "titulo": "Alubias a la bañezana",
    "texto": "La alubia es una de las señas gastronómicas de la comarca. La IGP Alubia de La Bañeza-León ampara las variedades plancheta, riñón, pinta y canela. Pregunta por los guisos disponibles y sus ingredientes; cada cocina tiene su elaboración y no todos los locales los sirven a diario."
  },
  {
    "titulo": "Ancas de rana en salsa bañezana",
    "texto": "Turismo municipal recoge las ancas de rana en salsa bañezana entre sus recetas tradicionales. Si te interesa probarlas, consulta antes la carta y su disponibilidad. Organiza la comida con el establecimiento y comprueba el precio de la ración y sus acompañamientos."
  },
  {
    "titulo": "Imperiales y yemas tostadas",
    "texto": "Para terminar con algo dulce, busca los imperiales y las yemas tostadas, dos referencias de la repostería local. Una parada en una pastelería puede encajar al finalizar el paseo. Pregunta por los ingredientes, la conservación y las especialidades disponibles ese día."
  },
  {
    "titulo": "Una pausa de pinchos o una compra para llevar",
    "texto": "Adapta la pausa al tiempo que tengas: puedes elegir una comida sentada o consultar la oferta de pinchos y raciones. Para llevarte alubias o dulces, compara formatos, ingredientes y conservación. El recorrido no incluye consumiciones, compras ni reservas en establecimientos concretos."
  }
];
export default function GastronomiaLaBaneza({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "la-baneza"} aria-labelledby="gastronomia-la-baneza-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · La Bañeza</p>
    <h2 id="gastronomia-la-baneza-titulo" className="mt-3 text-3xl font-bold text-slate-900">Alubias, cocina bañezana e imperiales</h2>
    <p className="mt-4 leading-7 text-slate-700">Completa el paseo por el centro con la cocina de La Bañeza y una parada para descubrir sus dulces. Elige la comida según la carta y los horarios, dejando tiempo para llegar a tu evento o continuar la visita.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Las comidas y compras se pagan por separado. Consulta precios, reserva y opciones para tus necesidades alimentarias con el local.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#la-baneza" className={enlace}>Ver La Bañeza en la guía gastronómica de España</Link> : <Link href="/que-hacer/la-baneza#guia-local" className={enlace}>Ver la guía local y la ruta a pie de La Bañeza</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 29/12/2026: <a href="https://www.turismolabaneza.es/gastronomia" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de La Bañeza · gastronomía</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
