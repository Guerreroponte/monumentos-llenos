import type { Metadata } from "next";
import MisPlanesClient from "./MisPlanesClient";

export const metadata: Metadata = {
  title: "Mis planes guardados",
  description: "Recupera los eventos, conciertos y experiencias que has guardado en este navegador.",
  robots: { index: false, follow: true },
};

export default function MisPlanesPage() {
  return <MisPlanesClient />;
}
