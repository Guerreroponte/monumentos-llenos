import Link from "next/link";
export default function GastronomiaCarmona({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "carmona"} aria-labelledby="gastronomia-carmona-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Carmona</p>
    <h2 id="gastronomia-carmona-titulo" className="mt-3 text-3xl font-bold text-slate-900">Sabores de la campiña sevillana</h2>
    <p className="mt-4 leading-7 text-slate-700">Combina el paseo monumental con una comida en el casco histórico. La cocina local aprovecha verduras y hortalizas en preparaciones que cambian según la temporada y la carta de cada casa.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      <div><h3 className="text-xl font-bold text-slate-900">Alboronía y espinacas</h3><p className="mt-2 leading-7 text-slate-700">La alboronía y las espinacas especiadas aparecen entre las especialidades locales. Pregunta por las preparaciones del día y sus ingredientes si tienes alguna restricción alimentaria.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Ardoria y platos de cuchara</h3><p className="mt-2 leading-7 text-slate-700">La ardoria reúne tomate, pan, aceite y pepino. Según la temporada, busca también sopa de tomate, potaje de chícharos o cocido con tagarninas, citados por Turismo municipal.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Bacalao y cocina casera</h3><p className="mt-2 leading-7 text-slate-700">Las papas en amarillo con bacalao forman parte del recetario que recoge la ciudad. Consulta la oferta real de cada restaurante antes de organizar la comida alrededor de un plato concreto.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Una pausa en el centro</h3><p className="mt-2 leading-7 text-slate-700">San Fernando permite encajar una parada entre el alcázar y el entorno de Santa María. Elige el establecimiento según su carta, ubicación y apertura y deja margen si después tienes una visita con hora fija.</p></div>
    </div>
    <p className="mt-6 leading-7 text-slate-700">Consulta el <a href="https://turismo.carmona.org/servicios-turisticos/" target="_blank" rel="noopener noreferrer" className={enlace}>directorio municipal de servicios y restaurantes</a>. Las comidas y reservas se organizan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#carmona" className={enlace}>Ver Carmona en la guía gastronómica de España</Link> : <Link href="/que-hacer/carmona#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Carmona</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 10/12/2026: <a href="https://turismo.carmona.org/gastronomia/" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo de Carmona</a> y <a href="https://www.spain.info/es/destino/carmona/" target="_blank" rel="noopener noreferrer" className={enlace}>Turespaña</a>.</p>
  </section>;
}
