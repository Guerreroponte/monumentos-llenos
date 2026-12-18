import Link from "next/link";
const sabores = [
  {
    "titulo": "Berenjenas de Almagro",
    "texto": "Busca este producto del Campo de Calatrava en bares y comercios. La IGP identifica su origen y elaboración: comprueba el etiquetado si compras un envase y pregunta por el aliño y los ingredientes si las pides en la mesa."
  },
  {
    "titulo": "Migas y pisto",
    "texto": "Turismo de Castilla-La Mancha recoge ambos platos entre los sabores de Almagro. Consulta cómo los prepara cada establecimiento, los acompañamientos y el tamaño de las raciones para elegir lo que te apetece."
  },
  {
    "titulo": "Tiznao y cordero manchego",
    "texto": "Son otras referencias citadas por Turismo regional. Confirma la oferta del día, el precio y si alguna elaboración requiere encargo. No todos los establecimientos sirven los mismos platos ni los mantienen siempre en carta."
  },
  {
    "titulo": "Una pausa en la Plaza Mayor",
    "texto": "Aprovecha el entorno para sentarte o comprar algún producto antes de continuar. Escoge el local según su carta y tus necesidades; comer con vistas a la plaza y visitar un monumento son experiencias que se organizan y pagan por separado."
  }
];
export default function GastronomiaAlmagro({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "almagro"} aria-labelledby="gastronomia-almagro-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Almagro</p>
    <h2 id="gastronomia-almagro-titulo" className="mt-3 text-3xl font-bold text-slate-900">Berenjenas y sabores de la cocina manchega en Almagro</h2>
    <p className="mt-4 leading-7 text-slate-700">Entre soportales, teatros y patios, reserva tiempo para una comida por libre. Las berenjenas de Almagro, las migas y el pisto son puntos de partida para explorar la cocina local según la carta, el presupuesto y el tiempo disponible.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta el <a href="https://www.almagro.es/turismo/donde/comer/restaurantes" target="_blank" rel="noopener noreferrer" className={enlace}>directorio de restaurantes de Turismo municipal</a> y la <a href="https://www.turismocastillalamancha.es/es/destinos/encanto-rural/ciudad-real/almagro" target="_blank" rel="noopener noreferrer" className={enlace}>información gastronómica de Turismo de Castilla-La Mancha</a>. Confirma carta, disponibilidad, precios y reserva con el local. Las comidas y compras se pagan y organizan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#almagro" className={enlace}>Ver Almagro en la guía gastronómica de España</Link> : <Link href="/que-hacer/almagro#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Almagro</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 18/12/2026: Ayuntamiento de Almagro y Turismo de Castilla-La Mancha, incluida su <a href="https://www.turismocastillalamancha.es/es/enogastronomia/raiz-culinaria/productos-manchegos/berenjenas-de-almagro" target="_blank" rel="noopener noreferrer" className={enlace}>ficha de las berenjenas de Almagro</a>. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
