import RutaAllarizInteractiva from "./RutaAllarizInteractiva";
export default function RutaAllariz() {
  return <section aria-labelledby="ruta-allariz-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Allariz a pie · 5 paradas</p>
    <h3 id="ruta-allariz-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del casco histórico a las riberas del Arnoia</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la Iglesia de Santiago, continúa hacia Santa María de Vilanova y cruza el puente medieval. Recorre después un tramo urbano del paseo del Arnoia y termina ante el Museo do Coiro. Puedes combinar los exteriores con una pausa en el centro y añadir el museo cuando esté abierto.</p>
    <RutaAllarizInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">Lleva calzado con buen agarre: la piedra y la ribera pueden estar húmedas. Revisa pendientes, bordillos y posibles escalones si necesitas un itinerario adaptado, y respeta la señalización del puente. Los números sitúan las paradas; Google Maps calcula las calles, distancia y tiempo a pie, al que debes añadir visitas y descansos. Los interiores de las iglesias dependen de su apertura. El museo se paga aparte y el Concello anuncia cierre en enero y febrero. Esta ruta no recorre todo el corredor del Arnoia hasta O Rexo.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.allariz.gal/wp-content/uploads/Patrimonio-Allariz-Folleto.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Patrimonio de Allariz ↗</a> · <a href="https://www.allariz.gal/turismo/visita-allariz/museos/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Museos: entradas y apertura ↗</a></p>
  </section>;
}
