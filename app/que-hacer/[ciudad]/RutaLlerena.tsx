import RutaLlerenaInteractiva from "./RutaLlerenaInteractiva";
export default function RutaLlerena() {
  return <section aria-labelledby="ruta-llerena-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Llerena a pie · 5 paradas</p>
    <h3 id="ruta-llerena-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Puerta de Montemolín a la Fuente Pellejera</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la plaza del Peso, continúa hacia Santiago y detente en la plaza de España junto a la Granada. Después pasa por el Museo Histórico y termina en la Fuente Pellejera. El paseo permite elegir qué interiores añadir según su apertura.</p>
    <RutaLlerenaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">La ruta no es circular y no incluye entradas ni visitas guiadas. Lleva calzado cómodo, respeta el tráfico y adapta el recorrido al pavimento, los cruces y tu movilidad; no se garantiza un itinerario accesible. Confirma la apertura, las posibles obras y las condiciones de acceso a los templos y al museo. Los números sitúan las paradas: Google Maps calcula las calles y el tiempo a pie, al que debes añadir visitas, descansos y el regreso.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://turismo.llerena.org/listado/llerena/visita/plaza-de-espana/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de Llerena · plaza de España ↗</a> · <a href="https://turismo.llerena.org/listado/llerena/visita/plaza-de-la-fuente-pellejera/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de Llerena · Fuente Pellejera ↗</a></p>
  </section>;
}
