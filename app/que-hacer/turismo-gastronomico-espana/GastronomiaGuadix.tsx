import Link from "next/link";
const sabores = [
  {
    "titulo": "Migas y gachas",
    "texto": "Son dos referencias de la cocina tradicional de Guadix recogidas por Turespaña. Pregunta por la preparación del día, sus acompañamientos y el tamaño de las raciones para elegir una comida que encaje con el paseo."
  },
  {
    "titulo": "Guisos y cocina de la tierra",
    "texto": "Las perdices en escabeche, el conejo al ajillo y las patatas a lo pobre son otras propuestas del recetario local. Su presencia depende de cada carta y temporada; confirma los ingredientes y la disponibilidad antes de pedir."
  },
  {
    "titulo": "Una pausa dulce",
    "texto": "Turespaña menciona tocinillos de cielo, arroz con leche y natillas. Puedes buscar una pastelería o preguntar por los postres de la casa. Comprueba ingredientes y conservación si compras para llevar."
  },
  {
    "titulo": "Elegir dónde comer",
    "texto": "Consulta el directorio municipal y comprueba la dirección del establecimiento: algunas opciones quedan fuera del centro. Reserva si necesitas ajustar la comida a una visita con hora fija y comunica tus necesidades alimentarias."
  }
];
export default function GastronomiaGuadix({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "guadix"} aria-labelledby="gastronomia-guadix-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Guadix</p>
    <h2 id="gastronomia-guadix-titulo" className="mt-3 text-3xl font-bold text-slate-900">Qué comer en Guadix: migas, guisos y tradición dulce</h2>
    <p className="mt-4 leading-7 text-slate-700">Reserva una pausa durante el recorrido para descubrir la cocina local. Puedes elegir una comida tranquila o una parada breve según tu presupuesto y el tiempo entre visitas.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Utiliza el <a href="https://guadix.es/turismo/donde-comer-guadix/restaurantes/" target="_blank" rel="noopener noreferrer" className={enlace}>directorio municipal de restaurantes</a> para explorar la oferta. Confirma carta, ubicación, precio y apertura directamente con el local. Las comidas, compras y reservas se organizan y pagan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#guadix" className={enlace}>Ver Guadix en la guía gastronómica de España</Link> : <Link href="/que-hacer/guadix#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Guadix</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 19/12/2026: <a href="https://www.spain.info/es/destino/guadix/" target="_blank" rel="noopener noreferrer" className={enlace}>Turespaña · Guadix y su gastronomía</a> y directorio municipal. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
