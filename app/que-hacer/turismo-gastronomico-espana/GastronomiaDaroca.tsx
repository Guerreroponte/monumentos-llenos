import Link from "next/link";

export default function GastronomiaDaroca({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "daroca"} aria-labelledby={ciudad ? "gastronomia-titulo" : "daroca-gastronomia-titulo"} className="mt-14 scroll-mt-32 rounded-3xl border border-orange-200 bg-white p-6 sm:p-8">
    <p className="text-sm font-bold uppercase tracking-widest text-orange-700">Daroca · Gastronomía por libre</p>
    <h2 id={ciudad ? "gastronomia-titulo" : "daroca-gastronomia-titulo"} className="mt-3 text-3xl font-bold text-slate-900">Qué comer en Daroca: huerta del Jiloca, ternasco y dulces</h2>
    <p className="mt-4 leading-7 text-slate-700">Después de la Fuente de los Veinte Caños, la Puerta Baja y la basílica de los Corporales, reserva un rato para sentarte a la mesa. Puedes adaptar la pausa a las aperturas de los monumentos y al tiempo que quieras dedicar al paseo.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      <div><h3 className="text-xl font-bold text-slate-900">Verduras y legumbres del Jiloca</h3><p className="mt-2 leading-7 text-slate-700">Las borrajas, las menestras y las judías forman parte de la cocina que destaca Turismo de Daroca. Pregunta por las verduras disponibles y por las recetas del día: la temporada y la carta de cada restaurante pueden cambiar.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Ternasco y bacalao de feria</h3><p className="mt-2 leading-7 text-slate-700">El ternasco, a la brasa o a la pastora, y el bacalao de feria son dos opciones tradicionales. Confirma la preparación y si hace falta encargarlos. Para una comida más informal, consulta qué tapas o raciones se sirven ese día.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Rosquillas y almojábanas</h3><p className="mt-2 leading-7 text-slate-700">La repostería local incluye rosquillas y almojábanas, además de otras elaboraciones de las pastelerías darocenses. Consulta ingredientes, alérgenos y conservación antes de comprar, especialmente si vas a llevarte dulces rellenos.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Vinos y despensa del entorno</h3><p className="mt-2 leading-7 text-slate-700">La garnacha forma parte de la tradición vinícola de Daroca y del valle del Jiloca. Pregunta por la procedencia de los vinos. Si quieres visitar una bodega, comprueba reserva y transporte: esa actividad se organiza aparte del paseo urbano.</p></div>
    </div>
    <p className="mt-6 rounded-xl bg-orange-50 p-4 leading-7 text-slate-700">Consulta el <a href="https://darocaturismo.es/organiza-tu-viaje/donde-comer/" className={enlace} target="_blank" rel="noopener noreferrer">directorio de restaurantes de Turismo de Daroca</a> para elegir y contactar con el establecimiento. Confirma carta, precio, horario y necesidades alimentarias. Las comidas y las posibles visitas a bodegas se reservan y pagan por separado.</p>
    <p className="mt-5 leading-7">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#daroca" className={enlace}>Ver Daroca en la guía de turismo gastronómico en España</Link> : <Link href="/que-hacer/daroca#guia-local" className={enlace}>Consultar la guía local y la ruta a pie de Daroca</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 08/12/2026: <a href="https://darocaturismo.es/organiza-tu-viaje/donde-comer/" className={enlace} target="_blank" rel="noopener noreferrer">Turismo de Daroca, gastronomía y dónde comer</a>. Las especialidades descritas no garantizan su disponibilidad en todas las cartas. Los consejos para organizar la visita son propuestas editoriales.</p>
  </section>;
}
