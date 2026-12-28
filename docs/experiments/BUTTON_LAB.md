# Button Interaction Lab

La cobertura y los resultados de la versión actual se documentan en la [especificación de Button para Task 004B](../specifications/BUTTON.md). Esta guía recoge las iteraciones de Task 004A.

Task 004A · Laboratorio reversible para comparar el Button Maia, una aproximación funcional de Figma Standard claro y un candidato retokenizado. Los ocho ADR se aprobaron de forma experimental para esta ruta. [Decisiones](../DECISIONS.md) · [Especificación del experimento](../architecture/BUTTON_POC_SPEC.md)

## Uso

1. Ejecuta `pnpm install --frozen-lockfile` y `pnpm dev`, y abre [la ruta local](http://localhost:3000/lab/button). En una Preview Deployment, añade `/lab/button` a la URL de Vercel.
2. Cambia la variante y la superficie. Las tres muestras comparan Primary (API `default`), Secondary, Destructive, Outline, Ghost y Link con tamaño `default` de Maia.
3. En **Interacción real**, usa el puntero o Tab, Enter y Espacio. La activación solo incrementa el contador de la muestra. «Eliminar borrador» es una acción simulada. Cada muestra incluye un botón con `disabled` nativo.
4. Cambia un factor en **Adaptive Candidate** y compara con Maia y Figma. Para reproducir la observación de Destructive Active, selecciona Destructive y lee Active en **Inspección de la matriz**. Compara el fondo compartido con el independiente y, en Destructive, ensaya la tinta alternativa. Usa la opción de anillo de Figma para la comparación de foco.
5. La matriz congela apariencias y sus botones son inertes. Comprueba con la zona de interacción lo que depende del navegador o del dispositivo.

## Estructura y resolución

| Archivo | Función |
|---|---|
| [page.tsx](../../app/lab/button/page.tsx) | Ruta y metadatos. |
| [button-lab.tsx](../../app/lab/button/button-lab.tsx) | Controles, muestras vivas, matriz e inspección. Todas las muestras renderizan el Button original. |
| [button-lab.module.css](../../app/lab/button/button-lab.module.css) | Aísla el tema claro de comparación y la pintura de estados. El padding redistribuye el espacio vertical para desplazar el contenido con la caja operable fija. |
| [inspect.ts](../../app/lab/button/inspect.ts) | Lee la caja y estilos computados, incluida la pintura del pseudo-elemento. Calcula contraste para pares sRGB opacos reconocidos. |

Los pasos `--lab-sea-*`, `--lab-sand-*`, `--lab-terracota-*`, blanco y Neutral/50 conservan sus valores del export de primitivas. También se usan neutral/300, neutral/700 y neutral/900 en la interfaz del laboratorio. El CSS del experimento resuelve los roles locales `--lab-bg`, `--lab-fg`, `--lab-bg-hover`, `--lab-bg-active`, `--lab-disabled-ink`, `--lab-focus-ink` y, cuando se activa, `--lab-active-ink`. Las variables de pintura `--lab-current-*`, `--lab-inset` y `--lab-press-translate` son detalles del componente. Los roles del preset siguen disponibles y algunos sirven como respaldo. [Primitivas](../figma/primitive-colors.tokens.json) · [Análisis de Figma](../architecture/TOKEN_ALTERNATIVES.md)

## Hipótesis y diferencias

- **Maia** conserva el CSS y la semántica del Button instalado. La ruta fija los valores claros pertinentes incluso bajo `.dark` y reproduce localmente la pintura clara de Destructive cuando el documento anfitrión está en oscuro. La matriz representa Active mediante el desplazamiento Maia y Focus-visible mediante su borde y su anillo aproximados.
- **Figma** conserva el par de color exportado para cada variante y los valores explícitos de Hover y Disabled. Active usa el fondo de Hover por indicación del diseñador. El trazo discontinuo, su grosor, la sombra interior y el indicador de foco son aproximaciones. El foco usa Sea/300 como hipótesis basada en el token de ring y puede ensayarse Sea/700. La muestra mantiene el tamaño Maia para controlar la comparación.
- **Adaptive Candidate** comienza con colores explícitos, sombra interior, Disabled discontinuo y transparente, opacidad completa y foco independiente. El fondo de Active comparte el de Hover por defecto y se puede separar. Al desactivar los valores explícitos se prueban mezclas con la tinta de variante. Desactivar foco independiente prueba un ring derivado manteniendo la vía de outline en colores forzados.
- Las pruebas deben establecer si el trazo comunica indisponibilidad, el inset comunica presión y el foco permanece distinguible en combinaciones reales. La sombra puede desaparecer en forced colors. Reduced motion suprime el desplazamiento interno y la traslación experimental. El fondo y la sombra pueden seguir indicando presión.

## Límites y validación

Las lecturas de estilos y caja son datos del navegador. Los ratios son cálculos, no mediciones de píxeles. La lectura omite alfas, colores con serialización no cubierta como OKLCH, opacidad global y colores forzados. Puede tomar la superficie opaca conocida cuando el relleno es completamente transparente. El cálculo solo compara los colores sólidos seleccionados y no incluye sombras ni indica el área del foco. La caja leída en la matriz es nominal. La zona operable debe comprobarse con eventos de puntero en la muestra viva.

En la versión inicial de Task 004A se completaron compilación de producción, TypeScript y ESLint. El laboratorio se prerenderiza en `/lab/button`. En Chromium headless se comprobó el tema claro bajo un documento oscuro, Tab y el salto de los botones disabled, Enter/Espacio, Hover y Active reales, el contador por clic y el bloqueo de clic en disabled. Se observó caja estable en el candidato con desplazamiento activado, cambios de pintura de los experimentos, foco en forced colors emulado, supresión de la traslación con reduced motion, ausencia de desbordamiento horizontal a 320 CSS px y aislamiento de las muestras respecto a la portada. Antes de la aclaración del diseñador, la inspección devolvió 3,84:1 en Destructive Active de Figma y 5,21:1 con tinta clara sobre Terracota/400. La prueba no cartografió de forma exhaustiva el área operable. La revisión con tecnología de asistencia, usuarios, dispositivos táctiles y Windows High Contrast real queda pendiente. Los resultados del laboratorio no establecen conformidad WCAG.

## Task 004A.1 · Aclaración del diseñador

Durante la evaluación del prototipo funcional, el diseñador aclaró que Active conserva el relleno de Hover en las tres variantes. La presión desplaza conjuntamente el texto y el icono dentro del botón. Esta aclaración prevalece sobre la asignación que sugerían los nombres exportados de Figma. Los JSON históricos siguen siendo la referencia de los valores originales.

En el tamaño experimental actual, los 36 CSS px exteriores dejan 7 + 7 CSS px de padding al descontar la línea de 20 y los dos bordes de 1. En Task 004A.1, Active usaba inicialmente 9 + 5 CSS px en las dos muestras experimentales. Figma conserva ese ajuste. El valor actual del candidato se documenta más abajo. Ratón y teclado usan `:active`. En las muestras experimentales, el contacto táctil primario añade una señal local de pintura que se limpia al soltar, cancelar o perder captura, conservando el click nativo. El control de 0 a 4 CSS px redistribuye esa suma y el CSS limita el desplazamiento a la mitad disponible para evitar valores negativos. La sombra interior y el fondo se pueden variar por separado. La traslación completa de 1 CSS px se ofrece solo para comparar, desactivada al inicio. Esa opción mueve la caja visual y su zona operable con ella. Activa «Mostrar icono junto al texto» para inspeccionar ambos elementos en las tres variantes.

Estos ratios corresponden a Figma y a la asignación inicial del candidato. Proposal D invierte los pasos de fondo de Primary en reposo y Hover.

| Variante | Fondo inicial de Hover y Active | Texto inicial / fondo | Active independiente, texto original |
|---|---|---:|---:|
| Primary | Sea/600 | 7,82:1 | 10,83:1 |
| Secondary | Sand/200 | 11,21:1 | 7,96:1 |
| Destructive | Terracota/300 | 6,03:1 | 3,84:1 |

Los ratios son cálculos sRGB con los hex opacos, sin contar la sombra. La tinta clara alternativa da 3,32:1 sobre Terracota/300 y 5,21:1 sobre Terracota/400. Por ello, Destructive conserva la tinta oscura con el fondo compartido inicial. El control de tinta clara sigue disponible para evaluar combinaciones deliberadamente. Los derivados OKLCH quedan fuera de esta tabla.

La revisión pasó compilación, TypeScript y ESLint. En Chromium se comprobaron las tres variantes de Figma y Adaptive con ratón, texto e icono. Al pulsar, se conservaron el rectángulo, el radio, la posición del vecino y el hit test en el centro y cuatro puntos interiores próximos a los bordes. También se verificaron los controles del candidato, Espacio con Focus-visible, activación con Enter, contacto, liberación y cancelación táctiles emulados y ausencia de desbordamiento horizontal a 320 CSS px. Con movimiento reducido se mantuvo el padding simétrico. Queda pendiente comprobar dispositivos táctiles físicos.

## Task 004A.5 · Configuración seleccionada del candidato

**Estado** — Design approved — Pending accessibility validation.

**Proposal D — Balanced Primary** es la dirección cromática seleccionada. El mapa se describe en Task 004A.4. La tabla usa esa paleta en Primary y los valores existentes en Secondary y Destructive.

| Control | Valor inicial aprobado |
|---|---|
| Fondo de Active | Igual a Hover |
| Desplazamiento interno | 1 CSS px |
| Colores explícitos en Hover y Active | Activados |
| Sombra interior en Active | Activada |
| Traslación del botón completo | Desactivada |
| Borde discontinuo en Disabled | Activado |
| Fondo transparente en Disabled | Activado |
| Opacidad global en Disabled | Desactivada |
| Indicador de foco independiente | Activado |
| Tinta clara en Destructive Active | Desactivada |

El padding de reposo y Hover es 7 + 7 CSS px. Active usa 8 + 6 CSS px para bajar texto e iconos juntos, con altura exterior e hit area constantes. El anillo de foco mantiene su posición. Con movimiento reducido se conserva el padding simétrico. El fondo compartido permite atribuir la señal de pulsación al movimiento interno y la sombra. El fondo independiente y las mezclas siguen disponibles para comparar cambios de color. La traslación completa sirve para comparar con un movimiento del objetivo. Para Disabled, se pueden aislar trazo, transparencia y atenuación. El ring derivado permanece como alternativa al foco independiente.

### Contrastes históricos de 004A.5

| Variante | Texto / Default | Texto / Hover y Active | Tinta y trazo Disabled / blanca · Neutral/50 · Sand/50 |
|---|---:|---:|---:|
| Primary | 7,82:1 | 5,73:1 | 5,98:1 · 5,74:1 · 5,39:1 |
| Secondary | 15,35:1 | 11,21:1 | 6,72:1 · 6,45:1 · 6,06:1 |
| Destructive | 9,43:1 | 6,03:1 | 5,21:1 · 5,00:1 · 4,70:1 |

En esa configuración, el outline Sea/700 frente a las mismas superficies da 11,30:1, 10,84:1 y 10,19:1. Son cálculos de colores sRGB opacos. El contraste del color del trazo no evalúa su discontinuidad ni el área efectiva del foco. Quedan pendientes las pruebas de percepción y accesibilidad.

En esta revisión pasaron la compilación, TypeScript y ESLint. En Chromium se comprobaron los diez valores iniciales, el desplazamiento del texto y el icono en las tres variantes, la geometría y cinco puntos interiores del área interactiva durante la pulsación. También se verificaron los controles alternativos, foco con Espacio, activación con Enter, tacto emulado y movimiento reducido.

## Task 004A.4 · Proposal D — Balanced Primary

**Estado** — Design approved — Pending accessibility validation.

El selector **Paleta de Primary** inicia en Proposal D. Define Sea/600 (#00518F) para el fondo de reposo y Sea/50 (#F5FBFF) para el texto. Hover y Active comparten Sea/500 (#0065B3). La sombra interior de Active usa Sea/700 (#003C6B), y Disabled usa Sea/500 para la tinta y el trazo. Los valores se resuelven en las variables locales del candidato. La posición exterior y el indicador de foco se conservan con el desplazamiento interno de 1 CSS px de Task 004A.5.

La asignación inicial sigue disponible para comparar Sea/500 en reposo, Sea/600 en Hover/Active y la sombra negra translúcida. Los controles existentes permiten ensayar también un fondo Active independiente, mezclas derivadas y cambios de profundidad, desplazamiento o Disabled. Baseline Maia y Figma permanecen como referencias separadas.

Con Proposal D, el texto de Primary obtiene 7,82:1 en reposo y 5,73:1 en Hover y Active. La sombra Sea/700 frente al relleno Sea/500 da 1,89:1 entre colores sólidos. La percepción de esa señal junto al desplazamiento requiere validación. Los ratios de Disabled y del foco permanecen como se indica arriba.

Compilación, TypeScript y ESLint pasaron. En Chromium se verificaron los colores computados de Proposal D, el cambio a la asignación inicial, las muestras de referencia, los controles de colores y la estabilidad de la geometría y los puntos de clic al pulsar. El selector cabe a 320 CSS px sin desbordamiento horizontal.

## Task 004A.6 · Outline, Ghost y Link

**Primary (Proposal D), Secondary, Destructive e interacción de Task 004A.5** — Design approved — Pending accessibility validation. La revisión humana ratificó esas decisiones. Las nuevas variantes siguen en exploración.

La sección **Jerarquía de las seis variantes** reúne las acciones del Adaptive Candidate sobre la misma superficie. Primary ofrece la acción de mayor énfasis, Secondary una alternativa con relleno, Destructive una señal de riesgo, Outline un límite secundario y Ghost y Link niveles de menor peso visual. El contexto y la etiqueta determinan cuál debe actuar como acción principal. La composición permite valorar si el perímetro discontinuo de Ghost en Disabled se percibe sin competir con las acciones disponibles.

| Variante | Evidencia y aproximación de Figma | Hipótesis en Adaptive Candidate |
|---|---|---|
| Outline | Reposo transparente, borde Sand/400, texto Sand/900. Hover toma Sand/200. El token de borde Disabled usa Sand/300 y la tinta Sand/500. La captura muestra un cambio a trazo discontinuo. | Conserva el borde continuo en reposo y prueba Sand/500 discontinuo en Disabled. Hover introduce Sand/200 y Active lo conserva con sombra interior y desplazamiento de 1 px, evitando profundidad sobre el reposo transparente. Sand/300 queda disponible como superficie Active independiente. |
| Ghost | Reposo transparente, texto Sand/900. Los alias de acento apuntan a Neutral/100 en Hover y Neutral/200 en el Active independiente. Disabled usa Neutral/700. | Hover y Active comparten Neutral/100 inicialmente. La sombra aparece solo durante Active en una superficie visible. El desplazamiento es de 1 px. El contorno discontinuo en Disabled es una hipótesis de reconocimiento. |
| Link | Los tokens de tinta indican Sea/500, Sea/600 y Sea/700. La captura sugiere una tinta más tenue en Disabled y carece de token específico para ese estado. Sea/400 es una aproximación. | Fondo transparente en todos los estados. Subrayado persistente cuando está disponible y más grueso en Active, junto al cambio de tinta. Disabled usa Neutral/700 sin subrayado ni borde, con semántica nativa. Active no aplica profundidad ni desplazamiento interno. |

El foco de las tres variantes del candidato usa el indicador independiente existente. Outline y Ghost permiten desactivar el trazo discontinuo y comparar otros tratamientos de Disabled con los controles del laboratorio. En Link se omite el contorno decorativo y se conservan la tinta y la semántica de indisponibilidad. La traslación completa sigue disponible como comparación experimental y se mantiene desactivada inicialmente.

«Mostrar detalles» usa un `button` con variante Link. Enter y Espacio ejecutan una acción. «Ir a la inspección» usa un `a href` que navega al destino con Enter. Espacio conserva su comportamiento del navegador y no navega. Si un destino deja de estar disponible, la composición debe decidir cómo comunicarlo. El atributo `disabled` del botón no forma parte del contrato de un enlace HTML.

### Contrastes exploratorios del candidato

Fondo anfitrión Neutral/50 y pintura sRGB opaca, según la configuración inicial de Task 004A.6. La revisión de Outline y Link se documenta más abajo. La inspección permite cambiar de superficie y muestra también el contraste calculado del borde y el grosor del subrayado donde corresponde.

| Variante | Texto Default | Texto Hover | Texto Active | Texto Disabled | Borde Default / Disabled frente a la superficie |
|---|---:|---:|---:|---:|---:|
| Outline | 18,87:1 | 11,21:1 | 11,21:1 | 6,45:1 | 3,60:1 / 6,45:1 |
| Ghost | 18,87:1 | 17,65:1 | 17,65:1 | 7,19:1 | Sin borde / 7,19:1 |
| Link | 5,74:1 | 7,83:1 | 10,84:1 | 7,19:1 | Sin borde |

En la aproximación de Figma, el borde discontinuo de Outline Disabled da 2,37:1 y la tinta de Link Disabled 3,43:1 sobre Neutral/50. Estos cálculos no establecen la visibilidad efectiva del trazo, el subrayado ni del foco. [Component set exportado](../figma/button-states.png) · [Tokens Standard de Figma](../figma/standard-theme.tokens.json) · [Auditoría de interacción](../audit/BUTTON_INTERACTION_DESIGN.md)

Pasaron la compilación, TypeScript y ESLint. En Chromium se comprobaron las seis variantes, los fondos aprobados de las primeras tres, las diferencias de Outline, Ghost y Link, la caja y el punto de clic durante Active, el contraste calculado mostrado por la inspección y la diferencia de teclado entre botón y enlace. Se verificaron también 320 CSS px y las emulaciones de movimiento reducido y colores forzados. Quedan pendientes las pruebas de percepción, tacto físico y tecnología de asistencia.

## Task 004A.7 · Outline, Link y foco

**Cambios cromáticos de Outline y Link** — Design approved — Pending accessibility validation.

- **Outline.** Hover y Active comparten Sand/100 (#F0E1D0). La sombra interior de Active referencia el borde continuo de reposo, Sand/400 (#B27738). Disabled conserva su tratamiento.
- **Link del candidato.** Default usa Sea/600 (#00518F) y Hover/Active usan Sea/500 (#0065B3). Los roles locales de Link apuntan a los colores de Primary Proposal D y pueden evolucionar por separado. Elegir la paleta histórica en el control de Primary solo modifica Primary. El subrayado más grueso conserva la señal de presión y Disabled sigue con Neutral/700, sin subrayado ni borde. El enlace real conserva su ejemplo de navegación.
- **Contrastes revisados.** Outline da 15,35:1 para texto en Hover/Active y conserva 18,87:1 en reposo sobre Neutral/50. Link da 7,83:1 en reposo y 5,74:1 en Hover/Active sobre Neutral/50. Disabled conserva sus cálculos anteriores.

**Indicador de foco** — Propuesta experimental pendiente de aprobación y validación de accesibilidad.

El candidato muestra inicialmente Sea/500 con trazo sólido opaco, 2 CSS px de ancho y 2 CSS px de separación. Los controles permiten elegir Sea/300, Sea/500, Sea/600 o Sea/700, ancho de 1 a 4 CSS px y separación de 0 a 5 CSS px. Las variables compartidas del laboratorio `--lab-focus-ring-width` y `--lab-focus-ring-offset` afectan a las seis variantes. Apagar el foco independiente permite volver al anillo derivado de Maia. El color tiene respaldo en `--ring` y usa `Highlight` en la emulación de colores forzados, conservando el ancho y la separación configurados. Maia y Figma conservan sus propios indicadores.

**Prueba de foco y recorte.** Selecciona la variante y la superficie del laboratorio. Usa Tab entre los dos botones separados por 3 CSS px. Combina foco con Hover desplazando el puntero o con Active manteniendo Espacio. Alterna el recorte para observar la pérdida deliberada de partes del trazo en el borde del contenedor. Con 2 CSS px de grosor y 2 CSS px de separación, el indicador alcanza 4 CSS px fuera del botón y puede invadir el espacio del vecino. Los extremos del control permiten ensayar hasta 9 CSS px. El outline no añade espacio de layout ni amplía el objetivo interactivo.

| Color del indicador | Blanca | Neutral/50 | Sand/50 |
|---|---:|---:|---:|
| Sea/300 | 2,48:1 | 2,38:1 | 2,24:1 |
| Sea/500 | 5,98:1 | 5,74:1 | 5,39:1 |
| Sea/600 | 8,16:1 | 7,83:1 | 7,36:1 |
| Sea/700 | 11,30:1 | 10,84:1 | 10,19:1 |

Son contrastes adyacentes calculados en sRGB sobre fondo uniforme. Con separación 0, Sea/500 toca, por ejemplo, el relleno Sea/600 de Primary en reposo (1,36:1), Sea/500 en Hover/Active (1,00:1) o el borde Sand/400 de Outline (1,59:1). La inspección también muestra el contraste interior cuando la separación es cero y la pintura conocida es opaca. Con separación positiva sobre las superficies uniformes de esta prueba, el espacio entre el botón y el indicador conserva el color anfitrión. En un límite recortado o junto a un control cercano hay que revisar qué píxeles quedan visibles y qué colores los rodean.

- **WCAG 2.2 AA.** 1.4.11 evalúa el contraste no textual de la información visual necesaria contra colores adyacentes, normalmente 3:1. Sea/300 queda por debajo de ese umbral en las tres superficies ensayadas. 2.4.7 exige un modo de operación con foco de teclado visible. 2.4.11 exige que el componente enfocado no quede completamente oculto por contenido creado por el autor. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Explicación de contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- **WCAG 2.2 AAA.** 2.4.13 Focus Appearance evalúa un área en píxeles visibles equivalente como mínimo a un perímetro de 2 CSS px y un cambio de contraste de 3:1 entre los mismos píxeles enfocados y desenfocados, con sus excepciones. El ancho CSS y los contrastes adyacentes por sí solos no comprueban ese criterio. El recorte y la superposición requieren evaluación aparte. [Focus Appearance](https://www.w3.org/TR/WCAG22/#focus-appearance)

**Comprobaciones ejecutadas.** Pasaron la compilación, TypeScript y ESLint. En Chromium se verificaron las seis variantes sobre las tres superficies, Tab entre objetivos vecinos y el foco combinado con Hover y Active mediante Espacio. Las cajas de ambos botones permanecieron fijas y el hit test comprobó dos puntos interiores y uno exterior. Se probaron los cuatro tonos y los extremos de ancho/separación, colores forzados emulados y 320 CSS px. Una captura confirmó que un píxel del outline exterior visible con 4 + 5 CSS px desaparecía al activar el recorte. Quedan pendientes la medición del área visible completa de Focus Appearance, colores forzados en un sistema real y las pruebas con tecnología de asistencia.

## Task 004D.1 · Borde y profundidad

La revisión visual humana detectó una franja del color de fondo delante de la sombra de Active. El borde transparente nativo conserva la caja, pero un borde transparente en el pseudo-elemento también delimita el inicio de su sombra interior. Por eso se conserva el borde nativo y se quita el ancho del borde de la capa pintada para Primary, Secondary, Destructive y Ghost habilitados en colores normales.

| Muestra | Pintura anterior en el centro del borde superior | Pintura refinada |
|---|---|---|
| Primary, Secondary, Destructive y Ghost | 1 px de fondo seguido de 2 px de inset. | 2 px de inset desde el perímetro, seguidos del fondo. |
| Outline | 1 px Sand/400 seguido de 2 px Sand/300. | 3 px continuos Sand/400, correspondientes a 1 px de borde y 2 px de inset. El relleno sigue siendo Sand/100. |

Las lecturas de píxeles cubren una sección central a DPR 1. Las matrices muestran el tratamiento en reposo, Hover, Active, Disabled y sus combinaciones con foco. [Primary antes](../validation/evidence/004D.1/before-004D1-default-matrix.png) · [Primary después](../validation/evidence/004D.1/after-004D1-default-matrix.png) · [Outline antes](../validation/evidence/004D.1/before-004D1-outline-matrix.png) · [Outline después](../validation/evidence/004D.1/after-004D1-outline-matrix.png)

La regresión reutiliza las lecturas geométricas y de operación de 004C y 004D. Cubre los ocho tamaños, el hit testing durante la pulsación y el desplazamiento del texto y los iconos. En colores forzados emulados se conserva el contorno del sistema y la sombra se suprime. Con movimiento reducido aislado se suprime el desplazamiento y el inset permanece. La suite registra 10 pruebas aprobadas y 1 fallida, con las ocho aserciones del caso histórico de reflow en la composición original.

En las tres superficies, el borde exterior de Outline conserva un mínimo de 3,39:1. Su inset frente a Sand/100 pasa de 1,93:1 a 2,93:1. El foco frente a la superficie libre y los iconos habilitados frente al relleno mantienen un mínimo de 5,39:1 en la matriz. Los ratios del inset describen la señal de profundidad. Su papel como señal necesaria de estado debe evaluarse en contexto, especialmente con movimiento reducido y colores forzados del sistema. [W3C · 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

## Task 004E · Configuración adoptada

«Interacción real», «Jerarquía» y la matriz muestran el Adaptive Candidate con crecimiento. «Resiliencia adaptativa» compara esa configuración con Maia y con la altura fija anterior. Para caracterizar el desbordamiento de 004C, activar «Reproducir la composición original de 004C» en «Jerarquía», fijar el viewport a 320 CSS px y combinar los dos ajustes tipográficos.

La pista de foco deja la reserva activa al abrir el laboratorio. Activar recorte, usar Tab y alternar la reserva para comparar la pintura en el límite. «Pulsación de Link icon-only» presenta la referencia estática junto a la señal adoptada. «Área interactiva» conserva los grupos denso y separado con área nativa y aplica la extensión solo al grupo preparado. Los controles de color, foco y feedback permiten reproducir variantes de exploración. El estado inicial es la configuración seleccionada. [Especificación actual](../specifications/BUTTON.md) · [Regresión 004E](../validation/BUTTON_RESILIENCE_REPORT.md#regresión-004e)

## Preview de revisión

La PR muestra el estado de Vercel y, cuando el despliegue está listo, su URL base. Abre esa URL con la ruta `/lab/button`. Si el proyecto protege la preview, el acceso depende de la sesión de Vercel. El rechazo inicial se debió a que la cuenta asociada al commit de la terminal no pertenece al equipo de Vercel del proyecto. Referencia histórica del laboratorio · PR #2 del archivo privado.

## Task 005A.6 · Cross-component Disabled Harmonization

La matriz y los ejemplos interactivos de Adaptive Candidate usan Neutral/700 (#625241) en el texto y los iconos de sus seis variantes. Primary, Secondary, Destructive, Outline y Ghost conservan el borde discontinuo con esa misma tinta. Link conserva el fondo transparente y la retirada del subrayado sin añadir borde. La neutralización retira la jerarquía cromática mientras las acciones están indisponibles. El contenido sigue identificando la acción en las muestras con etiqueta y los botones de solo icono conservan su nombre accesible.

La configuración inicial mantiene el fondo transparente y la opacidad completa. El control **Colores históricos en Disabled** recupera Sea/500 en Primary, Sand/500 en Secondary y Outline, Terracota/400 en Destructive y Neutral/700 en Ghost y Link. Los ajustes de pintura existentes siguen disponibles para experimentación.

| Superficie de Button Lab | Texto e icono | Trazo discontinuo donde aplica |
|---|---:|---:|
| Blanca (#FFFFFF) | 7,49:1 | 7,49:1 |
| Neutral/50 (#FBFAF9) | 7,19:1 | 7,19:1 |
| Sand/50 (#F9F2EC) | 6,76:1 | 6,76:1 |

Con los ajustes iniciales, las tres superficies superan los objetivos voluntarios de 4,5:1 para texto y 3:1 para elementos no textuales. Sobre Sand/200, disponible en Selection Lab, Neutral/700 daría 4,27:1. Ese par alcanza el objetivo no textual y queda por debajo del objetivo de texto si se traslada la tinta de Button a dicha superficie.

Selecciona Disabled en **Inspección** para leer el contraste computado del texto, el trazo del icono y el borde que corresponda. Para reproducir las comprobaciones en Chrome, ejecutar `node node_modules/@playwright/test/cli.js test button.spec.mjs button-resilience.spec.mjs selection.spec.mjs` con `BUTTON_BROWSER_CHANNEL=chrome`. Para reutilizar un servidor abierto, configurar `BUTTON_BASE_URL` con su URL. Las pruebas comparan Default y Disabled en las seis variantes y ocho tamaños y verifican contenido, pintura, geometría y colores forzados emulados.

En Link con etiqueta, Disabled retira el subrayado y cambia la tinta. En Link de solo icono, la tinta es la única señal visual de indisponibilidad. El contraste de luminancia entre Sea/600 en reposo y Neutral/700 en Disabled es de 1,09:1, aunque ambas tintas son legibles frente a las superficies del laboratorio. El reconocimiento sin la referencia de una versión habilitada, las paletas reales de colores forzados y los anuncios con lectores de pantalla siguen pendientes.
