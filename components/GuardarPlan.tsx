"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePlanesGuardados } from "@/lib/use-planes-guardados";

export default function GuardarPlan({ id }: { id: string }) {
  const { planes, listo, disponible, cambiar } = usePlanesGuardados();
  const guardado = planes.some(plan => plan.id === id.toLowerCase());
  const [mensaje, setMensaje] = useState("");

  function alternar() {
    const resultado = cambiar(id, !guardado);
    setMensaje(resultado === "limite" ? "Puedes guardar hasta 100 planes. Quita alguno para añadir otro."
      : resultado === "error" ? "No se ha podido guardar el cambio. Comprueba el almacenamiento de tu navegador."
      : guardado ? "Plan quitado de tus guardados." : "Guardado en este navegador.");
  }

  return (
    <div className="w-full sm:w-auto">
      <button type="button" onClick={alternar} disabled={!listo || !disponible} aria-pressed={guardado}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:opacity-60 ${guardado ? "border-orange-200 bg-orange-50 text-orange-800" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}>
        <Heart size={18} aria-hidden="true" fill={guardado ? "currentColor" : "none"} />
        {guardado ? "Guardado" : "Guardar plan"}
      </button>
      <div role="status" className="mt-1 text-xs leading-5 text-slate-600">
        {!disponible ? "Tu navegador no permite guardar planes. Puedes seguir consultando la ficha."
          : mensaje && <>{mensaje}{guardado && <> <Link href="/mis-planes" className="font-semibold text-orange-800 underline">Ver mis planes</Link></>}</>}
      </div>
    </div>
  );
}
