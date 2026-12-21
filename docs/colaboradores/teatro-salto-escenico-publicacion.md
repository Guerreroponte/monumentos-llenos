# Teatro Salto Escénico

Ficha y chip aprobados por el teatro y autorizados por el usuario el 21/12/2026. Alta realizada el 21/12/2026. El chip se entrega en el despliegue asociado a este cambio.

## Contenido

La ficha conserva el texto, nombre, categoría, web, Instagram, dirección y logo revisados en el borrador. Añade la foto de la sala y la referencia a las seis filas, cercanía, acústica, sonido e iluminación que el teatro ha solicitado y su web respalda. No se garantiza una visibilidad absoluta ni una accesibilidad no contrastada.

- Dirección: Calle Granada, 10, distrito de Retiro, 28007 Madrid.
- Web: https://www.saltoescenico.es/
- Instagram: https://www.instagram.com/saltoescenico/
- Presentación, fotos e instalaciones: https://www.saltoescenico.es/es/salta-conmigo1.html
- Logo original: https://www.saltoescenico.es/pujades/images/salto_escenico_correo.png
- Foto original de las butacas: https://www.saltoescenico.es/img/image/fotos/grada3_red.webp
- Cartelera y entradas: https://www.saltoescenico.es/es/programacion.html

Solo se incorpora el nombre al registro existente de chips de lib/home-data.ts. La lógica, el diseño y los enlaces de los colaboradores anteriores se mantienen. La nueva fila de colaboradores se protege por nombre, slug y dominio para evitar duplicados. Se publican y comprueban primero las imágenes antes de dar de alta sus URLs.

## Programación y peticiones adicionales

Las nueve funciones de Navidad se han contrastado con las tres fichas oficiales y se recogen por separado en teatro-salto-escenico-navidad-pendiente.json. La promoción 4×3 se aplica a La habitación mágica los días 27 y 29, según las fuentes.

El flujo instalado de importación desde Gmail tiene publicacion activa y limite_diario=10; no contiene un remitente autorizado para Salto Escénico. Su alta en ese flujo no forma parte del permiso de publicar la ficha. No se amplían los remitentes ni se insertan eventos directamente para eludir los controles. Las nueve funciones quedan pendientes de alta por el flujo autorizado. No se marca el correo como programación procesada.

El mantenimiento gratuito de la cartelera completa, la frecuencia de revisión, cambios y cancelaciones son una nueva petición del teatro pendiente de acordar con el usuario. No se ha prometido ni configurado una revisión periódica. Tampoco se ha enviado un correo adicional sin autorización.

## Comprobaciones

Fila única de colaboradores creada con slug teatro-salto-escenico, destacado=true, web e Instagram oficiales, imagen y logo publicados previamente y descargados con HTTP 200. No se han dado de alta eventos ni se ha activado importacion_automatica.

El único cambio de código de producción es una línea en SALAS_DESTACADAS_COLABORADORAS: conserva los 51 nombres anteriores en el mismo orden y añade Teatro Salto Escénico como número 52. La copia visible y la copia aria-hidden del chip usan el logo y el slug correctos; la segunda conserva tabindex=-1. Activar el chip con teclado abre la ficha. El filtro por nombre de colaboradores devuelve una sola ficha para Salto Escénico.

Comprobación visual y de navegación en móvil de 360/390 píxeles y PC de 1470: sin desbordamientos, foto y logo cargados, botones a web e Instagram correctos. TypeScript, ESLint de lib/home-data.ts, 100 pruebas existentes y compilación de producción correctos. Se regeneró únicamente la caché de tipos de Next al cambiar desde la rama del borrador; no se modificó el código para resolver tipos de rutas ya retiradas de esa rama.

## Ajuste de ubicación de las imágenes · 21/12/2026

A petición del usuario, la foto de la sala se retira de la tarjeta del listado y de la cabecera de la ficha. Se conserva en una sección interior «Imágenes del espacio», con proporción reservada para evitar saltos al cargar y un enlace para verla a tamaño completo. La imagen sigue almacenada en el mismo campo y URL; no se modifica ninguna fila de Supabase ni el chip de la portada.

La consulta previa confirma que Salto Escénico es el único colaborador con imagen de sala. Se compararon antes y después las fichas de Teatro OFF y Teatro Zorrilla y el listado filtrado por OFF: texto, enlaces, imágenes y posiciones/tamaños idénticos. En Salto, la tarjeta conserva solo el logo; la sección interior carga la imagen original de 3000×2000 y el enlace de ampliación abre esa misma imagen. Sin desbordamiento en móvil de 360/390 píxeles y PC de 1470. Las 100 pruebas existentes, TypeScript y compilación pasan; ESLint no presenta errores.
