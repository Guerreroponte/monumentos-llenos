# Peñafiel: fuentes y verificación

Consulta: 02/01/2027. Incorporación aditiva; no se modifican fichas anteriores, esquema ni permisos.

## Estado inicial

606 lugares existentes; cero para Peñafiel y sus variantes de slug. Dos eventos publicados y ausencia de guía local, ruta propia y gastronomía. Se conserva el formato de Montblanc y la limpieza del mapa Leaflet al desmontar.

## Contenido y fuentes

- **Castillo de Peñafiel**: https://www.penafiel.es/castillo-de-penafiel
- **Plaza del Coso de Peñafiel**: https://www.penafiel.es/plaza-del-coso
- **Convento de San Pablo de Peñafiel**: https://www.penafiel.es/el-convento-de-san-pablo
- **Iglesia de Santa María y Museo de Arte Sacro de Peñafiel**: https://www.penafiel.es/museo-comarcal-de-arte-sacro
- **Torre del Reloj de Peñafiel**: https://www.penafiel.es/torre-del-reloj
- **Casa Museo de la Ribera**, incluida en guía y paseo con enlace oficial, sin crear ficha independiente al no confirmar fotografía reutilizable: https://www.penafiel.es/casa-museo-de-la-ribera
- Santa María e historia del edificio: https://www.turismoribera.com/patrimonio/iglesia-de-santa-maria-penafiel
- Museo de Arte Sacro: https://rutadelvinoriberadelduero.es/directories/museo-comarcal-de-arte-sacro/
- Gastronomía, lechazo y cultura del vino: https://www.acevin.es/penafiel

Los textos son síntesis propias. No se fijan horarios o precios numéricos en la guía permanente. El Ayuntamiento anuncia cierre de la Casa de la Ribera desde mediados de diciembre hasta febrero; se indica confirmar la reapertura. La Torre del Reloj se visita solo por fuera. El paseo por la plaza no se confunde con una visita guiada de pago.

## Google Maps

Verificación directa en Google Maps el 02/01/2027; no se utilizan las puntuaciones de otros directorios. La valoración de Santa María corresponde a la entidad Iglesia-Museo Santa María de Mediavilla, no a otra ficha del museo ni a una iglesia portuguesa.

| Lugar | Nota | Reseñas | Google Maps |
|---|---:|---:|---|
| Castillo de Peñafiel | 4.4 | 9405 | https://www.google.com/maps?cid=12549209731930412443 |
| Plaza del Coso de Peñafiel | 4.6 | 190 | https://www.google.com/maps?cid=8416336999038854250 |
| Convento de San Pablo de Peñafiel | 4.4 | 218 | https://www.google.com/maps?cid=11105923975135733090 |
| Iglesia de Santa María y Museo de Arte Sacro de Peñafiel | 4.1 | 9 | https://www.google.com/maps?cid=5708134391796508366 |
| Torre del Reloj de Peñafiel | 4.2 | 54 | https://www.google.com/maps?cid=13965744577475630992 |

Casa Museo de la Ribera: 4.7 / 378 reseñas; coordenadas 41.5985108, -4.1169856; entidad 0x8583dc92027a50c0. Se conserva como parada informativa del paseo.

## Ruta a pie

Plaza del Coso → San Pablo → Santa María → Casa Museo de la Ribera → Torre del Reloj.

Recorrido resuelto con las cinco entidades correctas en Google Maps: 1,1 km y 17 minutos a pie, sin visitas, entradas, fotografías ni descansos. Son cifras orientativas del proveedor; el enlace público vuelve a calcularlas. El mapa propio marca las cinco paradas y no inventa un trazado.

El castillo y el Museo Provincial del Vino están en el cerro, fuera de esos 1,1 km. Se proponen como ampliación opcional, con tiempo para la pendiente, el acceso y las entradas. No se presenta el paseo como ruta plana o accesible sin comprobación.

## Gastronomía

Un único componente compartido entre la ciudad y la guía gastronómica general, con enlaces recíprocos. Lechazo y cultura del vino respaldados por ACEVIN y el Ayuntamiento. Las pausas, reservas y organización son consejos editoriales. No se inventan restaurantes, menús, tarifas ni valoraciones.

## Fotografías

Copias de presentación a 1.280 px obtenidas de Wikimedia Commons, sin alterar el contenido. Las cinco se han inspeccionado visualmente: castillo desde la villa, plaza con castillo al fondo, exterior de San Pablo, torre de Santa María y Torre del Reloj. Créditos y licencias visibles en cada descripción.

- **castillo**: Hector Blanco de Frutos; CC BY 2.5 (https://creativecommons.org/licenses/by/2.5). Original: https://commons.wikimedia.org/wiki/File:Castillo_de_Pe%C3%B1afiel_(Valladolid).JPG
- **san-pablo**: Barcex; CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0). Original: https://commons.wikimedia.org/wiki/File:Pe%C3%B1afiel_-_Iglesia_Convento_de_San_Pablo_-_20110210a.jpg
- **torre-reloj**: Zarateman; CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en). Original: https://commons.wikimedia.org/wiki/File:Pe%C3%B1afiel_-_Torre_del_Reloj_(ex_iglesia_de_San_Esteban)_2.jpg
- **plaza-coso**: Nicolás Pérez; CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0). Original: https://commons.wikimedia.org/wiki/File:Pe%C3%B1afiel_plaza_del_Coso_y_castillo_ni.jpg
- **santa-maria**: Zarateman; CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en). Original: https://commons.wikimedia.org/wiki/File:Pe%C3%B1afiel_-_Iglesia_Santa_Maria_07.JPG

## Publicación y control

Desplegar primero las imágenes y el código, comprobar su disponibilidad pública y después dar de alta los cinco lugares en una transacción con control de duplicados. Solo se insertan los slugs de penafiel-lugares.json. Comparar el contenido completo de las 606 filas anteriores antes y después, bajo bloqueo breve durante el alta.

Validar pruebas existentes, ESLint de los nuevos componentes, compilación y TypeScript. Revisar móvil y escritorio, carga y desmontaje del mapa, selección y reapertura, navegación a la gastronomía general y las cinco fichas públicas con imágenes, valoración y coordenadas.

Verificación local completada: 129 pruebas existentes correctas; ESLint de los cinco componentes y datos nuevos correcto; compilación de producción y TypeScript correctos. Vista a 390 px y 1.470 px sin desbordamiento horizontal. El mapa muestra cinco marcadores y teselas, selecciona la Torre del Reloj, restablece la vista completa y vuelve a abrir tras ocultarlo y navegar a la guía gastronómica. El ancla abre Peñafiel en la guía general con un único identificador y el enlace de regreso funciona. Sin errores de consola en la comprobación.
