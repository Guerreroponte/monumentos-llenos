import Link from "next/link";
const sabores = [
  {
    "titulo": "Papas, mojos y cocina canaria",
    "texto": "Las papas con mojo y la carne de cochino forman parte de los sabores que la web turística municipal propone para acercarse a la cocina de La Laguna. Elige según la carta del día y pregunta por los ingredientes y el tamaño de las raciones."
  },
  {
    "titulo": "Gofio y producto del mercado",
    "texto": "Los cereales, los molinos de gofio y el Mercado Municipal ayudan a entender la relación de la ciudad con sus productos. Puedes añadir una visita al mercado fuera de las cinco paradas de la ruta. Comprueba la apertura y consulta con cada puesto qué elaboraciones tiene disponibles."
  },
  {
    "titulo": "Vinos de Tenerife",
    "texto": "El vino es otra de las referencias gastronómicas señaladas por Turismo de La Laguna. Si te interesa, pregunta por las opciones y precios de la carta. Una copa o una cata se organiza por separado: no forma parte del paseo monumental."
  },
  {
    "titulo": "Laguneros para una pausa dulce",
    "texto": "Los laguneros son hojaldres en forma de rosca rellenos de cabello de ángel. Busca esta especialidad en las dulcerías y consulta disponibilidad e ingredientes antes de comprar. Puede ser una pausa al terminar el museo o antes de volver al recinto de tu evento."
  }
];
export default function GastronomiaLaLaguna({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "san-cristobal-de-la-laguna"} aria-labelledby="gastronomia-san-cristobal-de-la-laguna-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · San Cristóbal de La Laguna</p>
    <h2 id="gastronomia-san-cristobal-de-la-laguna-titulo" className="mt-3 text-3xl font-bold text-slate-900">Papas con mojo, gofio y dulces laguneros</h2>
    <p className="mt-4 leading-7 text-slate-700">Combina el paseo por el casco histórico con una mesa de cocina canaria o una parada en una dulcería. Organiza la comida según la carta y el horario de cada establecimiento.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Las comidas y compras se pagan por separado. Consulta precios, reserva y opciones para tus necesidades alimentarias con el local.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#san-cristobal-de-la-laguna" className={enlace}>Ver San Cristóbal de La Laguna en la guía gastronómica de España</Link> : <Link href="/que-hacer/san-cristobal-de-la-laguna#guia-local" className={enlace}>Ver la guía local y la ruta a pie de San Cristóbal de La Laguna</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 29/12/2026: <a href="https://turismo.aytolalaguna.es/la-laguna-urbana/" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de La Laguna · vida local y gastronomía</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
