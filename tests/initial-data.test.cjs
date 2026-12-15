/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');

// Load pure data modules with an in-memory public database; never write production data.
function load(relative, db) {
  const cache = new Map();
  function moduleAt(filename) {
    if (cache.has(filename)) return cache.get(filename);
    const compiledModule = { exports: {} };
    cache.set(filename, compiledModule.exports);
    const output = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    }).outputText;
    function mockedRequire(id) {
      if (id === 'server-only') return {};
      if (id === 'next/cache') return { unstable_cache: fn => fn };
      if (id === 'react') return { cache: fn => fn };
      if (id === 'next/navigation') return { notFound: () => { throw new Error('NOT_FOUND'); } };
      if (id.endsWith('/supabase-public-server')) return { publicServer: db };
      if (id === './supabase') return { supabase: db };
      const resolved = id.startsWith('@/') ? path.join(root, id.slice(2)) : path.resolve(path.dirname(filename), id);
      return moduleAt(resolved.endsWith('.ts') ? resolved : resolved + '.ts');
    }
    new Function('require', 'module', 'exports', output)(mockedRequire, compiledModule, compiledModule.exports);
    return compiledModule.exports;
  }
  return moduleAt(path.join(root, relative));
}

function database(tables, failingTable) {
  const reads = [];
  return { reads, from(table) {
    let rows = [...(tables[table === 'resenas_publicas_ligeras' ? 'resenas' : table] || [])], single = false, count = null, columns;
    const query = {
      select(value) { columns = value; return query; },
      eq(key, value) { rows = rows.filter(row => row[key] === value); return query; },
      in(key, values) { if (values.length > 100) throw new Error("oversized filter"); rows = rows.filter(row => values.includes(row[key])); return query; },
      or() { rows = rows.filter(row => row.reportado !== true); return query; },
      not(key) { rows = rows.filter(row => row[key] != null); return query; },
      order() { return query; },
      range(start, end) { count = rows.length; rows = rows.slice(start, end + 1); reads.push({ table, start, end, columns, returned: rows.length }); return query; },
      limit(count) { rows = rows.slice(0, count); return query; },
      maybeSingle() { single = true; return query; },
      then(resolve, reject) {
        return Promise.resolve({ data: single ? rows[0] || null : rows, count, error: table === failingTable ? new Error('offline') : null }).then(resolve, reject);
      },
    };
    return query;
  } };
}
const image = 'data:image/png;base64,aGVsbG8=';
const uuid = '11111111-1111-4111-8111-111111111111';

test('initial event filters retain deep links and pagination', () => {
  const { leerFiltrosEventos } = load('lib/eventos-filters.ts');
  const f = leerFiltrosEventos(new URLSearchParams('ciudad=Madrid&tipo=Concierto&pagina=3&vista=locales&proximos=0&colaborador=11111111-1111-4111-8111-111111111111&q=jazz&fecha=2026-10-04'));
  assert.equal(f.pagina, 3);
  assert.equal(f.proximos, true);
  assert.equal(f.colaborador, uuid);
  assert.deepEqual(JSON.parse(f.clave), ['jazz', '2026-10-04', 'Madrid', 'Concierto', true, 'locales', uuid, '', '']);
  for (const pagina of ['0', '-1', 'bad', '1.5', 'Infinity']) {
    assert.equal(leerFiltrosEventos(new URLSearchParams({ pagina })).pagina, 1);
  }
});

test('return to agenda preserves every filter and page but never leaves the site', () => {
  const { regresoEventos } = load('lib/eventos-navigation.ts');
  const query = new URLSearchParams({ciudad:'Madrid',tipo:'Música y conciertos',q:'jazz & soul',fecha:'2026-10-10',periodo:'fin-de-semana',colaborador:uuid,proximos:'0',vista:'locales',pagina:'3',plan:'familia'});
  const result = new URL(regresoEventos('/eventos?' + query + '#seccion-todos'), 'https://example.com');
  assert.deepEqual([...result.searchParams].sort(), [...query].sort());
  assert.equal(result.hash, '#seccion-todos');
  assert.equal(regresoEventos('/eventos#seccion-todos'), '/eventos#seccion-todos');
  for (const input of [undefined, ['x'], 'https://evil.test', '//evil.test', '/eventos/../admin-eventos', '/eventos-mal', 'javascript:alert(1)']) {
    assert.equal(regresoEventos(input), '/eventos');
  }
  assert.equal(regresoEventos('/eventos?volver=https://evil.test&ciudad=Vigo'), '/eventos?ciudad=Vigo#seccion-todos');
});

test('legacy photos become URLs without changing normal image URLs or their bytes', () => {
  const { publicImage, decodePublicImage } = load('lib/public-images.ts');
  assert.equal(publicImage('resenas', uuid, image), `/api/imagenes-publicas/resenas/${uuid}`);
  assert.equal(publicImage('lugares', uuid, 'https://example.com/photo.jpg'), 'https://example.com/photo.jpg');
  assert.equal(publicImage('lugares', uuid, null), null);
  const decoded = decodePublicImage(image);
  assert.equal(decoded.contentType, 'image/png');
  assert.equal(Buffer.from(decoded.base64, 'base64').toString(), 'hello');
  assert.equal(decodePublicImage('data:text/html;base64,aGVsbG8='), null);
});

test('home preserves visibility, reviews, gallery deduplication and zero ratings', async () => {
  const db = database({
    Monumentos: [{ id: uuid, nombre: 'Visible', rating: 0, imagen: image }, { id: 'hidden', reportado: true }],
    resenas: [{ id: 'review', monumento_id: uuid, foto: image, likes: 4 }, { id: 'hidden-review', monumento_id: uuid, reportado: true }],
    lugares_fotos: [{ lugar_id: uuid, imagen: 'https://example.com/a.jpg' }, { lugar_id: uuid, imagen: 'https://example.com/a.jpg' }],
  });
  const { cargarDatos } = load('lib/home-data.ts', db);
  const result = await cargarDatos(db);
  assert.equal(result.length, 1);
  assert.equal(result[0].rating, 0);
  assert.equal(result[0].resenas.length, 1);
  assert.equal(result[0].resenas[0].likes, 4);
  assert.deepEqual(result[0].fotosLugar, ['https://example.com/a.jpg']);
  assert(!JSON.stringify(result).includes('data:image'));
});

test('failed data loads reject instead of masquerading as an empty catalogue', async () => {
  const db = database({}, 'Monumentos');
  const { cargarDatos } = load('lib/home-data.ts', db);
  await assert.rejects(cargarDatos(db), /offline/);
});

test('event batches keep all rows beyond 1,000 and preserve collaborator filtering', async () => {
  const eventos = Array.from({ length: 1001 }, (_, i) => ({ id: String(i), nombre: `Plan ${i}`, colaborador_id: i < 2 ? 'sala' : 'other', categoria_evento: 'local', fecha_inicio: '2099-01-01' }));
  const db = database({ eventos, comentarios_eventos: [{ id: 'c', evento_id: '0' }], colaboradores: [{ id: 'sala', nombre: 'Sala de prueba' }] });
  const { getEventosInitialData } = load('lib/eventos-data.ts', db);
  const all = await getEventosInitialData('');
  assert.equal(all.eventos.length, 1001);
  assert.equal(all.eventos[0].comentariosCount, 1);
  const sala = await getEventosInitialData('sala');
  assert.equal(sala.eventos.length, 2);
  assert.equal(sala.nombreColaborador, 'Sala de prueba');
  assert(db.reads.every(read => read.end - read.start < 500));
});

test('agenda hides archived events while preserving legacy null flags and collaborator filters', async () => {
  const db = database({ eventos: [
    { id: 'visible', fecha_inicio: '2099-01-01', reportado: false, colaborador_id: 'sala' },
    { id: 'legacy', fecha_inicio: '2099-01-01', reportado: null, colaborador_id: 'sala' },
    { id: 'archived', fecha_inicio: '2099-01-01', reportado: true, colaborador_id: 'sala' },
    { id: 'other', fecha_inicio: '2099-01-01', reportado: false, colaborador_id: 'other', fecha_inicio: '2099-01-01' },
  ] });
  const { getEventosInitialData } = load('lib/eventos-data.ts', db);
  assert.deepEqual((await getEventosInitialData('')).eventos.map(e => e.id), ['visible', 'legacy', 'other']);
  assert.deepEqual((await getEventosInitialData('sala')).eventos.map(e => e.id), ['visible', 'legacy']);
});

test('place detail contains reviews on first render and absent slugs return not found', async () => {
  const db = database({ Monumentos: [{ id: uuid, slug: 'lugar', imagen: image }], resenas: [{ id: uuid, monumento_id: uuid, foto: image }, { id: 'hidden', monumento_id: uuid, reportado: true }] });
  const { getLugarDetail } = load('lib/detail-data.ts', db);
  const result = await getLugarDetail('lugar');
  assert.equal(result.resenas.length, 1);
  assert(!JSON.stringify(result).includes('data:image'));
  await assert.rejects(getLugarDetail('missing'), /NOT_FOUND/);
});

test('place gallery preserves cover, removes duplicates and keeps reviews on gallery failure', async () => {
  const tables = {
    Monumentos: [{ id: uuid, slug: 'lugar', imagen: image }],
    resenas: [{ id: 'review', monumento_id: uuid, comentario: 'Conservado' }],
    lugares_fotos: [
      { lugar_id: uuid, imagen: image }, { lugar_id: uuid, imagen: 'https://example.com/second.jpg' },
      { lugar_id: uuid, imagen: 'https://example.com/second.jpg' }, { lugar_id: uuid, imagen: ' ' },
      { lugar_id: 'other', fecha_inicio: '2099-01-01', imagen: 'https://example.com/other.jpg' },
    ],
  };
  const detail = await load('lib/detail-data.ts', database(tables)).getLugarDetail('lugar');
  assert.deepEqual(detail.fotos, [`/api/imagenes-publicas/lugares/${uuid}`, 'https://example.com/second.jpg']);
  const failed = await load('lib/detail-data.ts', database(tables, 'lugares_fotos')).getLugarDetail('lugar');
  assert.deepEqual(failed.fotos, [`/api/imagenes-publicas/lugares/${uuid}`]);
  assert.equal(failed.resenas[0].comentario, 'Conservado');
  const noCover = await load('lib/detail-data.ts', database({ ...tables, Monumentos: [{id: uuid, slug: 'lugar'}] })).getLugarDetail('lugar');
  assert.equal(noCover.fotos.length, 2);
  const empty = await load('lib/detail-data.ts', database({Monumentos: [{id: uuid, slug: 'lugar'}]})).getLugarDetail('lugar');
  assert.deepEqual(empty.fotos, []);
});

test('image endpoint rejects unsupported sources, missing and reported photos', async () => {
  const db = database({ resenas: [{ id: uuid, foto: image, reportado: true }] });
  const { GET } = load('app/api/imagenes-publicas/[origen]/[id]/route.ts', db);
  for (const params of [{ origen: 'private', id: uuid }, { origen: 'resenas', id: 'invalid' }, { origen: 'resenas', id: uuid }]) {
    assert.equal((await GET(new Request('http://localhost'), { params: Promise.resolve(params) })).status, 404);
  }
});

test('image endpoint serves original image bytes with explicit safe content type', async () => {
  const db = database({ Monumentos: [{ id: uuid, imagen: image }] });
  const { GET } = load('app/api/imagenes-publicas/[origen]/[id]/route.ts', db);
  const response = await GET(new Request('http://localhost'), { params: Promise.resolve({ origen: 'lugares', id: uuid }) });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'image/png');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(await response.text(), 'hello');
});

test('comment counts include contributions beyond the API first page', async () => {
  const comments = Array.from({length: 1204}, (_, i) => ({id: String(i), evento_id: i < 1200 ? 'old' : 'swing'}));
  const db = database({eventos: [{id: 'swing', fecha_inicio: '2099-01-01'}], comentarios_eventos: comments});
  const {getEventosInitialData} = load('lib/eventos-data.ts', db);
  assert.equal((await getEventosInitialData('')).eventos[0].comentariosCount, 4);
  assert.equal(db.reads.filter(r => r.table === 'comentarios_eventos').length, 3);
});

test('agenda prioritizes today and future starts, then ongoing periods, with missing dates last', () => {
  const {compararAgenda, fechaAgenda, largaDuracion} = load('lib/agenda-ui.ts');
  const rows = [{id:'long',inicio:'2026-01-01',fin:'2026-12-31'},{id:'tomorrow',inicio:'2026-10-05'},{id:'today',inicio:'2026-10-04'},{id:'ongoing',inicio:'2026-10-02',fin:'2026-10-06'},{id:'unknown'}];
  rows.sort((a,b) => compararAgenda(a,b,'2026-10-04'));
  assert.deepEqual(rows.map(r => r.id), ['today','tomorrow','long','ongoing','unknown']);
  assert.equal(fechaAgenda('2026-07-07','2026-12-31','2026-10-04'), 'Hasta el 31 de diciembre de 2026');
  assert.equal(largaDuracion('2026-10-02','2026-10-06'), false);
});

test('grouped categories preserve old exact filters and safely label ticket links', () => {
  const {grupoTipo, coincideTipo, etiquetaEnlace} = load('lib/agenda-ui.ts');
  assert.equal(grupoTipo('Concierto pequeño'), 'Música y conciertos');
  assert(coincideTipo('Música','grupo:Música y conciertos'));
  assert(coincideTipo('Monólogo','grupo:Humor y monólogos'));
  assert(!coincideTipo('Música','Concierto'));
  assert(coincideTipo('Concierto','Concierto'));
  assert.equal(etiquetaEnlace('https://entradium.com/en/events/swing'), 'Ver entradas');
  assert.equal(etiquetaEnlace('https://entradium.com.ejemplo.org'), 'Consultar programación oficial');
});

test('place search validates pagination and preserves accents', () => {
  const {leerBusquedaLugares} = load('lib/lugares-ui.ts');
  assert.deepEqual(leerBusquedaLugares(new URLSearchParams('ciudad=Málaga&lugar=Faro&paginaLugares=3')), {ciudad:'Málaga',nombre:'Faro',pagina:3});
  for (const value of ['-1','NaN','1.5','Infinity']) assert.equal(leerBusquedaLugares(new URLSearchParams('paginaLugares='+value)).pagina,1);
});
test('review dates never invent missing dates and directions preserve zero coordinates', () => {
  const {fechaResena,enlaceComoLlegar} = load('lib/lugares-ui.ts');
  assert.equal(fechaResena(null),'Fecha no disponible');
  assert.equal(fechaResena('invalid'),'Fecha no disponible');
  assert.match(fechaResena('2026-10-04T10:00:00Z'), /4 oct 2026/);
  assert.match(enlaceComoLlegar({latitud:0,longitud:0}), /destination=0%2C0/);
  assert.match(enlaceComoLlegar({nombre:'Faro',ciudad:'Madrid'}), /Faro%2C%20Madrid/);
});
test('map grouping preserves every point including overlapping positions', () => {
  const {agruparPuntos} = load('lib/lugares-ui.ts');
  const points = [{id:1,x:1,y:1},{id:2,x:1,y:1},{id:3,x:100,y:100}];
  const groups = agruparPuntos(points,p=>p);
  assert.equal(groups.length,2);
  assert.deepEqual(groups.flat(),points);
  assert.deepEqual(agruparPuntos([],p=>p),[]);
});

test('confirmed daily events have inclusive boundaries; unknown ranges do not imply sessions', () => {
  const {eventoEnFecha} = load('lib/agenda-ui.ts');
  for (const day of ['2026-10-06','2026-10-07','2026-10-08']) {
    assert.equal(eventoEnFecha('2026-10-06','2026-10-08',day,{tipo:'diario'}),true);
  }
  for (const day of ['2026-10-05','2026-10-09']) {
    assert.equal(eventoEnFecha('2026-10-06','2026-10-08',day,{tipo:'diario'}),false);
  }
  assert.equal(eventoEnFecha('2026-10-06',null,'2026-10-06'),true);
  assert.equal(eventoEnFecha('2026-10-06',null,'2026-10-07'),false);
  assert.equal(eventoEnFecha(null,'2026-10-08','2026-10-06'),false);
});

test('Madrid day and tomorrow handle UTC midnight, year rollover and daylight saving', () => {
  const {diaMadrid,mananaMadrid} = load('lib/agenda-ui.ts');
  assert.equal(diaMadrid(new Date('2026-10-05T22:30:00Z')),'2026-10-06');
  assert.equal(mananaMadrid(new Date('2026-12-31T22:30:00Z')),'2027-01-01');
  assert.equal(mananaMadrid(new Date('2026-03-28T23:30:00Z')),'2026-03-30');
  assert.equal(mananaMadrid(new Date('2026-10-24T22:30:00Z')),'2026-10-26');
});

test('home scans beyond a page of unconfirmed ranges before limiting confirmed sessions', async () => {
  const {diaMadrid} = load('lib/agenda-ui.ts');
  const today = diaMadrid();
  const fixtures = [
    {id:'past',fecha_inicio:'2000-01-01',fecha_fin:'2000-01-02'},
    {id:'future',fecha_inicio:'2099-01-01'},
    {id:'unknown'},
    ...Array.from({length:105},(_,i)=>({id:`unconfirmed-${i}`,fecha_inicio:'2000-01-01',fecha_fin:'2099-01-01'})),
    {id:'ongoing',fecha_inicio:'2000-01-01',fecha_fin:'2099-01-01'},
    ...Array.from({length:8},(_,i)=>({id:`today-${i}`,fecha_inicio:today})),
    {id:'ends-today',fecha_inicio:'2000-01-01',fecha_fin:today},
    {id:'reported',fecha_inicio:today,reportado:true},
  ].map(row => ({reportado:false,...row}));
  const db = {from(table) {
    assert.equal(table,'eventos');
    let rows = fixtures;
    const query = {
      select(columns) { assert.match(columns,/fecha_fin/); return query; },
      lte(key,value) { rows=rows.filter(row => row[key] && row[key]<=value); return query; },
      or(expression) {
        assert.equal(expression,`fecha_fin.gte.${today},and(fecha_fin.is.null,fecha_inicio.eq.${today})`);
        rows=rows.filter(row => row.fecha_fin ? row.fecha_fin>=today : row.fecha_inicio===today);
        return query;
      },
      eq(key,value) { rows=rows.filter(row=>row[key]===value); return query; },
      order() {return query;},
      range(start,end) {rows=rows.slice(start,end+1);return query;},
      then(resolve) {return Promise.resolve({data:rows,error:null}).then(resolve);},
    };
    return query;
  }};
  const {cargarEventosHoy} = load('lib/home-data.ts',db);
  assert.deepEqual((await cargarEventosHoy(db)).map(row=>row.id),Array.from({length:6},(_,i)=>`today-${i}`));
});


test('weekly Cruzcampo and individual Irun sessions never appear on intervening days', () => {
  const {eventoEnFecha,calendarioEvento} = load('lib/agenda-ui.ts');
  const cruzcampo = calendarioEvento('conciertos-factoria-cruzcampo-sevilla-2026-2027');
  for (const [day,expected] of [['2026-10-08',true],['2026-10-09',false],['2026-10-15',true],['2027-05-27',true],['2027-06-03',false]]) {
    assert.equal(eventoEnFecha('2026-10-08','2027-05-27',day,cruzcampo),expected,day);
  }
  const irun = calendarioEvento('irun-zuzenean-zikloa-2026');
  for (const [day,expected] of [['2026-10-08',false],['2026-10-09',false],['2026-10-10',true],['2026-10-31',true],['2026-11-07',false]]) {
    assert.equal(eventoEnFecha('2026-10-03','2026-10-31',day,irun),expected,day);
  }
});

test('unconfirmed seasons stay out of date-specific recommendations, including their first day', () => {
  const {eventoEnFecha,calendarioEvento} = load('lib/agenda-ui.ts');
  for (const day of ['2026-08-23','2026-10-08','2027-01-16']) {
    assert.equal(eventoEnFecha('2026-08-23','2027-01-16',day),false);
  }
  assert.equal(eventoEnFecha('2026-10-08','2026-10-08','2026-10-08'),true);
  assert.equal(eventoEnFecha('2026-10-08','2026-10-07','2026-10-08'),false);
  assert.equal(calendarioEvento('toString'),undefined);
});


test('weekend dates use Madrid and keep only remaining Friday-to-Sunday sessions', () => {
  const {diasFinDeSemana,eventoEnFecha,calendarioEvento} = load('lib/agenda-ui.ts');
  assert.deepEqual(diasFinDeSemana(new Date('2026-10-08T10:00:00Z')),['2026-10-09','2026-10-10','2026-10-11']);
  assert.deepEqual(diasFinDeSemana(new Date('2026-10-09T10:00:00Z')),['2026-10-09','2026-10-10','2026-10-11']);
  assert.deepEqual(diasFinDeSemana(new Date('2026-10-09T22:30:00Z')),['2026-10-10','2026-10-11']);
  assert.deepEqual(diasFinDeSemana(new Date('2026-10-11T10:00:00Z')),['2026-10-11']);
  assert.deepEqual(diasFinDeSemana(new Date('2026-12-31T10:00:00Z')),['2027-01-01','2027-01-02','2027-01-03']);
  assert.deepEqual(diasFinDeSemana(new Date('2026-10-24T22:30:00Z')),['2026-10-25']);
  const dias = diasFinDeSemana(new Date('2026-10-08T10:00:00Z'));
  assert.equal(dias.some(dia=>eventoEnFecha('2026-10-03','2026-10-31',dia,calendarioEvento('irun-zuzenean-zikloa-2026'))),true);
  assert.equal(dias.some(dia=>eventoEnFecha('2026-10-08','2027-05-27',dia,calendarioEvento('conciertos-factoria-cruzcampo-sevilla-2026-2027'))),false);
});

test('event comment prompts follow Madrid dates and preserve uncertain session gaps', () => {
  const { faseComentariosEvento: fase, diaMadrid } = load('lib/agenda-ui.ts', database({}));
  const evento = { fecha_inicio: '2026-10-11' };
  assert.equal(fase(evento, '2026-10-09'), 'antes');
  assert.equal(fase(evento, '2026-10-11'), 'hoy');
  assert.equal(fase(evento, '2026-10-12'), 'despues');
  assert.equal(fase(evento, null), 'sin-confirmar');
  assert.equal(fase({}, '2026-10-09'), 'sin-confirmar');
  assert.equal(fase({ fecha_inicio: '2026-02-30' }, '2026-10-09'), 'sin-confirmar');
  assert.equal(fase({ fecha_inicio: '2026-10-11', fecha_fin: '2026-10-10' }, '2026-10-09'), 'sin-confirmar');
  assert.equal(fase(evento, diaMadrid(new Date('2026-10-10T22:05:00Z'))), 'hoy');
  const ciclo = { fecha_inicio: '2026-10-03', fecha_fin: '2026-10-31', slug: 'irun-zuzenean-zikloa-2026' };
  assert.equal(fase(ciclo, '2026-10-09'), 'sin-confirmar');
  assert.equal(fase(ciclo, '2026-10-10'), 'hoy');
  assert.equal(fase(ciclo, '2026-10-31'), 'hoy');
  assert.equal(fase(ciclo, '2026-11-01'), 'despues');
  assert.equal(fase({ ...ciclo, slug: 'sin-calendario' }, '2026-10-10'), 'sin-confirmar');
});

test('plan B stays in the exact selected city, never fills gaps with distant places', () => {
  const { alternativasPorCiudad } = load('lib/lugares-ui.ts', database({}));
  const lugares = [
    { ciudad: 'Madrid', slug: 'madrid-1', created_at: '2026-10-01' },
    { ciudad: 'Vigo', slug: 'vigo', created_at: '2026-10-09' },
    { ciudad: 'Alcalá de Henares', slug: 'alcala' },
    { ciudad: 'Madrid', slug: 'madrid-2', created_at: '2026-10-02' },
    { ciudad: 'Madrid', slug: 'madrid-3', created_at: '2026-10-03' },
    { ciudad: 'Madrid', slug: 'madrid-4', created_at: '2026-10-04' },
    { ciudad: 'Vigo', slug: null },
  ];
  assert.deepEqual(alternativasPorCiudad(lugares, '').map(x => x.slug), []);
  assert.deepEqual(alternativasPorCiudad(lugares, 'Mad'), []);
  assert.deepEqual(alternativasPorCiudad(lugares, 'Barcelona'), []);
  assert.deepEqual(alternativasPorCiudad(lugares, '  MADRID ').map(x => x.slug), ['madrid-4', 'madrid-3', 'madrid-2']);
  assert.deepEqual(alternativasPorCiudad(lugares, 'vigo').map(x => x.slug), ['vigo']);
  assert.deepEqual(alternativasPorCiudad(lugares, 'alcala de henares').map(x => x.slug), ['alcala']);
  assert.equal(lugares[0].slug, 'madrid-1');
});

test('public agenda excludes expired, undated and invalid events but keeps ongoing events', async () => {
  const { diaMadrid } = load('lib/agenda-ui.ts');
  const today = diaMadrid();
  const rows = [
    {id:'past',fecha_inicio:'2000-01-01'},
    {id:'ended',fecha_inicio:'2000-01-01',fecha_fin:'2000-02-01'},
    {id:'today',fecha_inicio:today},
    {id:'ongoing',fecha_inicio:'2000-01-01',fecha_fin:'2099-01-01'},
    {id:'future',fecha_inicio:'2099-01-01'},
    {id:'unknown'},
    {id:'invalid',fecha_inicio:'2099-02-30'},
    {id:'reversed',fecha_inicio:'2099-02-01',fecha_fin:'2099-01-01'},
  ];
  const { getEventosInitialData } = load('lib/eventos-data.ts', database({eventos: rows}));
  assert.deepEqual((await getEventosInitialData('')).eventos.map(e=>e.id), ['today','ongoing','future']);
});

test('community photos skip expired events before limiting and handle both relationship shapes', async () => {
  const expired = Array.from({length:105},(_,i)=>({id:`past-${i}`,foto:'photo.jpg',eventos:{fecha_inicio:'2000-01-01'}}));
  const event = {fecha_inicio:'2000-01-01',fecha_fin:'2099-01-01'};
  const comments = [...expired,
    {id:'missing',foto:'photo.jpg',eventos:null},
    {id:'hidden',foto:'photo.jpg',eventos:{...event,reportado:true}},
    {id:'ongoing',foto:'photo.jpg',eventos:event},
    {id:'future',foto:'photo.jpg',eventos:[{fecha_inicio:'2099-01-01'}]},
  ];
  const db = database({comentarios_eventos:comments});
  const { cargarComentariosEventosConFoto } = load('lib/home-data.ts',db);
  assert.deepEqual((await cargarComentariosEventosConFoto(db)).map(e=>e.id), ['ongoing','future']);
  assert.equal(db.reads.length,2);
});

test('hero keeps ongoing and future events, rejects ended and undated candidates', async () => {
  const db = database({eventos:[
    {id:'past',fecha_inicio:'2000-01-01'},
    {id:'ongoing',fecha_inicio:'2000-01-01',fecha_fin:'2099-01-01'},
    {id:'future',fecha_inicio:'2099-01-01'},
    {id:'unknown'},
  ].map(e=>({...e,reportado:false,imagen:'photo.jpg'}))});
  const { cargarEventosProximosHero } = load('lib/home-data.ts',db);
  assert.deepEqual((await cargarEventosProximosHero(db)).map(e=>e.id), ['future','ongoing']);
});

test('validity follows the Madrid day at midnight and includes the last day', () => {
  const {eventoVigente,diaMadrid} = load('lib/agenda-ui.ts');
  const today = diaMadrid(new Date('2026-10-14T22:30:00Z'));
  assert.equal(today,'2026-10-15');
  assert.equal(eventoVigente('2026-10-14',null,today),false);
  assert.equal(eventoVigente('2026-10-01','2026-10-15',today),true);
  assert.equal(eventoVigente(null,'2026-10-20',today),false);
});


test('city aliases combine search results while keeping distinct municipalities separate', () => {
  const { nombreCiudad, claveCiudad } = load('lib/ciudad-identidad.ts');
  const { leerFiltrosEventos } = load('lib/eventos-filters.ts');
  const { alternativasPorCiudad } = load('lib/lugares-ui.ts');
  for (const [old, canonical] of [['Palma de Mallorca', 'Palma'], ['San Sebastián', 'Donostia-San Sebastián']]) {
    assert.equal(nombreCiudad(old), canonical);
    assert.equal(claveCiudad(old), claveCiudad(canonical));
    assert.equal(leerFiltrosEventos(new URLSearchParams({ciudad:old})).ciudad, canonical);
    assert.equal(alternativasPorCiudad([{ciudad:old,slug:'a'},{ciudad:canonical,slug:'b'}],old).length,2);
  }
  assert.notEqual(claveCiudad('San Sebastián de los Reyes'), claveCiudad('San Sebastián'));
  assert.notEqual(claveCiudad('Las Palmas de Gran Canaria'), claveCiudad('Palma'));
});

test('Las Médulas only appears as happening today on confirmed performance dates', () => {
  const { calendarioEvento, eventoEnFecha } = load('lib/agenda-ui.ts');
  const calendar = calendarioEvento('festival-otono-las-medulas-2026');
  assert.equal(eventoEnFecha('2026-09-26','2026-10-24','2026-10-15',calendar),false);
  assert.equal(eventoEnFecha('2026-09-26','2026-10-24','2026-10-16',calendar),true);
  assert.equal(eventoEnFecha('2026-09-26','2026-10-24','2026-10-25',calendar),false);
});


test("city places download only selected city, keep accents and total beyond eight", async () => {
  const rows = [...Array.from({length:12},(_,i)=>({id:`a-${i}`,ciudad:i%2 ? "Ávila" : " AVILA ",reportado:false})),
    ...Array.from({length:510},(_,i)=>({id:`m-${i}`,ciudad:"Madrid",reportado:false})),
    {id:"hidden",ciudad:"Ávila",reportado:true}, {id:"null",ciudad:"Ávila",reportado:null},
    {id:"near",ciudad:"Avilés",reportado:false}];
  const db=database({Monumentos:rows});
  const {cargarLugaresCiudad}=load("lib/lugares-ciudad-data.ts",db);
  const result=await cargarLugaresCiudad("avila");
  assert.equal(result.total,12);
  assert.deepEqual(result.items.map(r=>r.id), rows.slice(0,8).map(r=>r.id));
  const details=db.reads.filter(r=>r.columns!=="ciudad");
  assert.equal(details.length,1);
  assert.equal(details[0].returned,8);
  assert.equal((await cargarLugaresCiudad("avila",true)).items.length,12);
  assert.deepEqual(await cargarLugaresCiudad("sin-lugares"),{items:[],total:0});
});

test("city places retain aliases, paginate all and propagate query failures", async () => {
  const rows=Array.from({length:1005},(_,i)=>({id:String(i),ciudad:i%2 ? "San Sebastián" : "Donostia-San Sebastián",reportado:false}));
  rows.push({id:"other",ciudad:"San Sebastián de los Reyes",reportado:false});
  const db=database({Monumentos:rows});
  const {cargarLugaresCiudad}=load("lib/lugares-ciudad-data.ts",db);
  const result=await cargarLugaresCiudad("donostia",true);
  assert.equal(result.total,1005);
  assert.equal(result.items.length,1005);
  assert.equal(new Set(result.items.map(r=>r.id)).size,1005);
  assert.ok(!result.items.some(r=>r.id==="other"));
  assert.deepEqual(db.reads.filter(r=>r.columns!=="ciudad").map(r=>r.start),[0,1000]);
  const failing=load("lib/lugares-ciudad-data.ts",database({},"Monumentos"));
  await assert.rejects(failing.cargarLugaresCiudad("madrid"),/offline/);
});

test('entities paginate active records and never resolve hidden or missing profiles', async () => {
  const rows = Array.from({length: 1002}, (_, i) => ({id: String(i), slug: `entidad-${i}`, activa: true}));
  rows.push({id:'hidden',slug:'oculta',activa:false});
  const db = database({entidades_colaboradoras:rows});
  const {getEntidades,getEntidad} = load('lib/entidades-data.ts',db);
  assert.equal((await getEntidades()).length,1002);
  assert.equal((await getEntidad('entidad-0')).slug,'entidad-0');
  assert.equal(await getEntidad('oculta'),null);
  assert.equal(await getEntidad('inexistente'),null);
  const failed = load('lib/entidades-data.ts',database({},'entidades_colaboradoras'));
  await assert.rejects(failed.getEntidades(),/No se pudieron cargar/);
  await assert.rejects(failed.getEntidad('x'),/No se pudo cargar/);
});


test('home loads 398 places with bounded photo and review filters without losing relationships', async () => {
  const places = Array.from({length:398},(_,i)=>({id:`place-${i}`,nombre:`Lugar ${i}`,reportado:false}));
  const db = database({Monumentos:places,resenas:places.map(p=>({id:`r-${p.id}`,monumento_id:p.id,comentario:'Reseña',reportado:false})),lugares_fotos:places.map(p=>({id:`f-${p.id}`,lugar_id:p.id,imagen:'https://example.com/photo.jpg',orden:1}))});
  const result = await load('lib/home-data.ts',db).cargarDatos(db);
  assert.equal(result.length,398);
  for (const place of result) { assert.equal(place.resenas.length,1); assert.equal(place.resenas[0].monumento_id,place.id); assert.equal(place.fotosLugar.length,1); }
});
