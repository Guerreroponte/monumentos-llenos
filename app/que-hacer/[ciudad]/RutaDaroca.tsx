import RutaDarocaInteractiva from "./RutaDarocaInteractiva";

export default function RutaDaroca() {
  return <section aria-labelledby="ruta-daroca-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Daroca a pie · 3 paradas</p>
    <h3 id="ruta-daroca-titulo" className="mt-2 text-2xl font-bold text-slate-900">De los Veinte Caños a la Puerta Baja y los Corporales</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza junto a la Fuente de los Veinte Caños, pasa por la Puerta Baja y sigue la calle Mayor hasta la plaza de España y la basílica. Es una propuesta por el casco urbano; las subidas a las murallas se organizan aparte. Consulta las aperturas para añadir visitas interiores.</p>
    <RutaDarocaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; no dibuja un trazado de navegación. Abre Google Maps para consultar las calles, distancia y tiempo a pie. Las visitas interiores y sus entradas se organizan por separado.</p>
  </section>;
}
