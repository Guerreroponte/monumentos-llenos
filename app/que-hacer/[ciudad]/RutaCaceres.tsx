import RutaCaceresInteractiva from "./RutaCaceresInteractiva";

export default function RutaCaceres() {
  return <section aria-labelledby="ruta-caceres-titulo" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-4 sm:p-6">
    <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Cáceres a pie · 7 paradas</p>
    <h3 id="ruta-caceres-titulo" className="mt-2 text-2xl font-bold text-slate-900">De la Plaza Mayor a la Judería y al Helga de Alvear</h3>
    <p className="mt-3 leading-7 text-slate-600">Atraviesa el Arco de la Estrella, recorre las plazas de Santa María y San Jorge y continúa hacia la Judería Vieja. Después de una pausa para comer, termina en el Museo Helga de Alvear. Esta propuesta permite dedicar un día al centro de Cáceres sin visitar todos los interiores: organiza primero los pases de los Golfines y los horarios de los museos.</p>
    <RutaCaceresInteractiva />
    <p className="mt-5 text-sm leading-6 text-slate-600">El mapa sitúa las paradas; no dibuja un trazado de navegación ni certifica accesibilidad. Consulta las calles y los posibles escalones según tus necesidades, y lleva calzado cómodo para el pavimento del casco histórico. Abre los dos tramos de Google Maps para consultar distancia y tiempo a pie; añade el tiempo de visitas y comidas.</p>
  </section>;
}
