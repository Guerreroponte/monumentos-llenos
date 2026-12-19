import Link from "next/link";
const sabores = [
  {
    "titulo": "Pinchos entre plazas y La Herradura",
    "texto": "Explora la Plaza de la Paz, la calle Santo Tomás y la plaza de San Martín. Compara los pinchos y las raciones disponibles antes de pedir y deja margen para elegir dónde sentarte."
  },
  {
    "titulo": "Huerta y platos de cuchara",
    "texto": "Turismo de Haro cita la menestra, las patatas con chorizo y los pimientos rellenos entre las referencias de la cocina local. Pregunta por la elaboración del día y confirma ingredientes y acompañamientos."
  },
  {
    "titulo": "Chuletillas y cocina riojana",
    "texto": "Las chuletillas al sarmiento y los embuchados aparecen también en la información municipal. Consulta qué sirve cada restaurante, el tamaño de las raciones y si alguna preparación requiere encargo."
  },
  {
    "titulo": "Una pausa a tu medida",
    "texto": "Puedes combinar una comida con el paseo patrimonial o elegir una parada breve. Revisa la carta, el precio y la disponibilidad con el establecimiento; las visitas a bodegas tienen sus propias reservas y condiciones."
  }
];
export default function GastronomiaHaro({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "haro"} aria-labelledby="gastronomia-haro-titulo" className="scroll-mt-32 mt-20 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm sm:p-8">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Gastronomía por libre · Haro</p>
    <h2 id="gastronomia-haro-titulo" className="mt-3 text-3xl font-bold text-slate-900">Qué comer en Haro: pinchos y cocina riojana</h2>
    <p className="mt-4 leading-7 text-slate-700">Después del paseo por el casco histórico, reserva tiempo para descubrir la cocina local. Puedes elegir una ruta de pinchos o una comida con más calma según tu presupuesto y el tiempo disponible.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">{sabores.map(sabor => <div key={sabor.titulo}><h3 className="text-xl font-bold text-slate-900">{sabor.titulo}</h3><p className="mt-2 leading-7 text-slate-700">{sabor.texto}</p></div>)}</div>
    <p className="mt-6 leading-7 text-slate-700">Consulta las <a href="https://www.haroturismo.org/es/gastronomia/rutas-gastronomicas" target="_blank" rel="noopener noreferrer" className={enlace}>rutas gastronómicas de Turismo de Haro</a> y su <a href="https://www.haroturismo.org/es/gastronomia/restaurantes" target="_blank" rel="noopener noreferrer" className={enlace}>directorio de restaurantes</a>. Las comidas, compras y reservas se pagan y organizan por separado.</p>
    <p className="mt-5">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#haro" className={enlace}>Ver Haro en la guía gastronómica de España</Link> : <Link href="/que-hacer/haro#guia-local" className={enlace}>Ver la guía local y la ruta a pie de Haro</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuentes consultadas el 19/12/2026: <a href="https://www.haroturismo.org/es/gastronomia" target="_blank" rel="noopener noreferrer" className={enlace}>gastronomía de Turismo de Haro</a> y rutas municipales. Los consejos para organizar la pausa son propuestas de Lugares Llenos.</p>
  </section>;
}
