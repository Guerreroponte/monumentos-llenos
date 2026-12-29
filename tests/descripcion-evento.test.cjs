/* eslint-disable @typescript-eslint/no-require-imports -- node:test usa CommonJS igual que el resto de esta suite. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { bloquesDescripcionEvento } = require('../lib/descripcion-evento.ts');

const normalizar = texto => texto.replace(/\s+/gu, ' ').trim();

test('existing standalone subtitles gain hierarchy without changing their text', () => {
  const texto = 'Presentación del concierto.\n\nQué esperar del concierto de Cupido\n\nUn directo en sala.\n\nFecha, horarios y ubicación\n29 de diciembre · 21:00.\n\nEntradas para Cupido en Madrid\nDesde 28 € (según disponibilidad).';
  const bloques = bloquesDescripcionEvento(texto);
  assert.deepEqual(bloques.filter(b => b.tipo === 'subtitulo').map(b => b.texto), [
    'Qué esperar del concierto de Cupido', 'Fecha, horarios y ubicación', 'Entradas para Cupido en Madrid',
  ]);
  assert.equal(normalizar(bloques.map(b => b.texto).join('\n')), normalizar(texto));
});

test('ordinary prose, lists, URLs and ambiguous sentences remain paragraphs', () => {
  for (const texto of [
    'Un concierto en Madrid sin apartados.',
    'Entradas para el concierto disponibles desde hoy.',
    'Qué esperar es algo que descubrirás allí.',
    '- Viernes: concierto\n- Sábado: teatro',
    'Consulta https://ejemplo.es/entradas?precio=28&fecha=2027-01-08',
    '<h2>Horarios</h2>\n<script>alert(1)</script>',
    '## Información práctica',
  ]) {
    const bloques = bloquesDescripcionEvento(texto);
    assert.equal(bloques.length, 1);
    assert.equal(bloques[0].tipo, 'parrafo');
    assert.equal(bloques[0].texto, texto);
  }
});

test('paragraph boundaries and Windows newlines preserve all visible content', () => {
  for (const texto of [
    '', 'Sin descripción disponible.',
    '  Primer párrafo.\r\n\r\nInformación práctica:\r\nAcceso desde las 19:30.\r\n\t \r\nÚltima nota.  ',
    'Precios y entradas\n\nEntrada anticipada desde 27 € más gastos de gestión, según la sala.\n\n\nÚltima información.',
    'Programación\nViernes 8 y sábado 9 de enero de 2027.\nConciertos desde las 20:00.',
  ]) {
    assert.equal(normalizar(bloquesDescripcionEvento(texto).map(b => b.texto).join('\n')), normalizar(texto));
  }
});
