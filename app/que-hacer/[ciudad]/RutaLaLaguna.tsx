import RutaLaLagunaInteractiva from "./RutaLaLagunaInteractiva";
export default function RutaLaLaguna() {
  return <section aria-labelledby="ruta-la-laguna-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">La Laguna a pie · 5 paradas</p>
    <h3 id="ruta-la-laguna-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Concepción a la Casa Lercaro</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza junto a la torre de la Concepción, sigue por Obispo Rey Redondo hasta el Teatro Leal y la Catedral, y continúa hacia las casas Salazar y Lercaro en la calle San Agustín. Es una propuesta por libre para combinar fachadas, historia y una pausa gastronómica.</p>
    <RutaLaLagunaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El recorrido exterior no incluye entradas ni visitas guiadas. Organiza los interiores según sus aperturas y condiciones; el teatro no funciona como un monumento de acceso libre. Hay pavimentos de piedra y cruces urbanos. Los números indican el orden de las paradas: Google Maps calcula las calles, distancia y tiempo a pie, al que debes añadir visitas y descansos. Si vienes para un evento, deja margen para llegar a su recinto.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://turismo.aytolalaguna.es/la-laguna-historica/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de La Laguna · casco histórico ↗</a></p>
  </section>;
}
