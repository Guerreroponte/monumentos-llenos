export default function PoliticaCookiesPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <div className="bg-white rounded-3xl border border-orange-200 p-10 shadow-sm">
        <p className="text-orange-600 font-semibold uppercase tracking-[0.2em]">
          Cookies
        </p>

        <h1 className="text-5xl font-extrabold text-slate-900 mt-4 mb-8">
          Política de Cookies
        </h1>

        <div className="space-y-8 text-slate-700 leading-8 text-lg">
          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              1. ¿Qué son las cookies?
            </h2>
            <p>
              Las cookies son pequeños archivos que se almacenan en el navegador
              del usuario cuando visita una página web. Sirven para recordar
              información, mejorar la navegación y analizar el uso del sitio.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              2. Tipos de cookies que utilizamos
            </h2>
            <p>
              Lugares Llenos puede utilizar cookies técnicas, analíticas y de
              terceros para mejorar la experiencia de usuario y conocer cómo se
              utiliza la web.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              3. Cookies técnicas
            </h2>
            <p>
              Son necesarias para el funcionamiento básico de la web y permiten
              navegar correctamente por las distintas secciones del sitio.
            </p>
            <p className="mt-3">
              Al pulsar «Guardar plan», la función «Mis planes» almacena en este
              navegador los identificadores de los eventos elegidos y la fecha
              en que se guardaron. Se utiliza almacenamiento local para recuperar
              tu selección, sin crear una cuenta ni sincronizarla entre
              dispositivos. Puedes quitar cada plan desde «Mis planes» o borrar
              los datos del sitio en tu navegador. En navegación privada estos
              datos pueden desaparecer al cerrar la sesión.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              4. Cookies analíticas
            </h2>
            <p>
              Utilizamos herramientas de análisis, como Google Analytics, para
              conocer de forma agregada cómo los usuarios navegan por la web,
              qué páginas visitan y cómo podemos mejorar la experiencia.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              5. Cookies y servicios de terceros
            </h2>
            <p>
              La web puede incluir servicios de terceros, como enlaces de
              afiliación o herramientas de análisis externas, entre ellas
              GetYourGuide, para medir clics, actividad relacionada con enlaces
              afiliados y posibles conversiones.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              6. Cómo gestionar las cookies
            </h2>
            <p>
              El usuario puede aceptar, rechazar o configurar el uso de cookies
              desde el banner de cookies de la web. También puede eliminar o
              bloquear las cookies desde la configuración de su navegador.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              7. Cambios en esta política
            </h2>
            <p>
              Lugares Llenos podrá actualizar esta Política de Cookies cuando
              sea necesario para adaptarla a cambios técnicos, legales o de
              funcionamiento de la web.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              8. Contacto
            </h2>
            <p>
              Para cualquier consulta sobre esta Política de Cookies, puedes
              escribirnos a:
            </p>
            <p className="font-semibold">
              contacto@monumentosllenos.com
            </p>
          </section>

          <p className="pt-4 text-sm text-slate-500">
            Última actualización: diciembre de 2026.
          </p>
        </div>
      </div>
    </main>
  );
}
