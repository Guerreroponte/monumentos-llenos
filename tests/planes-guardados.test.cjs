const { test } = require('node:test');
const assert = require('node:assert/strict');
const { CLAVE_PLANES, MAX_PLANES, leerPlanesGuardados, cambiarPlanGuardado, grupoPlanGuardado } = require('../lib/planes-guardados.ts');
const { regresoContexto, etiquetaRegresoContexto } = require('../lib/ficha-navigation.ts');
const { regresoEventos } = require('../lib/eventos-navigation.ts');
const id = '1c8fb57d-a339-426c-a264-ab5c0d252cda';
const otro = '6d068a9a-05a8-4957-ab09-aac4d7a192b3';
const fecha = '2026-12-23T09:00:00.000Z';
function almacen() {
  const datos = new Map([['cookie-consent', 'rejected']]);
  return { datos, getItem: key => datos.get(key) ?? null, setItem: (key, value) => datos.set(key, value) };
}
test('guardar sobrevive a una nueva lectura, no duplica y quitar solo afecta al plan elegido', () => {
  const storage = almacen();
  assert.equal(cambiarPlanGuardado(storage, id, true, fecha), 'ok');
  assert.equal(cambiarPlanGuardado(storage, id.toUpperCase(), true, fecha), 'ok');
  assert.equal(cambiarPlanGuardado(storage, otro, true, fecha), 'ok');
  assert.equal(leerPlanesGuardados(storage.getItem(CLAVE_PLANES)).length, 2);
  assert.equal(cambiarPlanGuardado(storage, id, false), 'ok');
  assert.deepEqual(leerPlanesGuardados(storage.getItem(CLAVE_PLANES)), [{ id: otro, guardadoEn: fecha }]);
  assert.equal(storage.getItem('cookie-consent'), 'rejected');
});
test('datos corruptos, versiones desconocidas e identificadores manipulados no llegan a la consulta', () => {
  for (const raw of [null, '', '{', '[]', '{"version":2,"planes":[]}']) assert.deepEqual(leerPlanesGuardados(raw), []);
  const raw = JSON.stringify({ version: 1, planes: [null, { id: '//evil.example', guardadoEn: fecha }, { id, guardadoEn: 'invalid' }, { id, guardadoEn: fecha }, { id, guardadoEn: fecha }] });
  assert.deepEqual(leerPlanesGuardados(raw), [{ id, guardadoEn: fecha }]);
  assert.equal(cambiarPlanGuardado(almacen(), 'javascript:alert(1)', true), 'error');
});
test('fallos de lectura o cuota no producen una confirmación falsa ni borran los guardados', () => {
  assert.equal(cambiarPlanGuardado({ getItem() { throw Error('blocked'); }, setItem() {} }, id, true), 'error');
  const storage = almacen();
  cambiarPlanGuardado(storage, id, true, fecha);
  const antes = storage.getItem(CLAVE_PLANES);
  storage.setItem = () => { throw Error('QuotaExceededError'); };
  assert.equal(cambiarPlanGuardado(storage, otro, true, fecha), 'error');
  assert.equal(storage.getItem(CLAVE_PLANES), antes);
});
test('una nueva acción incorpora cambios recientes de otra pestaña y limita el tamaño', () => {
  const storage = almacen();
  cambiarPlanGuardado(storage, id, true, fecha);
  cambiarPlanGuardado(storage, otro, true, fecha);
  cambiarPlanGuardado(storage, id, false, fecha);
  assert.deepEqual(leerPlanesGuardados(storage.getItem(CLAVE_PLANES)).map(p => p.id), [otro]);
  const planes = Array.from({ length: MAX_PLANES + 4 }, (_, i) => ({ id: `00000000-0000-0000-0000-${String(i).padStart(12, '0')}`, guardadoEn: fecha }));
  storage.setItem(CLAVE_PLANES, JSON.stringify({ version: 1, planes }));
  assert.equal(leerPlanesGuardados(storage.getItem(CLAVE_PLANES)).length, MAX_PLANES);
  assert.equal(cambiarPlanGuardado(storage, id, true), 'limite');
  assert.equal(cambiarPlanGuardado(storage, planes[0].id, false), 'ok');
  assert.equal(cambiarPlanGuardado(storage, id, true), 'ok');
});
test('la fecha final manda para separar finalizados; un periodo en curso no acredita una sesión hoy', () => {
  assert.equal(grupoPlanGuardado('2026-12-01', '2027-01-03', '2026-12-23'), 'proximos');
  assert.equal(grupoPlanGuardado('2026-12-22', null, '2026-12-23'), 'finalizados');
  assert.equal(grupoPlanGuardado('2026-12-23', null, '2026-12-23'), 'proximos');
  assert.equal(grupoPlanGuardado(null, null, '2026-12-23'), 'sin-fecha');
});
test('el regreso a mis planes solo admite la ruta local exacta y elimina parámetros ajenos', () => {
  assert.equal(regresoEventos('/mis-planes'), '/mis-planes');
  assert.equal(regresoContexto('/mis-planes?url=https://evil.example#ajeno'), '/mis-planes');
  assert.equal(etiquetaRegresoContexto('/mis-planes'), 'Volver a mis planes');
  for (const value of ['//evil.example/mis-planes', 'https://evil.example/mis-planes', '/mis-planes/ajeno']) assert.equal(regresoEventos(value), '/eventos');
});
