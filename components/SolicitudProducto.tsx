"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { obtenerProducto, PRODUCTOS, PRECIOS_MERCH, TALLAS_CAMISETAS } from "@/supabase/functions/_shared/merchandising-catalogo";
import { validarSolicitudMerch } from "@/supabase/functions/_shared/merchandising-solicitud";

export default function SolicitudProducto({ slug, nombre, esCamiseta }: { slug: string; nombre: string; esCamiseta: boolean }) {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [referencia, setReferencia] = useState("");
  const [talla, setTalla] = useState("");
  const [conjunto, setConjunto] = useState(false);
  const [complemento, setComplemento] = useState("");
  const [cantidad, setCantidad] = useState("1");
  const precioUnitario = conjunto ? PRECIOS_MERCH.conjunto : PRECIOS_MERCH[esCamiseta ? "camiseta" : "gorra"];
  const numero = Number(cantidad);
  const importe = Number.isInteger(numero) && numero >= 1 && numero <= 10 ? precioUnitario * numero : null;
  const modelosComplementarios = Object.values(PRODUCTOS).filter(producto => producto.tipo === (esCamiseta ? "gorra" : "camiseta"));
  const complementoElegido = obtenerProducto(complemento);
  const anterior = useRef<{ datos: string; id: string } | null>(null);
  const bloqueo = useRef(false);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const confirmacionRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (referencia) confirmacionRef.current?.focus();
  }, [referencia]);

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (bloqueo.current) return;
    const form = new FormData(event.currentTarget);
    const datos = {
      producto: slug, talla: esCamiseta || conjunto ? talla : "unica", cantidad: Number(form.get("cantidad")),
      nombre: String(form.get("nombre") || ""), email: String(form.get("email") || ""),
      nota: String(form.get("nota") || ""), privacidad: form.get("privacidad") === "on",
      ...(conjunto ? { complemento } : {}),
    };
    if (conjunto && !complemento) { setError("Elige el otro modelo del conjunto."); errorRef.current?.focus(); return; }
    const clave = JSON.stringify(datos);
    if (anterior.current?.datos !== clave) anterior.current = { datos: clave, id: crypto.randomUUID() };
    const validacion = validarSolicitudMerch({ ...datos, solicitudId: anterior.current.id });
    if (!validacion.ok) { setError(validacion.error); errorRef.current?.focus(); return; }
    bloqueo.current = true;
    setEnviando(true);
    setError("");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25_000);
    try {
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
      const cabeceras: Record<string, string> = { "Content-Type": "application/json", apikey: key };
      if (key.startsWith("eyJ")) cabeceras.Authorization = `Bearer ${key}`;
      const respuesta = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/merchandising-solicitud`, {
        method: "POST", signal: controller.signal,
        headers: cabeceras,
        body: JSON.stringify({ ...validacion.solicitud, web_empresa: String(form.get("web_empresa") || "") }),
      });
      const resultado = await respuesta.json();
      if (!respuesta.ok || !resultado.ok) throw new Error(resultado.error || "No hemos podido enviar la solicitud. Inténtalo de nuevo o escríbenos por correo.");
      setReferencia(validacion.solicitud.solicitudId);
    } catch (causa) {
      setError(causa instanceof Error && causa.name !== "AbortError" ? causa.message : "No hemos podido confirmar el envío. Puedes intentarlo de nuevo; evitaremos duplicar la misma solicitud.");
      errorRef.current?.focus();
    } finally { clearTimeout(timeout); bloqueo.current = false; setEnviando(false); }
  }

  const campo = "mt-2 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-orange-600 focus:outline-2 focus:outline-offset-2 focus:outline-orange-600";

  return (
    <section id="solicitud" className="mt-8 scroll-mt-28 border-t border-orange-100 pt-7" aria-labelledby="titulo-solicitud">
      <h2 id="titulo-solicitud" className="text-xl font-extrabold text-slate-900">Solicita este modelo</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">Déjanos tu selección y te escribiremos para confirmar disponibilidad, envío y forma de pago. La solicitud no requiere pago ni confirma un pedido.</p>
      {referencia ? <div role="status" className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-5 text-green-950">
        <h3 ref={confirmacionRef} tabIndex={-1} className="scroll-mt-28 text-lg font-bold">Solicitud enviada</h3>
        <p className="mt-2 text-sm leading-6">Hemos enviado tu solicitud de {nombre}{conjunto && complementoElegido ? ` + ${complementoElegido.nombreCorto}` : ""} al equipo de Lugares Llenos. Nos pondremos en contacto contigo por correo.</p>
        <p className="mt-2 text-sm font-bold">{numero} {conjunto ? (numero === 1 ? "conjunto" : "conjuntos") : (numero === 1 ? "unidad" : "unidades")} · {importe} € en productos. Envío por confirmar.</p>
        <p className="mt-2 break-all text-xs">Referencia: {referencia}</p>
        <Link href="/merchandising" className="mt-4 inline-flex min-h-11 items-center rounded-full border border-green-300 bg-white px-4 py-2 text-sm font-bold">Ver otros modelos →</Link>
      </div> : <form onSubmit={enviar} className="mt-5" aria-busy={enviando}>
        <fieldset disabled={enviando} className="space-y-5">
          <legend className="sr-only">Solicitud de {nombre}</legend>
          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
            <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm font-bold leading-6 text-slate-900">
              <input name="conjunto" type="checkbox" checked={conjunto} onChange={event => { setConjunto(event.target.checked); if (!event.target.checked) setComplemento(""); }} className="mt-1 h-5 w-5 shrink-0 accent-orange-600" />
              <span>Quiero camiseta + gorra por {PRECIOS_MERCH.conjunto} €<span className="block font-normal text-slate-600">Una camiseta y una gorra. Ahorras {PRECIOS_MERCH.camiseta + PRECIOS_MERCH.gorra - PRECIOS_MERCH.conjunto} € por conjunto.</span></span>
            </label>
            {conjunto && <div className="mt-3">
              <label htmlFor="merch-complemento" className="text-sm font-bold">Elige {esCamiseta ? "la gorra" : "la camiseta"} del conjunto <span className="text-orange-700">*</span></label>
              <select id="merch-complemento" name="complemento" value={complemento} onChange={event => setComplemento(event.target.value)} required className={campo}>
                <option value="">Elige un modelo</option>
                {modelosComplementarios.map(producto => <option key={producto.slug} value={producto.slug}>{producto.nombreCorto}</option>)}
              </select>
            </div>}
          </div>
          {esCamiseta || conjunto ? <div>
            <label htmlFor="merch-talla" className="text-sm font-bold">Talla de la camiseta <span className="text-orange-700">*</span></label>
            <select id="merch-talla" name="talla" value={talla} onChange={event => setTalla(event.target.value)} required className={campo}>
              <option value="">Elige una talla</option>
              {TALLAS_CAMISETAS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">Talla y disponibilidad pendientes de confirmación.</p>
          </div> : <p className="rounded-xl bg-orange-50 px-4 py-3 text-sm font-semibold text-slate-800">Talla única ajustable</p>}
          <div>
            <label htmlFor="merch-cantidad" className="text-sm font-bold">{conjunto ? "Cantidad de conjuntos" : "Cantidad"} <span className="text-orange-700">*</span></label>
            <input id="merch-cantidad" name="cantidad" type="number" inputMode="numeric" min={1} max={10} step={1} value={cantidad} onChange={event => setCantidad(event.target.value)} required className={campo} />
          </div>
          <div className="rounded-xl bg-slate-50 p-4 text-sm leading-6" aria-live="polite" aria-atomic="true">
            <p>{precioUnitario} € por {conjunto ? "conjunto" : "unidad"}</p>
            <p className="font-extrabold text-slate-900">Importe de los productos: {importe !== null ? `${importe} €` : "elige una cantidad de 1 a 10"}</p>
            <p className="text-slate-600">Envío pendiente de confirmar. Sin pago en este formulario.</p>
          </div>
          <div>
            <label htmlFor="merch-nombre" className="text-sm font-bold">Tu nombre <span className="text-orange-700">*</span></label>
            <input id="merch-nombre" name="nombre" autoComplete="name" maxLength={100} required className={campo} />
          </div>
          <div>
            <label htmlFor="merch-email" className="text-sm font-bold">Correo electrónico <span className="text-orange-700">*</span></label>
            <input id="merch-email" name="email" type="email" autoComplete="email" maxLength={254} required className={campo} aria-describedby="merch-ayuda-email" />
            <p id="merch-ayuda-email" className="mt-1 text-xs leading-5 text-slate-500">Te responderemos a esta dirección para confirmar los detalles.</p>
          </div>
          <div>
            <label htmlFor="merch-nota" className="text-sm font-bold">Mensaje <span className="font-normal text-slate-500">(opcional)</span></label>
            <textarea id="merch-nota" name="nota" rows={3} maxLength={1000} className={campo} placeholder="Cuéntanos si necesitas algún detalle adicional." />
          </div>
          <div className="absolute -left-[10000px]" aria-hidden="true"><label htmlFor="merch-web">Deja este campo vacío</label><input id="merch-web" name="web_empresa" tabIndex={-1} autoComplete="off" /></div>
          <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
            <input name="privacidad" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-orange-600" />
            <span>He leído la <Link href="/politica-privacidad" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-800 underline">política de privacidad</Link> y acepto el uso de mis datos para responder a esta solicitud.</span>
          </label>
          <button type="submit" className="min-h-12 w-full rounded-full bg-orange-600 px-5 py-3 text-base font-extrabold text-white transition hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:opacity-60">{enviando ? "Enviando solicitud…" : "Enviar solicitud"}</button>
        </fieldset>
        <p ref={errorRef} tabIndex={-1} role="alert" className="mt-3 text-sm font-semibold leading-6 text-red-700">{error}</p>
        <p className="mt-3 text-xs leading-6 text-slate-500">También puedes escribirnos a <a href="mailto:contacto@monumentosllenos.com?subject=Solicitud%20de%20merchandising" className="text-orange-800 underline">contacto@monumentosllenos.com</a>.</p>
      </form>}
    </section>
  );
}
