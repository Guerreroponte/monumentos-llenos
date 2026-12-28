import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PRODUCTOS, obtenerProducto, precioProducto } from "@/supabase/functions/_shared/merchandising-catalogo";
import SolicitudProducto from "@/components/SolicitudProducto";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PRODUCTOS).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const producto = obtenerProducto(slug);

  if (!producto) {
    return {
      title: "Producto no encontrado | Lugares Llenos",
    };
  }

  return {
    title: `${producto.nombre} | Lugares Llenos`,
    description: producto.descripcion,
    alternates: {
      canonical: `/merchandising/${producto.slug}`,
    },
    openGraph: {
      title: producto.nombre,
      description: producto.descripcion,
      type: "website",
      images: [
        {
          url: producto.imagen,
          alt: producto.nombre,
        },
      ],
    },
  };
}

export default async function ProductoMerchandisingPage({
  params,
}: PageProps) {
  const { slug } = await params;
  const producto = obtenerProducto(slug);

  if (!producto) {
    notFound();
  }

  const esCamiseta = producto.tipo === "camiseta";

  const productosRelacionados = Object.values(PRODUCTOS)
    .filter(
      (productoRelacionado) =>
        productoRelacionado.tipo === producto.tipo &&
        productoRelacionado.slug !== producto.slug,
    )
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-white text-slate-900">
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-16">
        {/* NAVEGACIÓN */}
        <nav
          aria-label="Migas de pan"
          className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-500"
        >
          <Link
            href="/"
            className="transition hover:text-orange-600"
          >
            Inicio
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/merchandising"
            className="transition hover:text-orange-600"
          >
            Merchandising
          </Link>

          <span aria-hidden="true">/</span>

          <span className="text-slate-900">{producto.nombreCorto}</span>
        </nav>

        <Link
          href="/merchandising"
          className="mt-6 inline-flex rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-orange-600 hover:shadow-md"
        >
          ← Volver a la colección
        </Link>

        <a href="#solicitud" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-orange-600 px-5 py-3 text-sm font-bold text-white hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600">Solicitar este modelo ↓</a>

        {/* FICHA PRINCIPAL */}
        <section className="mt-8 overflow-hidden rounded-[2rem] border border-orange-200 bg-white shadow-xl shadow-orange-100">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            {/* IMAGEN */}
            <div className="relative flex min-h-[420px] items-center justify-center self-start overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50 p-4 sm:p-8 lg:min-h-[650px]">
              <div className="absolute left-5 top-5 z-10">
                <span className="inline-flex rounded-full bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-600 shadow-md backdrop-blur">
                  Colección 01
                </span>
              </div>

              <img
                src={producto.imagen}
                alt={`${producto.nombre}, vista delantera y trasera`}
                className="h-auto max-h-[620px] w-full rounded-3xl object-contain"
              />
            </div>

            {/* INFORMACIÓN */}
            <div className="flex flex-col justify-center border-t border-orange-100 p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-600">
                  {esCamiseta ? "Camiseta oficial" : "Gorra oficial"}
                </p>

                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange-700">
                  Primera colección
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
                {producto.nombre}
              </h1>

              <p className="mt-4 text-base font-bold text-slate-500">
                Color:{" "}
                <span className="text-slate-900">{producto.color}</span>
              </p>

              <p className="mt-6 text-base leading-7 text-slate-600">
                {producto.descripcion}
              </p>

              <p className="mt-4 text-3xl font-extrabold text-orange-700">{precioProducto(producto)} €</p>
              <p className="mt-1 text-sm text-slate-600">Envío pendiente de confirmar.</p>

              <SolicitudProducto slug={producto.slug} nombre={producto.nombreCorto} esCamiseta={esCamiseta} />
            </div>
          </div>
        </section>

        {/* DETALLES DEL PRODUCTO */}
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-orange-100 bg-white p-7 shadow-lg shadow-orange-100">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-600">
              Características
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-slate-900">
              Detalles del modelo
            </h2>

            <ul className="mt-6 space-y-4">
              {producto.detalles.map((detalle) => (
                <li
                  key={detalle}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-black text-orange-700">
                    ✓
                  </span>

                  <span>{detalle}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-orange-100 bg-white p-7 shadow-lg shadow-orange-100">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-600">
              Diseño
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-slate-900">
              Inspirada en Lugares Llenos
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Una pieza creada para representar la música en directo, los viajes,
              la cultura y todos esos lugares que merece la pena descubrir y
              compartir.
            </p>

            <div className="mt-6 rounded-2xl bg-orange-50 p-5 ring-1 ring-orange-100">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
                Colores del diseño
              </p>

              <p className="mt-2 font-bold text-slate-900">
                {producto.coloresRelacionados}
              </p>
            </div>
          </article>
        </section>

        {/* PRODUCTOS RELACIONADOS */}
        <section className="mt-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-600">
                También te pueden gustar
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
                Otros colores de la colección
              </h2>
            </div>

            <Link
              href="/merchandising"
              className="text-sm font-bold text-orange-600 transition hover:text-orange-700"
            >
              Ver toda la colección →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productosRelacionados.map((productoRelacionado) => (
              <Link
                key={productoRelacionado.slug}
                href={`/merchandising/${productoRelacionado.slug}`}
                className="group overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-lg shadow-orange-100 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-orange-50 p-4">
                  <img
                    src={productoRelacionado.imagen}
                    alt={productoRelacionado.nombre}
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="border-t border-orange-100 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                    {productoRelacionado.tipo === "camiseta"
                      ? "Camiseta"
                      : "Gorra"}
                  </p>

                  <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                    {productoRelacionado.nombreCorto}
                  </h3>

                  <p className="mt-3 text-sm font-bold text-orange-600">
                    Ver modelo →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CIERRE */}
        <section className="mt-16 overflow-hidden rounded-3xl bg-slate-900 p-7 text-white shadow-xl sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-orange-300">
                Primera edición
              </p>

              <h2 className="mt-3 text-3xl font-extrabold">
                Una colección creada para la comunidad
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                Puedes solicitar el modelo que te guste desde su ficha. Te
                responderemos para confirmar disponibilidad, envío y forma de pago.
              </p>
            </div>

            <Link
              href="/merchandising"
              className="inline-flex w-fit justify-center rounded-full bg-orange-400 px-6 py-3 text-sm font-extrabold text-slate-950 transition hover:-translate-y-0.5 hover:bg-orange-300"
            >
              Ver colección completa
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
