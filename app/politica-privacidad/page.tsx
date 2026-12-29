export default function PoliticaPrivacidadPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <div className="bg-white rounded-3xl border border-orange-200 p-10 shadow-sm">
        <p className="text-orange-600 font-semibold uppercase tracking-[0.2em]">
          Protección de datos
        </p>

        <h1 className="text-5xl font-extrabold text-slate-900 mt-4 mb-8">
          Política de Privacidad
        </h1>

        <div className="space-y-8 text-slate-700 leading-8 text-lg">
          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              1. Responsable del tratamiento
            </h2>
            <p>
              El responsable del tratamiento de los datos recogidos a través de
              este sitio web es el equipo de Lugares Llenos.
            </p>
            <p>
              Correo de contacto: contacto@monumentosllenos.com
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              2. Datos que recopilamos
            </h2>
            <p>
              Podemos recopilar los datos que los usuarios facilitan de forma
              voluntaria al participar en la plataforma, publicar comentarios,
              enviar formularios o contactar con nosotros.
            </p>
            <p className="mt-3">
              En las solicitudes de merchandising recogemos tu nombre, correo
              electrónico, modelo, talla y cantidad solicitada, además del
              mensaje que quieras añadir. Estos datos se envían por correo al
              equipo de Lugares Llenos para responder y confirmar disponibilidad,
              envío y forma de pago; no se realiza ningún cobro desde el formulario.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              3. Finalidad del tratamiento
            </h2>
            <p>
              Los datos se utilizan para gestionar el funcionamiento de la
              plataforma, responder consultas, moderar contenido y mejorar la
              experiencia de los usuarios.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              4. Conservación de los datos
            </h2>
            <p>
              Los datos se conservarán únicamente durante el tiempo necesario
              para cumplir con la finalidad para la que fueron recogidos o
              mientras exista una obligación legal.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              5. Cesión de datos
            </h2>
            <p>
              No se venden ni ceden datos personales a terceros, salvo cuando
              exista obligación legal o sea necesario para prestar servicios
              asociados al funcionamiento de la web.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              6. Derechos de los usuarios
            </h2>
            <p>
              Los usuarios pueden ejercer sus derechos de acceso,
              rectificación, supresión, limitación, oposición y portabilidad
              enviando una solicitud a:
            </p>
            <p className="font-semibold">
              contacto@monumentosllenos.com
            </p>
          </section>

          <section id="newsletter" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Newsletter de Lugares Llenos</h2>
            <p>
              Usamos tu correo, la fecha de solicitud y la confirmación para gestionar
              tu suscripción y enviarte la newsletter si das tu consentimiento. Resend
              presta el servicio de envío y Supabase aloja el registro de suscripciones.
              Puedes retirarlo en cualquier momento mediante el enlace de baja o
              escribiendo a contacto@monumentosllenos.com. El enlace de confirmación
              caduca en 24 horas.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              7. Seguridad
            </h2>
            <p>
              Lugares Llenos adopta medidas razonables para proteger la
              información de los usuarios frente a accesos no autorizados,
              alteraciones o pérdidas.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
