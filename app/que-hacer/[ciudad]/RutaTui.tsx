import RutaTuiInteractiva from "./RutaTuiInteractiva";
export default function RutaTui() {
  return <section aria-labelledby="ruta-tui-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Tui a pie · 5 paradas</p>
    <h3 id="ruta-tui-titulo" className="mt-2 text-2xl font-bold text-slate-900">De Santo Domingo a la catedral y el Miño</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza junto a Santo Domingo, pasa por las Clarisas y recorre el entorno de la catedral. Continúa hacia San Telmo y termina junto al Miño en el paseo fluvial, dejando una pausa para conocer la cocina de Tui.</p>
    <RutaTuiInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Hay pendientes, empedrado y posibles tramos con escalones entre el casco histórico y el río. Lleva calzado cómodo y revisa el itinerario si necesitas evitar escaleras. Los números sitúan las cinco paradas; Google Maps calcula las calles, distancia y tiempo a pie, al que debes añadir las visitas. El convento de clausura se contempla desde el exterior. La visita cultural a la catedral tiene entrada, y el último acceso se realiza media hora antes del cierre; consulta su apertura y la de los otros templos antes de salir.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.catedraldetui.com/horarios-visita-turistica/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Horarios oficiales de la catedral ↗</a> · <a href="https://www.catedraldetui.com/precios-de-entrada-visitia-turistica/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Tarifas de la visita cultural ↗</a> · <a href="https://tui.gal/es/turismo/ver" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Información de Turismo municipal ↗</a></p>
  </section>;
}
