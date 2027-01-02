import { claveCiudad } from "@/lib/ciudad-identidad";
import { experiencias } from "./experiencias";

export const destinosPorLibre = [
  { id: "alcaniz", ciudad: "Alcañiz" },
  { id: "penafiel", ciudad: "Peñafiel" },
  { id: "montblanc", ciudad: "Montblanc" },
  { id: "villena", ciudad: "Villena" },
  { id: "irun", ciudad: "Irun" },
  { id: "santa-cruz-de-tenerife", ciudad: "Santa Cruz de Tenerife" },
  { id: "la-baneza", ciudad: "La Bañeza" },
  { id: "talavera-de-la-reina", ciudad: "Talavera de la Reina" },
  { id: "san-cristobal-de-la-laguna", ciudad: "San Cristóbal de La Laguna" },
  { id: "llerena", ciudad: "Llerena" },
  { id: "arcos-de-la-frontera", ciudad: "Arcos de la Frontera" },
  { id: "guadix", ciudad: "Guadix" },
  { id: "hondarribia", ciudad: "Hondarribia" },
  { id: "haro", ciudad: "Haro" },
  { id: "almagro", ciudad: "Almagro" },
  { id: "lerma", ciudad: "Lerma" },
  { id: "olite", ciudad: "Olite" },
  { id: "requena", ciudad: "Requena" },
  { id: "allariz", ciudad: "Allariz" },
  { id: "mondonedo", ciudad: "Mondoñedo" },
  { id: "viveiro", ciudad: "Viveiro" },
  { id: "monforte-de-lemos", ciudad: "Monforte de Lemos" },
  { id: "tui", ciudad: "Tui" },
  { id: "ribadavia", ciudad: "Ribadavia" },
  { id: "betanzos", ciudad: "Betanzos" },
  { id: "montilla", ciudad: "Montilla" },
  { id: "estepa", ciudad: "Estepa" },
  { id: "antequera", ciudad: "Antequera" },
  { id: "lucena", ciudad: "Lucena" },
  { id: "priego-de-cordoba", ciudad: "Priego de Córdoba" },
  { id: "alcala-la-real", ciudad: "Alcalá la Real" },
  { id: "medinaceli", ciudad: "Medinaceli" },
  { id: "osuna", ciudad: "Osuna" },
  { id: "ciudad-rodrigo", ciudad: "Ciudad Rodrigo" },
  { id: "ecija", ciudad: "Écija" },
  { id: "carmona", ciudad: "Carmona" },
  { id: "manresa", ciudad: "Manresa" },
  { id: "caceres", ciudad: "Cáceres" },
  { id: "daroca", ciudad: "Daroca" },
  { id: "almazan", ciudad: "Almazán" },
  { id: "estella-lizarra", ciudad: "Estella-Lizarra" },
  { id: "calatayud", ciudad: "Calatayud" },
  { id: "lorca", ciudad: "Lorca" },
  { id: "el-puerto-de-santa-maria", ciudad: "El Puerto de Santa María" },
  { id: "miranda-de-ebro", ciudad: "Miranda de Ebro" },
  { id: "siguenza", ciudad: "Sigüenza" },
  { id: "tudela", ciudad: "Tudela" },
  { id: "tarazona", ciudad: "Tarazona" },
];

export const destinosGastronomicos = [
  ...experiencias.map(({ id, ciudad }) => ({ id, ciudad })),
  ...destinosPorLibre,
].sort((a, b) => a.ciudad.localeCompare(b.ciudad, "es"));

export function tieneGastronomiaCiudad(slug: string) {
  return destinosPorLibre.some(destino => destino.id === slug) ||
    experiencias.some(experiencia => experiencia.guia === slug && claveCiudad(experiencia.ciudad) === slug);
}
