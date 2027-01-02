import Link from "next/link";

export default function FooterGlobal() {
  return (
    <footer className="border-t border-orange-200 bg-[#fff7ed]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-4">
              <img
                src="/icon.png"
                alt="Lugares Llenos"
                className="h-14 w-14 rounded-xl bg-white object-contain p-2 shadow-sm"
              />

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
                  Comunidad real
                </p>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Lugares Llenos
                </h3>
              </div>
            </div>

            <p className="mt-5 max-w-md text-base leading-7 text-slate-600">
              Comunidad colaborativa donde descubrir lugares, monumentos,
              conciertos, salas y planes reales por toda España.
            </p>

            <a
              href="https://www.cssawards.org/sites/lugares-llenos"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CSS Awards: nominación de Lugares Llenos 2027, Art & Culture (abre en una pestaña nueva)"
              className="mt-6 flex w-fit max-w-full items-center gap-3.5 rounded-xl transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
            >
              <img
                src="/css-awards-nominee.svg"
                alt="CSS Awards Official Nominee"
                width={88}
                height={88}
                loading="lazy"
                className="h-[88px] w-[88px] shrink-0 rounded-xl border border-orange-100 bg-white object-contain"
              />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-orange-800">
                  Reconocimiento internacional
                </p>
                <p className="mt-1 text-[15px] font-bold leading-snug text-slate-900">
                  CSS Awards · Nominado 2027
                </p>
                <p className="mt-1 text-xs text-slate-600">Art &amp; Culture</p>
              </div>
            </a>
          </div>

          <div>
            <h4 className="text-lg font-extrabold text-orange-600">
              Información
            </h4>

            <ul className="mt-4 space-y-3 text-base font-semibold text-slate-600">
              <li>
                <Link href="/sobre-nosotros" className="transition hover:text-orange-600">
                  Sobre Lugares Llenos
                </Link>
              </li>
              <li>
                <Link
                  href="/aviso-legal"
                  className="transition hover:text-orange-600"
                >
                  Aviso Legal
                </Link>
              </li>

              <li>
                <Link
                  href="/politica-privacidad"
                  className="transition hover:text-orange-600"
                >
                  Política de Privacidad
                </Link>
              </li>

              <li>
                <Link
                  href="/politica-cookies"
                  className="transition hover:text-orange-600"
                >
                  Política de Cookies
                </Link>
              </li>

              <li>
                <a
                  href="mailto:contacto@monumentosllenos.com"
                  className="transition hover:text-orange-600"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-orange-200 pt-6 text-center text-sm font-medium text-slate-500">
          © {new Date().getFullYear()} Lugares Llenos · Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}