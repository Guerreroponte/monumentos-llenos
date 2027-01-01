/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { agruparComentarios, autorComentario } = require('../lib/comentarios-hilos.ts');
const comentario = (id, dia, extra = {}) => ({ id, texto: id, created_at: `2027-01-0${dia}T10:00:00Z`, ...extra });

test('mantiene prioridad de fotos/vídeos y fecha de los comentarios originales', () => {
  const rows = [comentario('viejo', 1), comentario('reciente', 3), comentario('foto', 1, { foto: '/foto.jpg' }), comentario('video', 2, { video_url: '/video.mp4' })];
  const original = JSON.stringify(rows);
  assert.deepEqual(agruparComentarios(rows).map(g => g.comentario.id), ['video', 'foto', 'reciente', 'viejo']);
  assert.equal(JSON.stringify(rows), original);
  assert.deepEqual(agruparComentarios([]), []);
});

test('agrupa respuestas a respuestas en un solo nivel y conserva todo su contenido', () => {
  const rows = [comentario('segunda', 3, { parent_id: 'primera', foto: '/foto.jpg' }), comentario('primera', 2, { parent_id: 'original', es_equipo: true }), comentario('original', 1)];
  const [grupo] = agruparComentarios(rows);
  assert.equal(grupo.comentario, rows[2]);
  assert.deepEqual(grupo.respuestas, [rows[1], rows[0]]);
  assert.equal(grupo.respuestas[1].parent_id, 'primera');
  assert.equal(grupo.respuestas[1].foto, '/foto.jpg');
});

test('huérfanos y ciclos no ocultan ni duplican comentarios', () => {
  const rows = [comentario('x', 1, { parent_id: 'a' }), comentario('b', 2, { parent_id: 'a' }), comentario('a', 1, { parent_id: 'b' }), comentario('huerfano', 3, { parent_id: 'no-existe' }), comentario('solo', 1, { parent_id: 'solo' })];
  for (const input of [rows, [...rows].reverse()]) {
    const grupos = agruparComentarios(input);
    assert.deepEqual(grupos.flatMap(g => [g.comentario, ...g.respuestas]).map(c => c.id).sort(), rows.map(c => c.id).sort());
    assert.equal(grupos.find(g => g.comentario.id === 'a').respuestas.length, 2);
  }
});

test('el distintivo oficial depende del campo protegido, no de un alias editable', () => {
  assert.equal(autorComentario(comentario('1', 1, { autor: '  Ana  ' })), 'Ana');
  assert.equal(autorComentario(comentario('2', 1, { autor: '  ' })), 'Anónimo');
  assert.equal(autorComentario(comentario('3', 1, { es_equipo: true, autor: 'Otro alias' })), 'Equipo de Lugares Llenos');
  assert.equal(agruparComentarios([comentario('4', 1, { autor: 'Equipo de Lugares Llenos' })])[0].comentario.es_equipo, undefined);
});

test('la vista conserva medios y permite responder a cada aportación sin abrir formularios al cargar', () => {
  function cargar(nombre) {
    const modulo = { exports: {} };
    const archivo = path.join(__dirname, '../app/eventos/[slug]', nombre + '.tsx');
    const codigo = ts.transpileModule(fs.readFileSync(archivo, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
    }).outputText;
    const resolver = id => id === '@/lib/supabase' ? { supabase: {} }
      : id === '@/lib/comentarios-hilos' ? { agruparComentarios, autorComentario }
      : id === './ResponderComentario' ? cargar('ResponderComentario') : require(id);
    new Function('require', 'module', 'exports', codigo)(resolver, modulo, modulo.exports);
    return modulo.exports;
  }
  const ComentariosEvento = cargar('ComentariosEvento').default;
  const html = renderToStaticMarkup(React.createElement(ComentariosEvento, {
    eventoId: 'evento', ayuda: 'Ayuda', onRespuesta() {}, comentarios: [
      comentario('raiz', 1, { autor: 'Ana', foto: '/foto.jpg', video_url: '/video.mp4' }),
      comentario('equipo', 2, { parent_id: 'raiz', es_equipo: true }),
      comentario('comunidad', 3, { parent_id: 'equipo', autor: 'Equipo de Lugares Llenos' }),
    ],
  }));
  assert.equal((html.match(/aria-expanded="false"/g) || []).length, 3);
  assert.equal((html.match(/role="group"/g) || []).length, 1);
  assert.equal((html.match(/Equipo oficial/g) || []).length, 1);
  assert.match(html, /En respuesta a Equipo de Lugares Llenos/);
  assert.match(html, /src="\/foto.jpg"/);
  assert.match(html, /src="\/video.mp4"/);
  assert.doesNotMatch(html, /<form|<textarea/);
  const vacio = renderToStaticMarkup(React.createElement(ComentariosEvento, { eventoId: 'evento', comentarios: [], ayuda: 'Ayuda', onRespuesta() {} }));
  assert.match(vacio, /Todavía no hay comentarios/);
});
