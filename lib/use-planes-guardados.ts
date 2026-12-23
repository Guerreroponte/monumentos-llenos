"use client";

import { useMemo, useSyncExternalStore } from "react";
import { cambiarPlanGuardado, CLAVE_PLANES, leerPlanesGuardados } from "./planes-guardados";

const CAMBIO = "lll:planes-guardados:cambio";
const BLOQUEADO = "almacenamiento-no-disponible";

function suscribir(callback: () => void) {
  const cambioAlmacen = (event: StorageEvent) => {
    if (event.key === CLAVE_PLANES || event.key === null) callback();
  };
  window.addEventListener("storage", cambioAlmacen);
  window.addEventListener(CAMBIO, callback);
  return () => {
    window.removeEventListener("storage", cambioAlmacen);
    window.removeEventListener(CAMBIO, callback);
  };
}

function leer(): string {
  try { return window.localStorage.getItem(CLAVE_PLANES) || ""; }
  catch { return BLOQUEADO; }
}
const servidor = () => null;

export function usePlanesGuardados() {
  const raw = useSyncExternalStore(suscribir, leer, servidor);
  const planes = useMemo(() => leerPlanesGuardados(raw), [raw]);
  function cambiar(id: string, guardar: boolean) {
    try {
      const resultado = cambiarPlanGuardado(window.localStorage, id, guardar);
      if (resultado === "ok") window.dispatchEvent(new Event(CAMBIO));
      return resultado;
    } catch { return "error"; }
  }
  return { planes, listo: raw !== null, disponible: raw !== BLOQUEADO, cambiar };
}
