const { test } = require('node:test');
const assert = require('node:assert/strict');
const { videoEvento } = require('../lib/evento-video.ts');

test('normaliza los formatos YouTube y conserva los dos vídeos de Sala Russafa', () => {
  for (const id of ['r27dBmu5nxE', 'ql_C10NMWzA']) {
    for (const url of [`https://www.youtube.com/watch?v=${id}&feature=shared`, `https://youtu.be/${id}?si=tracking`, `https://www.youtube.com/embed/${id}`, `https://www.youtube-nocookie.com/embed/${id}`]) {
      assert.deepEqual(videoEvento(url), { tipo: 'youtube', src: `https://www.youtube-nocookie.com/embed/${id}`, enlace: `https://www.youtube.com/watch?v=${id}` });
    }
  }
});
test('rechaza identificadores inválidos, credenciales y protocolos ejecutables', () => {
  for (const url of ['javascript:alert(1)', 'data:text/html,test', 'https://www.youtube.com/watch?v=invalid', 'https://youtu.be/r27dBmu5nxE/other', 'https://user:pass@youtube.com/embed/r27dBmu5nxE', 'not a URL']) assert.equal(videoEvento(url), null);
  assert.notEqual(videoEvento('https://youtube.com.evil.example/embed/r27dBmu5nxE')?.tipo, 'youtube');
});
test('conserva archivos directos MOV y MP4, incluidos parámetros firmados', () => {
  for (const url of ['https://example.com/brisa-festival.MOV', 'https://example.com/video.mp4?token=abc']) assert.deepEqual(videoEvento(url), { tipo: 'archivo', src: url, enlace: url });
});
