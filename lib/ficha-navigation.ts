const BASE = "https://www.monumentosllenos.com";

/** Orígenes públicos permitidos; descartar redirecciones externas y parámetros ajenos. */
export function regresoContexto(valor?: string | string[]): string | null {
  if (typeof valor !== "string" || !/^\/(?![\\/])/.test(valor)) return null;
  try {
    const url = new URL(valor, BASE);
    if (url.origin !== BASE) return null;
    let claves: string[];
    let anclas: string[];
    if (url.pathname === "/mis-planes") {
      claves = [];
      anclas = [];
    } else if (url.pathname === "/buscar") {
      claves = ["q", "eventos", "lugares", "ciudades"];
      anclas = ["#eventos", "#lugares", "#ciudades"];
    } else if (/^\/que-hacer\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(url.pathname)) {
      claves = ["lugares"];
      anclas = ["#eventos", "#lugares", "#guia-local", "#ruta-a-pie", "#gastronomia"];
    } else if (/^\/colaboradores(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?$/.test(url.pathname)) {
      claves = ["ciudad", "nombre"];
      anclas = ["#proximos-eventos", "#colaboradores"];
    } else if (url.pathname === "/" && ["", "#hoy-mismo", "#asi-estan-los-planes"].includes(url.hash)) {
      claves = ["lugar", "ciudad", "paginaLugares"];
      anclas = ["#hoy-mismo", "#asi-estan-los-planes"];
    } else {
      return null;
    }
    const params = new URLSearchParams();
    for (const clave of claves) {
      const contenido = url.searchParams.get(clave);
      if (contenido) params.set(clave, contenido);
    }
    return url.pathname + (params.size ? `?${params}` : "") + (anclas.includes(url.hash) || (url.pathname === "/colaboradores" && /^#colaborador-[a-zA-Z0-9-]+$/.test(url.hash)) ? url.hash : "");
  } catch {
    return null;
  }
}

/** Añadir el origen sin perder los parámetros o comentarios de la ficha. */
export function enlaceFicha(href: string, origen: string): string {
  if (!/^\/(?:eventos|lugar)\/[^/?#]+(?:[?#]|$)/.test(href)) return href;
  const url = new URL(href, BASE);
  url.searchParams.set("volver", origen);
  return url.pathname + url.search + url.hash;
}

export function etiquetaRegresoContexto(regreso: string): string | null {
  if (regreso === "/mis-planes") return "Volver a mis planes";
  if (regreso.startsWith("/buscar")) return "Volver a la búsqueda";
  if (regreso.startsWith("/que-hacer/")) return "Volver a la guía de ciudad";
  if (regreso.startsWith("/colaboradores/")) return "Volver a la programación";
  if (regreso.startsWith("/colaboradores")) return "Volver a colaboradores";
  if (regreso.endsWith("#hoy-mismo")) return "Volver a los planes de hoy";
  if (regreso.endsWith("#asi-estan-los-planes")) return "Volver a las fotos de la comunidad";
  return null;
}
