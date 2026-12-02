import RutaSiguenzaInteractiva from "./RutaSiguenzaInteractiva";

export default function RutaSiguenza() {
  return <section aria-labelledby="ruta-siguenza-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Sigüenza a pie · 3 paradas</p>
    <h3 id="ruta-siguenza-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la catedral a la Casa del Doncel</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la catedral, pasa por la Plaza Mayor y sube por la calle Mayor hasta Santiago. Después continúa hacia la Casa del Doncel. Es un paseo por el casco histórico con pendiente y pavimento empedrado; organiza las visitas interiores según sus horarios y consulta las condiciones de acceso si necesitas evitar escalones.</p>
    <RutaSiguenzaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; no dibuja un trazado de navegación. Abre Google Maps para consultar las calles, distancia y tiempo a pie. Las visitas interiores y sus entradas se organizan por separado.</p>
  </section>;
}
