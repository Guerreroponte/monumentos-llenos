import RutaHondarribiaInteractiva from "./RutaHondarribiaInteractiva";
export default function RutaHondarribia() {
  return <section aria-labelledby="ruta-hondarribia-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Hondarribia a pie · 5 paradas</p>
    <h3 id="ruta-hondarribia-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del casco amurallado a La Marina</h3>
    <p className="mt-3 leading-7 text-slate-600">Entra por Santa María y recorre el casco antiguo antes de bajar a La Marina. Las cinco paradas permiten organizar un paseo por libre y decidir sobre la marcha dónde detenerte.</p>
    <RutaHondarribiaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Hay calles empedradas, pendientes y tramos con escalones. Comprueba qué accesos encajan con tu movilidad; la ruta no garantiza un itinerario accesible. Las visitas interiores dependen de la apertura y las celebraciones de los templos. Los números sitúan las paradas: Google Maps calcula las calles y el tiempo a pie, al que debes añadir visitas y descansos. La playa y Guadalupe requieren planificar otro tramo.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://hondarribiaturismo.com/el-casco-antiguo-de-hondarribia/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de Hondarribia · casco antiguo ↗</a></p>
  </section>;
}
