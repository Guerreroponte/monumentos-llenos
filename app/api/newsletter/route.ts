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

function page(title: string, detail: string, status = 200) {
  return new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | Lugares Llenos</title><body><main><p>Lugares Llenos</p><h1>${title}</h1>${detail}<p><a href="/eventos">Volver a la agenda</a></p></main></body></html>`, {
    status, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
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

const expired = () => page("Este enlace ya no está disponible", "<p>Puede haber caducado o haberse utilizado.</p>", 410);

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
  const label = action === "confirmar" ? "Confirmar" : "Darme de baja";
  return page(title, `<form method="post" action="/api/newsletter"><input type="hidden" name="accion" value="${action}"><input type="hidden" name="token" value="${token}"><button type="submit">${label}</button></form>`);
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
      if (action === "baja") return page("Baja completada", "<p>Ya no recibirás la newsletter de Lugares Llenos.</p>");
      const { unsubscribe } = await result.json();
      const link = typeof unsubscribe === "string" && HEX.test(unsubscribe)
        ? ` <a href="/api/newsletter?accion=baja&amp;token=${unsubscribe}">Darme de baja</a>` : "";
      return page("Suscripción confirmada", `<p>Gracias por apuntarte. Te llegará la primera edición cuando esté lista.</p><p>${link}</p>`);
    }
  } catch { /* No exponer detalles del proveedor. */ }
  return page("No se pudo completar la solicitud", "<p>Prueba de nuevo en unos minutos o escribe a contacto@monumentosllenos.com.</p>", 503);
}
