# Guardar planes en el navegador · 23/12/2026

## Resultado y alcance

Primera versión autorizada de favoritos sin registro. Las fichas de eventos incorporan «Guardar plan» junto a las acciones existentes, conservando la prioridad de las entradas. El estado pasa a «Guardado» y permite deshacerlo. «Mis planes» se encuentra en la franja superior, en el menú móvil y mediante el corazón de la navegación de escritorio.

La lista muestra las fichas actuales por fecha, separando próximos/en curso, fecha pendiente y finalizados. Se puede abrir una ficha y volver a Mis planes, o quitar un guardado. Para intervalos de varios días no se generaliza una hora a todas las sesiones.

Solo se almacenan UUID y fecha de guardado, bajo `lll:planes-guardados:v1`, con un máximo de 100 elementos. La lectura valida versión, UUID, fecha y duplicados. No se toca el consentimiento de cookies ni otras claves. No hay cuentas, cambios de esquema, escrituras de guardados en Supabase ni nuevas dependencias. Los datos se mantienen en el mismo navegador y pueden perderse al borrar sus datos o cerrar una sesión privada; no se sincronizan entre dispositivos. Se documenta esta función en la política de cookies.

Mis planes consulta únicamente los metadatos públicos de los UUID elegidos, con los permisos anónimos existentes y excluyendo fichas reportadas. Incluye los indicadores antiguos de reportado nulo, como la agenda pública. Esto permite reflejar cambios de nombre, fecha, slug e imagen sin conservar copias obsoletas de la ficha. Las fichas ausentes permanecen como guardados no disponibles hasta que el usuario las quite. Los fallos de red muestran reintento sin borrar la selección.

## Integración y protección

El almacenamiento se consulta después de la hidratación mediante useSyncExternalStore, con sincronización entre pestañas y entre componentes. Las escrituras confirman éxito únicamente si localStorage acepta el cambio; bloqueo y cuota producen un mensaje, sin impedir usar las fichas. Se vuelve a leer la selección al escribir para conservar acciones recientes de otra pestaña.

El nuevo regreso `/mis-planes` se incorpora a la lista cerrada de orígenes permitidos; no admite destinos externos, rutas descendientes ni parámetros arbitrarios. Se conserva el resto de rutas de regreso.

El menú móvil tiene altura limitada y desplazamiento para conservar el acceso a todos sus enlaces. La navegación completa de escritorio se muestra desde 1024 px para alojar el corazón sin comprimir las opciones en tabletas. Se mantienen los enlaces anteriores. El botón del menú expone su estado expandido para lectores de pantalla.

## Validación antes de publicar

- 106 pruebas correctas: las 100 anteriores más seis sobre persistencia, duplicados, eliminación selectiva, datos corruptos, almacenamiento bloqueado/cuota, límite, cambios entre pestañas, clasificación temporal y regreso seguro.
- Compilación de producción Next.js 16.2.3 con webpack y comprobación TypeScript correctas. La compilación final incorpora también las etiquetas de accesibilidad del menú y la hora limitada a eventos de un día.
- ESLint: los archivos nuevos y la integración en la ficha no presentan errores; advertencias de img coherentes con el renderizado existente. HeaderGlobal conserva los 13 errores preexistentes de no-html-link-for-pages, comprobados también sobre origin/main. Sus nuevos enlaces usan Link; la revisión de las demás reglas de esa cabecera no añade errores. No se desactiva ninguna regla en el repositorio.
- Siete controles HTTP de portada, agenda filtrada por Madrid, guía de Lorca, programación de Salto, buscador y dos fichas (vigente y finalizada): 200 y conservación de títulos, descripciones, imágenes y enlaces previos. Mis planes: 200 y noindex.
- Navegador local sobre compilación de producción: vacío inicial; guardar festival, recargar y mantener Guardado; guardar musical y feria finalizada; orden por fecha y separación de finalizados; abrir ficha y volver a Mis planes; quitar festival y ver el cambio en otra pestaña; quitar los restantes y mantener el vacío tras recargar.
- Anchos comprobados: 320, 360, 390, 768, 1024 y 1470 px, sin desbordamiento horizontal en Mis planes. Menú móvil completo, enlace a Mis planes, cierre y recuperación del desplazamiento de la página correctos. Capturas revisadas en móvil pequeño y escritorio. Viewport restaurado y datos de prueba locales retirados mediante la propia interfaz.

La validación de publicación se registra tras el despliegue. No se modifican datos de eventos, comentarios, imágenes o enlaces de venta y afiliación.
