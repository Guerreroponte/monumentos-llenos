import Link from "next/link";

export default function GastronomiaTarazona({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "tarazona"} aria-labelledby={ciudad ? "gastronomia-titulo" : "tarazona-gastronomia-titulo"} className="mt-14 scroll-mt-32 rounded-3xl border border-orange-200 bg-white p-6 sm:p-8">
    <p className="text-sm font-bold uppercase tracking-widest text-orange-700">Tarazona · Gastronomía por libre</p>
    <h2 id={ciudad ? "gastronomia-titulo" : "tarazona-gastronomia-titulo"} className="mt-3 text-3xl font-bold text-slate-900">Qué comer en Tarazona: huerta del Queiles y sabores del Moncayo</h2>
    <p className="mt-4 leading-7 text-slate-700">Completa el paseo por la catedral y el Cinto con una comida a tu ritmo. Reserva directamente con el establecimiento y deja margen entre las visitas con entrada y la mesa.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      <div><h3 className="text-xl font-bold text-slate-900">Verduras de la huerta</h3><p className="mt-2 leading-7 text-slate-700">El entorno del Queiles aporta cardo, borraja y pochas, que pueden prepararse con tomate y pimiento. Pregunta por las verduras disponibles y su elaboración: la oferta cambia con la temporada.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Rancho, migas y ternasco</h3><p className="mt-2 leading-7 text-slate-700">El rancho combina patatas, verduras y carnes según la receta. Las migas, a veces acompañadas de uvas, y el ternasco son otras opciones de la cocina local. No todos los restaurantes sirven todos estos platos.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Productos del Moncayo</h3><p className="mt-2 leading-7 text-slate-700">En otoño, las setas pueden protagonizar la carta. Quesos y miel del entorno ofrecen otras formas de acercarse a sus sabores. Consulta la procedencia de los productos si quieres comprar para llevar.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Guirlache y despensa local</h3><p className="mt-2 leading-7 text-slate-700">El guirlache de almendra es un dulce ligado especialmente a las fiestas navideñas. También puedes buscar aceites de la zona y vinos del Campo de Borja en el comercio especializado.</p></div>
    </div>
    <p className="mt-6 rounded-xl bg-orange-50 p-4 leading-7 text-slate-700">Consulta el <a href="https://www.tarazona.es/tu-ciudad/organiza-tu-visita/donde-comer" className={enlace} target="_blank" rel="noopener noreferrer">directorio municipal de restaurantes</a> y confirma carta, precio, horario y alérgenos con el establecimiento. Las consumiciones se pagan aparte del recorrido a pie.</p>
    <p className="mt-5 leading-7">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#tarazona" className={enlace}>Ver Tarazona en la guía de turismo gastronómico en España</Link> : <Link href="/que-hacer/tarazona#guia-local" className={enlace}>Consultar la guía local y la ruta a pie de Tarazona</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 04/12/2026: Ayuntamiento de Tarazona, <a href="https://www.tarazona.es/tu-ciudad/conoce-tarazona/gastronomia" className={enlace} target="_blank" rel="noopener noreferrer">gastronomía</a> y directorio municipal de restaurantes. Los consejos para organizar la visita son propuestas editoriales.</p>
  </section>;
}
