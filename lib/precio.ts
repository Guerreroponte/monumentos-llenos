/** Presentación únicamente: conservar las condiciones y los datos originales. */
export function formatearPrecio(valor?: string | number | null, alternativa = "Consultar precio"): string {
  const texto = typeof valor === "number" ? String(valor) : valor?.trim() || "";
  if (!texto) return alternativa;
  if (/^(?:gratis|gratuit[oa])$/i.test(texto)) return "Gratis";

  // Solo importes completos y sin separadores de miles ambiguos.
  // No extraer cifras de rangos, precios «desde» ni tarifas con condiciones.
  const importe = texto.match(/^(\d+(?:[.,]\d{1,2})?)\s*(?:€|eur|euros?)?$/i);
  if (!importe) return texto;
  const cantidad = Number(importe[1].replace(",", "."));
  if (!Number.isFinite(cantidad) || cantidad > Number.MAX_SAFE_INTEGER) return texto;
  if (cantidad === 0) return "Gratis";

  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(cantidad) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cantidad);
}
