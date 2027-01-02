# Alcañiz: fuentes y verificación

Consulta: 02/01/2027. Incorporación aditiva con el mismo formato de Peñafiel. Sin cambios de esquema ni permisos.

## Estado inicial

Cero lugares asociados a Alcañiz o al slug alcaniz; un evento existente. Sin guía local, ruta propia ni gastronomía en el código de producción 256f72f. No se modifica la ficha del evento.

## Contenidos

Cinco fichas: Plaza de España, Ayuntamiento, Lonja, Santa María la Mayor y Fuente de los 72 Caños. El castillo se incluye como ampliación informativa en la guía y la ruta. La búsqueda de Google Maps para el castillo devuelve el Parador; no se atribuye la valoración del alojamiento a la visita monumental.

Fuentes municipales: plaza y edificios civiles, Santa María, castillo, oficina de Turismo y gastronomía:

- https://turismo.alcaniz.es/es/p/13-plaza-de-espana
- https://turismo.alcaniz.es/es/p/14-ex-colegiata-de-santa-maria-la-mayor
- https://turismo.alcaniz.es/es/p/10-castillo-de-la-orden-de-calatrava
- https://turismo.alcaniz.es/es/p/24-oficina-de-turismo
- https://turismo.alcaniz.es/es/p/18-gastronomia
- https://www.catalogoculturalbajoaragon.es/artistico_monumental/la-fuente-de-los-72-canos-de-la-glorieta/

Textos propios. Sin horarios numéricos ni precios turísticos fijos en la guía permanente. Se distingue iglesia, sacristía y torre; las visitas guiadas y el castillo requieren consulta y reserva. El horario administrativo no se presenta como apertura turística. La fuente no se anuncia como punto de agua potable.

## Google Maps

Lectura directa de las cinco entidades el 02/01/2027. La puntuación del Ayuntamiento corresponde a la entidad municipal y puede reflejar otros servicios además de la arquitectura.

| Lugar | Nota | Reseñas | Google Maps |
|---|---:|---:|---|
| Plaza de España de Alcañiz | 4.5 | 88 | https://www.google.com/maps?cid=18379964187460826078 |
| Ayuntamiento de Alcañiz | 3.9 | 76 | https://www.google.com/maps?cid=8003236891752507961 |
| Lonja gótica de Alcañiz | 4.3 | 6 | https://www.google.com/maps?cid=11297684757543672254 |
| Iglesia de Santa María la Mayor de Alcañiz | 4.4 | 441 | https://www.google.com/maps?cid=4407095742537319269 |
| Fuente de los 72 Caños de Alcañiz | 4.2 | 16 | https://www.google.com/maps?cid=3218165952291990192 |

## Ruta a pie

Plaza de España → Ayuntamiento → Lonja → Santa María → Fuente Lupina o de Santa Lucía. Las tres primeras paradas son contiguas. Google Maps resolvió las cinco entidades y calculó 700 m y 10 min a pie, sin visitas ni descansos. El enlace público vuelve a calcular el recorrido; el mapa propio sitúa paradas, sin inventar una línea de calles. La selección de un punto acerca el mapa para distinguir los edificios contiguos.

La subida al castillo queda fuera de estos 700 m y se explica su pendiente y reserva. Sin promesa de accesibilidad universal del itinerario.

## Gastronomía

Un único componente para ciudad y guía gastronómica general, con enlaces de ida y vuelta y registro en destinos. Tortas de pimiento, tortas de alma, mantecados y productos del Bajo Aragón contrastados con Turismo municipal. No se inventan restaurantes ni puntuaciones; las pautas de organización son editoriales.

## Fotografías

Cinco copias de presentación de Wikimedia Commons, descargadas a 1280 px de ancho, con licencia CC0 y autor Zarateman. Inspección visual individual: conjunto de la plaza, fachada del Ayuntamiento, frente completo de la Lonja, vista de Santa María y fuente en la Glorieta. Sin alteración del contenido.

- **plaza-espana**: https://commons.wikimedia.org/wiki/File:Alca%C3%B1iz_-_Plaza_de_Espa%C3%B1a,_Colegio_de_los_Escolapios,_Ayuntamiento_y_Lonja.jpg — CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en).
- **ayuntamiento**: https://commons.wikimedia.org/wiki/File:Alca%C3%B1iz_-_Ayuntamiento_1.jpg — CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en).
- **lonja**: https://commons.wikimedia.org/wiki/File:Alca%C3%B1iz_-_Lonja_3.jpg — CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en).
- **santa-maria**: https://commons.wikimedia.org/wiki/File:Alca%C3%B1iz_-_Ex_Colegiata_de_Santa_Mar%C3%ADa_la_Mayor_01.jpg — CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en).
- **fuente**: https://commons.wikimedia.org/wiki/File:Alca%C3%B1iz_-_Glorieta_de_don_Telmo_Lacasa,_Fuente_de_los_72_ca%C3%B1os_1.jpg — CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en).

## Publicación y control

Primero publicar código e imágenes y comprobar las imágenes públicas. Después insertar únicamente los cinco slugs de alcaniz-lugares.json, en una transacción con control de duplicados y comprobación de las filas anteriores. No modificar eventos, fichas previas, autenticación ni esquema.

Pruebas existentes: 129 correctas. ESLint de los cinco componentes y datos nuevos correcto. Compilación de producción y TypeScript correctos. Revisión a 390 y 1470 px sin desbordamiento horizontal. El mapa carga cinco marcadores y teselas, selecciona el Ayuntamiento y se vuelve a montar tras navegar a la gastronomía general. El enlace de gastronomía abre un único apartado de Alcañiz. Sin errores de consola en esa comprobación. Se utiliza un enlace nativo de regreso a la ciudad para conservar un único fragmento de ancla.
