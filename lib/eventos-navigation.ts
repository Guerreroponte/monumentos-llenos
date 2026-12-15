import { regresoContexto } from "./ficha-navigation.ts";
// Agenda y secciones públicas de origen; nunca URLs externas.
export function regresoEventos(valor?: string | string[]) {
  const contexto = regresoContexto(valor);
  if (contexto) return contexto;
  if (typeof valor !== "string" || !/^\/eventos(?:[?#]|$)/.test(valor)) return "/eventos";
  try {
    const url = new URL(valor, "https://www.monumentosllenos.com");
    if (url.origin !== "https://www.monumentosllenos.com" || url.pathname !== "/eventos") return "/eventos";
    const params = new URLSearchParams();
    for (const clave of ["ciudad", "tipo", "q", "fecha", "periodo", "plan", "colaborador", "proximos", "vista", "pagina"]) {
      const contenido = url.searchParams.get(clave);
      if (contenido) params.set(clave, contenido);
    }
    return "/eventos" + (params.size ? "?" + params.toString() : "") + "#seccion-todos";
  } catch {
    return "/eventos";
  }
}
