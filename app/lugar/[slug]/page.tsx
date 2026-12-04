import { claveCiudad } from "@/lib/ciudad-identidad";
import { rutasAPie } from "@/app/que-hacer/[ciudad]/rutas-a-pie";
import { tieneGastronomiaCiudad } from "@/app/que-hacer/turismo-gastronomico-espana/destinos";
import { regresoLugares } from "@/lib/lugares-navigation";
import type { Metadata } from "next";
import LugarClient from "./LugarClient";
import { getLugarDetail } from "@/lib/detail-data";
import { metadataLugar } from "@/lib/lugar-metadata";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { lugar, fotos } = await getLugarDetail(slug);
  return metadataLugar({ ...lugar, imagen: lugar.imagen || fotos[0] }, slug);
}

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ volver?: string | string[] }> }) {
  const { slug } = await params;
  const initialData = await getLugarDetail(slug);
  const ciudad = claveCiudad(initialData.lugar.ciudad);
  return <LugarClient tieneRuta={rutasAPie.has(ciudad)} tieneGastronomia={tieneGastronomiaCiudad(ciudad)} regreso={regresoLugares((await searchParams).volver)} key={slug} initialData={initialData} />;
}
