import RutaCiudadRodrigoInteractiva from "./RutaCiudadRodrigoInteractiva";
export default function RutaCiudadRodrigo() {
  return <section aria-labelledby="ruta-ciudad-rodrigo-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Ciudad Rodrigo a pie · 5 paradas</p>
    <h3 id="ruta-ciudad-rodrigo-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la catedral al castillo y las murallas</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza en Herrasti, pasa por la Plaza Mayor y continúa hacia la fachada del Palacio de los Águila. Termina ante el castillo y el tramo de muralla próximo al Águeda.</p>
    <RutaCiudadRodrigoInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; Google Maps calcula las calles, distancia y tiempo a pie. El itinerario enlaza espacios exteriores y no exige acceder a la torre del castillo ni al interior del Palacio de los Águila, señalado como cerrado temporalmente. Elige las visitas interiores disponibles y añade su duración. Hay pavimento irregular, desniveles y escaleras en los accesos al adarve: consulta una alternativa si la necesitas.</p>
    <a href="https://turismo.ciudadrodrigo.es/folletos-y-descargas/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-orange-700 underline">Consultar plano y horarios municipales ↗</a>
  </section>;
}
