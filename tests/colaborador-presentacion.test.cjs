const { test } = require('node:test');
const assert = require('node:assert/strict');
const { presentacionColaborador } = require('../lib/colaborador-presentacion.ts');

test('identifica teatros por nombre o tipo sin cambiar su categoría almacenada', () => {
  for (const datos of [
    { nombre: 'Teatro Tyl Tyl', tipo: 'Educación artística', categoria_colaborador: 'sala' },
    { nombre: 'Salto Escénico', tipo: 'Teatro', categoria_colaborador: null },
  ]) {
    const original = { ...datos };
    assert.deepEqual(presentacionColaborador(datos), { etiqueta: '🎭 Teatro colaborador', icono: '🎭' });
    assert.deepEqual(datos, original);
  }
});

test('mantiene la presentación de salas y categorías explícitas aunque mencionen teatro', () => {
  const etiquetas = {
    sala: '🎵 Sala colaboradora', medio: '📰 Medio colaborador',
    proyecto: '🤝 Proyecto colaborador', promotora: '🎟️ Promotora colaboradora',
    festival: '🎪 Festival colaborador', institucion: '🏛️ Institución colaboradora',
  };
  for (const [categoria, etiqueta] of Object.entries(etiquetas)) {
    assert.equal(presentacionColaborador({ categoria_colaborador: categoria,
      nombre: categoria === 'sala' ? 'Café La Palma' : 'Proyecto de teatro', tipo: null }).etiqueta, etiqueta);
  }
});
