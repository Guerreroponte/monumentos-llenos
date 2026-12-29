"use client";

import { useEffect, useState, type FormEvent } from "react";

export default function NewsletterSignup() {
  const [available, setAvailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/newsletter?estado=1", { signal: controller.signal, cache: "no-store" })
      .then(response => { if (response.ok) setAvailable(true); })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);
  if (!available) return null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setBusy(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: fields.get("email"), consent: fields.get("consent") === "1", website: fields.get("website") }),
        signal: AbortSignal.timeout(18000),
      });
      if (response.status === 202) {
        setMessage("Revisa tu bandeja de entrada para confirmar. Si ya estabas suscrito, no necesitas hacer nada.");
        form.reset();
      } else {
        setMessage(response.status === 422 ? "Revisa el correo y marca la casilla de suscripción." :
          response.status === 429 ? "Estamos recibiendo muchas solicitudes. Vuelve a intentarlo más tarde." :
          "No hemos podido verificar el envío. Revisa tu bandeja o vuelve a intentarlo más tarde.");
      }
    } catch {
      setMessage("No hemos podido verificar el envío. Revisa tu bandeja o vuelve a intentarlo más tarde.");
    } finally { setBusy(false); }
  }

  return (
    <section aria-labelledby="newsletter-planes" className="mt-8 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-slate-900 sm:p-6">
      <h2 id="newsletter-planes" className="text-xl font-bold">5 buenos planes cada domingo</h2>
      <p className="mt-1 text-sm text-slate-700">Cada domingo, cinco planes para la semana que empieza al día siguiente, de lunes a domingo. Apúntate para recibir la primera edición cuando esté lista.</p>
      <form className="mt-3 space-y-3" method="post" action="/api/newsletter" onSubmit={submit}>
        <label className="block text-sm font-medium" htmlFor="newsletter-email">Tu correo electrónico</label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input id="newsletter-email" name="email" type="email" autoComplete="email" required maxLength={254}
            className="min-h-11 w-full rounded-lg border border-slate-500 bg-white px-3 text-base sm:max-w-sm" />
          <button type="submit" disabled={busy} className="min-h-11 rounded-lg bg-slate-900 px-4 font-semibold text-white disabled:opacity-70">
            {busy ? "Enviando…" : "Apuntarme gratis"}
          </button>
        </div>
        <div hidden><input name="website" tabIndex={-1} autoComplete="off" /></div>
        <label className="flex items-start gap-2 text-sm text-slate-800">
          <input type="checkbox" name="consent" value="1" required className="mt-1" />
          <span>Quiero recibir la newsletter de Lugares Llenos. Puedo darme de baja cuando quiera.</span>
        </label>
        <p className="text-xs text-slate-700"><a className="underline" href="/politica-privacidad#newsletter">Privacidad y baja</a></p>
      </form>
      <p role="status" className="mt-2 text-sm text-slate-800">{message}</p>
    </section>
  );
}
