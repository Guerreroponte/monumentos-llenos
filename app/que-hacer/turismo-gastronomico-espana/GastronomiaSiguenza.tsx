import Link from "next/link";

export default function GastronomiaSiguenza({ ciudad = false }: { ciudad?: boolean }) {
  const enlace = "font-semibold text-orange-800 underline underline-offset-4";
  return <section id={ciudad ? "gastronomia" : "siguenza"} aria-labelledby={ciudad ? "gastronomia-titulo" : "siguenza-gastronomia-titulo"} className="mt-14 scroll-mt-32 rounded-3xl border border-orange-200 bg-white p-6 sm:p-8">
    <p className="text-sm font-bold uppercase tracking-widest text-orange-700">Sigüenza · Gastronomía por libre</p>
    <h2 id={ciudad ? "gastronomia-titulo" : "siguenza-gastronomia-titulo"} className="mt-3 text-3xl font-bold text-slate-900">Qué comer en Sigüenza: asados, cocina de temporada y dulces</h2>
    <p className="mt-4 leading-7 text-slate-700">Puedes encajar una comida después del recorrido monumental o hacer una pausa antes de subir por el casco histórico. Elige el establecimiento y reserva directamente cuando sea necesario.</p>
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      <div><h3 className="text-xl font-bold text-slate-900">Asados y platos de cuchara</h3><p className="mt-2 leading-7 text-slate-700">Turismo regional destaca el cordero y el cabrito asados, la sopa castellana y las migas. Consulta la carta y pregunta si los asados requieren encargo; no todos los restaurantes ofrecen los mismos platos.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Setas y cocina de temporada</h3><p className="mt-2 leading-7 text-slate-700">Las setas y los platos de caza aparecen en la tradición local. Su disponibilidad varía: pregunta por la propuesta del día y los ingredientes. No hace falta coincidir con unas jornadas gastronómicas para organizar una comida por libre.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Un final dulce</h3><p className="mt-2 leading-7 text-slate-700">Entre las especialidades que recoge Turismo están las yemas, los bizcochos borrachos y las elaboraciones con miel. Puedes buscar una pastelería durante el paseo y consultar ingredientes, alérgenos y conservación si compras para llevar.</p></div>
      <div><h3 className="text-xl font-bold text-slate-900">Tapas junto a la Plaza Mayor</h3><p className="mt-2 leading-7 text-slate-700">El entorno de la plaza permite hacer una pausa entre visitas. La información turística menciona los perdigachos y los torreznillos. Comprueba qué ofrece cada local y el precio antes de pedir.</p></div>
    </div>
    <p className="mt-6 rounded-xl bg-orange-50 p-4 leading-7 text-slate-700">Consulta la oferta en <a href="https://www.visitasiguenza.es/" className={enlace} target="_blank" rel="noopener noreferrer">Turismo de Sigüenza</a> y confirma carta, ubicación y horarios con el restaurante. Las consumiciones y reservas son independientes del paseo.</p>
    <p className="mt-5 leading-7">{ciudad ? <Link href="/que-hacer/turismo-gastronomico-espana#siguenza" className={enlace}>Ver Sigüenza en la guía de turismo gastronómico en España</Link> : <Link href="/que-hacer/siguenza#guia-local" className={enlace}>Consultar la guía local y la ruta a pie de Sigüenza</Link>}</p>
    <p className="mt-5 text-sm leading-6 text-slate-600">Fuente consultada el 02/12/2026: <a href="https://www.turismocastillalamancha.es/es/destinos/encanto-rural/guadalajara/siguenza" className={enlace} target="_blank" rel="noopener noreferrer">Turismo de Castilla-La Mancha · Sigüenza y su gastronomía</a>.</p>
  </section>;
}
