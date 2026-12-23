import { correoSolicitudMerch, validarSolicitudMerch } from "../_shared/merchandising-solicitud.ts";

type Dependencias = { getEnv: (nombre: string) => string | undefined; fetch: typeof fetch };
const ORIGENES = new Set(["https://www.monumentosllenos.com", "https://monumentosllenos.com", "http://127.0.0.1:3111"]);

function claves(json?: string): string[] {
  try { return Object.values(JSON.parse(json || "{}")).filter((value): value is string => typeof value === "string"); }
  catch { return []; }
}
async function huella(value: string) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
}
function claveDefecto(json?: string): string | undefined {
  try { const value = JSON.parse(json || "{}").default; return typeof value === "string" ? value : undefined; }
  catch { return undefined; }
}

export function crearHandlerMerch(deps: Dependencias) {
  return async (req: Request): Promise<Response> => {
    const origin = req.headers.get("origin") || "";
    const headers: Record<string, string> = {
      "Content-Type": "application/json", "Cache-Control": "no-store", Vary: "Origin",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    };
    if (ORIGENES.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
    const responder = (body: object, status = 200) => new Response(JSON.stringify(body), { status, headers });
    if (!ORIGENES.has(origin)) return responder({ ok: false, error: "Origen no permitido." }, 403);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (req.method !== "POST") return responder({ ok: false, error: "Método no permitido." }, 405);

    // El control de plataforma permanece activo. También se comprueba la clave
    // pública, compatible con claves publishable y con el anon JWT clásico.
    const permitidas = [...claves(deps.getEnv("SUPABASE_PUBLISHABLE_KEYS")), deps.getEnv("SUPABASE_ANON_KEY")].filter(Boolean);
    if (!permitidas.includes(req.headers.get("apikey") || "")) return responder({ ok: false, error: "Solicitud no autorizada." }, 401);
    if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return responder({ ok: false, error: "Formato no válido." }, 415);
    if (Number(req.headers.get("content-length")) > 10_000) return responder({ ok: false, error: "Solicitud demasiado grande." }, 413);

    try {
      const texto = await req.text();
      if (new TextEncoder().encode(texto).length > 10_000) return responder({ ok: false, error: "Solicitud demasiado grande." }, 413);
      let raw: unknown;
      try { raw = JSON.parse(texto); } catch { return responder({ ok: false, error: "Revisa los datos de la solicitud." }, 400); }
      if (raw && typeof raw === "object" && "web_empresa" in raw && raw.web_empresa) return responder({ ok: true });
      const validacion = validarSolicitudMerch(raw);
      if (!validacion.ok) return responder({ ok: false, error: validacion.error }, 400);
      const s = validacion.solicitud;
      const url = deps.getEnv("SUPABASE_URL");
      const admin = claveDefecto(deps.getEnv("SUPABASE_SECRET_KEYS")) || deps.getEnv("SUPABASE_SERVICE_ROLE_KEY");
      const resend = deps.getEnv("RESEND_API_KEY");
      if (!url || !admin || !resend) return responder({ ok: false, error: "El envío no está disponible en este momento. Escríbenos a contacto@monumentosllenos.com." }, 503);
      const adminHeaders: Record<string, string> = { apikey: admin, "Content-Type": "application/json" };
      if (admin.startsWith("eyJ")) adminHeaders.Authorization = `Bearer ${admin}`;
      const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "sin-ip";
      const [emailHash, ipHash, payloadHash] = await Promise.all([
        huella(`${admin}:email:${s.email}`), huella(`${admin}:ip:${ip}`), huella(JSON.stringify(s)),
      ]);
      const control = await deps.fetch(`${url}/rest/v1/rpc/controlar_solicitud_merch`, {
        method: "POST", headers: adminHeaders, signal: AbortSignal.timeout(8_000),
        body: JSON.stringify({ p_id: s.solicitudId, p_email_hash: emailHash, p_ip_hash: ipHash, p_payload_hash: payloadHash }),
      });
      if (!control.ok) return responder({ ok: false, error: "No hemos podido registrar el envío. Inténtalo de nuevo." }, 503);
      const estado = (await control.json()).estado;
      if (estado === "limite") return responder({ ok: false, error: "Se han enviado varias solicitudes. Espera un poco o escríbenos a contacto@monumentosllenos.com." }, 429);
      if (estado === "conflicto") return responder({ ok: false, error: "La solicitud ha cambiado. Recarga el formulario e inténtalo de nuevo." }, 409);
      if (estado === "caducado") return responder({ ok: false, error: "Han pasado muchas horas desde esta solicitud. Escríbenos a contacto@monumentosllenos.com para comprobar su estado." }, 409);
      if (estado === "enviado") return responder({ ok: true, referencia: s.solicitudId });
      if (estado !== "nuevo" && estado !== "reintento") return responder({ ok: false, error: "No hemos podido registrar el envío. Inténtalo de nuevo." }, 503);

      const envio = await deps.fetch("https://api.resend.com/emails", {
        method: "POST", signal: AbortSignal.timeout(12_000),
        headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json", "Idempotency-Key": `merchandising/${s.solicitudId}` },
        body: JSON.stringify(correoSolicitudMerch(s)),
      });
      if (!envio.ok) return responder({ ok: false, error: "No hemos podido enviar el correo. Inténtalo de nuevo o escríbenos a contacto@monumentosllenos.com." }, 502);
      const email = await envio.json();
      if (typeof email.id !== "string") return responder({ ok: false, error: "No hemos podido confirmar el envío. Inténtalo de nuevo." }, 502);
      // Si falla este registro, el correo ya está aceptado. La misma referencia
      // sigue siendo idempotente en Resend: no se invita a duplicar el aviso.
      try {
        const registro = await deps.fetch(`${url}/rest/v1/merch_solicitudes_control?solicitud_id=eq.${s.solicitudId}`, {
          method: "PATCH", headers: adminHeaders, signal: AbortSignal.timeout(3_000), body: JSON.stringify({ email_id: email.id }),
        });
        if (!registro.ok) console.error("merch: no se pudo registrar la confirmación del proveedor");
      } catch { console.error("merch: no se pudo registrar la confirmación del proveedor"); }
      return responder({ ok: true, referencia: s.solicitudId });
    } catch { return responder({ ok: false, error: "No hemos podido confirmar el envío. Inténtalo de nuevo o escríbenos a contacto@monumentosllenos.com." }, 503); }
  };
}
