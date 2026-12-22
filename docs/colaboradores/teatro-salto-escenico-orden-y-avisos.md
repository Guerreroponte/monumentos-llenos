# Orden de pases y retirada del aviso de gestión · 22/12/2026

El usuario autoriza completar estos dos ajustes solicitados por Teatro Salto Escénico. Los carteles completos ya se publicaron por separado.

## Contenido

Se elimina exclusivamente la frase «Comprueba el precio final y los posibles gastos de gestión antes de confirmar la compra.» de las nueve descripciones de Navidad. No se afirma que la venta esté exenta de gastos: simplemente se retira esa frase de las fichas, como solicita el teatro. Se conservan las fuentes, títulos, fechas, horas, precios, imágenes, enlaces de venta y la promoción 4×3.

La transacción exige coincidencia completa con las nueve filas previas e impide cambios concurrentes. Después de actualizar compara todos los campos salvo descripción y fecha_actualizacion, y exige una huella idéntica de todos los eventos ajenos a estos nueve pases. La lectura posterior solo encuentra cambios en descripcion y en la fecha del trigger. Copias completas y verificaciones figuran en teatro-salto-escenico-ajustes-navidad-2026.json.

## Orden

La consulta de Próximos eventos conserva el orden principal por fecha e incorpora un segundo orden por hora, ascendente y con horas desconocidas al final, solo cuando el colaborador es teatro-salto-escenico. Se mantienen el límite de 24 y todos los filtros. Los demás colaboradores conservan su consulta anterior.

El 29/12 queda: La habitación mágica, 12:30; El elfo que salvó la Navidad, 17:00; La noche del gato negro, 20:00. El orden ahora es explícito en la consulta y no depende del orden de almacenamiento de las filas.

## Verificación antes del despliegue

- 100 pruebas existentes correctas; compilación de producción con webpack y TypeScript correctas.
- ESLint del archivo modificado: cero errores, tres avisos anteriores por img.
- Nueve fichas públicas HTTP 200, texto nuevo presente, canonical, imágenes y enlaces conservados. Metadatos y JSON-LD correctos; nombre y fechas iguales.
- Programación local compilada revisada a 360/390 y 1470 píxeles: nueve pases y carteles completos, sin desbordamientos, texto y enlaces conservados; 29/12 ordenado 12:30, 17:00 y 20:00.
- Ficha de La habitación mágica del 29/12 revisada: frase retirada, 4×3 y precio conservados, imagen completa.
- Teatro Zorrilla como control: seis pases con texto, enlaces, orden e imágenes iguales a producción.

Este cambio no configura importación ni seguimiento automático de cartelera, y no envía correos.
