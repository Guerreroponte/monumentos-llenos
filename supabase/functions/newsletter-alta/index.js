const SITE = "https://www.monumentosllenos.com";
const CONTACT = "contacto@monumentosllenos.com";
const FROM = "Lugares Llenos <noreply@monumentosllenos.com>";
const HEX = /^[0-9a-f]{64}$/;
const emailPattern = /^[^\s@<>(),;:"\\]+@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;
const enc = new TextEncoder();
const toHex = (value) => Array.from(value, b => b.toString(16).padStart(2, "0")).join("");
const token = () => toHex(crypto.getRandomValues(new Uint8Array(32)));
const hash = async (value) => toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(value))));
const response = (status, values = {}) => Response.json(values, {
  status, headers: { "Cache-Control": "no-store" },
});

Deno.serve(async (req) => {
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const url = Deno.env.get("SUPABASE_URL");
  const resend = Deno.env.get("RESEND_API_KEY");
  if (req.method !== "POST" || !key || req.headers.get("authorization") !== `Bearer ${key}`) {
    return response(404);
  }
  if (!url || !resend) return response(503);
  const body = await req.text();
  if (body.length > 1024) return response(413);

  const rpc = async (name, args) => {
    const reply = await fetch(`${url}/rest/v1/rpc/${name}`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(6000),
    });
    if (!reply.ok) throw new Error("storage");
    return await reply.json();
  };

  const send = async (to, subject, text, dedupe) => {
    const reply = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resend}`, "Content-Type": "application/json", "Idempotency-Key": dedupe,
      },
      body: JSON.stringify({ from: FROM, to: [to], subject, text }),
      signal: AbortSignal.timeout(8000),
    });
    if (!reply.ok || typeof (await reply.json()).id !== "string") throw new Error("delivery");
  };

  try {
    let input;
    try { input = JSON.parse(body); } catch { return response(400); }
    if (input?.action === "health") return response(200, { ready: true });
    if (input?.action === "alta") {
      const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
      if (email.length > 254 || !emailPattern.test(email)) return response(422);
      const secret = token();
      const confirmationHash = await hash(secret);
      const state = await rpc("newsletter_reserve_signup", { p_email: email, p_hash: confirmationHash });
      if (state === "already") return response(202);
      if (state === "throttled") return response(429);
      if (state !== "reserved") return response(503);
      try {
        await send(email, "Confirma tu suscripción a Lugares Llenos",
          `Has solicitado recibir «5 buenos planes cada domingo». Para confirmar tu suscripción, abre este enlace y pulsa Confirmar:\n\n${SITE}/api/newsletter?accion=confirmar&token=${secret}\n\nEl enlace caduca en 24 horas. Si no lo has solicitado, ignora este mensaje.\n\nEquipo de Lugares Llenos`,
          `newsletter-confirm/${confirmationHash}`);
      } catch {
        return response(502);
      }
      return response(202);
    }
    if ((input?.action !== "confirmar" && input?.action !== "baja") ||
        typeof input.token !== "string" || !HEX.test(input.token)) return response(400);
    const oldHash = await hash(input.token);
    const unsubscribe = input.action === "confirmar" ? token() : null;
    const updated = await rpc("newsletter_apply_action", {
      p_action: input.action, p_hash: oldHash, p_unsubscribe_hash: unsubscribe ? await hash(unsubscribe) : null,
    });
    if (!updated) return response(410);
    if (!unsubscribe) return response(200);
    try {
      await send(CONTACT, "Lugares Llenos: nueva suscripción confirmada",
        "Una persona ha confirmado su suscripción a 5 buenos planes cada domingo.",
        `newsletter-notice/${oldHash}`);
    } catch { console.warn("Newsletter: no se pudo enviar el aviso interno"); }
    return response(200, { unsubscribe });
  } catch {
    return response(503);
  }
});
