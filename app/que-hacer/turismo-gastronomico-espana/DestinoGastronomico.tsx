import type { ReactNode } from "react";

export default function DestinoGastronomico({ id, ciudad, tipo = "Gastronomía por libre", children }: {
  id: string;
  ciudad: string;
  tipo?: string;
  children: ReactNode;
}) {
  return <details data-destino-gastronomico={id} className="group mt-5 scroll-mt-52 overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-sm">
    <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-4 p-5 text-slate-900 hover:bg-orange-50 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-orange-700 sm:p-6 [&::-webkit-details-marker]:hidden">
      <span className="min-w-0"><span className="block text-xl font-bold">{ciudad}</span><span className="mt-1 block text-sm text-slate-600">{tipo}</span></span>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5 shrink-0 text-orange-700 group-open:rotate-180"><path d="m6 9 6 6 6-6" /></svg>
    </summary>
    <div className="border-t border-orange-100 [&>section]:mt-0 [&>section]:rounded-none [&>section]:border-0 [&>section]:shadow-none">{children}</div>
  </details>;
}
