export type Comentario = {
  id: string;
  texto: string;
  autor?: string | null;
  created_at: string;
  foto?: string | null;
  video_url?: string | null;
  parent_id?: string | null;
  es_equipo?: boolean;
};

export function autorComentario(comentario: Comentario) {
  return comentario.es_equipo ? "Equipo de Lugares Llenos" : comentario.autor?.trim() || "Anónimo";
}

function fecha(comentario: Comentario) {
  return Date.parse(comentario.created_at) || 0;
}

// Los descendientes se muestran a un solo nivel, sin perder a quién responden.
// Los huérfanos y ciclos antiguos siguen visibles aunque falte algún padre.
export function agruparComentarios(comentarios: Comentario[]) {
  const porId = new Map(comentarios.map(comentario => [comentario.id, comentario]));
  const raices = new Map<string, string>();
  function raiz(id: string): string {
    const camino: string[] = [];
    const vistos = new Set<string>();
    let actual = id;
    let ciclo = false;
    while (!raices.has(actual)) {
      if (vistos.has(actual)) { ciclo = true; break; }
      vistos.add(actual);
      camino.push(actual);
      const padre = porId.get(actual)?.parent_id;
      if (!padre || !porId.has(padre)) break;
      actual = padre;
    }
    // Escoger siempre el mismo miembro evita duplicar grupos en un ciclo.
    const resultado = raices.get(actual) || (ciclo
      ? camino.slice(camino.indexOf(actual)).sort()[0]
      : actual);
    for (const miembro of camino) raices.set(miembro, resultado);
    return resultado;
  }
  const grupos = new Map<string, { comentario: Comentario; respuestas: Comentario[] }>();
  for (const comentario of comentarios) {
    const id = raiz(comentario.id);
    const grupo = grupos.get(id) || { comentario: porId.get(id)!, respuestas: [] };
    if (comentario.id !== id) grupo.respuestas.push(comentario);
    grupos.set(id, grupo);
  }
  return [...grupos.values()].sort((a, b) => {
    const mediaA = Boolean(a.comentario.foto || a.comentario.video_url);
    const mediaB = Boolean(b.comentario.foto || b.comentario.video_url);
    return Number(mediaB) - Number(mediaA) || fecha(b.comentario) - fecha(a.comentario);
  }).map(grupo => ({ ...grupo, respuestas: grupo.respuestas.sort((a, b) => fecha(a) - fecha(b)) }));
}
