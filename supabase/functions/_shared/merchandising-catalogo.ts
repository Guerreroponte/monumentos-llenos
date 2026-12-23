export type TipoProducto = "camiseta" | "gorra";

export type Producto = {
  slug: string;
  nombre: string;
  nombreCorto: string;
  color: string;
  tipo: TipoProducto;
  imagen: string;
  descripcion: string;
  detalles: string[];
  coloresRelacionados: string;
};

export const PRODUCTOS: Record<string, Producto> = {
  "camiseta-negra": {
    slug: "camiseta-negra",
    nombre: "Camiseta Lugares Llenos Negra",
    nombreCorto: "Camiseta negra",
    color: "Negra",
    tipo: "camiseta",
    imagen:
      "https://kfphmjxhouyfjrdgjbyg.supabase.co/storage/v1/object/public/imagenes/merchandising/camiseta-negra.png",
    descripcion:
      "Camiseta negra de la primera colección oficial de Lugares Llenos. Incluye el logotipo en la parte delantera y una ilustración inspirada en la música en directo en la espalda.",
    detalles: [
      "100 % algodón",
      "Corte unisex",
      "Logotipo delantero",
      "Diseño de escenario en la espalda",
    ],
    coloresRelacionados: "Negro y blanco",
  },

  "camiseta-blanca": {
    slug: "camiseta-blanca",
    nombre: "Camiseta Lugares Llenos Blanca",
    nombreCorto: "Camiseta blanca",
    color: "Blanca",
    tipo: "camiseta",
    imagen:
      "https://kfphmjxhouyfjrdgjbyg.supabase.co/storage/v1/object/public/imagenes/merchandising/camiseta-blanca.png",
    descripcion:
      "Camiseta blanca de la primera colección oficial de Lugares Llenos. El diseño combina el logotipo naranja en el pecho con un mapa de España y diferentes puntos por descubrir en la espalda.",
    detalles: [
      "100 % algodón",
      "Corte unisex",
      "Logotipo naranja delantero",
      "Mapa de España en la espalda",
    ],
    coloresRelacionados: "Blanco, negro y naranja",
  },

  "camiseta-sand": {
    slug: "camiseta-sand",
    nombre: "Camiseta Lugares Llenos Sand",
    nombreCorto: "Camiseta sand",
    color: "Sand",
    tipo: "camiseta",
    imagen:
      "https://kfphmjxhouyfjrdgjbyg.supabase.co/storage/v1/object/public/imagenes/merchandising/camiseta-sand.png",
    descripcion:
      "Camiseta color sand de la primera colección oficial de Lugares Llenos. Presenta el logotipo en el pecho y una ilustración minimalista de paisaje, patrimonio y lugares únicos en la espalda.",
    detalles: [
      "100 % algodón",
      "Corte unisex",
      "Logotipo delantero",
      "Ilustración de paisaje y patrimonio",
    ],
    coloresRelacionados: "Arena y negro",
  },

  "camiseta-forest-green": {
    slug: "camiseta-forest-green",
    nombre: "Camiseta Lugares Llenos Forest Green",
    nombreCorto: "Camiseta forest green",
    color: "Forest Green",
    tipo: "camiseta",
    imagen:
      "https://kfphmjxhouyfjrdgjbyg.supabase.co/storage/v1/object/public/imagenes/merchandising/camiseta-forest-green.png",
    descripcion:
      "Camiseta forest green de la primera colección oficial de Lugares Llenos. Incluye el logotipo en la parte delantera y un diseño de ubicación musical en la espalda.",
    detalles: [
      "100 % algodón",
      "Corte unisex",
      "Logotipo delantero",
      "Diseño musical en la espalda",
    ],
    coloresRelacionados: "Verde botella y beige",
  },

  "gorra-negra": {
    slug: "gorra-negra",
    nombre: "Gorra Lugares Llenos Negra",
    nombreCorto: "Gorra negra",
    color: "Negra",
    tipo: "gorra",
    imagen:
      "https://kfphmjxhouyfjrdgjbyg.supabase.co/storage/v1/object/public/imagenes/merchandising/gorra-negra.png",
    descripcion:
      "Gorra negra ajustable de la primera colección oficial de Lugares Llenos. Cuenta con el logotipo bordado en el frontal, un pequeño detalle lateral y el nombre de la comunidad en la parte trasera.",
    detalles: [
      "Talla única ajustable",
      "Bordado frontal en 3D",
      "Detalle bordado lateral",
      "Lugares Llenos en la parte trasera",
    ],
    coloresRelacionados: "Negro y blanco",
  },

  "gorra-beige": {
    slug: "gorra-beige",
    nombre: "Gorra Lugares Llenos Beige",
    nombreCorto: "Gorra beige",
    color: "Beige",
    tipo: "gorra",
    imagen:
      "https://kfphmjxhouyfjrdgjbyg.supabase.co/storage/v1/object/public/imagenes/merchandising/gorra-beige.png",
    descripcion:
      "Gorra beige ajustable de la primera colección oficial de Lugares Llenos. Un diseño versátil con el logotipo bordado en el frontal, detalle lateral y nombre bordado en la parte trasera.",
    detalles: [
      "Talla única ajustable",
      "Bordado frontal en 3D",
      "Detalle bordado lateral",
      "Lugares Llenos en la parte trasera",
    ],
    coloresRelacionados: "Beige y negro",
  },

  "gorra-verde-botella": {
    slug: "gorra-verde-botella",
    nombre: "Gorra Lugares Llenos Verde Botella",
    nombreCorto: "Gorra verde botella",
    color: "Verde botella",
    tipo: "gorra",
    imagen:
      "https://kfphmjxhouyfjrdgjbyg.supabase.co/storage/v1/object/public/imagenes/merchandising/gorra-verde-botella.png",
    descripcion:
      "Gorra verde botella ajustable de la primera colección oficial de Lugares Llenos. Incluye bordado frontal, detalle lateral y el nombre de la comunidad en la parte trasera.",
    detalles: [
      "Talla única ajustable",
      "Bordado frontal en 3D",
      "Detalle bordado lateral",
      "Lugares Llenos en la parte trasera",
    ],
    coloresRelacionados: "Verde botella y beige",
  },

  "gorra-blanca": {
    slug: "gorra-blanca",
    nombre: "Gorra Lugares Llenos Blanca",
    nombreCorto: "Gorra blanca",
    color: "Blanca",
    tipo: "gorra",
    imagen:
      "https://kfphmjxhouyfjrdgjbyg.supabase.co/storage/v1/object/public/imagenes/merchandising/gorra-blanca.png",
    descripcion:
      "Gorra blanca ajustable de la primera colección oficial de Lugares Llenos. El bordado naranja aporta el toque característico de la marca en el frontal, el lateral y la parte trasera.",
    detalles: [
      "Talla única ajustable",
      "Bordado frontal en 3D",
      "Detalle bordado lateral",
      "Lugares Llenos en la parte trasera",
    ],
    coloresRelacionados: "Blanco y naranja",
  },
};

export const TALLAS_CAMISETAS = ["S", "M", "L", "XL", "XXL"] as const;
export const PRECIOS_MERCH = { camiseta: 30, gorra: 20, conjunto: 40 } as const;

export function precioProducto(producto: Producto): number {
  return PRECIOS_MERCH[producto.tipo];
}

export function obtenerProducto(slug: unknown): Producto | null {
  return typeof slug === "string" && Object.hasOwn(PRODUCTOS, slug) ? PRODUCTOS[slug] : null;
}
