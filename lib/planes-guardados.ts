export const CLAVE_PLANES = "lll:planes-guardados:v1";
export const MAX_PLANES = 100;

export type PlanGuardado = { id: string; guardadoEn: string };
type Almacen = Pick<Storage, "getItem" | "setItem">;

export function idPlanValido(id: unknown): id is string {
  return typeof id === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

export function leerPlanesGuardados(raw: string | null): PlanGuardado[] {
  try {
    const data = JSON.parse(raw || "null");
    if (data?.version !== 1 || !Array.isArray(data.planes)) return [];
    const vistos = new Set<string>();
    const planes: PlanGuardado[] = [];
    for (const plan of data.planes) {
      if (!plan || !idPlanValido(plan.id) || typeof plan.guardadoEn !== "string" || !Number.isFinite(Date.parse(plan.guardadoEn))) continue;
      const id = plan.id.toLowerCase();
      if (vistos.has(id)) continue;
      vistos.add(id);
      planes.push({ id, guardadoEn: new Date(plan.guardadoEn).toISOString() });
      if (planes.length === MAX_PLANES) break;
    }
    return planes;
  } catch { return []; }
}

/** Leer al escribir conserva los cambios recientes de otras pestañas. */
export function cambiarPlanGuardado(almacen: Almacen, id: string, guardar: boolean, ahora = new Date().toISOString()): "ok" | "limite" | "error" {
  if (!idPlanValido(id)) return "error";
  try {
    const normalizado = id.toLowerCase();
    const actuales = leerPlanesGuardados(almacen.getItem(CLAVE_PLANES));
    const existe = actuales.some(plan => plan.id === normalizado);
    if (guardar && !existe && actuales.length >= MAX_PLANES) return "limite";
    const siguientes = guardar
      ? existe ? actuales : [...actuales, { id: normalizado, guardadoEn: ahora }]
      : actuales.filter(plan => plan.id !== normalizado);
    almacen.setItem(CLAVE_PLANES, JSON.stringify({ version: 1, planes: siguientes }));
    return "ok";
  } catch { return "error"; }
}

export function grupoPlanGuardado(inicio: string | null, fin: string | null, hoy: string): "proximos" | "finalizados" | "sin-fecha" {
  if (!inicio) return "sin-fecha";
  return (fin || inicio) < hoy ? "finalizados" : "proximos";
}
