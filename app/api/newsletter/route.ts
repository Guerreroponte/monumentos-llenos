import { createHash } from "node:crypto";

const SITE = "https://www.monumentosllenos.com";
const allowed = new Set([SITE, "https://monumentosllenos.com"]);
if (process.env.NODE_ENV === "development") allowed.add("http://127.0.0.1:3190");
const HEX = /^[0-9a-f]{64}$/;
const headers = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "strict-origin",
  "X-Robots-Tag": "noindex, nofollow",
  "Content-Security-Policy": "default-src 'none'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};
const json = (status: number) => Response.json({}, { status, headers });

const pageStyles = `
* { box-sizing: border-box }
body { margin: 0; min-height: 100vh; background: #f5f4f1; color: #172033; font: 1rem/1.6 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif }
a { color: #9a3412; text-underline-offset: .2em }
a:focus-visible, button:focus-visible { outline: 3px solid #9a3412; outline-offset: 4px }
.site-header { border-bottom: 1px solid #e7e5e0; background: #fff }
.site-inner { max-width: 70rem; margin: auto; padding: .8rem 1.25rem }
.brand { display: inline-flex; min-height: 44px; align-items: center; gap: .65rem; color: #9a3412; font-weight: 750; text-decoration: none }
.brand img { display: block; border-radius: .5rem }
main { width: min(100% - 2rem, 32rem); margin: clamp(1.5rem, 6vw, 4.5rem) auto }
.card { background: #fff; padding: clamp(1.25rem, 5vw, 2.5rem); border: 1px solid #e7e5e0; border-radius: 1.25rem; box-shadow: 0 12px 30px rgb(23 32 51 / .06) }
.kicker { display: inline-block; margin: 0 0 .85rem; padding: .24rem .7rem; border-radius: 99px; background: #fff1e7; color: #9a3412; font-size: .82rem; font-weight: 700 }
h1 { margin: 0 0 .75rem; font-size: clamp(1.65rem, 5vw, 2.3rem); line-height: 1.15; letter-spacing: -.025em }
p { margin: 0 0 1rem }
.lede { color: #334155 }
.note { color: #475569; font-size: .9rem }
.action { display: inline-flex; min-height: 46px; align-items: center; justify-content: center; border: 0; border-radius: .65rem; background: #9a3412; padding: .65rem 1.15rem; color: #fff; cursor: pointer; font: inherit; font-weight: 700; text-decoration: none }
.action:hover { background: #7c2d12 }
.action-secondary { color: #334155; background: #fff; border: 1px solid #a8a29e }
.action-secondary:hover { color: #172033; background: #f5f4f1 }
form { margin: 1.3rem 0 0 }
.after-action { margin: 1.2rem 0 0 }
.foot { display: flex; flex-wrap: wrap; column-gap: 1.25rem; row-gap: .15rem; margin: .9rem 0 0; padding: 0 .4rem; font-size: .9rem }
.foot a, .quiet-link { display: inline-flex; align-items: center; min-height: 44px }
.foot a { color: #475569 }
@media (max-width: 30rem) { .action { width: 100% } }
`;
const pageCsp = `${headers["Content-Security-Policy"]}; img-src 'self'; style-src 'sha256-${createHash("sha256").update(pageStyles).digest("base64")}'`;

function page(title: string, detail: string, status = 200) {
  return new Response(`<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | Lugares Llenos</title><link rel="icon" href="/icon.png" type="image/png"><style>${pageStyles}</style></head>
<body>
  <header class="site-header"><div class="site-inner"><a class="brand" href="/"><img src="/icon.png" width="38" height="38" alt="">Lugares Llenos</a></div></header>
  <main><section class="card" aria-labelledby="newsletter-title"><p class="kicker">Newsletter de Lugares Llenos</p><h1 id="newsletter-title">${title}</h1>${detail}</section>
  <footer class="foot"><a href="/eventos">Volver a la agenda</a><a href="/politica-privacidad#newsletter">Privacidad</a></footer></main>
</body></html>`, {
    status, headers: { ...headers, "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": pageCsp },
  });
}

function edgeAuth(req: Request): Record<string, string> | null {
  if (process.env.NODE_ENV === "development" && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return { Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}` };
  }
  const oidc = req.headers.get("x-vercel-oidc-token") ?? process.env.VERCEL_OIDC_TOKEN;
  const gateway = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!oidc || !gateway) return null;
  return { Authorization: `Bearer ${gateway}`, "x-lll-newsletter-oidc": oidc };
}

async function edge(req: Request, values: object) {
  const auth = edgeAuth(req);
  if (!auth || !process.env.NEXT_PUBLIC_SUPABASE_URL) return new Response(null, { status: 503 });
  const result = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/newsletter-alta`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...auth,
    },
    body: JSON.stringify(values),
    cache: "no-store",
    signal: AbortSignal.timeout(16_000),
  });
  return result;
}

const expired = () => page("Este enlace ya no está disponible", '<p class="lede">Puede haber caducado o haberse utilizado. Si querías apuntarte, puedes solicitar un enlace nuevo desde la agenda.</p><a class="action" href="/eventos#newsletter-planes">Ir al formulario</a>', 410);

export async function GET(req: Request) {
  const fields = new URL(req.url).searchParams;
  if (fields.get("estado") === "1") {
    try {
      const probe = await edge(req, { action: "health" });
      return json(probe.ok ? 200 : 503);
    } catch { return json(503); }
  }
  const action = fields.get("accion");
  const token = fields.get("token");
  if (!(action === "confirmar" || action === "baja") || !token || !HEX.test(token)) return expired();
  const title = action === "confirmar" ? "Confirma tu suscripción" : "Cancela tu suscripción";
  const label = action === "confirmar" ? "Confirmar suscripción" : "Confirmar baja";
  const intro = action === "confirmar"
    ? '<p class="lede">Estás en la web de Lugares Llenos. Confirma tu correo para recibir cinco planes para la semana siguiente. No tienes que crear una cuenta ni pagar nada.</p>'
    : '<p class="lede">Si confirmas la baja, dejarás de recibir la newsletter. Si no quieres cambiar nada, puedes cerrar esta página.</p>';
  return page(title, `${intro}<form method="post" action="/api/newsletter"><input type="hidden" name="accion" value="${action}"><input type="hidden" name="token" value="${token}"><button class="action${action === "baja" ? " action-secondary" : ""}" type="submit">${label}</button></form>`);
}

export async function POST(req: Request) {
  if (!allowed.has(req.headers.get("origin") ?? "")) return json(403);
  const type = req.headers.get("content-type")?.split(";")[0];
  const body = await req.text();
  if (body.length > 1024) return json(413);
  if (type === "application/json") {
    try {
      const input = JSON.parse(body);
      if (input?.website) return json(202);
      if (typeof input?.email !== "string" || input.email.length > 254 || input.consent !== true) return json(422);
      const result = await edge(req, { action: "alta", email: input.email });
      return json([202, 422, 429, 502].includes(result.status) ? result.status : 503);
    } catch { return json(503); }
  }
  if (type !== "application/x-www-form-urlencoded") return json(415);
  const values = new URLSearchParams(body);
  const action = values.get("accion");
  const token = values.get("token");
  if (!(action === "confirmar" || action === "baja") || !token || !HEX.test(token)) return expired();
  try {
    const result = await edge(req, { action, token });
    if (result.status === 410) return expired();
    if (result.ok) {
      if (action === "baja") return page("Baja completada", '<p class="lede">Ya no recibirás la newsletter. Puedes seguir consultando todos los planes en la agenda.</p><a class="action" href="/eventos">Ver la agenda</a>');
      const { unsubscribe } = await result.json();
      const link = typeof unsubscribe === "string" && HEX.test(unsubscribe)
        ? `<p class="after-action"><a class="quiet-link" href="/api/newsletter?accion=baja&amp;token=${unsubscribe}">Darme de baja</a></p>` : "";
      return page("Suscripción confirmada", `<p class="lede">Ya estás en la lista. Cada edición reúne cinco planes para la semana que empieza al día siguiente, de lunes a domingo.</p><p class="note">Te llegará la primera edición cuando esté lista.</p><a class="action" href="/eventos">Explorar la agenda</a>${link}`);
    }
  } catch { /* No exponer detalles del proveedor. */ }
  return page("No se pudo completar la solicitud", '<p class="lede">Prueba de nuevo en unos minutos o escríbenos a <a href="mailto:contacto@monumentosllenos.com">contacto@monumentosllenos.com</a>.</p>', 503);
}
