# Navegación móvil — 28 de diciembre de 2026

## Alcance

- Búsqueda global: sugerencias debajo del formulario completo, para que el botón Buscar quede libre en móvil. Mantiene consultas GET, teclado y destinos.
- Fichas de eventos, lugares y colaboradores: respeta los saltos de línea existentes, con ajuste de palabras largas. Sin reescribir descripciones.
- Colaboradores: seis tarjetas iniciales por grupo y un desplegable nativo para las restantes. Todas siguen en el HTML y en los filtros. Los enlaces de regreso con ancla abren automáticamente el desplegable correspondiente.
- Etiquetas de teatros en tarjetas y fichas, a partir de nombre/tipo ya existentes; conserva categorías de la base de datos. Copia de portada y listado ampliada a cultura.
- Inicio: planes de hoy antes de las métricas, sin eliminar bloques, accesos, filtros ni datos.
- Merchandising: precios desde la introducción; modelos antes del texto editorial; imagen de colección después de los modelos en móvil. Foto de producto alineada arriba en ordenador. Catálogo, importes, tallas y envío de solicitudes intactos.
- Participa: distingue evento programado (incluidos conciertos y teatro futuros) de plan inmediato; solo cambia textos, no categorías, validaciones ni publicación.
- La Bella y la Bestia en Vigo: sustituir exclusivamente la imagen errónea de La La Love You por el cartel oficial. Publicar primero el archivo y comprobar HTTP 200 antes del cambio de datos.

## Cartel y recuperación

- Evento: `366ada84-8032-4a14-97eb-13d32719faf6`, `la-bella-y-la-bestia-musical-vigo-2027`.
- Fuente: https://auditoriomardevigo.com/evento/la-bella-y-la-bestia-el-musical-3/?occurrence=2027-01-03
- Cartel oficial: https://auditoriomardevigo.com/wp-content/uploads/2026/06/1080X1350_VIGO_INSTAGRAM_BELLA-Y-BESTIA-1.png
- WebP 1080 × 1350, 182.520 bytes, sin recorte. Copia completa anterior en `revision-movil-2026-12-28-cartel-antes.json`.
- Recuperación: revertir el commit de interfaz o restituir la URL de imagen del JSON anterior, por separado. Sin migraciones ni cambios en permisos.

## Validación previa

- 121 pruebas aprobadas (incluye presentación de teatros y conservación de categorías, búsquedas, filtros, regreso, guardados y solicitudes de merchandising).
- Compilación de producción con webpack correcta. ESLint de archivos cambiados: 0 errores; avisos existentes de imágenes sin Next Image.
- Navegador local en 360, 390 y 1470 px: Buscar responde con un toque; resultado vacío conserva alternativas; flecha y Enter abren Lorca; Escape cierra sugerencias.
- Tyl Tyl: ancla abre el resto del listado y sitúa su tarjeta a 112 px del borde superior; ida y vuelta de ficha comprobadas. Filtro Salto + Madrid conserva selección y enlaces.
- Descripción Tyl Tyl: seis párrafos existentes y `white-space: pre-line`. Sin desbordamiento horizontal.
- Catálogo: ocho modelos, camiseta 30 €, gorra 20 €, conjunto 40 €. Elegir conjunto mantiene selector de gorra e importe 40 €. No se enviaron solicitudes ni formularios.
- Foto de camiseta en ordenador: arriba visible a 513 px (antes ~1048 px). Inicio móvil: sección de hoy a ~917 px (antes ~1200 px).
- Comparación HTTP de 13 rutas, metadatos y enlaces en archivo JSON adjunto. Comprobaciones finales de producción se registrarán después del despliegue.
