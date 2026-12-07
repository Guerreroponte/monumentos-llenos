import Link from "next/link";

export default function GastronomiaAlmazan({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "almazan"} aria-labelledby={ciudad ? "gastronomia-titulo" : "almazan-gastronomia-titulo"} className="mt-14 scroll-mt-32 rounded-3xl border border-orange-200 bg-white p-6 sm:p-8">
    <p className="text-sm font-bold uppercase tracking-widest text-orange-700">Almazán · Gastronomía por libre</p>
    <h2 id={ciudad ? "gastronomia-titulo" : "almazan-gastronomia-titulo"} className="mt-3 text-3xl font-bold text-slate-900">Qué comer en Almazán: torreznos, somarro y dulces locales</h2>
    <p className="mt-4 leading-7 text-slate-700">Completa el paseo por la Puerta del Mercado, San Miguel y la Ermita de Jesús con una comida a tu ritmo. Elige la mesa después de revisar las aperturas de los monumentos y reserva directamente con el establecimiento.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      <div><h3 className="text-xl font-bold text-slate-900">Torreznos y somarro</h3><p className="mt-2 leading-7 text-slate-700">Los torreznos y el somarro, solomillo de cerdo preparado al horno, aparecen en la tradición gastronómica municipal. Pregunta por las raciones disponibles y comparte si quieres probar varias especialidades.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Cuchara y asados</h3><p className="mt-2 leading-7 text-slate-700">Cocido, lentejas, migas y lechazo forman parte de la cocina local. Consulta el plato del día y confirma con antelación si el asado requiere encargo; no todos los restaurantes ofrecen las mismas recetas.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Yemas y paciencias</h3><p className="mt-2 leading-7 text-slate-700">Las yemas se elaboran con yema de huevo y azúcar; las paciencias son pequeñas galletas duras. Busca también las virutas en las pastelerías y consulta ingredientes, alérgenos y conservación antes de llevártelas a casa.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Setas de temporada</h3><p className="mt-2 leading-7 text-slate-700">La cocina micológica completa la oferta del entorno cuando hay disponibilidad. Pregunta qué setas se sirven y cómo se preparan. La presencia de un plato en una guía no garantiza que esté en carta el día de tu visita.</p></div>
    </div>
    <p className="mt-6 rounded-xl bg-orange-50 p-4 leading-7 text-slate-700">Utiliza el <a href="https://almazan.es/turismo/donde-comer-en-almazan/" className={enlace} target="_blank" rel="noopener noreferrer">directorio municipal de restaurantes</a> para elegir dónde comer. Confirma carta, precio, horario y necesidades alimentarias con cada establecimiento. Las comidas se organizan y pagan por separado de la ruta a pie.</p>
    <p className="mt-5 leading-7">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#almazan" className={enlace}>Ver Almazán en la guía de turismo gastronómico en España</Link> : <Link href="/que-hacer/almazan#guia-local" className={enlace}>Consultar la guía local y la ruta a pie de Almazán</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 07/12/2026: <a href="https://almazan.es/turismo/gastronomia-de-almazan/" className={enlace} target="_blank" rel="noopener noreferrer">gastronomía del Ayuntamiento de Almazán</a> y directorio municipal de restaurantes. La fuente describe la tradición culinaria; las cartas actuales deben confirmarse con cada local. Los consejos para organizar la visita son propuestas editoriales.</p>
  </section>;
}
