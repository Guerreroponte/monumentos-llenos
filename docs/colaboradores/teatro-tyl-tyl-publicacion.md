# Teatro Tyl Tyl · 28/12/2026

Alta de colaborador y chip de portada autorizados por el usuario tras la aprobación del teatro del 28/12/2026. Texto, logotipo y enlaces aprobados. La dirección confirmada del teatro es C/ de la Iglesia, 2, 28600 Navalcarnero, Madrid; la dirección de la firma del correo corresponde a oficinas y no se utiliza.

La descripción reproduce el borrador aprobado, centrado en la actividad para centros educativos y con la programación familiar temporalmente en pausa. Web e Instagram enlazan a los canales oficiales. Las propuestas para centros educativos se conservan en los campos de programación existentes. No se crean eventos ni se activan importaciones automáticas.

El logotipo aprobado procede de https://www.tyltyl.org/wp-content/uploads/2023/04/logotyl-240x300-1.png y se copia sin modificaciones a public/images/colaboradores/teatro-tyl-tyl.png (240 × 300 píxeles). No se añade fotografía de cabecera.

El cambio de código de producción añade únicamente Teatro Tyl Tyl al final de SALAS_DESTACADAS_COLABORADORAS. Los 52 nombres anteriores y su orden se conservan. Se reutilizan las páginas, tarjetas y chips existentes, incluida la copia visual del carrusel excluida del foco de teclado.

La consulta previa no encuentra coincidencias por nombre, slug, dominio o correo. La publicación se realiza en dos pasos para conservar una imagen accesible: la ficha empieza con la URL oficial del logo, y pasa a la copia alojada en LLL cuando el despliegue confirma que está disponible.

## Verificación

Alta única creada con id cc877ef5-e8f4-4fb2-a18e-04bc3c613e45. La transacción comprueba la ausencia de coincidencias, los campos guardados, el incremento de 58 a 59 filas y la huella intacta de los 58 colaboradores anteriores. Una lectura independiente confirma la fila y cero eventos asociados.

Las 119 pruebas existentes, TypeScript, ESLint de lib/home-data.ts y la compilación de producción con webpack pasan. Se comprueba que los 52 chips anteriores se conservan en el mismo orden y que no hay nombres repetidos.

Revisión local a 360, 390 y 1470 píxeles: ficha y portada sin desbordamientos, texto aprobado visible, logo cargado y enlaces oficiales correctos. La copia visible del chip tiene acceso por teclado y abre la ficha con Enter; la copia decorativa tiene aria-hidden y tabindex=-1. El listado filtrado devuelve una sola ficha y conserva el contexto al abrirla y regresar. Capturas revisadas en móvil y ordenador; viewport restaurado.

La primera portada local conservaba los datos generados antes del alta; tras su revalidación se comprobaron correctamente el logo y el enlace del chip. No se cambió la lógica de caché. Los controles HTTP públicos previos responden 200 en portada, colaboradores, Salto Escénico, merchandising y Mis planes.

La verificación del despliegue público y del cambio al logo alojado en LLL se completa después de publicar el commit.
