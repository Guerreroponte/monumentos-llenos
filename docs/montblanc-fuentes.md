# Montblanc: fuentes y verificación

Consulta: 02/01/2027. Incorporación aditiva; no se modifican fichas existentes, esquema ni permisos.

## Estado inicial

Cero lugares en Supabase para Montblanc y sus variantes Montblanch; dos eventos validados: la Setmana Medieval y Terrània. Montblanc no figuraba en los registros de guía local, ruta a pie ni gastronomía. Se mantiene el formato de Irun y la limpieza del mapa Leaflet al desmontar.

## Lugares y fuentes

- **Portal de Sant Jordi de Montblanc**: https://www.montblancmedieval.cat/que-hacer/monumentos/militares/portal-de-sant-jordi
- **Iglesia de Sant Miquel de Montblanc**: https://www.montblancmedieval.cat/que-hacer/monumentos/religiosos/iglesia-de-sant-miquel
- **Plaça Major de Montblanc**: https://concadebarberaturisme.cat/pobles/montblanc/
- **Iglesia de Santa Maria la Major de Montblanc**: https://www.montblancmedieval.cat/que-hacer/monumentos/religiosos/iglesia-de-santa-maria?set_language=es
- **Pont Vell de Montblanc**: https://www.montblancmedieval.cat/que-hacer/monumentos/civiles/pont-vell

Los textos son una síntesis propia. La historia de Sant Jordi se identifica como tradición, no como hecho histórico. La ruta propone los exteriores: acceso a torres, paso de ronda, iglesias y campanario sujeto a horarios, entradas y modalidades oficiales. Santa Maria anuncia cierres especiales; no se fijan sus horarios en la guía permanente.

## Google Maps

Comprobadas directamente en las fichas de Google Maps el 02/01/2027. No se utilizan las puntuaciones de otros directorios. La valoración de la Plaça Major corresponde a la plaza, no al Ayuntamiento ni a otro comercio.

| Lugar | Nota | Reseñas | Google Maps |
|---|---:|---:|---|
| Portal de Sant Jordi de Montblanc | 4.7 | 117 | https://www.google.com/maps?cid=10605538492332139856 |
| Iglesia de Sant Miquel de Montblanc | 4.4 | 168 | https://www.google.com/maps?cid=11146363750786552720 |
| Plaça Major de Montblanc | 4.4 | 41 | https://www.google.com/maps?cid=3459474019362643434 |
| Iglesia de Santa Maria la Major de Montblanc | 4.4 | 840 | https://www.google.com/maps?cid=2942114914398270493 |
| Pont Vell de Montblanc | 4.5 | 89 | https://www.google.com/maps?cid=13066194231570466996 |

Se han comprobado las cinco direcciones y coordenadas en Google. Las valoraciones y los recuentos pueden cambiar; las fichas guardan la fuente, el enlace y la fecha de consulta.

## Ruta a pie

Portal de Sant Jordi → Sant Miquel → Plaça Major → Santa Maria la Major → Pont Vell.

Recorrido verificado en Google Maps el 02/01/2027: 750 m y 10 minutos a pie, por Carrer Poblet i Teixidó, con las cinco entidades resueltas correctamente. Distancia y duración orientativas del proveedor, sin visitas, entradas, descansos ni comida. El enlace público vuelve a calcular el recorrido; el mapa propio marca las paradas y no inventa un trazado.

La escalinata de Santa Maria requiere reservar tiempo. El paseo no incorpora las montañas de Prades, Poblet ni una excursión fluvial.

## Gastronomía

- Pastelerías y panaderías, merlets, montblanquins y coques: https://www.montblancmedieval.cat/que-hacer/gastronomia/pastelerias-y-panaderias
- Productos tradicionales y agrotiendas: https://www.montblancmedieval.cat/turismo/faqs?set_language=es
- Calçotades con reserva previa: https://www.montblancmedieval.cat/que-hacer/gastronomia/calcotades?set_language=es
- Repostería local en Turismo de Cataluña: https://www.catalunya.com/es/continguts/compres/pastisseria-vinas-17-21004-12191

El componente se comparte entre la ciudad y la guía gastronómica general y tiene enlaces recíprocos. Las sugerencias de organización son editoriales. No se atribuyen precios, menús ni valoraciones a restaurantes sin verificar.

## Fotografías

Copias de presentación a 1.280 px obtenidas de Wikimedia Commons sin alterar el contenido. Créditos, licencia y original visibles en cada descripción.

- **portal-sant-jordi**: Till F. Teenck; CC BY-SA 2.5 (https://creativecommons.org/licenses/by-sa/2.5/). Original: https://commons.wikimedia.org/wiki/File:Portal_de_Sant_Jordi_1.jpg
- **sant-miquel**: Jbarberà; CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Original: https://commons.wikimedia.org/wiki/File:Sant_Miquel_de_Montblanc.JPG
- **placa-major**: Maria planas aulet; CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Original: https://commons.wikimedia.org/wiki/File:Montblanc_-_Pla%C3%A7a_major.jpg
- **santa-maria**: Santi Gomà; CC BY-SA 3.0 ES (https://creativecommons.org/licenses/by-sa/3.0/es/). Original: https://commons.wikimedia.org/wiki/File:SantaMariaMontblancPerspectiva.jpg
- **pont-vell**: Santi Gomà; CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/). Original: https://commons.wikimedia.org/wiki/File:Pont_vell_montblanc_1.jpg

Las cinco imágenes se han inspeccionado visualmente. Sant Miquel muestra el interior y la cubierta de madera; la parada de la ruta propone el exterior. La fotografía de Santa Maria muestra su portada, la de la Plaça Major una parte de su conjunto de fachadas y la del Pont Vell el puente y la villa al fondo. No se usan coordenadas de las fotografías para situar las paradas.

## Publicación

Las cinco imágenes deben estar desplegadas y accesibles antes del alta de las fichas. El alta se hará con bloqueo breve de escritura, control de duplicados y transacción; solo se insertan estos cinco slugs. La preparación completa de las filas queda en montblanc-lugares.json.

Comprobar pruebas existentes, TypeScript, ESLint de los componentes nuevos, compilación, vista móvil, interacción y desmontaje del mapa, enlaces recíprocos y despliegue. Verificar las cinco fichas públicas, las imágenes y su incorporación al mapa y al listado general de lugares.

Verificación local completada: 129 pruebas existentes correctas; ESLint de los cinco componentes y datos nuevos correcto; compilación de producción y TypeScript correctos. La primera comprobación de TypeScript requería los tipos de imágenes que Next genera al compilar un checkout nuevo; la compilación los ha generado sin modificar archivos del proyecto.

Vista comprobada a 390 px y 1.470 px, sin desbordamiento horizontal. El mapa carga cinco marcadores y las teselas, selecciona el Pont Vell, recupera la vista completa y vuelve a abrir tras ocultarlo y navegar a la guía gastronómica. El destino Montblanc se abre desde el enlace con ancla en la guía general; conserva un único identificador y el enlace de regreso. Sin errores de consola en la comprobación.
