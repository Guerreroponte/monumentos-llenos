const { test } = require('node:test');
const assert = require('node:assert/strict');
const { regresoContexto, enlaceFicha, etiquetaRegresoContexto } = require('../lib/ficha-navigation.ts');
const { regresoEventos } = require('../lib/eventos-navigation.ts');
const { regresoLugares } = require('../lib/lugares-navigation.ts');

test('guía de ciudad conserva la sección y la selección completa de lugares', () => {
  for (const destino of [regresoEventos, regresoLugares]) {
    assert.equal(destino('/que-hacer/pontevedra?lugares=todos#lugares'), '/que-hacer/pontevedra?lugares=todos#lugares');
    assert.equal(destino('/que-hacer/pontevedra#eventos'), '/que-hacer/pontevedra#eventos');
  }
});
test('buscador conserva consulta, paginación de los tres grupos y sección', () => {
  const origen = '/buscar?q=Jard%C3%ADn+%26+museo&eventos=2&lugares=3&ciudades=2#lugares';
  for (const destino of [regresoEventos, regresoLugares]) assert.equal(destino(origen), origen);
  assert.equal(regresoContexto('/buscar?q=Vigo&volver=https://evil.test#ajeno'), '/buscar?q=Vigo');
});
test('programación y directorio de colaboradores conservan sala y filtros', () => {
  assert.equal(regresoEventos('/colaboradores/sala-clamores#proximos-eventos'), '/colaboradores/sala-clamores#proximos-eventos');
  assert.equal(regresoEventos('/colaboradores?ciudad=Madrid&nombre=Clamores#colaborador-abc-123'), '/colaboradores?ciudad=Madrid&nombre=Clamores#colaborador-abc-123');
});
test('portada conserva sección y filtros; el mapa mantiene su regreso anterior', () => {
  const origen = '/?lugar=Jardín&ciudad=Logroño&paginaLugares=2#asi-estan-los-planes';
  const url = new URL(regresoEventos(origen), 'https://example.com');
  assert.equal(url.searchParams.get('lugar'), 'Jardín');
  assert.equal(url.searchParams.get('ciudad'), 'Logroño');
  assert.equal(url.searchParams.get('paginaLugares'), '2');
  assert.equal(url.hash, '#asi-estan-los-planes');
  assert.equal(regresoLugares('/?ciudad=Vigo#mapa'), '/?ciudad=Vigo#mapa');
  assert.equal(regresoEventos('/#hoy-mismo'), '/#hoy-mismo');
});
test('los enlaces de ficha conservan sus propios parámetros y anclas', () => {
  const enlace = new URL(enlaceFicha('/eventos/concierto?detalle=1#comentario-abc', '/buscar?q=Málaga&eventos=2#eventos'), 'https://example.com');
  assert.equal(enlace.searchParams.get('volver'), '/buscar?q=Málaga&eventos=2#eventos');
  assert.equal(enlace.searchParams.get('detalle'), '1');
  assert.equal(enlace.hash, '#comentario-abc');
  assert.equal(enlaceFicha('/eventos', '/buscar?q=Vigo'), '/eventos');
  assert.equal(enlaceFicha('https://www.taquilla.com/?t10id=6032', '/'), 'https://www.taquilla.com/?t10id=6032');
});
test('destinos externos y rutas privadas no pueden convertirse en el regreso', () => {
  for (const valor of [undefined, ['/buscar?q=Vigo'], '//evil.test', '/\\evil.test', 'https://evil.test', 'javascript:alert(1)', '/admin-eventos', '/editar-evento/token', '/api/datos', '/que-hacer/%2f%2fevil.test', '/colaboradores/x/../../admin-eventos']) {
    assert.equal(regresoContexto(valor), null, String(valor));
    assert.equal(regresoEventos(valor), '/eventos', String(valor));
    assert.equal(regresoLugares(valor), '/', String(valor));
  }
});
test('el texto del regreso identifica el origen sin sustituir el retorno del mapa o agenda', () => {
  assert.equal(etiquetaRegresoContexto('/buscar?q=Vigo#lugares'), 'Volver a la búsqueda');
  assert.equal(etiquetaRegresoContexto('/que-hacer/vigo#eventos'), 'Volver a la guía de ciudad');
  assert.equal(etiquetaRegresoContexto('/colaboradores/sala-clamores#proximos-eventos'), 'Volver a la programación');
  assert.equal(etiquetaRegresoContexto('/#hoy-mismo'), 'Volver a los planes de hoy');
  for (const valor of ['/eventos?ciudad=Vigo#seccion-todos', '/?ciudad=Vigo#mapa', '/']) assert.equal(etiquetaRegresoContexto(valor), null);
});
