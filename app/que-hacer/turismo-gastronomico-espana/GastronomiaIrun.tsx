import Link from "next/link";
const sabores = [
  {
    "titulo": "Pintxos del centro",
    "texto": "Una pausa de pintxos permite combinar el paseo con distintas propuestas de cocina en pequeño formato. Mira la oferta de cada barra, pregunta qué se prepara al momento y elige según el apetito y el tiempo que tengas. Comprueba el precio de cada pieza antes de pedir."
  },
  {
    "titulo": "Cocina vasca de temporada",
    "texto": "La oferta de Irun reúne cocina casera y propuestas contemporáneas que dan protagonismo al producto fresco. Si prefieres una comida sentada, consulta el menú y la carta del día. Pregunta por los ingredientes, las raciones y las opciones disponibles para tus necesidades alimentarias."
  },
  {
    "titulo": "Una comida en sidrería",
    "texto": "Las sidrerías forman parte de la oferta gastronómica que recoge Turismo del Bidasoa para Irun. Organiza esta comida según la ubicación y el horario del establecimiento; puede requerir salir del recorrido del centro. Confirma la reserva, el contenido del menú y su precio antes de desplazarte."
  },
  {
    "titulo": "El Pintxo Romano tiene su momento",
    "texto": "Turismo del Bidasoa vincula la Ruta del Pintxo Romano a las jornadas Dies Oiassonis, en julio. Es una propuesta ligada a una programación concreta. Consulta la edición vigente, sus fechas y los bares participantes si quieres combinarla con la visita al patrimonio romano de la ciudad."
  }
];
export default function GastronomiaIrun({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "irun"} aria-labelledby="gastronomia-irun-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Irun</p>
    <h2 id="gastronomia-irun-titulo" className="mt-3 text-3xl font-bold text-slate-900">Pintxos y cocina del Bidasoa</h2>
    <p className="mt-4 leading-7 text-slate-700">Completa la visita a Irun con una pausa para conocer su oferta gastronómica. Elige entre una parada breve de pintxos y una comida con más tiempo, dejando margen para el museo, el paseo o tu próximo evento.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Las comidas y compras se pagan por separado. Consulta precios, reserva y opciones para tus necesidades alimentarias con el local.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#irun" className={enlace}>Ver Irun en la guía gastronómica de España</Link> : <Link href="/que-hacer/irun#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Irun</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 30/12/2026: <a href="https://www.bidasoaturismo.com/donde-comer-en-irun/" target="_blank" rel="noopener noreferrer" className={enlace}>Turismo del Bidasoa · dónde comer en Irun</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
