const { test } = require('node:test');
const assert = require('node:assert/strict');
const { formatearPrecio } = require('../lib/precio.ts');
const visible = value => formatearPrecio(value).replace(/\u00a0/g, ' ');

test('importes simples usan euros y decimales españoles', () => {
  for (const [entrada, salida] of [
    ['9', '9 €'], [12, '12 €'], ['23.45', '23,45 €'],
    ['16,6', '16,60 €'], ['8.50 EUR', '8,50 €'],
    [' 14 € ', '14 €'], ['6 euros', '6 €'], ['9,00', '9 €'],
  ]) assert.equal(visible(entrada), salida, String(entrada));
});

test('cero es Gratis y los importes desconocidos conservan su alternativa', () => {
  for (const entrada of [0, '0', '0.00', '0,00 €', '0 euros', 'Gratis', 'Gratuita']) {
    assert.equal(formatearPrecio(entrada), 'Gratis');
  }
  for (const entrada of [undefined, null, '', '   ']) {
    assert.equal(formatearPrecio(entrada), 'Consultar precio');
    assert.equal(formatearPrecio(entrada, 'Precio por confirmar'), 'Precio por confirmar');
  }
});

test('no se pierden condiciones, rangos, monedas distintas ni tarifas mixtas', () => {
  for (const texto of [
    'Desde 16,60 € (precio orientativo; confirmar en Taquilla.com)',
    'Desde 0 €', 'Gratuita con reserva previa', 'Gratis menores de 3 años',
    'Infantil 8,50 €; adulto 6 €; descuentos acreditados según modalidad',
    '21,50 € en la web de la sala', 'Consultar precio', 'No especificado',
    '10–20 €', '1.200', '1,200', '1.234,56 €', '$20', '20 USD', '-1',
    'NaN', 'Infinity', '9007199254740993',
  ]) assert.equal(formatearPrecio(texto), texto);
});
