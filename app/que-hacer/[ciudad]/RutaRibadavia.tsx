import RutaRibadaviaInteractiva from "./RutaRibadaviaInteractiva";
export default function RutaRibadavia() {
  return <section aria-labelledby="ruta-ribadavia-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Ribadavia a pie · 5 paradas</p>
    <h3 id="ruta-ribadavia-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Plaza Mayor al castillo y Santo Domingo</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la Plaza Mayor y continúa hacia Santiago y San Juan. Recorre las calles del barrio judío antes de acercarte al castillo de los Sarmiento y terminar junto a Santo Domingo. Después puedes regresar al centro para la pausa gastronómica.</p>
    <RutaRibadaviaInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El casco histórico tiene calles estrechas, pendientes y tramos empedrados. Lleva calzado cómodo y presta atención al suelo con lluvia. Los números sitúan las cinco paradas; Google Maps calcula las calles, distancia y tiempo a pie, al que debes añadir las visitas y la comida. La entrada al castillo se organiza aparte del paseo exterior. Confirma su apertura con Turismo y consulta el acceso a las iglesias sin dar por hecho que todos los interiores estén abiertos a la vez.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://turismoribadavia.gal/es/visitas-para-todos-los-gustos/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Entradas y visitas publicadas por Turismo ↗</a> · <a href="https://turismoribadavia.gal/es/un-paseo-sugerente/" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Paseo monumental municipal ↗</a></p>
  </section>;
}
