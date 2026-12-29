import type { Metadata } from "next";
import NewsletterSignup from "@/components/NewsletterSignup";

export const metadata: Metadata = {
  title: "La Agenda del Domingo",
  description: "Recibe gratis cinco planes para la semana que viene en la newsletter de Lugares Llenos.",
  alternates: { canonical: "/newsletter" },
};

export default function NewsletterPage() {
  return (
    <main className="bg-[#fbf8f2]">
      <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">La Agenda del Domingo</h1>
        <p className="mt-2 text-base text-slate-700">Conciertos, teatro, ferias y otros planes de Lugares Llenos, en tu correo.</p>
        <NewsletterSignup />
      </div>
    </main>
  );
}
