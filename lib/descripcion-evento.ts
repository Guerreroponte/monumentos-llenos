// Solo se da jerarquía a rótulos habituales escritos en su propia línea.
// Los demás textos se conservan como párrafos, sin interpretar HTML o Markdown.
const SUBTITULO = /^(?:Qué esperar(?: de(?:l| la| los| las)? .+)?|Fechas?(?:, horarios?)?(?: y (?:ubicación|lugar))?|Horarios?(?: y (?:ubicación|lugar))?|Ubicación|Cómo llegar|Entradas(?: para .+)?|Información (?:práctica|útil)|Programación|Programa|Precios?(?: y entradas)?)[:：]?$/iu;

export type BloqueDescripcionEvento = {
  tipo: "subtitulo" | "parrafo";
  texto: string;
};

export function bloquesDescripcionEvento(descripcion: string): BloqueDescripcionEvento[] {
  const bloques: BloqueDescripcionEvento[] = [];

  for (const bloque of descripcion.split(/\r?\n[\t ]*\r?\n/)) {
    const texto = bloque.trim();
    if (!texto) continue;

    const [primeraLinea, ...resto] = texto.split(/\r?\n/);
    if (primeraLinea.length <= 100 && !/[.!?<>]/u.test(primeraLinea) && SUBTITULO.test(primeraLinea)) {
      bloques.push({ tipo: "subtitulo", texto: primeraLinea });
      const parrafo = resto.join("\n").trim();
      if (parrafo) bloques.push({ tipo: "parrafo", texto: parrafo });
    } else {
      bloques.push({ tipo: "parrafo", texto });
    }
  }

  return bloques;
}
