import Link from "next/link";
export default function GastronomiaEcija({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "ecija"} aria-labelledby="gastronomia-ecija-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Écija</p>
    <h2 id="gastronomia-ecija-titulo" className="mt-3 text-3xl font-bold text-slate-900">Cocina ecijana y una pausa dulce</h2>
    <p className="mt-4 leading-7 text-slate-700">Completa el paseo entre palacios y torres con una comida o una merienda por libre. El recetario local y la repostería permiten conocer otra parte de la ciudad sin reservar una actividad guiada.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      <div><h3 className="text-xl font-bold text-slate-900">Salmorejo y espárragos</h3><p className="mt-2 leading-7 text-slate-700">Turismo municipal recoge el salmorejo y la cazuela de espárragos trigueros esparragados. Pregunta por la oferta del día y la temporada, y confirma los ingredientes y la preparación si tienes alguna restricción alimentaria.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Molletes y tortas de manteca</h3><p className="mt-2 leading-7 text-slate-700">El mollete ecijano permite empezar la mañana con una parada antes del museo. Las tortas de manteca forman parte de la oferta tradicional que presenta la ciudad. Elige el acompañamiento y consulta la elaboración en cada establecimiento.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Yemas y repostería conventual</h3><p className="mt-2 leading-7 text-slate-700">Las yemas El Ecijano y la repostería de Santa Inés, Santa Florentina y la Santísima Trinidad figuran en el directorio turístico local. Comprueba horarios de venta y disponibilidad antes de acercarte: no todos los productos se elaboran o venden cada día.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Dulces para llevar</h3><p className="mt-2 leading-7 text-slate-700">Martinitos, bollos del Conde, cuñas y carmelas son otras propuestas que recoge Turismo de Écija. Consulta ingredientes, conservación y formato si quieres llevar algo de recuerdo.</p></div>
    </div>
    <p className="mt-6 leading-7 text-slate-700">Usa el <a href="https://turismoecija.com/cicerone-categories/gastronomia/" target="_blank" rel="noopener noreferrer" className={enlace}>directorio gastronómico municipal</a> para ampliar el plan. Las compras, comidas y reservas se organizan por separado y dependen de la apertura de cada establecimiento.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#ecija" className={enlace}>Ver Écija en la guía gastronómica de España</Link> : <Link href="/que-hacer/ecija#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Écija</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 10/12/2026: <a href="https://turismoecija.com/cicerone-categories/gastronomia/" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de Écija</a> y <a href="https://www.upo.es/patio-colorado/2022/06/14/la-gastronomia-astigitana/" target="_blank" rel="noopener noreferrer" className={enlace}>Universidad Pablo de Olavide</a>.</p>
  </section>;
}
