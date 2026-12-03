import RutaTudelaInteractiva from "./RutaTudelaInteractiva";

export default function RutaTudela() {
  return <section aria-labelledby="ruta-tudela-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Tudela a pie · 3 paradas</p>
    <h3 id="ruta-tudela-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la catedral a la Magdalena, pasando por San Adrián</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la catedral y acércate al Palacio del Marqués de San Adrián, en la calle Magallón. Continúa por el casco histórico hasta la iglesia de la Magdalena. El paseo enlaza exteriores; las visitas al museo, al palacio o a la iglesia se organizan por separado. Consulta los accesos si necesitas evitar escalones y respeta las zonas peatonales.</p>
    <RutaTudelaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; no dibuja un trazado de navegación. Abre Google Maps para consultar las calles, distancia y tiempo a pie. Las visitas interiores y sus entradas se organizan por separado.</p>
  </section>;
}
