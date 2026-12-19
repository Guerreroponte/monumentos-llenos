import RutaHaroInteractiva from "./RutaHaroInteractiva";
export default function RutaHaro() {
  return <section aria-labelledby="ruta-haro-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Haro a pie · 4 paradas</p>
    <h3 id="ruta-haro-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Vega al casco histórico y la Atalaya</h3>
    <p className="mt-3 leading-7 text-slate-600">Comienza en la basílica y sigue por la calle de la Vega hasta la Plaza de la Paz. Continúa por La Herradura hacia el Palacio de los Condes y Santo Tomás, y termina en la Atalaya. Puedes reservar tiempo para entrar a los templos o para comer según los horarios que hayas confirmado.</p>
    <RutaHaroInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El recorrido exterior se organiza por libre. Hay pendientes y escaleras en el acceso al mirador; Turismo describe una alternativa por cuesta, que tampoco equivale a un itinerario accesible garantizado. Consulta apertura y condiciones antes de añadir interiores. Santo Tomás anuncia visitas de fin de semana con donativo de 1 €, con condiciones aparte para grupos y cubiertas. Los números sitúan las paradas; Google Maps calcula las calles y el tiempo a pie, al que debes añadir visitas y descansos. El Barrio de la Estación y las visitas a bodegas requieren planificar otro tramo y sus reservas.</p>
    <p className="mt-2 text-sm leading-6 text-slate-600"><a href="https://www.haroturismo.org/es/experiencias/visita-autoguiada/entorno" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Turismo de Haro · paseo monumental ↗</a> · <a href="https://www.haroturismo.org/es/patrimonio/iglesias/parroquia-de-santo-tomas" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline">Santo Tomás · visitas ↗</a></p>
  </section>;
}
