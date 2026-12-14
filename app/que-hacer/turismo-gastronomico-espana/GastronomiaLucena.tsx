import Link from "next/link";
const sabores = [
  { titulo: "Aceite de oliva DOP Lucena", texto: "El aceite de oliva virgen extra con denominación de origen forma parte de la identidad gastronómica del destino. Pregunta por el aceite de la casa y su procedencia. Si quieres conocer un productor o reservar una cata, consulta previamente ubicación, modalidad y disponibilidad." },
  { titulo: "Bolos lucentinos y cocina de guisos", texto: "El recetario de Turismo Subbética destaca los bolos lucentinos y la roña de habicholones, junto a otras elaboraciones tradicionales. Pregunta por la preparación del día y la posibilidad de compartir. La carta puede cambiar con la temporada y algunos platos pueden requerir encargo." },
  { titulo: "Naranjas con bacalao", texto: "Ciudades Medias incluye las naranjas con bacalao entre las referencias de la cocina local. Pueden servir como punto de partida para explorar otra elaboración durante la escapada. Confirma los ingredientes, la guarnición y el tamaño de la ración con el establecimiento." },
  { titulo: "Pestiños, gajorros y mostachones", texto: "La repostería ofrece otra forma de acercarse a Lucena: el recetario cita pestiños y gajorros, y Ciudades Medias destaca también los mostachones. Consulta qué elaboran durante tu visita y revisa sus ingredientes si tienes restricciones alimentarias o quieres llevar dulces de recuerdo." },
];
export default function GastronomiaLucena({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "lucena"} aria-labelledby="gastronomia-lucena-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Lucena</p>
    <h2 id="gastronomia-lucena-titulo" className="mt-3 text-3xl font-bold text-slate-900">Bolos lucentinos, aceite de oliva y dulces locales</h2>
    <p className="mt-4 leading-7 text-slate-700">Reserva una pausa entre las visitas para probar la cocina de Lucena. Estas ideas proceden de fuentes turísticas del destino y sirven para orientar la elección; confirma siempre la carta disponible con el local.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta el directorio de Turismo Subbética para elegir dónde comer y confirma reserva y ubicación con el establecimiento. Deja margen entre la hora de una visita concertada y la comida. Las consumiciones, compras y actividades con productores se pagan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#lucena" className={enlace}>Ver Lucena en la guía gastronómica de España</Link> : <Link href="/que-hacer/lucena#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Lucena</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 14/12/2026: <a href="https://www.turismodelasubbetica.es/lucena/gastronomia/recetario" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo Subbética · recetario</a>, <a href="https://ciudadesmedias.org/ciudad/lucena-cordoba" target="_blank" rel="noopener noreferrer" className={enlace}>Ciudades Medias · gastronomía de Lucena</a> y <a href="https://www.turismodelasubbetica.es/lucena/gastronomia" target="_blank" rel="noopener noreferrer" className={enlace}>directorio gastronómico</a>.</p>
  </section>;
}
