import RutaAlmazanInteractiva from "./RutaAlmazanInteractiva";

export default function RutaAlmazan() {
  return <section aria-labelledby="ruta-almazan-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Almazán a pie · 3 paradas</p>
    <h3 id="ruta-almazan-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Puerta del Mercado a San Miguel y la Ermita de Jesús</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza en la Puerta del Mercado, continúa hasta la Plaza Mayor para conocer San Miguel y termina en la Ermita de Jesús. Organiza los interiores según su apertura y lleva calzado cómodo para las calles y cuestas del casco histórico. Si necesitas evitar escalones, consulta las alternativas con Turismo.</p>
    <RutaAlmazanInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; no dibuja un trazado de navegación. Abre Google Maps para consultar las calles, distancia y tiempo a pie. Las visitas interiores y sus entradas se organizan por separado.</p>
  </section>;
}
