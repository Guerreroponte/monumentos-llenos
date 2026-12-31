# Villena: fuentes y verificación

Consulta: 31/12/2026. Incorporación aditiva de cinco lugares, guía local, paseo interactivo y gastronomía compartida. No se modifican fichas previas, eventos, esquema, permisos ni afiliación.

## Información práctica

Los textos son una síntesis propia. Las recomendaciones para organizar el paseo son editoriales. Se enlazan las fuentes oficiales en fichas, guía, paradas y gastronomía.

- Villena Turismo · un día: https://turismovillena.com/portfolio/villena-en-1-dia/
- Castillo de la Atalaya: https://turismovillena.com/portfolio/castillo-de-atalaya/
- Santiago: https://turismovillena.com/portfolio/iglesia-arcedianal-de-santiago/
- Santa María: https://turismovillena.com/portfolio/iglesia-de-santa-maria/
- Teatro Chapí: https://turismovillena.com/portfolio/teatro-chapi/
- Plano turístico municipal: https://turismovillena.com/wp-content/uploads/2020/06/plano_turistico_JUNIO_2020_web.pdf
- Gastronomía: https://turismovillena.com/portfolio/gastronomia/

Se distinguen los exteriores de los espacios con entrada, culto o reserva. No se publican horarios ni tarifas numéricas para evitar presentar una disponibilidad permanente. No se incluye el Museo Festero: existen señales contradictorias entre el directorio y Turismo sobre su apertura. Tampoco se presupone la apertura de MUVI.

## Google Maps

Las cinco entidades, sus coordenadas, puntuación y recuento se comprobaron directamente en Google Maps. No se usan las puntuaciones de Tripadvisor: el castillo figura allí con 4,5 y el teatro con 4,9, que no son sus notas de Google. Santiago corresponde a la ficha principal de 484 reseñas; Plaza Mayor corresponde al lugar histórico, no a la ficha de la calle sin valoración. Las notas y recuentos pueden cambiar.

| Lugar | Nota | Reseñas | Google Maps |
|---|---:|---:|---|
| Teatro Chapí de Villena | 4.7 | 1101 | https://www.google.com/maps?cid=4600792538899839459 |
| Iglesia de Santiago de Villena | 4.7 | 484 | https://www.google.com/maps?cid=15430261931727023115 |
| Plaza Mayor de Villena | 4.5 | 391 | https://www.google.com/maps?cid=260539656563158675 |
| Iglesia de Santa María de Villena | 4.4 | 260 | https://www.google.com/maps?cid=12571264915817438023 |
| Castillo de la Atalaya de Villena | 4.6 | 3528 | https://www.google.com/maps?cid=12794850795477015856 |

## Paseo

Teatro Chapí → Santiago → Plaza Mayor → Santa María → Castillo de la Atalaya.

Verificado en Google Maps el 31/12/2026: 1,1 km y 17 minutos, por Calle Joaquín María López y Calle de la Corredera. Las cinco entidades y sus direcciones se resuelven correctamente. Es un resultado orientativo del proveedor; el enlace público vuelve a calcular tiempo y distancia. Se añaden aparte las visitas, comidas y descansos. Aunque Maps describe el conjunto como principalmente llano, se advierte de la subida final y no se garantiza accesibilidad universal.

## Fotografías

Copias de presentación descargadas desde los tamaños publicados por Wikimedia Commons, sin alterar el contenido. Los créditos, original y licencia quedan visibles en cada descripción. La fotografía de Santa María muestra la iglesia y El Rabal desde el castillo.

- **teatro-chapi**: Superchilum; CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Original: https://commons.wikimedia.org/wiki/File:Teatro_Chapi_Villena_03.JPG
- **santiago**: Enrique Íñiguez Rodríguez (Qoan); CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Original: https://commons.wikimedia.org/wiki/File:Villena._Iglesia_de_Santiago._Portada_central.jpg
- **plaza-mayor**: Enrique Íñiguez Rodríguez (Qoan); CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/). Original: https://commons.wikimedia.org/wiki/File:Villena._Plaza_Mayor_1.JPG
- **santa-maria**: Enrique Íñiguez Rodríguez (Qoan); CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Original: https://commons.wikimedia.org/wiki/File:Castillo_de_la_Atalaya._Rabal_y_Santa_Mar%C3%ADa.jpg
- **castillo-atalaya**: Enrique Íñiguez Rodríguez (Qoan); CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Original: https://commons.wikimedia.org/wiki/File:Sierra_de_la_Villa._Villena._Castillo_de_la_Atalaya_1.jpg

## Publicación

Ejecutar pruebas existentes, TypeScript, ESLint de los componentes nuevos y compilación. Comprobar vista móvil, interacción del mapa y enlaces recíprocos en una vista previa. Documentar los resultados en la PR.

Los cinco archivos de imagen deben estar disponibles en producción antes del alta de las fichas. El alta se hará con bloqueo breve de escritura y comprobación de duplicados en una única transacción. No se actualizan ni eliminan filas previas. Verificar las cinco fichas públicas, mapa general y coincidencia de campos con villena-lugares.json.
