# Solicitudes de merchandising — 23 de diciembre de 2026

La colección mantiene sus ocho modelos, imágenes, direcciones y metadatos. Cada
ficha permite solicitar talla (camisetas), cantidad de 1 a 10, nombre, email y
mensaje opcional, con aceptación de privacidad. Las gorras son de talla única
ajustable. No se cobra, reserva stock ni confirma una compra; el equipo confirma
disponibilidad, precio y envío después.

El aviso se envía únicamente a contacto@monumentosllenos.com desde el remitente
ya configurado de LLL, con Reply-To del solicitante. No se envía automáticamente
otro correo al cliente. El catálogo compartido evita aceptar modelos, precios o
destinatarios arbitrarios desde el navegador.

## Envío separado de los flujos existentes

- Nueva Edge Function `merchandising-solicitud`, con verificación de plataforma
  activa y comprobación propia de la clave pública. Compatible con la clave
  publishable actual en la cabecera apikey.
- Lista exacta de orígenes, validación en cliente y servidor, límite de tamaño,
  campo antispam y bloqueo del botón mientras se envía.
- Nueva tabla de control con RLS y función SQL invoker de search_path fijo.
  Sin lectura/escritura ni ejecución para anon/authenticated; solo servicio.
- La tabla guarda UUID, huellas y referencia del proveedor; no el nombre, email,
  IP en claro ni mensaje. Limpieza de controles de más de 48 horas al solicitar.
- Cupos iniciales: 50 solicitudes por 24 horas, 5 por email/24 horas y 5 por
  IP/10 minutos. No se mantienen nombres o direcciones para estos límites.
- La referencia y el cuerpo se conservan al reintentar sin cambiar los datos.
  Resend usa una clave de idempotencia, y el control confirmado evita otro envío.
- La función existente send-emails y su cola no se modifican ni ejecutan.

## Validación antes de publicar la interfaz

- 115 pruebas automatizadas correctas, incluidas 9 nuevas de catálogo,
  validación, destinatario fijo, HTML escapado, errores, cupos e idempotencia.
- Compilación Next con TypeScript y webpack correcta. Lint de archivos cambiados
  sin errores; cinco avisos de img ya existentes.
- Prueba transaccional SQL de nuevo/reintento/conflicto/enviado/caducado/cupo,
  con rollback: no permanecen filas ficticias de esa prueba.
- Permisos comprobados en remoto; sin nuevos avisos de seguridad de Supabase
  asociados a los nuevos objetos.
- Edge Function activa con verify_jwt=true: OPTIONS 204, petición inválida 400,
  origen ajeno 403. No se envía correo en esos casos.
- Envío real desde el formulario local: camiseta negra, M, dos unidades. Aviso
  recibido en Gmail, con producto, talla, cantidad, mensaje y Reply-To correctos.
  Identificado como prueba técnica que no debe tramitarse.
- Las ocho fichas muestran su formulario y cargan sus imágenes. Camisetas con
  S/M/L/XL/XXL y gorras sin selector de talla.
- Anchos 320, 360, 390, 768, 1024 y 1470 sin desbordamiento horizontal; botón
  de envío de 48 px. Envío incompleto bloqueado por los campos obligatorios.
- Se enfoca la confirmación al enviar para que permanezca visible al reducirse
  el formulario en móvil. El estado de envío se anuncia de forma accesible.

La migración local lleva la versión 20261223093213, coincidente con la aplicada
en Supabase. Los datos y las secciones de eventos, colaboradores, mapa y planes
guardados no se modifican con esta implementación.
