import Link from "next/link";

export default function GastronomiaTudela({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "tudela"} aria-labelledby={ciudad ? "gastronomia-titulo" : "tudela-gastronomia-titulo"} className="mt-14 scroll-mt-32 rounded-3xl border border-orange-200 bg-white p-6 sm:p-8">
    <p className="text-sm font-bold uppercase tracking-widest text-orange-700">Tudela · Gastronomía por libre</p>
    <h2 id={ciudad ? "gastronomia-titulo" : "tudela-gastronomia-titulo"} className="mt-3 text-3xl font-bold text-slate-900">Qué comer en Tudela: menestra, alcachofas y sabores de la huerta</h2>
    <p className="mt-4 leading-7 text-slate-700">Después del paseo por el casco histórico, reserva tiempo para descubrir la cocina de la Ribera. Puedes organizar la comida directamente con el restaurante, sin contratar una actividad guiada.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      <div><h3 className="text-xl font-bold text-slate-900">Menestra y verduras de temporada</h3><p className="mt-2 leading-7 text-slate-700">La menestra reúne el protagonismo de la huerta tudelana. Pregunta por la preparación del día y por verduras como borraja, cardo o espárrago. La composición cambia según la temporada y la cocina de cada establecimiento.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Alcachofas de Tudela</h3><p className="mt-2 leading-7 text-slate-700">La variedad Blanca de Tudela es una referencia local. Puedes encontrar alcachofas frescas o en conserva: pregunta por su origen y elaboración para elegir con criterio.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Cogollos y tomate feo</h3><p className="mt-2 leading-7 text-slate-700">Los cogollos son otro producto característico. El tomate feo tiene su momento en verano; Turismo municipal sitúa su temporada habitual entre julio y septiembre, sujeta al clima. No esperes la misma oferta todo el año.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Comprar para llevar</h3><p className="mt-2 leading-7 text-slate-700">Acércate al comercio alimentario y pregunta por productos de temporada y conservas de la zona. Comprueba procedencia, ingredientes y conservación antes de comprar para el viaje.</p></div>
    </div>
    <p className="mt-6 rounded-xl bg-orange-50 p-4 leading-7 text-slate-700">Consulta <a href="https://www.turismotudela.com/gastronomia/" className={enlace} target="_blank" rel="noopener noreferrer">Turismo de Tudela</a> y confirma carta, precio y horario con el restaurante. Si tienes necesidades alimentarias, consulta la receta: que un plato sea de verduras no garantiza que sea vegetariano. Las consumiciones son independientes de la ruta a pie.</p>
    <p className="mt-5 leading-7">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#tudela" className={enlace}>Ver Tudela en la guía de turismo gastronómico en España</Link> : <Link href="/que-hacer/tudela#guia-local" className={enlace}>Consultar la guía local y la ruta a pie de Tudela</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 03/12/2026: <a href="https://www.turismotudela.com/gastronomia/" className={enlace} target="_blank" rel="noopener noreferrer">Turismo de Tudela · Gastronomía</a> y <a href="https://www.visitnavarra.es/es/tudela" className={enlace} target="_blank" rel="noopener noreferrer">Visit Navarra · Tudela</a>.</p>
  </section>;
}
