import Link from "next/link";
const sabores = [
  {
    "titulo": "Gachamiga y gazpacho villenero",
    "texto": "La gachamiga combina harina, ajo, aceite y agua. El gazpacho local se prepara con torta y puede llevar pollo, conejo, setas y otros ingredientes. Pregunta por la elaboración del día y el tamaño de las raciones antes de pedir."
  },
  {
    "titulo": "Pelotas de relleno y cocina de cuchara",
    "texto": "Las pelotas reúnen carne, pan, piñones y especias, cocidos en caldo; están vinculadas a la tradición festera. El triguico picao lleva trigo y una combinación de cerdo, legumbres y verduras. Consulta si forman parte del menú o requieren encargo."
  },
  {
    "titulo": "Una pausa de tapas",
    "texto": "Turismo de Villena recoge propuestas como patatas asadas, habas, caracoles, embutidos y quesico frito con mermelada. Elige según la carta de cada local y el tiempo que tengas. Comprueba ingredientes y precios, especialmente si vas a compartir varias raciones."
  },
  {
    "titulo": "Dulces para terminar el paseo",
    "texto": "Sequillos, rollicos de vino, almendraos y toñas aparecen entre los dulces tradicionales de Villena. Pregunta qué se ha elaborado y qué ingredientes contiene. Puedes reservar esta parada para después del paseo o llevar algo para otra ocasión."
  }
];
export default function GastronomiaVillena({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "villena"} aria-labelledby="gastronomia-villena-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Villena</p>
    <h2 id="gastronomia-villena-titulo" className="mt-3 text-3xl font-bold text-slate-900">Gachamiga, cocina de cuchara y dulces locales</h2>
    <p className="mt-4 leading-7 text-slate-700">Combina el paseo por Villena con una comida o una parada breve para conocer sus sabores. Consulta la oferta del día y organiza la pausa según la apertura de los monumentos y tu próximo evento.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Las comidas y compras se pagan por separado. Consulta precios, reserva y opciones para tus necesidades alimentarias con el local.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#villena" className={enlace}>Ver Villena en la guía gastronómica de España</Link> : <Link href="/que-hacer/villena#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Villena</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 31/12/2026: <a href="https://turismovillena.com/portfolio/gastronomia/" target="_blank" rel="noopener noreferrer" className={enlace}>Villena Turismo · gastronomía</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
