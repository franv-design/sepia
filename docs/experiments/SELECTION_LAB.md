# Selection Lab

## Task 005A.3 · Contraste contextual

**Design approved · Implemented** en `/lab/selection`. La revisión humana adopta Sand/500 (#7C5327) para el borde no seleccionado de Checkbox y Radio y para el relleno Off de Switch. Los roles locales `--selection-input` y `--switch-track-off` referencian el mismo primitivo y conservan responsabilidades independientes. Sand/500 queda como valor candidato de input para una futura consolidación de foundations.

En 005A.3, el candidato y «Restablecer ensayo» aplicaban esa decisión junto con selección Sea/500, thumb blanco, Hover Sand/100, Active Sand/200, extensión de 4 CSS px y outline Sea/500 de 2 px con 2 px de separación. El tratamiento Disabled correspondía a esa etapa. La comparación fija 005A.2 conserva Sand/400 y su capa de 4 px. También siguen disponibles Maia, 005A.1 y el candidato sin capa. Neutral/50 se incorporó como superficie de medición junto a blanco, Neutral/100 y Sand/100.

**Contextual Contrast Preservation.** El feedback interactivo debe preservar el contraste de la información visual necesaria para identificar el componente o su estado. La medición usa estilos computados y compara cada señal con su color adyacente efectivo. Para el criterio 1.4.11 se revisan el contorno que permite localizar Checkbox y Radio, el track y la señal del thumb, los indicadores de selección y el foco. La diferencia cromática entre Hover y Active se evalúa perceptivamente. [WCAG 2.2 · Contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

| Color adyacente | Sand/400 de 005A.2 | Sand/500 de 005A.3 | Sea/500 de selección y foco |
|---|---:|---:|---:|
| Blanco | 3,76:1 | 6,72:1 | 5,98:1 |
| Neutral/50 | 3,60:1 | 6,45:1 | 5,74:1 |
| Neutral/100 | 3,37:1 | 6,03:1 | 5,36:1 |
| Sand/100, superficie o Hover | 2,93:1 | 5,25:1 | 4,67:1 |
| Sand/200, Active | 2,14:1 | 3,83:1 | 3,41:1 |

El thumb blanco da 6,72:1 en Off y 5,98:1 en On. El check, el guion y el punto dan 5,98:1 sobre Sea/500. El outline conserva 4,67:1 hacia Hover y 3,41:1 hacia Active. Su borde exterior, en el tramo recto, se mide frente al anfitrión. La matriz y los tests reproducen estos pares con los ajustes aprobados. Sand/300 queda disponible como referencia experimental y el contraste de foco hacia esa alternativa sigue en 2,42:1.

**Technically validated en las condiciones ensayadas.** Pasaron nueve pruebas de Playwright en Chrome headless, con cero infracciones de axe-core en los ejemplos vivos examinados. La suite confirmó caja y hit testing estables, preservación del valor, foco independiente, operación por teclado y etiquetas, tacto emulado, colores forzados, movimiento reducido y separación y reflow en los casos ensayados. [Comando de reproducción](#validación-reproducible)

Quedan pendientes la percepción de posición y valor, el reconocimiento de Disabled, tacto físico, lectores de pantalla y el efecto del recorte, la superposición y el antialiasing en composiciones reales. [Seguimiento de hallazgos](../audit/FINDINGS.md#task-005a3--revisión-de-hallazgos)

## Task 005A.2 · Configuración aprobada

**Design approved · Implemented** en `/lab/selection`. La revisión humana seleccionó esta dirección para Standard Light. 005A.2 se conserva como comparación histórica con Sand/400. Las referencias Figma disponibles siguen siendo los tokens y la matriz histórica de Button.

| Rol o propiedad | Configuración aprobada |
|---|---|
| Selection | Sea/500 (#0065B3) para el relleno y el borde de Checked e Indeterminate y para el track On. Se mantienen los indicadores blancos de check, guion y punto. |
| Input | Sand/400 (#B27738) para el contorno de Checkbox y Radio no seleccionados. Se conserva el fondo blanco. |
| Switch Off y thumb | Relleno y borde del track Off Sand/400. Thumb White (#FFFFFF) en ambos valores. El color del track y la posición del thumb representan el valor. |
| State Layer | Sand/100 (#F0E1D0) en Hover y Sand/200 (#DFBE9A) en Active, opacos, sin desenfoque y con 4 CSS px de extensión uniforme. |
| Geometría | Rectángulo redondeado para Checkbox, con radio exterior de 10 px frente a los 6 px nominales. Círculo para Radio y cápsula sobre todo el track para Switch. |
| Focus-visible | Sea/500 opaco, outline sólido de 2 px con 2 px de separación. Su alcance nominal de 4 px coincide con la extensión de la capa. |

La selección común da continuidad entre controles. Switch conserva una señal posicional y Active sustituye a Hover en una única capa exterior. El valor interno y el área operativa permanecen estables durante esa interacción. Disabled conserva la atenuación establecida y el valor persistente. Su tratamiento visual queda pendiente de una revisión específica.

`--selection`, `--selection-input` y `--selection-focus` representan responsabilidades distintas en el laboratorio. El relleno Off usa `--switch-track-off` y el thumb tiene un rol propio. On reutiliza Selection. Los roles Primary y Primary Hover de Button siguen documentados como Sea/600 y Sea/500. Compartir Sea/500 en la paleta no implica acoplar la pintura de selección, foco y acciones. La geometría continúa siendo local. [Paleta](../figma/primitive-colors.tokens.json)

### Contraste inicial de 005A.2

| Color adyacente | Sand/400 para borde no seleccionado o track Off | Sea/500 para selección, track On o foco |
|---|---:|---:|
| Blanco | 3,76:1 | 5,98:1 |
| Neutral/100 | 3,37:1 | 5,36:1 |
| Sand/100, superficie o Hover | 2,93:1 | 4,67:1 |
| Sand/200, Active | 2,14:1 | 3,41:1 |
| Sand/300, alternativa | 1,52:1 | 2,42:1 |

Check, guion, punto y thumb blanco sobre Sea/500 dan 5,98:1. El thumb blanco sobre el track Off da 3,76:1. Con ajuste aprobado, el outline se pinta por encima de la capa. Su lado interior da 4,67:1 con Hover y 3,41:1 con Active. En el lado exterior recto vuelve a la superficie anfitriona, con un mínimo nominal de 4,67:1. Estos pares proceden de colores CSS computados y no cuantifican píxeles suavizados en esquinas.

El borde de Checkbox y Radio no seleccionados se usa para localizar el control en los ejemplos aislados y queda por debajo de 3:1 durante Hover y Active. El mismo par aparece en el perímetro del Switch Off. El contraste interno del thumb se conserva, pero queda por evaluar si basta para reconocer el track y su posición en contexto. Las alternativas para revisión incluyen un límite independiente más contrastado, menor opacidad o una modificación de la adyacencia de la capa. Conviene comprobarlas con las tres superficies. [WCAG 2.2 · Contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

**Technically validated en las condiciones ensayadas.** Pasaron nueve casos de Playwright en Chrome headless, con cero infracciones de axe-core en los ejemplos vivos del candidato. Las matrices muestran el outline por encima de Hover y Active. Se comprobaron la caja nominal, el hit testing, la activación por etiqueta y teclado, tacto emulado, colores forzados y movimiento reducido. En el grupo compacto ensayado, los 10 px entre caras dejan 2 px si dos señales de 4 px coinciden. El ajuste experimental de 14 px sigue disponible para reproducir el solapamiento potencial. A 320 CSS px, con fuente raíz al 200 % y los cuatro ajustes de espaciado simulados, la etiqueta larga y el enlace contiguo siguieron operables dentro de la composición. [WCAG 2.2 · Espaciado de texto](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)

**Pending manual validation.** Revisar recorte en ancestros y overlays reales, tacto físico, lectores de pantalla, zoom y Windows High Contrast. **Pending user validation.** Comprobar reconocimiento de la frontera activa, legibilidad de Disabled y discriminación de valores en contexto. La aprobación visual se aplica a la configuración del laboratorio. [Hallazgos 005A.2](../audit/FINDINGS.md#task-005a2--selection-visual-refinement)

## Task 005A.1 · Exploración anterior

**Shape-conforming Sand State Layer** · Adaptive Candidate de Standard Light en `/lab/selection`.

## Comparar en el laboratorio

La comparación interactiva de 005A.1 utilizaba los controles globales de Maia, un candidato de control sin capa y el mismo candidato con la capa Sand. En la rama de partida solo estaba implementado Button Lab. La carpeta de Figma aportaba los tokens históricos del sistema y la matriz de Button. La referencia de estados de Selection queda pendiente de localizar.

El formulario permite probar descripciones y un enlace vecino. El selector de composición ofrece un control aislado y grupos verticales u horizontales con reflow. Densidad compacta y tamaño Small de Switch permiten observar vecinos próximos. El valor seleccionado en la configuración reinicia los ejemplos vivos. La vista estática fija el valor y el estado transitorio elegidos sin añadir controles a la navegación por teclado. La matriz desplegable muestra los siete estados para cada valor del control seleccionado. Disabled también se aplica a los ejemplos vivos.

| Variable | Configuración inicial | Alternativas |
|---|---|---|
| Hover | Sand/100, #F0E1D0, 100 % | Sand/100, /200 o /300 y opacidad de 0 a 100 % |
| Active | Sand/200, #DFBE9A, 100 % | Comparación con Sand/300, #CE9B64, y ajuste de opacidad |
| Extensión | 8 CSS px por lado | De 0 a 14 CSS px |
| Checkbox | Rectángulo redondeado, radio nominal de 6 px más la extensión | Radio fijo de 6 px, geometría sin capa a 0 px |
| Radio | Círculo concéntrico | Extensión variable |
| Switch | Cápsula que abarca el track | Extensión variable y tamaños Maia Default y Small |
| Superficie | Blanca | Neutral/100 y Sand/100 |

La columna de configuración inicial corresponde al ensayo 005A.1. «Restablecer ensayo» recupera la configuración Sand de 005B.4.1 con el perímetro y el track Off de 005A.3 y el tratamiento Disabled de 005A.5. Los HEX proceden de la exportación histórica de primitive tokens. [Paleta](../figma/primitive-colors.tokens.json)

## Principio y alcance

**Persistent State Preservation** es la hipótesis de que la interacción transitoria debe conservar la representación del valor persistente de un control siempre que la tarea no requiera modificarla. Los glifos de check y guion distinguen Checked e Indeterminate, Radio usa su punto y Switch conserva la posición informativa del thumb. Hover y Active cambian exclusivamente la pintura de la capa. Active reemplaza Hover en una sola capa. Un cambio efectivo de valor sigue actualizando el control mediante Radix.

La propuesta toma de Material Design 3 el concepto de capa de estado. En Selection Lab la capa se extiende por fuera del contorno, adopta la forma del control, ensaya una familia Sand propia con opacidad configurable y reserva un canal independiente para Focus-visible. Su definición corresponde a este experimento. [Material Design 3 · States](https://m3.material.io/foundations/interaction/states/overview)

| Límite | Implementación |
|---|---|
| Visual | Cara y borde nominales. Checkbox y Radio de 16 × 16 px a escala normal. Track Default de 32 × 18,4 px y Small de 24 × 14 px. |
| State Layer | Pseudoelemento detrás de la cara, con extensión uniforme, sin desenfoque y con `pointer-events: none`. |
| Foco | Outline Sea/500 de 2 px con 2 px de separación. Su alcance nominal es de 4 px por lado y se pinta sobre la capa. |
| Operativo | Botón Radix y, donde se incluye, la etiqueta HTML asociada. Maia conserva la ampliación original de sus áreas. El enlace se ubica en la descripción, fuera de la etiqueta. |

Cuatro propiedades semánticas locales expresan los colores y opacidades compartidos. El radio, la extensión y el posicionamiento pertenecen al laboratorio. La geometría varía según el control y aún faltan composiciones de producto para justificar roles geométricos compartidos. Atkinson Hyperlegible Next se aplica al candidato. Las etiquetas usan 14 px con línea de 20 px, expresados en rem para seguir la escala original.

## Validación reproducible

```powershell
$env:BUTTON_BROWSER_CHANNEL = 'chrome'
node node_modules/@playwright/test/cli.js test selection.spec.mjs
```

Con un servidor de desarrollo abierto, establecer también `$env:BUTTON_BASE_URL = 'http://localhost:3000'` para reutilizarlo. La suite mide geometría y hit testing, compara pintura de los indicadores, comprueba foco, etiquetas, selección, emulación de tacto, colores forzados y movimiento reducido, y ejecuta axe-core en los candidatos vivos. El ensayo genera una captura de la matriz por control en el directorio de resultados de Playwright.

En 005A.1 pasaron ocho casos de Selection y once casos de Button. axe-core devolvió cero infracciones en los tres candidatos vivos examinados. La inspección de las matrices confirmó las tres siluetas y la coexistencia visual del outline con Hover y Active en la configuración inicial. El caso compacto de Radio midió 10 px entre caras y el grupo horizontal de Checkbox conservó el orden de Tab a 320 CSS px.

| Color adyacente opaco en 005A.1 | Borde Neutral/700 | Relleno Sea/600 | Foco Sea/500 |
|---|---:|---:|---:|
| Blanco | 7,49:1 | 8,16:1 | 5,98:1 |
| Neutral/100 | 6,72:1 | 7,32:1 | 5,36:1 |
| Sand/100 | 5,85:1 | 6,37:1 | 4,67:1 |
| Sand/200 | 4,27:1 | 4,65:1 | 3,41:1 |
| Sand/300 | 3,03:1 | 3,30:1 | 2,42:1 |

Son ratios nominales de color sólido. El indicador blanco da 8,16:1 sobre Sea/600 y el thumb blanco da 7,49:1 sobre Neutral/700 en Off. Sand/100 frente a Sand/200 da 1,37:1 y frente a Sand/300 da 1,93:1. En la superficie Sand/100, el Hover inicial coincide cromáticamente con el fondo. El borde, el indicador del valor y el foco mantienen sus colores. La necesidad de distinguir Hover y Active y la eficacia perceptiva requieren evaluación humana.

## Requisitos, recomendaciones e hipótesis

- **WCAG 2.2.** Revisar 1.4.11 para límites y estados visuales necesarios, 2.4.7 y 2.4.11 para foco visible y no oculto, 2.1.1 para teclado, 2.5.8 para tamaño o separación de objetivos y 4.1.2 para nombre, función y valor. Los controles aislados conservan sus tamaños nominales y requieren evaluar la excepción de separación en cada composición. El alcance de 2.4.13 corresponde al nivel AAA. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **Implementación.** Reservar en la composición el espacio de pintura y probar ancestros con recorte, texto ampliado y vecinos de otras filas. La variante compacta deja 6 px entre filas de al menos 20 px. Para Checkbox y Radio, con inicio visual a 2 px de la fila, resultan 10 px entre caras y la capa experimental de 14 px puede entrar en la caja vecina. En horizontal, una extensión superior a 12 px puede alcanzar la etiqueta. La separación real depende de los saltos de línea y de la disposición. Las escalas originales siguen disponibles.
- **Hipótesis.** Confirmar con personas usuarias la claridad de los valores persistentes, la diferencia Hover–Active y la lectura de la indisponibilidad. Aprobar color, opacidad, extensión y radio después de comprobar el foco y los vecinos. El contraste de 2,42:1 observado con Sand/300 opaco requiere revisión antes de su adopción. [Hallazgos](../audit/FINDINGS.md#task-005a1--selection-lab)

Quedan pendientes lectores de pantalla, tacto físico, Windows High Contrast, zoom real, espaciado de texto, overlays y recorte en patrones de producto, y evaluación perceptiva con personas usuarias. Las emulaciones y el escaneo automático acotan los resultados al laboratorio.

## Task 005A.5 · Disabled State Consolidation

Adaptive Candidate incorpora la configuración aprobada en la matriz, la vista estática y los ejemplos interactivos. Seleccionar Disabled deshabilita los controles Radix y conserva las selecciones hechas en vivo. Volver a Default recupera la interacción con esos valores. Cambiar «Valor inicial» o restablecer el ensayo inicia un ejemplo nuevo. Las comparaciones conservan la atenuación histórica.

| Control | Valor persistente | Señal sobre fondo transparente |
|---|---|---|
| Checkbox | Unchecked, Checked, Indeterminate | Contorno redondeado discontinuo, con interior vacío, check o guion según el valor |
| Radio | Unchecked, Checked | Contorno circular discontinuo, con interior vacío o punto sólido |
| Switch | Off, On | Track discontinuo en cápsula y thumb sólido sin borde propio, en la posición correspondiente |

El rol local `--disabled-control` usa `var(--neutral-700)`, alimentado por Neutral/700 (#625241) de la exportación existente. Se aplica al trazo de 1 CSS px y a los indicadores. La tinta de etiquetas y descripciones conserva su color y su opacidad. En colores forzados el candidato usa GrayText para las señales Disabled y mantiene el trazo y la posición. El movimiento reducido elimina la transición del thumb.

| Superficie | Neutral/700 frente al fondo |
|---|---:|
| Blanca (#FFFFFF) | 7,49:1 |
| Background, Neutral/50 (#FBFAF9) | 7,19:1 |
| Muted, Neutral/100 (#F5F2F0) | 6,72:1 |
| Sand/100 (#F0E1D0) | 5,85:1 |
| Sand/200 (#DFBE9A) | 4,27:1 |

El caso de Playwright de Disabled calcula los ratios de borde, thumb y etiqueta a partir de estilos computados y comprueba la misma tinta en los glifos y el punto de Radio. Para reproducirlo, usar el comando de validación anterior. El borde y el indicador apuntan a 3:1 y la etiqueta a 4,5:1 como objetivos voluntarios del sistema. WCAG 2.2 contempla excepciones para componentes inactivos en 1.4.3 y 1.4.11. Nombre, función y valor se evalúan por separado según 4.1.2. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

Los ratios describen colores sólidos sobre las cinco superficies del laboratorio. El antialiasing, la escala y la longitud aparente de los segmentos influyen en la lectura del contorno. Queda por validar su reconocimiento en los tamaños Maia, la distinción de los valores e indisponibilidad con personas usuarias, y los resultados en superficies de producto, paletas del sistema y lectores de pantalla.

## Task 005A.6 · Roles Disabled compartidos

El candidato adopta `--disabled-foreground` para el check, el guion, el punto y el relleno sólido del thumb, y `--disabled-border` para sus contornos discontinuos. Ambos roles comparten Neutral/700 en un módulo CSS de los laboratorios y sustituyen `--disabled-control`. La pintura aprobada en 005A.5 se conserva, con etiquetas y descripciones en su tinta habitual. En Sand/200, el valor de 4,27:1 corresponde a los indicadores y al perímetro frente a la superficie. La etiqueta conserva su objetivo de 4,5:1 con la tinta habitual. [Comparación con Button](BUTTON_LAB.md#task-005a6--cross-component-disabled-harmonization)

## Task 005B.4 · State Layers neutrales

Registro histórico del ensayo de unificación. La configuración actual se documenta en [005B.4.1](#task-005b41--state-layers-sand).

La revisión humana aprueba Neutral/100 (#F5F2F0) para Hover y Neutral/200 (#E7E1DA) para Active en Checkbox, Radio Group y Switch. Ambos se aplican al 100 % en una sola capa exterior de 4 CSS px sin desenfoque. La capa sigue el rectángulo redondeado, el círculo y la cápsula respectivos y permite que los eventos lleguen a los controles y etiquetas. Active sustituye a Hover. La matriz, las composiciones funcionales y «Restablecer ensayo» comparten el nuevo valor inicial. Los selectores de capa permiten reproducir Sand/100 y Sand/200 con los ajustes de 005A.3. Las comparaciones 005A.1 y 005A.2 conservan sus propios valores históricos.

El borde no seleccionado y el track Off conservan Sand/500 (#7C5327). El relleno seleccionado y el track On conservan Sea/500 (#0065B3). Los indicadores interiores y el thumb habilitado conservan White. El foco conserva Sea/500 sólido de 2 px con offset de 2 px. Disabled conserva fondo transparente, contorno discontinuo, valores en Neutral/700, thumb sólido y ausencia de capa.

| Adyacencia computada | Sand/500, borde o track Off | Sea/500, selección o lado interior del foco |
|---|---:|---:|
| White | 6,72:1 | 5,97:1 |
| Background, Neutral/50 | 6,44:1 | 5,73:1 |
| Muted, Neutral/100, y Hover | 6,03:1 | 5,36:1 |
| Neutral/200, Active | 5,17:1 | 4,60:1 |
| Sand/100 | 5,24:1 | 4,66:1 |
| Sand/200 | 3,83:1 | 3,40:1 |

Los indicadores blancos sobre Sea/500 dan 5,97:1 y el thumb blanco sobre Off da 6,72:1. El borde exterior del foco se mide frente al anfitrión, con un mínimo de 3,40:1 en Sand/200. El mínimo para el contorno habilitado en las superficies ensayadas es 3,83:1. Para Disabled, perímetro y señales de valor superan el objetivo voluntario de 3:1 en todas las superficies ensayadas. Los ratios se truncan a dos decimales y se comparan con el umbral sobre su valor completo. [WCAG 2.2 · Contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

La capa Hover coincide con Muted (1:1), tiene 1,06:1 sobre Background y 1,11:1 sobre blanco. Hover frente a Active da 1,16:1. Sobre Sand/100, Active se aproxima al anfitrión (1,01:1). La regresión mide estos pares como evidencia del contexto, sin convertir diferencias entre estados en umbrales WCAG. Para revisión humana quedan comparar una alternativa más distinguible solo cuando capa y anfitrión coinciden, o ajustar la superficie anfitriona en la composición. La evaluación con personas debe cubrir Default frente a Hover, Hover frente a Active, Enabled frente a Disabled y reconocimiento del valor con la capa ausente.

### Regresión conjunta 005B.4

```powershell
$env:BUTTON_BROWSER_CHANNEL = 'msedge'
# Si ya está abierto el servidor local de Next.js:
$env:BUTTON_BASE_URL = 'http://localhost:3000'
node node_modules/@playwright/test/cli.js test form-controls.spec.mjs selection.spec.mjs
```

Las 20 pruebas pasaron en Edge (Chromium). La suite comprueba estilos computados y contrastes, geometría y puntos de impacto, dimensiones, persistencia, etiquetas, navegación, regiones a 320 CSS px y emulación de tacto, colores forzados y movimiento reducido. En Select comprueba también portal, Arrow Keys, typeahead, Enter, Space, Escape y restauración del foco. Las capturas de las matrices se generan en los resultados de Playwright. La inspección visual de SelectItem sobre Muted confirma la pérdida del relleno Highlighted y la presencia separada de check y foco. Queda pendiente la validación técnica conjunta en composiciones de producto, con otros motores, paletas reales del sistema, lectores de pantalla y tacto físico. La inspección técnica y los valores medidos dejan abierta la validación perceptiva con personas. [Form Controls Lab](FORM_CONTROLS_LAB.md#task-005b4--selectitem-neutral-subtle) · [Hallazgos](../audit/FINDINGS.md#task-005b4--armonización-de-interacción)

## Task 005B.4.1 · State Layers Sand

La revisión humana recupera **Sand/100 (#F0E1D0) en Hover y Sand/200 (#DFBE9A) en Active** como valores predeterminados en las matrices, los ejemplos funcionales y «Restablecer ensayo». La capa es opaca, sin desenfoque y se extiende 4 CSS px siguiendo el rectángulo redondeado, el círculo o la cápsula. Active sustituye a Hover. Los selectores conservan Neutral/100 y Neutral/200 con la referencia 005B.4 para reproducir el ensayo anterior.

`--selection-hover-layer-color` y `--selection-active-layer-color` se resuelven desde la paleta existente dentro de Selection Lab. SelectItem conserva sus roles cromáticos en Form Controls Lab. La revisión de diseño prefirió Sand para la capa exterior estrecha y su relación con la identidad visual del sistema. [Decisión y principio de Perceptual Consistency](../DECISIONS.md#task-005b41--estrategias-cromáticas-independientes)

| Adyacencia computada | Sand/500, límite y track Off | Sea/500, selección y foco |
|---|---:|---:|
| Blanco | 6,72:1 | 5,97:1 |
| Background | 6,44:1 | 5,73:1 |
| Muted | 6,03:1 | 5,36:1 |
| Sand/100, anfitrión o capa Hover | 5,24:1 | 4,66:1 |
| Sand/200, anfitrión o capa Active | 3,83:1 | 3,40:1 |

Con los ratios truncados, el thumb blanco conserva 6,72:1 en Off y 5,97:1 en On. Los indicadores blancos sobre Sea/500 dan 5,97:1. El foco mantiene al menos 3,40:1 hacia el anfitrión y hacia la capa. Estos pares reproducen el resultado de 005A.3, con Sand/500 en el perímetro y la configuración Disabled consolidada después. Hover coincide con el anfitrión Sand/100 y Active con Sand/200 (1:1 en ambos casos). El límite, el valor y el foco conservan el contraste en esas superficies. [Regresión reproducible](#regresión-conjunta-005b4) · [Hallazgos](../audit/FINDINGS.md#task-005b41--regresión-de-las-state-layers-sand)

Las 20 pruebas de ambos laboratorios pasaron en Edge (Chromium). La regresión confirmó geometría y área operativa estables, persistencia de valor, Disabled, colores forzados y movimiento reducido en las condiciones ensayadas. Los casos de SelectItem confirmaron la pintura y la interacción de Neutral Subtle.

## Task 005B.5 · Regresión de Selection

Pasaron los diez casos existentes en Edge con las capas Sand restauradas. Las medidas confirman los pares persistentes y el foco de S005A2-01 a S005A2-03. Las evaluaciones perceptivas y de composición de producto siguen abiertas. [Regresión 005B.5 y reproducción](FORM_CONTROLS_VALIDATION_REPORT.md#17-regresión-de-selection)
