# Carmona: lugares, ruta a pie y gastronomía

Revisión: 10 de diciembre de 2026. Base de trabajo: ed9b968 (Manresa), localizada en la copia actualizada del PC. Se conserva el resto del proyecto.

## Contenido

Cinco fichas en `carmona-lugares.json`, sin duplicados al comprobar la base antes de insertar. Ruta: Alcázar de la Puerta de Sevilla → Plaza de San Fernando → Museo de la Ciudad → Santa María → Puerta de Córdoba. Los marcadores indican paradas; Google Maps proporciona el recorrido peatonal. Se avisa de pendientes y pavimento irregular. Las aperturas y tarifas se remiten a sus gestores.

Fuentes oficiales:
- https://turismo.carmona.org/alcazar-puerta-de-sevilla/
- https://turismo.carmona.org/plaza-de-san-fernando/
- https://turismo.carmona.org/museo-de-la-ciudad/
- https://turismo.carmona.org/iglesia-de-santa-maria/
- https://turismo.carmona.org/puerta-de-cordoba/
- https://museociudad.carmona.org/
- https://turismo.carmona.org/gastronomia/
- https://turismo.carmona.org/servicios-turisticos/
- https://www.spain.info/es/destino/carmona/

Las páginas de Turismo municipal se recuperaron mediante su contenido indexado; la apertura directa desde el buscador dio error. No se afirman horarios ni precios fijos.

## Valoraciones y ubicación

Se descartaron notas de directorios locales que mezclaban Tripadvisor con otras fuentes. Las cinco notas guardadas (4,7 / 4,6 / 4,4 / 4,6 / 4,6) se contrastaron con el contenido de Google Travel y Google Maps recuperado el 10/12/2026. Cada ficha incluye fuente Google Maps, enlace de búsqueda del lugar y fecha de consulta. No son reseñas propias de Lugares Llenos.

Fuente de Google con las cinco atracciones: https://www.google.es/travel/hotels/entity/ChcIre6xsvXevMlgGgsvZy8xdGR3NHFfdhAB?rp=OAHCAhwiGg0AAFBCEhMI9ZX3wtaHiAMVsFRvBB1udCwd&ts=CAEaBAoCGgAqBAoAGgA
Contraste de Puerta de Sevilla y Puerta de Córdoba: https://www.google.com/maps/search/calle%2Bnear%2Bcarmona%2C%2Bspain

Coordenadas contrastadas con las ubicaciones de Wikimedia/Wikipedia, no con centros de encuadres fotográficos: categorías de las dos puertas y de Plaza de San Fernando; artículos de Santa María y Museo de la Ciudad.

## Fotografías

Fotografías reales de Wikimedia Commons. Archivo original y licencia identificados individualmente en los créditos de cada ficha. CarlosVdeHabsburgo (dos puertas, CC BY-SA 4.0), José Luis Filpo Cabana (plaza, CC BY 3.0; pieza del museo, CC BY-SA 4.0), Anual (bóvedas de Santa María, CC BY 3.0). La ficha del museo explica que la fotografía muestra una pieza de la colección. Se enlazan las licencias y originales.

## Verificación y publicación

- TypeScript: correcto (`tsc --noEmit`).
- ESLint de los cinco componentes nuevos: correcto.
- Build de producción bloqueada por la conexión a Google Fonts (ENOTFOUND fonts.googleapis.com); Turbopack además rechaza el enlace local de dependencias, por lo que se probó también Webpack.
- Cinco fichas insertadas y verificadas en la web pública. Imágenes cargadas.
- Mapa general filtrado por Carmona: muestra 5 de 5 con ubicación.
- Guía, ruta interactiva y gastronomía preparadas en código; pendientes de enviar a GitHub y desplegar. La terminal no resuelve github.com y Chrome no tenía sesión de GitHub iniciada.
