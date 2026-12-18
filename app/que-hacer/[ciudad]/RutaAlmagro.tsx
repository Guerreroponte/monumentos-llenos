import RutaAlmagroInteractiva from "./RutaAlmagroInteractiva";
export default function RutaAlmagro() {
  return <section aria-labelledby="ruta-almagro-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Almagro a pie · 5 paradas</p>
    <h3 id="ruta-almagro-titulo" className="mt-2 text-2xl font-bold text-slate-900">Del museo y la Plaza Mayor a los teatros y la Casa de Juan Jédler</h3>
    <p className="mt-3 leading-7 text-slate-600">Empieza junto al Museo Nacional de Artes Escénicas y recorre la Plaza Mayor hasta el Corral de Comedias. Continúa por San Agustín hacia el Teatro Municipal y termina en la Casa-Palacio de Juan Jédler. Cinco paradas para combinar el paseo por el casco histórico con las visitas interiores que elijas.</p>
    <RutaAlmagroInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El paseo exterior no incluye entradas, funciones ni visitas guiadas. La tarifa municipal publicada para el Corral es de 6,50 € y para los otros espacios municipales de 3,50 €, con reducciones y bonos sujetos a condiciones. El museo anuncia actualmente gratuidad y tiene calendario independiente. Cierra los lunes y, entre otras fechas, el 24, 25 y 31 de diciembre y el 1 y 6 de enero. El Ayuntamiento publica horarios especiales de Navidad; compruébalos antes de ir. Lleva calzado cómodo y revisa pavimento y accesos si necesitas un itinerario adaptado. Los números sitúan las paradas; Google Maps calcula las calles y el tiempo a pie, al que debes añadir visitas y descansos.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.almagro.es/turismo/lugar/que-visitar/almagro/horario-de-visita-a-monumentos-2026" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de Almagro · horarios y tarifas ↗</a> · <a href="https://museodeartesescenicas.inaem.gob.es/visita/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Museo · preparar la visita ↗</a></p>
  </section>;
}
