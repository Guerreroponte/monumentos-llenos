import Link from "next/link";

const sabores = [
  { titulo: "Merlets y montblanquins", texto: "Las pastelerías de Montblanc conservan especialidades locales como los merlets y los montblanquins. Busca una pequeña degustación para conocer estos dulces o llevarlos de recuerdo. Pregunta por los ingredientes y los alérgenos antes de elegir." },
  { titulo: "Coques y una pausa de panadería", texto: "La oferta local incluye coques de Montblanc, productos de panadería y pastelería dulce y salada. Puedes organizar una parada breve entre las visitas, según lo que tenga disponible cada horno. Comprueba las variedades y los precios en el establecimiento." },
  { titulo: "Embutidos y producto de la Conca", texto: "La información turística municipal destaca la llonganissa y las botifarres blanca y negra entre los productos tradicionales. Las agrotiendas permiten acercarse a los elaboradores de la Conca de Barberà. Elige las compras según sus condiciones de conservación y el resto de tu viaje." },
  { titulo: "Calçotada con reserva", texto: "Turismo de Montblanc recoge establecimientos que ofrecen calçotades y señala que requieren reserva previa. Si quieres incluir una, consulta la temporada, el menú, el precio y la ubicación con el local. Calcula el desplazamiento si queda fuera del paseo por el casco histórico." },
];

export default function GastronomiaMontblanc({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "montblanc"} aria-labelledby="gastronomia-montblanc-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Montblanc</p>
    <h2 id="gastronomia-montblanc-titulo" className="mt-3 text-3xl font-bold text-slate-900">Dulces, coques y sabores de la Conca de Barberà</h2>
    <p className="mt-4 leading-7 text-slate-700">Completa la visita a Montblanc con una parada de pastelería, una compra de producto local o una comida con más tiempo. Deja margen para el paseo, las visitas reservadas y los eventos que quieras disfrutar.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Las comidas, compras y visitas se organizan por separado. Consulta precios, disponibilidad y opciones para tus necesidades alimentarias con cada establecimiento.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#montblanc" className={enlace}>Ver Montblanc en la guía gastronómica de España</Link> : <Link href="/que-hacer/montblanc#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Montblanc</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 02/01/2027: <a href="https://www.montblancmedieval.cat/que-hacer/gastronomia/pastelerias-y-panaderias" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de Montblanc · pastelerías y panaderías</a>, <a href="https://www.montblancmedieval.cat/turismo/faqs?set_language=es" target="_blank" rel="noopener noreferrer" className={enlace}>productos tradicionales</a> y <a href="https://www.montblancmedieval.cat/que-hacer/gastronomia/calcotades?set_language=es" target="_blank" rel="noopener noreferrer" className={enlace}>calçotades</a>. Los consejos de organización son propuestas de Lugares Llenos.</p>
  </section>;
}
