import RutaCalatayudInteractiva from "./RutaCalatayudInteractiva";

export default function RutaCalatayud() {
  return <section aria-labelledby="ruta-calatayud-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Calatayud a pie · 3 paradas</p>
    <h3 id="ruta-calatayud-titulo" className="mt-2 text-2xl font-bold text-slate-900">De San Juan el Real a Santa María y el Santo Sepulcro</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza en San Juan el Real, continúa hacia la plaza de Santa María y termina en el Santo Sepulcro. Es una propuesta para recorrer el casco histórico a tu ritmo: reserva margen para mirar las fachadas y organiza los interiores según sus horarios. Consulta el itinerario y los accesos si necesitas evitar escalones o calles con pendiente.</p>
    <RutaCalatayudInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; no dibuja un trazado de navegación. Abre Google Maps para consultar las calles, distancia y tiempo a pie. Las visitas interiores y sus entradas se organizan por separado.</p>
  </section>;
}
