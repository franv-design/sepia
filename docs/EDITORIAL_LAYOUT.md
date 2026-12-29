# Sepia · Composición editorial

La guía reúne VR.1–VR.5. Las reglas de generación y exportación de patrones se mantienen en [Sepia Visual System](SEPIA_VISUAL_SYSTEM.md). Las medidas observadas en VR.5 corresponden a esa revisión.

Estas decisiones de presentación pertenecen al sitio público. Las variables locales de `app/editorial.css` no amplían la API de tokens.

## Identidad y medida

El wordmark en Atkinson Hyperlegible Next usa el rol primario sobre la superficie de lectura. Sea conecta cabecera, ruta activa y firma. El subrayado identifica la ruta incluso sin color. Los tres SVG originales mantienen su geometría y siguen disponibles en Home. No se repiten en la navegación para evitar competir con el contenido.

`.edition` centra hasta 80 rem útiles en Home, Investigación y Sistema. La cabecera y el pie de Demo comparten esta medida. El espacio de trabajo del chat conserva su propia distribución. La retícula de referencia pasa de 4 a 8 y 12 columnas, con calles de 1, 1,25 y 1,5 rem. El ancho de una figura puede superar el de la lectura. Conservar `max-w-prose` para prosa continua y `lcl-reading` para las reglas de Structured Clarity.

## Composiciones reutilizables

Aplicar con Grid y las utilidades existentes según el contenido. Empezar por una columna y mantener el orden de lectura cuando se apilen los elementos.

| Composición | Aplicación |
| --- | --- |
| Texto y recurso | Repartir 7 y 5 columnas en escritorio. Ajustar el recurso a su ancho intrínseco. |
| Declaración | Usar `edition-heading` o `edition-section` con líneas equilibradas y limitar el párrafo introductorio. |
| Figura amplia | Ocupar la medida completa y devolver el pie a una columna de lectura. |
| Comparativa | Dos columnas iguales y alineadas arriba cuando cada muestra conserve su tamaño funcional. |
| Lectura y anotación | Reservar ocho columnas para el texto y cuatro para la nota. Situar la nota después del texto en el DOM. |
| Módulo interactivo | Agrupar instrucciones y ejemplo real. Mantener el ámbito adaptativo, el foco y las dimensiones propias de cada control. |

## Navegación y preferencias

La navegación queda visible bajo la marca y el acceso a Preferencias en anchos inferiores a 46 rem. Entre 46 y 52 rem la cabecera y el pie aprovechan una fila cuando caben sus elementos y permiten el salto de línea. En escritorio, los extremos ocupan un cuarto cada uno para centrar los enlaces independientemente del idioma. La marca del pie es una firma y el nombre del autor conserva el enlace a su portfolio.

Contraste sigue primero para conservar el foco de apertura. Los grupos de opciones aprovechan dos columnas cuando caben. La sesión, los portales, la reducción de movimiento del dispositivo y el selector de idioma siguen bajo los mecanismos existentes.


## Home · VR.3

El titular y los SVG comparten el primer plano en dos áreas contiguas. La imagen llega al borde y el selector se sitúa debajo. El fondo de lectura permanece despejado al cambiar de patrón. En colores forzados, la geometría del SVG funciona como máscara de CanvasText. El cierre usa Uniform a menor intensidad y se omite su decoración en colores forzados.

**H03 · Adáptala a tus necesidades.** La comparación de dos formularios claros da paso a un taller ficticio. Una barra de ajustes precede al cartel tipográfico y a la agenda, unidos sobre una superficie Sand. La hora del cartel sigue la sesión elegida. En móvil el cartel precede a la agenda. El cambio de esquema actualiza fondo y tinta a la vez. Structured Clarity muestra los títulos de grupo y el texto de la acción de restablecer, y ajusta la lectura y la separación. [Comportamiento local](PUBLIC_EXPERIENCE.md#home--21-de-diciembre).

Los principios reúnen estados, legibilidad de valores deshabilitados y la bifurcación de una primitiva en dos roles. Trasladar este último ejemplo desde Investigación permite conservar el contenido y destacar dos evidencias en el avance de esa página, la comparación de diseños de contraste y el registro de NVDA.

La sección Sea utiliza el par primario y su primer plano. El fragmento de chat comparte datos, traducciones y estilos con Demo. El historial y las acciones ilustrativas son inertes. En anchos estrechos se omite la columna de historial. La presentación del fragmento sigue siendo ajustable y el enlace abre la experiencia completa.


## Investigación · VR.4

La portada utiliza el título, la pregunta introductoria y la autoría de Fran Valero. Los seis capítulos conservan los trece estudios y sus identificadores. En un contenedor de al menos 54 rem, el índice permanece lateral y la prosa tiene un máximo de 65 caracteres aproximados o 42,5 rem. En anchos menores, un botón expande la misma lista de enlaces en el flujo. El cambio de sección durante la lectura no debe desplazar el índice mientras el teclado recorre sus enlaces.

Las figuras se pueden extender más allá de la columna de lectura. El margen acoge el tipo de registro y, en el hallazgo de geometría, el estado y los límites. Las tablas pasan a filas con etiquetas visibles en espacios estrechos. Los estilos son locales a Investigación.

| Recurso editorial | Referencia y límite |
| --- | --- |
| Muestras comparadas | Estados de selección y exploraciones de High Contrast. Las reconstrucciones se identifican como esquemas y los diseños históricos conservan su contexto. |
| Anatomía | La separación y el grosor del foco de Button proceden de semantic.css y component-states.css. El dibujo está ampliado y sus cotas están en texto. |
| Medición | Las barras de HC.2 usan el intervalo de 0 a 13 y muestran los valores escritos de las adyacencias sobre Neutral/50. HIGH_CONTRAST_CONSOLIDATION_REPORT recoge los demás fondos. |
| Arquitectura | La bifurcación de Sand/500 muestra dos asignaciones de Standard Light. El ejemplo interactivo permite variar el campo sin arrastrar el menú. |
| Hallazgo | B004C-05 relaciona la anchura de página con el ajuste del grupo de botones. FINDINGS y BUTTON_RESILIENCE_REPORT distinguen esta medición del desbordamiento local de una etiqueta. |
| Validación | Las matrices y el registro de voz separan método, resultado observado y cobertura pendiente. La síntesis final conserva la incertidumbre sobre esfuerzo y comprensión. |

Los textos pequeños en Sea usan la tinta de lectura ya disponible para enlaces, que en oscuro ofrece más contraste que el relleno primario. Las decisiones editoriales no cambian los roles del sistema. El cierre reutiliza el enlace de Home a la exploración de componentes.


## Revisión global · VR.5

A 768 px, la cabecera y el pie usaban 299 px entre ambos. La disposición intermedia los reduce a 142 px en las capturas revisadas y deja más espacio a la conversación sin intervenir en sus controles. Con etiquetas largas la navegación puede volver a ocupar varias líneas.

Con menos de 12 rem disponibles en la cabecera, el icono se sitúa encima de Preferencias. El diálogo combina un máximo de 32 rem con un límite del 94 % del viewport y reduce el relleno en pantallas estrechas. En la prueba a 320 px con raíz al 200 %, el ancho interior del diálogo pasó de 256 a 301 px. El control de contraste conserva el foco inicial y puede desplazar la introducción por encima del área visible. Se puede recuperar desplazando el contenido hacia arriba.

En Investigación los números de capítulo se mantienen en una línea. La descripción puede ocupar varias. La revisión mantuvo el contraste entre la portada gráfica de Home y la entrada tipográfica de Investigación, sin añadir nuevos patrones ni contenedores al contenido de Sistema o Demo.
