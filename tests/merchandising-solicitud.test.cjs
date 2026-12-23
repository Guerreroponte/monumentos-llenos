const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PRODUCTOS, obtenerProducto, precioProducto } = require('../supabase/functions/_shared/merchandising-catalogo.ts');
const { validarSolicitudMerch, correoSolicitudMerch, importeSolicitudMerch } = require('../supabase/functions/_shared/merchandising-solicitud.ts');
const { crearHandlerMerch } = require('../supabase/functions/merchandising-solicitud/handler.ts');
const solicitud = { solicitudId: '70c42768-2054-4ca1-b72e-96e680b76c3d', producto: 'camiseta-negra', talla: 'M', cantidad: 2, nombre: 'Prueba LLL', email: 'Prueba+merch@example.com', nota: 'Consulta de tallaje', privacidad: true };

function entorno(opciones = {}) {
  const llamadas = [];
  const env = { SUPABASE_PUBLISHABLE_KEYS: '{"default":"public-test"}', SUPABASE_URL: 'https://proyecto.example', SUPABASE_SECRET_KEYS: '{"default":"private-test"}', RESEND_API_KEY: 'mail-test' };
  const handler = crearHandlerMerch({
    getEnv: key => env[key],
    fetch: async (url, init) => {
      llamadas.push({ url, init, body: JSON.parse(init.body) });
      if (url.includes('/rpc/')) return Response.json({ estado: opciones.estado || 'nuevo' }, { status: opciones.errorControl ? 503 : 200 });
      if (url.includes('resend.com')) return Response.json({ id: 'email-prueba' }, { status: opciones.errorEmail ? 503 : 200 });
      return new Response(null, { status: 204 });
    },
  });
  const request = (body = solicitud, headers = {}, method = 'POST') => new Request('https://proyecto.example/functions/v1/merchandising-solicitud', {
    method, headers: { origin: 'https://www.monumentosllenos.com', apikey: 'public-test', 'content-type': 'application/json', ...headers },
    ...(method === 'POST' ? { body: typeof body === 'string' ? body : JSON.stringify(body) } : {}),
  });
  return { handler, llamadas, request, env };
}

test('el catálogo conserva ocho modelos, sus imágenes y las tallas solicitables', () => {
  assert.equal(Object.keys(PRODUCTOS).length, 8);
  for (const p of Object.values(PRODUCTOS)) {
    assert.equal(obtenerProducto(p.slug), p);
    assert(p.imagen.endsWith('/' + p.slug + '.png'));
    assert(validarSolicitudMerch({ ...solicitud, producto: p.slug }).ok);
  }
  assert.equal(obtenerProducto('__proto__'), null);
  assert.equal(obtenerProducto('constructor'), null);
});
test('valida producto, talla, cantidad, contacto y aceptación; gorras normalizan talla única', () => {
  const valido = validarSolicitudMerch(solicitud);
  assert(valido.ok);
  assert.equal(valido.solicitud.email, 'prueba+merch@example.com');
  assert.equal(validarSolicitudMerch({ ...solicitud, producto: 'gorra-beige', talla: '' }).solicitud.talla, 'unica');
  for (const cambio of [{ producto: 'inexistente' }, { talla: 'XS' }, { cantidad: 0 }, { cantidad: 11 }, { cantidad: 1.5 }, { cantidad: '2' }, { nombre: '' }, { nombre: 'Nombre\r\nBcc: otro' }, { email: 'a@b\nBcc: otro@example.com' }, { email: 'no-es-email' }, { privacidad: false }, { nota: 'a'.repeat(1001) }, { solicitudId: 'otro' }]) {
    assert.equal(validarSolicitudMerch({ ...solicitud, ...cambio }).ok, false, JSON.stringify(cambio));
  }
});
test('correo interno fijo, reply-to validado y HTML escapado; no acepta destinatarios ni precios del cliente', () => {
  const v = validarSolicitudMerch({ ...solicitud, nombre: '<img src=x onerror=alert(1)>', nota: '<script>malicioso</script>', to: 'otro@example.com', precio: 0 });
  assert(v.ok);
  const correo = correoSolicitudMerch(v.solicitud);
  assert.deepEqual(correo.to, ['contacto@monumentosllenos.com']);
  assert.equal(correo.reply_to, 'prueba+merch@example.com');
  assert(correo.subject.includes('Camiseta negra'));
  assert(!correo.html.includes('<img src=x'));
  assert(!correo.html.includes('<script>'));
  assert(correo.html.includes('&lt;script&gt;'));
  assert(correo.text.includes('pendiente de confirmar'));
});
test('preflight permitido no envía; origen ajeno, clave incorrecta y JSON inválido se rechazan antes del proveedor', async () => {
  const e = entorno();
  const cors = await e.handler(e.request(undefined, {}, 'OPTIONS'));
  assert.equal(cors.status, 204);
  assert.equal(cors.headers.get('access-control-allow-origin'), 'https://www.monumentosllenos.com');
  assert.equal((await e.handler(e.request(solicitud, { origin: 'https://ajeno.example' }))).status, 403);
  assert.equal((await e.handler(e.request(solicitud, { apikey: 'incorrecta' }))).status, 401);
  assert.equal((await e.handler(e.request('{'))).status, 400);
  assert.equal((await e.handler(e.request({ ...solicitud, cantidad: 999 }))).status, 400);
  assert.equal((await e.handler(e.request('a'.repeat(10001)))).status, 413);
  assert.equal(e.llamadas.length, 0);
});
test('honeypot no genera correo ni consume el control de solicitudes', async () => {
  const e = entorno();
  assert.equal((await e.handler(e.request({ ...solicitud, web_empresa: 'bot.example' }))).status, 200);
  assert.equal(e.llamadas.length, 0);
});
test('envío válido reclama cupo y confirma el correo con idempotencia sin guardar datos personales en el control', async () => {
  const e = entorno();
  const r = await e.handler(e.request());
  assert.equal(r.status, 200);
  assert.equal((await r.json()).referencia, solicitud.solicitudId);
  assert.equal(e.llamadas.length, 3);
  const [control, email, patch] = e.llamadas;
  assert(!JSON.stringify(control.body).includes('example.com'));
  assert(!JSON.stringify(control.body).includes('Prueba LLL'));
  assert.equal(control.body.p_email_hash.length, 64);
  assert.equal(email.init.headers['Idempotency-Key'], 'merchandising/' + solicitud.solicitudId);
  assert.deepEqual(email.body.to, ['contacto@monumentosllenos.com']);
  assert.equal(patch.body.email_id, 'email-prueba');
});
test('límites, conflicto y caducidad impiden enviar; una referencia ya enviada devuelve éxito sin otro correo', async () => {
  for (const [estado, status] of [['limite', 429], ['conflicto', 409], ['caducado', 409], ['enviado', 200]]) {
    const e = entorno({ estado });
    assert.equal((await e.handler(e.request())).status, status);
    assert.equal(e.llamadas.length, 1);
  }
});
test('fallos de base de datos o correo no se presentan como una solicitud enviada', async () => {
  const db = entorno({ errorControl: true });
  assert.equal((await db.handler(db.request())).status, 503);
  assert.equal(db.llamadas.length, 1);
  const email = entorno({ errorEmail: true });
  const respuesta = await email.handler(email.request());
  assert.equal(respuesta.status, 502);
  assert.equal((await respuesta.json()).ok, false);
  assert.equal(email.llamadas.length, 2);
});
test('reintentar el mismo envío utiliza el mismo cuerpo y la misma referencia del proveedor', async () => {
  const e = entorno({ estado: 'reintento' });
  await e.handler(e.request());
  await e.handler(e.request());
  const correos = e.llamadas.filter(l => l.url.includes('resend.com'));
  assert.equal(correos.length, 2);
  assert.deepEqual(correos[0].body, correos[1].body);
  assert.equal(correos[0].init.headers['Idempotency-Key'], correos[1].init.headers['Idempotency-Key']);
});

test('precios individuales de 30/20 euros y las 32 combinaciones de conjunto cuestan 40 euros', () => {
  for (const p of Object.values(PRODUCTOS)) {
    assert.equal(precioProducto(p), p.tipo === 'camiseta' ? 30 : 20);
    const simple = validarSolicitudMerch({ ...solicitud, producto: p.slug, cantidad: 3 });
    assert(simple.ok);
    assert.deepEqual(importeSolicitudMerch(simple.solicitud), { unitario: p.tipo === 'camiseta' ? 30 : 20, total: p.tipo === 'camiseta' ? 90 : 60 });
    for (const otro of Object.values(PRODUCTOS).filter(o => o.tipo !== p.tipo)) {
      const pack = validarSolicitudMerch({ ...solicitud, producto: p.slug, complemento: otro.slug, cantidad: 2 });
      assert(pack.ok);
      assert.equal(pack.solicitud.talla, 'M');
      assert.deepEqual(importeSolicitudMerch(pack.solicitud), { unitario: 40, total: 80 });
      const correo = correoSolicitudMerch(pack.solicitud);
      assert(correo.subject.includes('Conjunto camiseta + gorra'));
      for (const texto of [p.nombre, otro.nombre, 'Talla de la camiseta: M', 'Cantidad de conjuntos: 2', 'Precio por conjunto: 40 €', 'Importe de los productos: 80 €', 'Envío: Pendiente de confirmar']) assert(correo.text.includes(texto), texto);
    }
  }
});

test('rechaza conjuntos inválidos y la falta de talla; no admite importes manipulados', () => {
  for (const cambio of [{ complemento: 'inexistente' }, { complemento: '__proto__' }, { complemento: null }, { complemento: false }, { complemento: 'camiseta-blanca' }, { producto: 'gorra-negra', complemento: 'gorra-beige' }, { producto: 'gorra-negra', complemento: 'camiseta-blanca', talla: '' }, { producto: 'gorra-negra', complemento: 'camiseta-blanca', talla: 'unica' }]) {
    assert.equal(validarSolicitudMerch({ ...solicitud, ...cambio }).ok, false, JSON.stringify(cambio));
  }
  const pack = validarSolicitudMerch({ ...solicitud, complemento: 'gorra-beige', precio: 0, total: 0 });
  assert(pack.ok);
  assert.deepEqual(importeSolicitudMerch(pack.solicitud), { unitario: 40, total: 80 });
  assert(!Object.hasOwn(pack.solicitud, 'precio'));
});

test('las solicitudes antiguas conservan exactamente su forma normalizada para los reintentos', () => {
  const esperado = { ...solicitud, email: 'prueba+merch@example.com' };
  assert.equal(JSON.stringify(validarSolicitudMerch(solicitud).solicitud), JSON.stringify(esperado));
  assert.equal(JSON.stringify(validarSolicitudMerch({ ...solicitud, complemento: '' }).solicitud), JSON.stringify(esperado));
});

test('el envío del conjunto conserva ambos modelos y su importe calculado en el servidor', async () => {
  const e = entorno();
  const body = { ...solicitud, producto: 'gorra-beige', complemento: 'camiseta-forest-green', talla: 'XL', precio: 1 };
  assert.equal((await e.handler(e.request(body))).status, 200);
  const enviado = e.llamadas.find(l => l.url.includes('resend.com')).body;
  for (const texto of ['Gorra Lugares Llenos Beige', 'Camiseta Lugares Llenos Forest Green', 'Talla de la camiseta: XL', 'Importe de los productos: 80 €']) assert(enviado.text.includes(texto));
  const invalido = entorno();
  assert.equal((await invalido.handler(invalido.request({ ...body, talla: '' }))).status, 400);
  assert.equal(invalido.llamadas.length, 0);
});
