# Irun: preparación de contenido (borrador)

Consulta: 30/12/2026. **Pendiente de validación final; no publicar todavía.**

## Estado y alcance

- Irun tiene siete eventos publicados y no tenía filas de lugares al comprobarlo, incluyendo la variante Irún.
- Preparadas cinco propuestas, fotografías con licencia, guía local, ruta interactiva y gastronomía compartida con la guía general.
- Las valoraciones de Ayuntamiento, El Juncal y Oiasso se comprobaron directamente en Google Maps.
- El equipo local quedó desconectado durante la búsqueda de Santa Elena. Faltan las dos valoraciones restantes, las entidades exactas y la comprobación final del acceso a Santa Elena.
- No se ha insertado ninguna ficha, modificado el esquema, cambiado permisos ni fusionado a producción.
- Los valores desconocidos siguen como null. No sustituirlos por valoraciones de Tripadvisor u otros directorios. La valoración indirecta de Santa Elena en un directorio no se considera validación directa.
- Las comprobaciones de compilación de esta rama se documentarán en la PR. No se han ejecutado pruebas locales ni comprobaciones interactivas de este cambio tras la desconexión del equipo.

## Fuentes de contenido

- museo: https://www.oiasso.com/es/museo/el-museo
- santa: https://www.oiasso.com/es/ciudad-romana/necropolis-santa-elena
- juncal: https://www.irun.org/es/turismo-ciudad/turismo-ven-irun/cultura/info-cultural
- ayto: https://www.irun.org/es/turismo-ciudad/ciudad-historia/irun-tiene-historia/casa-consistorial/centro-neuralgico-de-irun
- palacio: https://www.irun.org/es/entidades-servicios/25-edificios-significativos-palacio-de-arbelaiz?iden=4611
- food: https://www.bidasoaturismo.com/donde-comer-en-irun/
- patrimonio: https://www.irun.org/es/turismo-ciudad/turismo-ven-irun/cultura/patrimonio-historico

Los textos son originales. Las recomendaciones para organizar las visitas son editoriales. La ruta propone exteriores; museo, termas y Santa Elena requieren consultar modalidades y reserva. La Ruta del Pintxo Romano está vinculada a una programación concreta; no se presenta como disponible todo el año.

## Google Maps

| Lugar | Nota | Reseñas | Referencia |
|---|---:|---:|---|
| Ermita de Santa Elena · necrópolis de Oiasso | Pendiente | Pendiente | Consulta directa pendiente |
| Ayuntamiento de Irun · Plaza San Juan Harria | 4.3 | 313 | https://www.google.com/maps?cid=17756562582301642780 |
| Palacio de Arbelaiz de Irun | Pendiente | Pendiente | Consulta directa pendiente |
| Iglesia de Santa María del Juncal de Irun | 4.5 | 459 | https://www.google.com/maps?cid=1243979331124688663 |
| Museo Romano Oiasso de Irun | 4.3 | 995 | https://www.google.com/maps?cid=13882295565554808788 |

Las puntuaciones y recuentos pueden cambiar. La del Ayuntamiento corresponde a la institución municipal, no al conjunto de la plaza. No se ha inventado una duración ni distancia para el paseo.

## Coordenadas y recorrido

Santa Elena → Ayuntamiento / San Juan Harria → Palacio de Arbelaiz → El Juncal → Museo Romano Oiasso.

Ayuntamiento, El Juncal y Oiasso: coordenadas verificadas en la URL de sus fichas de Google. Arbelaiz: coordenada del objeto documentada en Wikimedia Commons. Santa Elena: coordenada provisional de la fotografía; confirmar el acceso antes de publicar. Verificar las cinco entidades del enlace peatonal en Google Maps, sus direcciones y el recorrido completo.

## Fotografías

Copias de presentación de los archivos consultados, sin alterar el contenido. Créditos, licencia y original incorporados a cada descripción.

- **santa-elena**: Mentxuwiki; CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Original: https://commons.wikimedia.org/wiki/File:Ermita_de_Santa_Elena.jpg
- **ayuntamiento**: Uranzu; CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Original: https://commons.wikimedia.org/wiki/File:Fachada_del_Ayto.de_Irun.jpg
- **arbelaiz**: Uranzu; CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Original: https://commons.wikimedia.org/wiki/File:Arbelaitz_jauregia.jpg
- **juncal**: JiriMatejicek; CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Original: https://commons.wikimedia.org/wiki/File:Irun_Nuestra_Senora_del_Juncal.jpg
- **oiasso**: Museo Romano Oiasso; CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/). Original: https://commons.wikimedia.org/wiki/File:Museo_Romano_Oiasso.jpg

La imagen de Santa Elena muestra el espacio museístico interior. La del Museo Oiasso muestra la fachada junto a El Juncal. No se presupone que una visita exterior incluya acceso a esos espacios.

## Comprobaciones pendientes antes de publicar

1. Confirmar directamente Google Maps para Santa Elena y Arbelaiz; completar nota, recuento, CID, enlace y fecha en el JSON.
2. Revisar acceso y coordenadas de las cinco paradas y el enlace a pie.
3. Ejecutar las pruebas existentes, TypeScript y ESLint de los componentes nuevos.
4. Revisar vista previa en móvil y escritorio; mostrar, seleccionar, ocultar y volver a abrir el mapa, comprobar imágenes, enlaces recíprocos de gastronomía y consola.
5. Con el código comprobado, publicar y esperar Vercel Ready. Confirmar los cinco recursos de imagen antes de insertar fichas.
6. Repetir guardia de duplicados e insertar únicamente las cinco filas completas en una transacción. No modificar filas anteriores, esquema ni permisos.
7. Verificar las cinco fichas públicas, mapa general y coincidencia de todos los campos preparados.
