import RutaManresaInteractiva from "./RutaManresaInteractiva";

export default function RutaManresa() {
  return <section aria-labelledby="ruta-manresa-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Manresa a pie · 6 paradas</p>
    <h3 id="ruta-manresa-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del Cardener a la Seu y al Casino modernista</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza junto al Pont Vell, continúa hacia la Cova de Sant Ignasi y el Museu del Barroc y sube hacia la Seu. Después del casco antiguo y la Plaça Major, termina ante el Casino, en el Passeig Pere III. Elige los interiores según sus aperturas y reserva una pausa para comer.</p>
    <RutaManresaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El paseo conecta el río con cotas más altas del centro y tiene pendientes. El mapa sitúa las paradas; abre los dos tramos de Google Maps para consultar las calles, distancia y tiempo a pie, y añade el tiempo de visitas y comidas. Si necesitas evitar escalones, confirma los accesos con Turismo antes de salir.</p>
  </section>;
}
