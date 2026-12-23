import { obtenerProducto, precioProducto, PRECIOS_MERCH, TALLAS_CAMISETAS } from "./merchandising-catalogo.ts";

export type SolicitudMerch = {
  solicitudId: string; producto: string; talla: string; cantidad: number;
  nombre: string; email: string; nota: string; privacidad: true; complemento?: string;
};
type Validacion = { ok: true; solicitud: SolicitudMerch } | { ok: false; error: string };

export function validarSolicitudMerch(value: unknown): Validacion {
  if (!value || typeof value !== "object" || Array.isArray(value)) return { ok: false, error: "Revisa los datos de la solicitud." };
  const v = value as Record<string, unknown>;
  if (typeof v.solicitudId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v.solicitudId)) return { ok: false, error: "Vuelve a abrir el formulario e inténtalo de nuevo." };
  const producto = obtenerProducto(v.producto);
  if (!producto) return { ok: false, error: "Selecciona un producto de la colección." };
  const tieneComplemento = v.complemento !== undefined && v.complemento !== "";
  const complemento = tieneComplemento ? obtenerProducto(v.complemento) : null;
  if (tieneComplemento && (!complemento || complemento.tipo === producto.tipo)) return { ok: false, error: "El conjunto debe incluir una camiseta y una gorra de la colección." };
  if (typeof v.nombre !== "string" || !v.nombre.trim() || v.nombre.trim().length > 100 || Array.from(v.nombre).some(c => c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127)) return { ok: false, error: "Escribe tu nombre (máximo 100 caracteres)." };
  const email = typeof v.email === "string" ? v.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(email)) return { ok: false, error: "Escribe un correo electrónico válido." };
  if (!Number.isInteger(v.cantidad) || Number(v.cantidad) < 1 || Number(v.cantidad) > 10) return { ok: false, error: "Elige una cantidad entre 1 y 10." };
  const incluyeCamiseta = producto.tipo === "camiseta" || complemento?.tipo === "camiseta";
  const talla = incluyeCamiseta ? v.talla : "unica";
  if (typeof talla !== "string" || (incluyeCamiseta && !(TALLAS_CAMISETAS as readonly string[]).includes(talla))) return { ok: false, error: "Elige la talla de la camiseta." };
  if (v.privacidad !== true) return { ok: false, error: "Debes leer y aceptar la política de privacidad para enviar la solicitud." };
  if (v.nota != null && (typeof v.nota !== "string" || v.nota.length > 1000)) return { ok: false, error: "El mensaje puede tener hasta 1.000 caracteres." };
  return { ok: true, solicitud: { solicitudId: v.solicitudId.toLowerCase(), producto: producto.slug, talla, cantidad: Number(v.cantidad), nombre: v.nombre.trim(), email, nota: typeof v.nota === "string" ? v.nota.trim() : "", privacidad: true, ...(complemento ? { complemento: complemento.slug } : {}) } };
}

export function importeSolicitudMerch(s: SolicitudMerch) {
  const unitario = s.complemento ? PRECIOS_MERCH.conjunto : precioProducto(obtenerProducto(s.producto)!);
  return { unitario, total: unitario * s.cantidad };
}

function htmlSeguro(texto: string): string {
  return texto.replace(/[&<>"']/g, caracter => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[caracter]!));
}

export function correoSolicitudMerch(s: SolicitudMerch) {
  const p = obtenerProducto(s.producto)!;
  const complemento = obtenerProducto(s.complemento);
  const importe = importeSolicitudMerch(s);
  const datos = [
    ["Referencia", s.solicitudId], ["Producto", p.nombre], ["Color", p.color],
    ...(complemento ? [["Producto del conjunto", complemento.nombre], ["Color del producto del conjunto", complemento.color], ["Talla de la camiseta", s.talla], ["Talla de la gorra", "Única ajustable"], ["Cantidad de conjuntos", String(s.cantidad)]] : [["Talla", p.tipo === "gorra" ? "Única ajustable" : s.talla], ["Cantidad", String(s.cantidad)]]),
    [complemento ? "Precio por conjunto" : "Precio por unidad", `${importe.unitario} €`],
    ["Importe de los productos", `${importe.total} €`], ["Envío", "Pendiente de confirmar"],
    ["Nombre", s.nombre], ["Email", s.email], ["Mensaje", s.nota || "Sin mensaje adicional"],
  ];
  return {
    from: "Lugares Llenos <noreply@monumentosllenos.com>",
    to: ["contacto@monumentosllenos.com"],
    reply_to: s.email,
    subject: `Solicitud de merchandising: ${complemento ? "Conjunto camiseta + gorra" : p.nombreCorto} · ${s.cantidad} ud.`,
    text: "Nueva solicitud sin pago, pendiente de confirmar disponibilidad, envío y forma de pago.\n" + (complemento ? "Cada conjunto incluye una camiseta y una gorra.\n" : "") + "\n" + datos.map(([nombre, valor]) => `${nombre}: ${valor}`).join("\n") + `\n\nFicha: https://www.monumentosllenos.com/merchandising/${p.slug}`,
    html: `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937"><h2>Nueva solicitud de merchandising</h2><p>Solicitud sin pago. Contactad con la persona para confirmar disponibilidad, envío y forma de pago.</p>${complemento ? "<p>Cada conjunto incluye una camiseta y una gorra.</p>" : ""}<table style="border-collapse:collapse">${datos.map(([nombre, valor]) => `<tr><th style="padding:8px;text-align:left;vertical-align:top">${nombre}</th><td style="padding:8px;white-space:pre-wrap">${htmlSeguro(valor)}</td></tr>`).join("")}</table><p><a href="https://www.monumentosllenos.com/merchandising/${p.slug}">Ver producto</a></p><p>Puedes responder a este correo para contactar directamente con la persona solicitante.</p></div>`,
  };
}
