# Carteles completos en la programación de Salto Escénico

Cambio autorizado por el usuario el 22/12/2026 tras revisar el correo del teatro. Alcance: las miniaturas de los eventos en la sección Próximos eventos de la ficha teatro-salto-escenico.

La imagen usa object-contain y conserva el contenedor existente de altura h-52. Se retira el aumento de escala al pasar el ratón solo para este colaborador, para mantener los bordes del cartel visibles. El resto de colaboradores conserva exactamente las clases anteriores, incluido object-cover y su transición. No se modifican las imágenes originales, consultas, orden, fechas, precios, enlaces, base de datos ni fichas interiores de eventos. Tampoco se responde al correo ni se asume el mantenimiento completo de la cartelera desde enero.

## Validación antes de publicar

- 100 pruebas existentes correctas.
- Compilación de producción con webpack y comprobación TypeScript correctas.
- ESLint del archivo modificado: cero errores y tres avisos anteriores por elementos img.
- Comparación en navegador de producción con la versión compilada local a 360/390 y 1470 píxeles: nueve carteles cargados y completos, sin escala en la imagen, sin desbordamientos; texto, enlaces, fuentes de las imágenes y dimensiones de las tarjetas conservados.
- Capturas inspeccionadas de móvil y ordenador.
- Controles: Teatro OFF, sin próximas tarjetas, y Teatro Zorrilla, con seis carteles. Texto, enlaces, imágenes y geometría coinciden con la versión publicada; Zorrilla conserva object-cover.
- Apertura de una ficha de evento y regreso al colaborador comprobados; se mantienen los nueve pases.

Se trabaja en una copia aislada de origin/main para no incluir las notas editoriales de las tandas SEO ni otros trabajos locales.
