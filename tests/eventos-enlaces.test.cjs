/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { etiquetaEnlace } = require('../lib/agenda-ui.ts');

test('venta de entradas reconoce Taquilla, Fever y los vendedores existentes', () => {
  for (const enlace of [
    'https://www.taquilla.com/entradas/the-new-raemon?t10cityorder=Madrid&t10id=6032',
    'https://fever.pxf.io/2RAdVM', 'https://feverup.com/m/456650',
    'https://entradium.com/en/events/swing', 'https://www.ticketmaster.es/event/123',
    'https://dice.fm/event/concierto', 'https://www.wegow.com/es/conciertos/grupo',
    'https://www.eventbrite.es/e/entradas-concierto-123',
  ]) assert.equal(etiquetaEnlace(enlace), 'Ver entradas', enlace);
});
test('reservar plaza requiere una reserva concreta y no una palabra en una noticia', () => {
  assert.equal(etiquetaEnlace('https://cafecentralmadrid.com/reservas/?event=sweet-marta-bd923fea'), 'Reservar plaza');
  assert.equal(etiquetaEnlace('https://cafecentralmadrid.com/en/reservas/?event=sweet-marta-bd923fea'), 'Reservar plaza');
  for (const enlace of [
    'https://cafecentralmadrid.com/reservas/',
    'https://www.comunitatvalenciana.com/es/valencia/quesa/fiestas/la-reserva-de-quesa',
    'https://www.ejea.es/la-feria-de-ejea-2027-abre-plazo-de-inscripcion-para-expositores/',
    'https://reserves.ajsolsona.cat/reserva-dinstalacions?dmode=calendar',
    'https://forms.gle/formulario-sin-verificar',
  ]) assert.equal(etiquetaEnlace(enlace), 'Consultar programación oficial', enlace);
});
test('agendas y páginas generales conservan una etiqueta informativa', () => {
  for (const enlace of [
    'https://cultura.pontevedra.gal/evento/ciclo-de-butaca-da-banda-de-musica-de-pontevedra-4/',
    'https://www.salaclamores.es/programacion',
    'https://www.taquilla.com/', 'https://feverup.com/es/madrid',
  ]) assert.equal(etiquetaEnlace(enlace), 'Consultar programación oficial', enlace);
});
test('experiencias y alojamientos no se etiquetan como entradas de un concierto', () => {
  assert.equal(etiquetaEnlace('https://www.getyourguide.com/activity-t1234/'), 'Reservar plaza');
  assert.equal(etiquetaEnlace('https://www.getyourguide.es/activity-t1234/'), 'Reservar plaza');
  assert.equal(etiquetaEnlace('https://www.booking.com/hotel/es/ejemplo.html?aid=123'), 'Ver alojamiento');
});
test('el dominio se valida completo y se ignoran nombres de vendedores en consultas o rutas', () => {
  for (const enlace of [
    'https://entradium.com.ejemplo.org/evento', 'https://nottaquilla.com/entradas/evento',
    'https://taquilla.com.evil.test/entradas/evento', 'https://fever.pxf.io.evil.test/123',
    'https://fever.pxf.io@evil.test/123', 'https://example.com/feverup.com/m/123',
    'https://example.com/?next=https://taquilla.com/entradas/evento',
    'https://cafecentralmadrid.com.evil.test/reservas/?event=sweet-marta',
    'javascript:alert(1)', 'ftp://entradium.com/evento', '', 'sin enlace',
  ]) assert.equal(etiquetaEnlace(enlace), 'Consultar programación oficial', enlace);
});
