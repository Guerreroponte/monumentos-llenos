# Precios y acceso a merchandising — 23 de diciembre de 2026

- PC: acceso Merchandising en la franja naranja, junto a Mis planes, desde
  1024 px. El menú principal mantiene sus opciones.
- Móvil: acceso después de Colaboradores en el desplegable. La navegación a
  Merchandising cierra el menú y devuelve el desplazamiento a la página.
- Precios compartidos: camiseta 30 €, gorra 20 €, conjunto camiseta + gorra
  40 €. Visibles en las tarjetas y fichas; promoción del conjunto en la colección.
- Desde cualquier modelo puede añadirse una prenda del otro tipo, elegir su
  color y la talla de la camiseta. La cantidad cuenta conjuntos completos cuando
  se activa esa opción. El resumen muestra el importe de los productos.
- Solicitud sin cobro ni pedido confirmado. Se confirman después disponibilidad,
  envío y forma de pago. No se asigna un importe a los portes.
- El correo interno identifica ambos modelos, colores, talla, cantidad, precio
  unitario y total de productos. Los importes se calculan en servidor, sin usar
  precios enviados por el cliente.

## Verificación antes de publicar la interfaz

- 119 pruebas correctas. Cuatro nuevas cubren precios de prendas y conjuntos,
  combinaciones en ambos sentidos, cantidades, datos manipulados, talla
  obligatoria, correo y compatibilidad exacta con las solicitudes anteriores.
- Compilación Next/TypeScript correcta. Lint de los archivos de merchandising
  sin errores y con los mismos cinco avisos de img. HeaderGlobal conserva sus
  trece errores previos de enlaces a y un aviso de img: comparación de reglas y
  mensajes idéntica a HEAD, sin nuevos avisos.
- Revisión local de conjunto desde camiseta y gorra, cambios de cantidad,
  desactivación del conjunto y validación de campos obligatorios sin enviar.
- Anchos 320/360/390/768/1024/1470 sin desbordamientos. Botón de envío de 48 px.
  Menú de 320 × 667 desplazable y accesible, con cierre al seguir el enlace.
- Quince páginas de control: estados 200, metadatos, imágenes y h1 conservados;
  enlaces anteriores conservados descontando los nuevos accesos previstos.
- Nueva versión 2 de la función merchandising-solicitud, con verify_jwt=true.
  Reintento de referencia anterior confirmado con 200 y sin otro correo;
  conjunto incorrecto o sin talla rechaza con 400 antes del envío.
- No se cambia el esquema, permisos, cola de correo ni la función send-emails.
  Se despliega primero el servidor compatible con formularios anteriores y
  después la interfaz, para mantener el flujo durante la actualización.
