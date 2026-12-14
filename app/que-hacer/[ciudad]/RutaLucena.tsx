import RutaLucenaInteractiva from "./RutaLucenaInteractiva";
export default function RutaLucena() {
  return <section aria-labelledby="ruta-lucena-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Lucena a pie · 5 paradas</p>
    <h3 id="ruta-lucena-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la necrópolis judía al corazón histórico de Lucena</h3>
    <p className="mt-3 leading-7 text-slate-600">Con la visita a la necrópolis reservada, empieza en este enclave y continúa hacia el Palacio de Santa Ana, San Mateo, el Castillo del Moral y Santiago. El recorrido combina memoria judía, arquitectura civil y patrimonio religioso.</p>
    <RutaLucenaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">La necrópolis requiere reserva con al menos 24 horas y confirmación del pase. Si no tienes visita concertada, empieza el paseo en el Palacio de Santa Ana. El mapa sitúa cinco paradas y Google Maps calcula las calles, distancia y tiempo a pie; añade el tiempo de las visitas interiores y cualquier espera entre aperturas. El Castillo abre más tarde los fines de semana según el horario oficial consultado. Hay escaleras en algunos interiores; confirma las condiciones de acceso si las necesitas.</p>
    <a href="https://www.turismodelasubbetica.es/lucena/item/horarios-monumentos-de-lucena" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline">Consultar horarios oficiales de los monumentos de Lucena ↗</a>
  </section>;
}
