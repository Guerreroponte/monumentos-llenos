type DatosColaborador = {
  categoria_colaborador: string | null;
  nombre: string;
  tipo: string | null;
};

const PRESENTACIONES: Record<string, { etiqueta: string; icono: string }> = {
  medio: { etiqueta: "📰 Medio colaborador", icono: "📰" },
  proyecto: { etiqueta: "🤝 Proyecto colaborador", icono: "🤝" },
  promotora: { etiqueta: "🎟️ Promotora colaboradora", icono: "🎟️" },
  festival: { etiqueta: "🎪 Festival colaborador", icono: "🎪" },
  institucion: { etiqueta: "🏛️ Institución colaboradora", icono: "🏛️" },
};

export function presentacionColaborador(colaborador: DatosColaborador) {
  const categoria = colaborador.categoria_colaborador || "sala";
  if (PRESENTACIONES[categoria]) return PRESENTACIONES[categoria];
  const esTeatro = categoria === "sala" && /\bteatro\b/i.test(`${colaborador.nombre} ${colaborador.tipo || ""}`);
  return esTeatro
    ? { etiqueta: "🎭 Teatro colaborador", icono: "🎭" }
    : { etiqueta: "🎵 Sala colaboradora", icono: "🎵" };
}
