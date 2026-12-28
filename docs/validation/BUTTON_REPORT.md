# Button · Validación técnica 004C

**Standard Light · 6 de diciembre de 2026.** Adaptive Candidate frente a Baseline Maia en `/lab/button`. Chrome 158.0.8127.108 headless sobre Windows, viewport principal 1280 × 900 CSS px, DPR 1, raíz de 16 px, esquema claro. Playwright 1.65.2 con axe-core 4.14.1. La referencia histórica de Figma permanece disponible en el laboratorio.

**Resultado de la suite: 5 Pass, 1 Fail.** La prueba de reflow conserva las ocho aserciones fallidas de la combinación 320 CSS px + texto al 200% + espaciado personalizado. Esta validación cubre las condiciones descritas aquí. [Especificación](../specifications/BUTTON.md) · [Decisiones](../DECISIONS.md) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Decisiones implementadas

| Comprobación | Estado | Evidencia |
|---|---|---|
| Primary Proposal D; Secondary; Destructive | Pass | Fondos Default → Hover y Active: Sea/600 → Sea/500, Sand/100 → Sand/200 y Terracota/200 → Terracota/300. Tintas Sea/50, Sand/900 y Terracota/900 respectivamente. |
| Outline y Link | Pass | Outline tiene Sand/100 en Hover y Active e inset Sand/300. Link usa Sea/600 → Sea/500 para tinta, sobre fondo transparente. |
| Active | Pass | Comparte el fondo de Hover. En las variantes con cuerpo conserva la caja, añade inset y mueve el contenido 1 CSS px. Link con etiqueta usa subrayado de 2 px y mantiene la excepción de desplazamiento e inset descrita en 004B. Link icon-only carece de subrayado aplicable. Véase B004C-06. |
| Disabled y Focus-visible | Pass | Disabled nativo y transparente, con opacidad 1 y borde discontinuo en las variantes con cuerpo. Link carece de borde y subrayado. Focus-visible sigue siendo independiente de Hover y Active. |
| Foundations Maia y fuente | Pass | Los ocho tamaños conservan altura, tipografía dimensional, padding horizontal, gap y SVG de Maia. El candidato carga Atkinson Hyperlegible Next. |

Ghost y los valores concretos del indicador de foco (Sea/500, 2 px de trazo y 2 px de separación) mantienen su estado experimental. Las alternativas activables en el laboratorio conservan ese mismo carácter.

## Contraste

252 lecturas de estilos computados: seis variantes, tres superficies (blanca, Neutral/50 y Sand/50), siete estados, dos muestras, composición con dos iconos. La matriz representa estados estáticos. Los casos reales de puntero, teclado y tacto se indican aparte. Para cada par, se compone sobre la superficie la pintura de Button o de su pseudo-elemento, incluida opacidad de grupo, usando canvas sRGB de 8 bits. Se calcula luminancia relativa sobre el color efectivo. Se lee el trazo SVG heredado y se mide el indicador frente a la superficie libre. El método aproxima el color plano y excluye antialiasing, clipping, solapamiento y zonas en contacto con vecinos. En Maia, la celda Active de la matriz representa la pulsación sin Hover y conserva el fondo Default.

| Variante | Candidato Default / Hover / Active | Tinta e icono Disabled | Maia Default / Hover / Active | Maia Disabled |
|---|---:|---:|---:|---:|
| Primary | 7,82 / 5,73 / 5,73 | 5,39 | 17,18 / 9,19 / 17,18 | 3,32 |
| Secondary | 15,35 / 11,21 / 11,21 | 6,06 | 16,44 / 14,50 / 16,44 | 3,26 |
| Destructive | 9,43 / 6,03 / 6,03 | 4,70 | 3,63 / 3,03 / 3,63 | 2,25 |
| Outline | 17,74 / 15,35 / 15,35 | 6,06 | 17,19 / 16,82 / 17,19 | 3,57 |
| Ghost | 17,74 / 17,65 / 17,65 | 6,76 | 17,86 / 18,16 / 17,86 | 3,64 |
| Link | 7,36 / 5,39 / 5,39 | 6,76 | 16,17 / 16,17 / 16,17 | 3,31 |

La tabla presenta el mínimo de cada estado entre las tres superficies. En esta composición los iconos usan la misma tinta y arrojan el mismo contraste que el texto.

- **Pass · 1.4.3 y 1.4.11.** El candidato supera 4,5:1 para texto habilitado y 3:1 para los iconos. Los cheurones con etiqueta son decorativos. En icon-only, su trazo puede contener la información visual necesaria. Maia Destructive tiene un fallo de texto y pasa por poco el umbral de 3:1 en el trazo medido.
- **Pass · Identificación sobre las superficies probadas.** El relleno de Primary ofrece al menos 7,36:1 en reposo frente al exterior y 5,39:1 en Hover y Active. Outline ofrece al menos 3,39:1 en su borde exterior en los tres estados. Hacia el interior baja a 2,93:1 con fondo Sand/100. El borde exterior permanece identificable. En Secondary y Destructive, los rellenos Default llegan a mínimos de 1,16:1 y 1,91:1. En estas muestras la identificación se apoya en etiquetas e iconos. Ghost y Link usan tinta y, en Link con etiqueta, subrayado. La necesidad de distinguir el borde para reconocer el control depende de la composición. B004C-07 recoge esa revisión.
- **Pass · Foco independiente sobre superficie libre, 1.4.11 y 2.4.7.** El mínimo del candidato es 5,39:1 en las seis variantes, incluso combinado con Hover o Active. El anillo exterior de Maia queda en 1,49:1, o 1,42:1 en Destructive. B004C-02 recoge su evaluación con el borde y B004C-03 el recorte del candidato.
- **Not applicable · Contraste normativo en Disabled.** Los controles inactivos están exentos en 1.4.3 y 1.4.11. Como objetivo de legibilidad, todas las tintas del candidato superan 4,5:1 en la matriz. El reconocimiento de indisponibilidad queda pendiente con usuarios.
- **Pending user validation · Diferenciación de estados.** Inset frente a relleno Active, de Primary a Ghost según el orden de la tabla: 1,89; 1,89; 1,74; 1,93; 1,96. Son descriptores de la pintura. Hover y Active comparten fondo por diseño. La prueba de percepción debe evaluar el conjunto de sombra, desplazamiento y subrayado donde corresponda. [Contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

## Geometría, texto y operación

| Caso | Estado | Evidencia y alcance |
|---|---|---|
| Seis variantes × ocho tamaños × dos muestras | Pass | 96 configuraciones. Las alturas 24, 32, 36 y 40 CSS px coinciden. El texto usa 12/16 px en xs y 14/20 px en los demás tamaños, peso 500 y letter-spacing normal. Con dos iconos, gap 4/4/6/6 px y padding horizontal 8/8/10/12 px por lado. Iconos de 12 px en xs e icon-xs, 16 px en los demás. Ambos iconos y etiqueta conservan sus centros relativos en reposo. |
| Caja, vecino y área operativa durante pulsación real | Pass | Primary de tamaño default, dos iconos. Adaptive conserva el rect y la cuadrícula muestreada, con +1 px en texto e iconos. Maia cambia +1 px en Y en el rect completo. La posición del hermano Disabled permanece estable en ambos. Las esquinas redondeadas quedan fuera del hit testing de ambos. |
| Objetivo de 24 × 24 CSS px efectivos | Pending manual validation | Se muestreó una cuadrícula interior y las esquinas de un cuadrado centrado de 23,8 CSS px. El cuadrado pierde esquinas en xs, icon-xs e icon-sm en ambas muestras. Evaluar la excepción de separación en cada composición densa. El objetivo AAA de 44 × 44 queda fuera de esta prueba. [W3C · 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |
| Activación y foco por teclado y puntero | Pass | Tab entra en Primary y omite Disabled en ambas muestras. Enter, Espacio y clic cuentan una activación cada uno. Clic y `focus()` sobre Disabled no lo activan ni enfocan. Hover + Focus-visible y Active + Focus-visible coexisten al mover el puntero después de Tab y mantener Espacio. La pista de foco admite Tab y Shift+Tab. |
| Nombres y semántica HTML | Pass | Roles de botón y nombres accesibles en controles de los ocho tamaños, incluidos icon-only. SVG decorativos ocultos a AT. Link Button es `<button>` y activa con Espacio y Enter. El enlace real del laboratorio y el enlace Formulario con Button `asChild` de Maia navegan con Enter y no con Espacio. |
| Disabled con `asChild` sobre enlace | Not applicable | El candidato carece de esa composición en el laboratorio. El ejemplo `asChild` ensayado es un enlace habilitado. |
| Tacto emulado | Pass | Primary candidato, CDP móvil 390 × 844. Se activa al soltar una vez, se limpia la señal de presión al soltar y al cancelar, se conserva la caja y se desplaza el contenido 1 px durante el contacto. La comparación táctil física con Maia queda pendiente. |
| Zoom de texto, espaciado y etiquetas largas | Pending manual validation | 128 lecturas de Primary sobre dos anchos. En xs ambos pasan de línea de 16 px a 32 px con texto al 200% y a 36 px al sumar espaciado, sobre caja de 24 px. Solo espaciado da 18 px. A 320 px la etiqueta larga crea scroll horizontal interno en ambas muestras, incluso con tamaño de texto inicial. B004C-04. |
| Reflow combinado | Fail | Ocho combinaciones de tamaño y composición dan `scrollWidth = 339` a 320 CSS px con ambos ajustes. Con cada ajuste por separado, la página conserva un ancho de 320 CSS px y las etiquetas largas siguen pudiendo requerir scroll local. B004C-05. |
| Forced colors y reduced motion emulados | Pass | Primary enfocado conserva outline sólido durante Espacio en colores forzados. La combinación con movimiento reducido suprime desplazamiento y transición. En esa combinación el navegador suprime el inset. La prueba de Windows real y las señales de presión quedan pendientes. |
| axe-core | Pass | Escaneo de la página en papel, Primary y dos iconos. Cero violaciones de reglas activas y siete nodos de contraste que axe devuelve para inspección. El escaneo se complementa con las mediciones de estilo. |
| Lector de pantalla, zoom real, colores forzados del SO, tacto físico | Pending manual validation | Repetir con Windows High Contrast, NVDA o Narrador y dispositivo táctil. Verificar anuncio de nombre, rol e indisponibilidad, foco visible, zoom y reglas de espaciado externas al laboratorio. |
| Comprensión de Disabled, presión, foco y legibilidad óptica | Pending user validation | Comparar a ciegas candidato y Maia con tareas de pulsación, reconocimiento del foco y selección entre disponible y Disabled. Incluir etiquetas a 12 px e icon-only. |

## Incidencias para revisión humana

| ID | Componente, origen y estado | Reproducción y evidencia | WCAG, severidad y posible causa | Alternativas |
|---|---|---|---|---|
| B004C-01 | Button Destructive · Maia · **Fail** | Seleccionar Destructive en cada superficie. Texto Default/Active hasta 3,63:1, Hover hasta 3,03:1. Candidato ≥6,03:1. | 1.4.3 · P1. Tinta destructiva sobre relleno con alfa. | Revisar pares semánticos tinta/relleno o usar los pares explícitos del candidato tras revisión. |
| B004C-02 | Button, seis variantes · Maia · **Pending manual validation** | Tab y comparar anillo y borde en las tres superficies. El anillo exterior baja a 1,49:1 y a 1,42:1 en Destructive. | 1.4.11 y 2.4.7 · P1. Anillo con alfa y borde dependiente de la variante. Evaluar el indicador combinado en el render. | Medir el borde útil en cada estado. Probar outline opaco independiente y evaluar colores forzados. |
| B004C-03 | Button Primary · candidato, prueba de estrés · **Fail** de indicador intacto | Activar «Recortar el indicador» y hacer Tab a Primero. La captura muestra pérdida parcial en los bordes del contenedor. Con 3 px entre botones y extensión del outline de 4 px, también hay proximidad crítica con Segundo. | 2.4.7, 2.4.11 · P2. Outline exterior bajo `overflow: hidden`. El control permanece visible y el recorte parcial observado por sí solo no incumple 2.4.11 AA. | Reservar espacio alrededor del track, mover el recorte a otro elemento o probar un indicador interior en composiciones que recortan. |
| B004C-04 | Button Primary, tamaños de texto · compartido · **Pending manual validation** | Activar texto al 200%, comparar xs, y repetir con etiqueta larga a 320 CSS px. Línea de 32 o 36 px en caja de 24 px. Etiqueta larga xs sin ampliación añade 155 px de scroll local en candidato y 176 px en Maia. | 1.4.4, 1.4.10, 1.4.12 · P1. Altura fija, `whitespace-nowrap` y caja de comparación con scroll. Falta validar pérdida de contenido y operación con zoom y espaciado reales. | Ensayar altura mínima con crecimiento por contenido y composición de etiqueta multilínea. Probar etiquetas breves cuando preserven la acción. |
| B004C-05 | Button Secondary y Destructive · composición del laboratorio del candidato, con restricción heredada · **Fail** | A 320 CSS px, activar ambas simulaciones. En «Jerarquía», Guardar borrador y Eliminar borrador ocupan más ancho que el disponible. El extremo derecho llega a 339 CSS px. Se observa en esta composición del candidato. | 1.4.10 y 1.4.12 relacionados · P1. Botones indivisibles por `whitespace-nowrap` y tamaño mínimo del grid determinado por su contenido. Validar criterio con ajustes reales. | Permitir que el grid encoja y ensayar etiquetas que envuelvan y botones que crezcan en esa composición. Comparar el mismo contexto con Maia antes de atribuir una regresión al componente. |
| B004C-06 | Button Link icon-only · candidato · **Pending user validation** | Seleccionar Link + Solo icono, comparar Hover y Active. En el candidato comparten tinta y transparencia y el subrayado de Active afecta a una etiqueta ausente. Maia todavía traslada el control en Active. | Objetivo de diseño · P2. La señal aprobada para Link depende del texto. No existe un umbral WCAG arbitrario entre estos estados. | Revisar si Link admite icon-only como patrón o ensayar una señal de presión para esta composición. |
| B004C-07 | Button Secondary, Destructive, Ghost y Link · contextual · **Pending manual validation** | Revisar controles juntos en «Jerarquía», con etiquetas e icon-only, y una composición real. Fondos de bajo contraste y controles transparentes dependen de la tinta para reconocerse. | 1.4.11 · P2. La necesidad del límite varía por contexto. Ghost sigue experimental. | Verificar reconocimiento en contexto y ensayar borde si fuera necesario para identificar el control. |
| B004C-08 | Button xs, icon-xs e icon-sm · compartido · **Pending manual validation** | En interacción real, comprobar centro y esquinas del cuadrado de 24 px. Las esquinas redondeadas cortan el cuadrado en la cuadrícula, incluso si el rect es ≥24 × 24. | 2.5.8 · P2. Contorno redondeado Maia. La excepción de separación depende de los vecinos reales. | Medir círculos de separación en composiciones densas o ensayar más área operable sin solapamiento. |
| B004C-09 | Button, todas las variantes · candidato · **Pending user validation** | Comparar Disabled, Hover/Active, foco y legibilidad de Atkinson a 12 px. Usar estados transitorios reales y registrar errores de identificación y activaciones accidentales. | Objetivos de diseño · P2. Las métricas de contraste, caja y centrado geométrico no miden reconocimiento ni centrado óptico. | Evaluar con usuarios antes de consolidar Ghost o la geometría y color concretos de foco. |

## Repetición y evidencia

Usar Node ≥22.12 y el pnpm del proyecto. El servidor de la suite usa un puerto dedicado. Si el mismo checkout ya tiene un servidor Next, establecer `BUTTON_BASE_URL` con su URL antes de ejecutar. Para usar Chrome instalado, establecer `BUTTON_BROWSER_CHANNEL=chrome`. Esta ejecución usó ambas opciones. [Playwright · Instalación](https://playwright.dev/docs/intro) · [Playwright · axe-core](https://playwright.dev/docs/accessibility-testing)

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm exec playwright test --reporter=list
```

En 004C, el filtro `-g "320 CSS px"` aislaba el fallo y devolvía una salida distinta de cero. Los adjuntos en `test-results/` registraron contrastes, rectángulos, hit testing, axe, reflow y capturas. El [seguimiento 004E](#seguimiento--task-004e) recoge la reproducción con el código actual.

- [Matriz de Outline sobre Sand/50](evidence/outline-sand-matrix.png)
- [Foco con vecinos](evidence/focus-neighbors.png) y [recorte de estrés](evidence/focus-clipped.png)
- [Colores forzados emulados durante la pulsación](evidence/forced-colors-pressed.png)
- [Etiqueta larga en viewport de 320 px](evidence/320-long-label.png) y [desbordamiento de la jerarquía](evidence/320-reflow.png)

Para la revisión manual, abrir el laboratorio con los ajustes iniciales. Repetir Tab, Shift+Tab, Enter y Espacio con lector activo. Alternar recorte, usar zoom real al 200% y aplicar una hoja de usuario con interlineado 1,5, espaciado de letras 0,12 em, palabras 0,16 em y separación tras párrafos de 2 em. Repetir en 320 CSS px y con Windows High Contrast real. Registrar navegador, sistema y ajustes, visibilidad de texto y foco, anuncios y activaciones. La validación AAA de apariencia de foco y el estudio de percepción quedan fuera de las conclusiones de esta ejecución.

## Seguimiento · Task 004D

Las cifras y el resultado de arriba corresponden a la ejecución histórica. 004D comparó la misma composición con Maia, el candidato de altura fija y el de crecimiento. Documentó también la reserva de espacio para el foco, el desplazamiento de Link icon-only y el sondeo de objetivos. [Informe y evidencias 004D](BUTTON_RESILIENCE_REPORT.md)

## Seguimiento · Task 004E

La configuración inicial usa la composición resiliente. La prueba histórica activa «Reproducir la composición original de 004C» y comprueba la reproducción de las ocho configuraciones que miden 339 CSS px en un viewport de 320 CSS px. La regresión del candidato comprueba 320 CSS px en su configuración inicial. El contraste conocido de Maia Destructive sigue registrado por axe. [Regresión 004E](BUTTON_RESILIENCE_REPORT.md#regresión-004e) · [Seguimiento de hallazgos](../audit/FINDINGS.md#task-004e--estado-tras-la-adopción)
