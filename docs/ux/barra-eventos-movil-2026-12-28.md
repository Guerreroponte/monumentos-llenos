# Barra de acciones de eventos en móvil — 28/12/2026

## Cambio

Componente independiente `BarraAccionesEvento`, integrado solo en la ficha de eventos que ya muestra un enlace de acción vigente. Reutiliza `urlAccion`, `etiquetaAccion`, `eventoVigente` y el componente `GuardarPlan` existentes.

- Aparece por debajo de 768 px cuando todos los botones principales quedan por encima de la pantalla; desaparece al volver arriba.
- Acceso a entradas o programación, con la misma URL, afiliación, apertura y atributos del botón principal. Solo se abrevia «Consultar programación oficial» a «Programación oficial» en la barra.
- Guardados sincronizados entre ambos botones mediante el almacén existente. No cambia claves, formato, límites ni conservación de planes.
- No se muestra con el aviso de cookies pendiente, al enfocar campos de edición, al llegar al pie de página, en ordenador, en eventos finalizados o en fichas sin enlace.
- Reserva el espacio que ocupa, medido también al aparecer mensajes de guardado, y respeta el área segura inferior del dispositivo.
- Observadores y eventos se eliminan al desmontar; si faltan IntersectionObserver o acceso al consentimiento, se mantienen los controles originales.

Sin dependencias nuevas, migraciones, escrituras de datos ni cambios en cookies, comentarios, precios, enlaces de regreso o metadatos.

## Comprobaciones

- 121 pruebas existentes aprobadas. Compilación final de producción con webpack correcta. ESLint de los dos archivos: cero errores, cuatro avisos existentes de imágenes.
- Bella y Bestia (programación oficial): oculta al inicio y con aviso de cookies; aparece después de rechazar cookies y bajar; vuelve a ocultarse al regresar arriba.
- Guardar desde la barra actualiza ambos botones. «Mis planes» muestra una única ficha, conservada al regresar. Quitar desde la barra actualiza ambos botones. Prueba exclusivamente en origen local 127.0.0.1:3114; planes públicos sin modificar.
- Oculta al enfocar el comentario, reaparece al salir y se oculta en el pie. No se envió ningún formulario ni comentario.
- Candlelight Zaragoza (7 marzo 2027): conserva exactamente `https://fever.pxf.io/gRZbyv`, target `_blank` y rel `noopener noreferrer sponsored`.
- Mercat de Caldes (finalizado 8/12/2026) y Desembalaje Cantabria (sin enlace): no aparece la barra tras bajar.
- Texto final revisado a 320/360/390/767 px: barra visible, sin desbordamientos. Alturas: 87/81/81/73 px. A 768 y 1470 px no aparece. Al volver arriba a 390 px desaparece.
- Comparación HTTP de ocho rutas (incluye regreso con filtros): informe adjunto; se exige igualdad de metadatos, texto principal y enlaces antes de publicar.

## Recuperación

Revertir el commit de esta mejora retira el componente y sus tres puntos de integración. No hace falta restaurar datos, guardados ni configuración.
