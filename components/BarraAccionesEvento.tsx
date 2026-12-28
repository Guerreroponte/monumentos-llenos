"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import GuardarPlan from "./GuardarPlan";

type Props = {
  id: string;
  url: string;
  etiqueta: string;
  accionesRef: RefObject<HTMLDivElement | null>;
};

export default function BarraAccionesEvento({ id, url, etiqueta, accionesRef }: Props) {
  const textoAccion = etiqueta === "Consultar programación oficial" ? "Programación oficial" : etiqueta;
  const [movil, setMovil] = useState(false);
  const [accionesArriba, setAccionesArriba] = useState(false);
  const [pieVisible, setPieVisible] = useState(false);
  const [cookiesResueltas, setCookiesResueltas] = useState(false);
  const [editando, setEditando] = useState(false);
  const [altura, setAltura] = useState(88);
  const barraRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const pantalla = window.matchMedia("(max-width: 767px)");
    const actualizarPantalla = () => setMovil(pantalla.matches);
    const actualizarCookies = () => {
      try { setCookiesResueltas(Boolean(window.localStorage.getItem("cookie-consent"))); }
      catch { setCookiesResueltas(false); }
    };
    const actualizarFoco = () => setEditando(
      document.activeElement instanceof HTMLElement &&
      Boolean(document.activeElement.closest("input, textarea, select, [contenteditable='true']"))
    );
    const alSalirDelCampo = () => queueMicrotask(actualizarFoco);
    const alCambiarAlmacen = (event: StorageEvent) => {
      if (event.key === "cookie-consent" || event.key === null) actualizarCookies();
    };

    actualizarPantalla();
    actualizarCookies();
    actualizarFoco();
    pantalla.addEventListener("change", actualizarPantalla);
    window.addEventListener("cookie-consent-updated", actualizarCookies);
    window.addEventListener("storage", alCambiarAlmacen);
    document.addEventListener("focusin", actualizarFoco);
    document.addEventListener("focusout", alSalirDelCampo);
    return () => {
      pantalla.removeEventListener("change", actualizarPantalla);
      window.removeEventListener("cookie-consent-updated", actualizarCookies);
      window.removeEventListener("storage", alCambiarAlmacen);
      document.removeEventListener("focusin", actualizarFoco);
      document.removeEventListener("focusout", alSalirDelCampo);
    };
  }, []);

  useEffect(() => {
    const acciones = accionesRef.current;
    if (!acciones || typeof IntersectionObserver === "undefined") return;
    const pie = document.querySelector("footer");
    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (entrada.target === acciones) {
          setAccionesArriba(!entrada.isIntersecting && entrada.boundingClientRect.bottom <= 0);
        } else if (entrada.target === pie) {
          setPieVisible(entrada.isIntersecting);
        }
      }
    });
    observador.observe(acciones);
    if (pie) observador.observe(pie);
    return () => observador.disconnect();
  }, [accionesRef]);

  const reservarEspacio = movil && accionesArriba && cookiesResueltas;
  const visible = reservarEspacio && !pieVisible && !editando;

  useEffect(() => {
    const barra = barraRef.current;
    if (!visible || !barra) return;
    const medir = () => setAltura(Math.ceil(barra.getBoundingClientRect().height));
    medir();
    if (typeof ResizeObserver !== "undefined") {
      const observador = new ResizeObserver(medir);
      observador.observe(barra);
      return () => observador.disconnect();
    }
    const cambios = new MutationObserver(medir);
    cambios.observe(barra, { childList: true, subtree: true, characterData: true });
    window.addEventListener("resize", medir);
    return () => {
      cambios.disconnect();
      window.removeEventListener("resize", medir);
    };
  }, [visible]);

  if (!reservarEspacio) return null;

  return (
    <>
      <div aria-hidden="true" className="md:hidden" style={{ height: altura }} />
      {visible && (
        <nav ref={barraRef} aria-label="Acciones del evento"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-orange-200 bg-white p-3 text-sm shadow-[0_-4px_16px_rgba(15,23,42,0.08)] md:hidden"
          style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}>
          <div className="mx-auto grid max-w-3xl grid-cols-2 items-start gap-2">
            <a href={url} target="_blank" rel="noopener noreferrer sponsored"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-orange-600 px-3 py-2 text-center font-bold leading-5 text-white hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600">
              {textoAccion}{"\u00a0↗"}
            </a>
            <GuardarPlan id={id} />
          </div>
        </nav>
      )}
    </>
  );
}
