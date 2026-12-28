# Task 005B.5 · Form Controls Technical Validation

Validación del 7 de diciembre de 2026.

El seguimiento 005B.6 cierra el reflow del laboratorio y actualiza los bloqueos de Select y tematización. [Resultados de 005B.6](#task-005b6--resolución-técnica-y-estado-de-adopción)

## 1. Resumen ejecutivo

**Form Controls Lab — Requires further refinement.** Las 32 pruebas existentes pasan en Edge. De las seis comprobaciones complementarias, cinco pasan y una detecta un desbordamiento de la página a 320 CSS px en la matriz Maia. Además, el Select de Radix mantiene la selección visual y el valor al recorrer otras opciones, pero deja de exponer la opción persistente como seleccionada en el árbol accesible. Esto bloquea la adopción del patrón Select como contrato consolidado. Se puede iniciar Foundations Consolidation como investigación de roles, alcance de tokens y geometría. La adopción del laboratorio completo queda pendiente de resolver los bloqueos descritos abajo.

## 2. Alcance

Input, Textarea, SelectTrigger, SelectContent, SelectItem y composición de Field, Label, Description y Error. Regresión de Checkbox, Radio Group, Switch y Button por los roles Disabled y las convenciones de foco y geometría compartidas. Se compararon el Baseline Radix Maia y Adaptive Candidate en los ejemplos existentes.

## 3. Entorno y preflight

- Windows, Node 24.19.0, Edge 158.0.4370.61, Chromium de escritorio, 1280 × 900 CSS px salvo variaciones. Next.js 16.4.6, React/React DOM 19.3.1, CLI shadcn 4.23.1 y código Maia incorporado al repositorio, Tailwind CSS 4.3.5, radix-ui 1.8.1 y Select 2.4.1. Playwright 1.65.2, axe-core y su integración Playwright 4.14.1. Versiones comprobadas en los manifiestos locales y contrastadas con el lockfile.
- Punto de partida main en e9ad5f4 con cambios locales preexistentes en ambos laboratorios, las pruebas y la documentación. La rama de trabajo contiene 005B.4.1 como cambios locales. Selection recupera sus variables y tonos Sand. SelectItem conserva Neutral Subtle. Se revisó el historial con una excepción de safe.directory por comando.
- Se usó el servidor Next.js ya abierto en localhost:3000. No se encontró un informe independiente SELECTION_VALIDATION_REPORT.md. El registro histórico correspondiente está en SELECTION_LAB.md.
- Referencias históricas relevantes: contraste Maia de 4,42:1 en el placeholder del Select, ejemplo original Button 004C de 339 px, límites Sand/400 de S005A2-01, dudas perceptivas y de recorte S005A2-02/03 y desplazamiento de 40 px observado previamente durante la hidratación del valor largo en la matriz. Esta pasada verifica estabilidad una vez hidratado el laboratorio.

## 4. Metodología

Las matrices y el comparador se usaron para variar anfitrión, pintura alternativa y combinaciones estáticas. Los formularios y los Select funcionales ejercitaron pseudoestados, envío, foco, teclado y puntero reales. Playwright obtuvo estilos computados, medidas DOM, puntos de impacto, instantáneas de accesibilidad y capturas. Los colores computados se convierten a sRGB con Canvas, componiendo la transparencia sobre el fondo efectivo. Los ratios se truncan para presentar y se comparan con el umbral antes de redondear. La opacidad global y la fase de animación se comprueban por separado. El muestreo se hace sobre superficies planas, sin estimar antialiasing en las curvas. Las capturas son evidencia de la sesión automatizada. La emulación se registra como tal y se mantiene separada de la comprobación con tecnologías de asistencia y personas.

## 5. Configuración verificada

| Elemento | Configuración efectiva y estado de decisión |
| --- | --- |
| Input, Textarea, Trigger | Borde Sand/500, Hover Sea/500 en puntero con hover, Active con borde y outline Sea/500. Input y Textarea conservan el doble contorno en foco; el trigger lo pinta en Active y Focus-visible. |
| Invalid | Borde y outline Terracota/400 salvo el perfil automático en Sand/200, que usa /500. En Focus-visible, el outline pasa a Sea/500 y el borde sigue en error. El mensaje usa /400 donde alcanza 4,5:1 y /600 en Sand/100 y Sand/200. |
| Read-only y Disabled | Muted con borde sólido para solo lectura. Fondo transparente, Neutral/700, borde discontinuo, opacidad 1 y semántica nativa en Disabled. |
| SelectItem | Neutral/100 Highlighted, Neutral/200 Active, texto habilitado foreground de peso constante, check Sea/500 y outline interior Sea/500 de 2 px con offset −2 px. Neutral/700 en Disabled, incluido el check si ya estaba seleccionado. |
| Foundations | Atkinson Hyperlegible Next en el candidato, escala de Maia con campos e ítems de 14/20 CSS px en escritorio. Radios medidos de 26 px Input/Trigger, 14 px Textarea/Item y 18 px Content. Las alturas mínimas de Input/Trigger, el Textarea de dos líneas y el valor envuelto del trigger son adaptaciones locales. Se usan primitives Radix y wrappers Maia. Focus-visible del ítem se pinta independientemente del relleno Highlighted. |

Las afirmaciones iniciales del Lab sobre Active neutro, mensaje /600 general y peso de selección especial corresponden a iteraciones históricas. 005B.2 y 005B.4 describen la pintura vigente. DECISIONS mantiene pendientes la persistencia del doble contorno durante Focus, la geometría y los roles de error. Expanded cuenta con semántica y foco en el menú, sin una resolución visual del trigger aprobada.

## 6. Cobertura de estados

| Componente | Evidencia funcional | Evidencia simulada o pendiente |
| --- | --- | --- |
| Input / Textarea | Default, vacío, placeholder, contenido introducido, Hover, Active por mouse down, foco, foco durante teclado, Invalid en envío, Required. En Input se observó Invalid + Hover y el cambio al outline Sea/500 en foco visible. Solo lectura y Disabled presentes en formularios vivos. | La matriz cruza Invalid con Hover, Active, Focus y Focus-visible sobre distintos anfitriones. Quedan pendientes el autofill real y un cruce exhaustivo de Textarea Invalid con las modalidades de foco. |
| SelectTrigger | Vacío/lleno, cerrado/abierto, foco visible por Tab, Invalid enfocado/restaurado, Invalid + Expanded y Disabled con valor. Puntero verificado en emulación táctil. | La duración del Active del trigger con ratón está condicionada por la transferencia de foco y captura de puntero en Radix. La matriz permite inspeccionar su pintura. |
| SelectItem | Default, Highlighted por foco de Radix, Selected, Selected + Highlighted, Selected + Active por puntero, foco de teclado, Selected + foco y Disabled, incluso cuando el valor inicial está seleccionado y deshabilitado. | Disabled queda fuera de navegación y del hit test del ítem. Selected + Disabled se reproduce mediante el valor inicial. Active por teclado puede cerrar el menú en el mismo gesto. Los grupos etiquetados se revisaron en la API de Radix, ya que el ejemplo funcional usa una lista plana. |

## 7. Contraste efectivo

Ratios truncados. Plano interior Background = #FBFAF9. El ancho del contorno y la separación se consideran al identificar la adyacencia, de modo que el borde interior y el outline separado se comparan con las superficies que realmente tocan.

| Par / anfitrión | Blanco | Background | Muted | Sand/100 | Sand/200 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sand/500 · límite en reposo | 6,72 | 6,44 | 6,03 | 5,24 | 3,83 |
| Sea/500 · borde Hover y foco | 5,97 | 5,73 | 5,36 | 4,66 | 3,40 |
| Perímetro Invalid automático | 5,21 | 4,99 | 4,67 | 4,06 | 4,93 |
| Mensaje Invalid automático | 5,21 | 4,99 | 4,67 | 8,82 | 6,44 |
| Neutral/700 · Disabled transparente | 7,49 | 7,18 | 6,72 | 5,84 | 4,27 |

- En el formulario vivo, Input y Textarea con tinta normal dan 18,95:1 sobre Background. Placeholder de ambos y del Select vacío da 7,18:1. Select con valor usa foreground sobre el mismo fondo. Label y Description dan 19,76:1 sobre blanco. Solo lectura da 17,73:1 sobre Muted. El chevron en reposo usa Neutral/700 y da 7,18:1 al asentarse sobre Background. El contorno de SelectContent da 6,44:1 hacia dentro y 6,72:1 hacia blanco en el ejemplo instrumentado. Su identificación también cuenta con la superficie, el posicionamiento y el contenido.
- En la cara interior del campo, Invalid da 4,99:1 con /400 y 8,30:1 con /500. Forzar /400 sobre Sand/200 baja el perímetro exterior a 2,97:1. El ajuste automático usa /500 en dicho contexto. El texto sigue sujeto a 4,5:1 y usa /600 incluso en Sand/100, donde el borde /400 sí supera 3:1. El contorno Sea/500 conserva 5,97:1 hacia blanco y 3,40:1 hacia Sand/200 con error.
- SelectItem habilitado da 18,95:1 sobre Background, 17,73:1 en Highlighted y 15,22:1 en Active. El check y el lado interior del foco dan 5,73:1, 5,36:1 y 4,60:1 respectivamente. El lado exterior del foco contrasta con la lista, que en el ejemplo vivo es Background. Disabled da 7,18:1 en la lista real. Sand/200 simulado da 4,27:1 para texto y check, por debajo del objetivo voluntario de texto.
- Maia conserva el fallo esperado de axe-core en el placeholder de Select. El escaneo del candidato con errores visibles devuelve cero infracciones. Faltan una medición específica de las flechas de scroll y una muestra con rótulos de grupos en la lista. El umbral para elementos visuales necesarios de controles activos es 3:1 y el de texto normal, 4,5:1. En Disabled se mantienen como objetivos del proyecto, con la excepción normativa de controles inactivos. Se evalúa la información necesaria para identificar controles y estados; la diferencia de rellenos transitorios se mantiene como cuestión perceptiva. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Understanding Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

## 8. Identificación y recuperación de errores

Enviar el candidato vacío produce cuatro mensajes, activa aria-invalid y mueve el foco al primer campo. El correo inválido activa el mensaje de formato; cinco caracteres escritos en la contraseña activan la longitud mínima. Los mensajes concretan la acción esperada y se asocian junto con la ayuda mediante aria-describedby. Corregir y volver a enviar elimina la invalidación. Durante la primera corrección, el texto de error persiste hasta el siguiente envío según el código actual. La escritura editada se conserva. Maia usa validación nativa, y el candidato usa noValidate con ValidityState de Input y Textarea más el valor de Select. El output expone como status el resultado de envío. Los mensajes individuales son párrafos asociados, con icono decorativo y sin live region. Los anuncios reales, su frecuencia y la comprensión del momento de recuperación requieren lector de pantalla y personas usuarias. Aplican 3.3.1–3.3.3 y 4.1.3 a la información respectiva.

## 9. Interacción y semántica nativa

Se verificó escritura, selección y copia de solo lectura y pegado en correo, tipo email y password, autocomplete email y new-password en el DOM, y envío. Textarea admite edición multilínea y crecimiento por field-sizing; la variante de resize vertical conserva el valor y expone overflow interno. Arrastrar el tirador, la visibilidad efectiva del caret, la selección multilínea por teclado, IME, autofill con perfil real y menús del sistema quedan para comprobación manual.

## 10. Disabled y Read-only

Los ejemplos son HTML nativo salvo la composición Radix de Select, con su control auxiliar. El envío incluye reference e history, omite archive y previous, y conserva los valores visibles. La prueba de copia confirma la disponibilidad del campo de solo lectura y las aserciones verifican foco y fondo Muted. Disabled conserva el borde discontinuo y descarta pintura interactiva. El comparador cambia la disponibilidad durante la sesión y mantiene el contenido Filled en Disabled; esa muestra permite inspeccionar los atributos y la pintura. Queda por probar el cambio dinámico en un formulario vivo que ya tenga el foco, valor editado y error. El patrón Select carece de estado read-only.

## 11. Select

El combobox expone nombre, valor, Required, Invalid y Expanded. ArrowDown, Space y Enter abren el menú con foco en una opción. Flechas, Home/End y typeahead permiten navegar y saltar la opción Disabled. Enter/Space confirman, Escape conserva el valor y ambos caminos devuelven el foco al trigger. La prueba táctil emulada abre y confirma Chat. El portal sigue mostrando el check de la selección al recorrer otras opciones. La instantánea y el atributo DOM de Radix revelan que aria-selected se vuelve false en esa opción al desplazarle el foco, reproducible en 2.4.1. Evaluar el resultado con lectores de pantalla y una primitive o versión que preserve la selección accesible. [Radix Select](https://www.radix-ui.com/primitives/docs/components/select)

## 12. Portal y herencia

El candidato posiciona con Popper y align start. El contenedor del portal se monta bajo body, fuera del panel. Content adjunta explícitamente sus clases de fuente y tokens; en el menú se leen input #7C5327, popover #FBFAF9, ring #0065B3 y los dos roles Neutral. Se conservan el borde sólido, radio de 18 px, check y foco interior. Maia usa item-aligned y hereda Inter, popover global blanco, realce accent y anillo global; carece del borde explícito del candidato. La prueba estrecha abre el candidato dentro del viewport horizontal y navega de la primera a la última opción. El límite de altura activa scroll en listas largas para el viewport. La relación con overlays apilados, clipping por composición y un contenedor de portal por tema siguen pendientes. Las preferencias locales que solo se hereden de un panel requieren un mecanismo que también alcance el portal.

## 13. Geometría y foco

En 1280 CSS px se midieron 510 × 36 px en Input/Trigger y 510 × 66 px en Textarea vacío; el ítem de una línea mide 36 px de alto. Los targets medida y puntos de impacto se mantienen en Hover y Active de Input/Textarea. El borde interior de 1 px y el outline de 2 px con separación de 2 px extienden la pintura 4 px por lado. El área visual exterior queda fuera del target. La prueba conserva como mínimo 4 px hacia etiqueta, descripción, error y borde del panel en los casos medidos. El borde y la caja de Input Invalid + Focus y después de retirar el foco coinciden. El outline cambia de tinta y mantiene la forma, por lo que reconocer el foco entre esos dos estados sigue dependiendo del color en el perímetro. Mensaje e icono mantienen identificable el error. Los targets principales medidos superan 24 × 24 CSS px. Las excepciones de espaciado y control equivalente requieren evaluar vecinos y composiciones densas, en particular para Selection. Se observó el foco dentro del menú y de las composiciones probadas; queda por comprobar su obstrucción en overlays de producto. [WCAG 2.2 · Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) · [Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

## 14. Resiliencia responsive

| Condición | Resultado |
| --- | --- |
| 320 × 480 CSS px, Standard Light | La página mide 585 px de scroll horizontal para 320 px disponibles. La matriz incluye un trigger Maia con valor largo cuyo borde derecho alcanza 584,53 px. La prueba continúa y verifica navegación por las ocho opciones y selección del valor largo en el candidato. El Input con texto largo permite scroll interno; el Textarea con palabra de 120 caracteres y segunda línea ajusta su contenido. |
| Raíz al 200 %, 1280 CSS px | Pasan los chequeos de ancho, navegación, valor largo e interacción del formulario. Es una aproximación CSS al escalado de texto. |
| Espaciado 1.4.12 aplicado de forma independiente | Pasan los chequeos de ancho y operación con interlínea 1,5, separación de letras .12em, palabras .16em y párrafos 2em. |
| Estrés combinado histórico reproducido | Pasa el caso a 320 CSS px con escalado CSS, espaciado, colores forzados y movimiento reducido. Su medición inicial de ancho en colores forzados y la comprobación posterior del candidato tienen cobertura distinta del caso Standard Light. |

El conjunto incluye etiquetas y ayudas largas existentes, errores de envío, una cadena sin espacios, Textarea multilínea y ocho opciones de Select. Quedan pendientes un formulario denso dentro de un contenedor con recorte, listas mayores, descripciones y errores extremos, y zoom real. [WCAG 2.2 · Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) · [Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)

## 15. Preferencias y tecnología de asistencia

Forced colors emulado conserva mensaje de error y su icono, borde discontinuo de Disabled, check Selected y outline de opción. Movimiento reducido suprime la animación del menú. Hover none se verificó con contexto táctil emulado. Las pruebas ejercitan puntero y teclado y observan nombre, roles, valores y estados en el árbol accesible. Quedan por comprobar las paletas de Windows High Contrast, ajustes externos de tipografía, otros motores, tecnología de asistencia y tacto físico.

## 16. Composición Field

Se comprobó unicidad de IDs, asociación de Label, nombres de controles, Required y descripciones con ayuda y error para Input, Textarea y Select. El indicador visible «(obligatorio)» está oculto al árbol para que la semántica del control aporte Required. El orden vertical es etiqueta, control, ayuda y error. Checkbox y Switch usan Field horizontal y descripción asociada. Radio usa fieldset con legend más un radiogroup con nombre equivalente y descripción asociada; el doble nivel de agrupación merece escucha real por posible repetición. Las pruebas de Selection cubren activación de etiquetas. Esta revisión inspeccionó la composición local y su árbol, con activación específica de Label en Field pendiente para cada tipo.

## 17. Regresión de Selection

Diez pruebas pasan. La configuración efectiva y el reset conservan Sand/100 para Hover y Sand/200 para Active al 100 %, una capa exterior de 4 CSS px y forma ajustada a Checkbox, Radio y Switch. El borde Sand/500, el track Off, el valor Sea/500, Neutral/700 Disabled y el foco independiente se conservan. Hover y Active coinciden cromáticamente con sus anfitriones homónimos, con contraste de 1:1 del relleno transitorio y sin pérdida de los pares persistentes.

- **S005A2-01.** El borde y track Off corregidos con Sand/500 conservan 5,24:1 sobre Hover y 3,83:1 sobre Active.
- **S005A2-02.** Thumb blanco frente al track Off da 6,72:1. Thumb y selección blanca sobre Sea/500 dan 5,97:1. El reconocimiento de posición y valor sigue abierto para personas usuarias.
- **S005A2-03.** Foco de 2 px separado 2 px mantiene 4,66:1 frente a Hover y 3,40:1 frente a Active. Las pruebas densas exponen holguras pequeñas. Siguen abiertos recorte en composición real, superposición y antialiasing.

La pasada no detectó regresiones en las condiciones cubiertas de Selection o Button. [Resultados históricos de Selection](SELECTION_LAB.md#task-005b41--state-layers-sand)

## 18. Resultados y reproducción

| Suite | Pasan | Fallan | Observación |
| --- | ---: | ---: | --- |
| form-controls.spec.mjs | 10 | 0 | axe registra el fallo histórico Maia como resultado esperado. |
| selection.spec.mjs | 10 | 0 | Incluye axe y regresión de Sand. |
| button.spec.mjs + button-resilience.spec.mjs | 12 | 0 | Incluye roles Disabled, geometría, casos históricos, foco y preferencias. |
| form-controls-technical.spec.mjs | 5 | 1 | Reflow Standard Light de la página completa. El caso registra el desbordamiento y continúa verificando el Select del candidato. |
| **Total** | **37** | **1** | Edge con el servidor local de Next.js. |

Desde la raíz, con el servidor ya arrancado en el puerto indicado:

```powershell
$env:BUTTON_BASE_URL = 'http://localhost:3000'
$env:BUTTON_BROWSER_CHANNEL = 'msedge'
node node_modules/@playwright/test/cli.js test form-controls.spec.mjs selection.spec.mjs button.spec.mjs button-resilience.spec.mjs --reporter=list --output=test-results/task-005b5
$env:PLAYWRIGHT_JSON_OUTPUT_NAME = 'test-results/task-005b5-evidence.json'
node node_modules/@playwright/test/cli.js test form-controls-technical.spec.mjs --reporter=list,json --output=test-results/task-005b5-technical
```

En ausencia de servidor, quitar BUTTON_BASE_URL permite que Playwright lance Next en 3104. Se puede usar Chromium de Playwright quitando BUTTON_BROWSER_CHANNEL si ese navegador está instalado. Las capturas reproducibles se guardan bajo test-results. El informe JSON contiene los adjuntos de contrastes, geometría, árbol accesible y diagnóstico de reflow. En el comparador, seleccionar la superficie y pulsar «Medir estilos y contraste». En la matriz de opciones, usar «Medir contraste de SelectItem». Para separar resultados de candidato y Maia, mantener los selectores de modelo usados en las pruebas.

## 19. Hallazgos

| ID y tipo | Componente, estado y anfitrión | Reproducción y evidencia | Esperado, impacto y resolución sugerida | WCAG | Bloquea consolidación / estado |
| --- | --- | --- | --- | --- | --- |
| F005B5-01 · Normative accessibility issue / Geometry issue | SelectTrigger Maia, valor largo Disabled e Invalid simulado, matriz Standard Light | Abrir el laboratorio a 320 × 480 CSS px. La caja larga llega a x=584,53 y la página tiene scrollWidth 585. Adjuntos reflow-overflow. | El contenido de la matriz debería ser operable sin desplazamiento en dos ejes. Aislar el ancho intrínseco en la composición comparativa y repetir la prueba con Maia intacto como referencia. | 1.4.10 | Sí, para el laboratorio completo. Reproducido en Edge. |
| F005B5-02 · Semantic issue | SelectItem, Selected fuera de foco, popover Background | Seleccionar Correo electrónico, reabrir y pulsar ArrowDown. El check sigue visible y data-state sigue checked; aria-selected cambia a false. El código instalado calcula isSelected && isFocused. | La selección persistente debería seguir disponible programáticamente al explorar otras opciones. Revisar la primitive con AT y contrastar el comportamiento de versiones compatibles antes de adoptar. | 4.1.2 | Sí, para Select. Reproducido en árbol/DOM; anuncios pendientes. |
| F005B5-03 · Perceptual hypothesis | Input, Textarea y Trigger, Invalid con y sin Focus-visible, blanco y anfitriones del comparador | Enviar vacío y mover el foco con Tab. El outline de la misma geometría cambia de Terracota a Sea y el error sigue identificado mediante icono y texto. | El foco debe seguir siendo identificable en formularios con varios errores. Si la revisión encuentra confusión, evaluar una geometría de foco diferenciada con aprobación humana. | 1.4.1 y 2.4.7, aplicabilidad a confirmar perceptivamente | Pendiente para ratificar geometría, permite investigación. |
| F005B5-04 · Voluntary design target not achieved | Disabled de campos e ítem, Sand/200 | Elegir Sand/200 y Disabled en comparador y matriz. Neutral/700 da 4,27:1. | Objetivo voluntario 4,5:1 de texto; el contorno/check supera 3:1. Documentar el límite de uso y revisar en composición real. | Excepción de inactivos en 1.4.3/1.4.11 | No. Límite reproducido. |
| F005B5-05 · Architecture issue | SelectContent abierto desde el tema local | Abrir y comprobar que el wrapper Popper cuelga de body. La clase adjunta repone fuente y variables; los valores dependientes del árbol anfitrión quedarían fuera. | Menú y trigger deben seguir las mismas preferencias incluso al combinarse. Definir y probar alcance del tema y portal en Foundations antes de generalizar. | — | Sí, para adoptar el contrato de tematización. Riesgo arquitectónico documentado. |
| F005B5-06 · Perceptual hypothesis | SelectTrigger Expanded, Background sobre blanco | Abrir con Space desde Focus-visible. El foco va al ítem y el trigger pierde su outline de foco; conserva el de error si está inválido. | Resolver la pintura de apertura en revisión de diseño y validar reconocimiento con personas. El menú y aria-expanded ya expresan apertura. | — | No para explorar Foundations. Decisión abierta. |
| F005B5-07 · Normative accessibility issue histórico | SelectTrigger Maia vacío, blanco compuesto con input/30 | Ejecutar el caso de envío y comparar el escaneo separado del Baseline. axe detecta color-contrast, documentado a 4,42:1. | Placeholder de texto normal debe alcanzar 4,5:1. Mantener el caso documentado como referencia de Maia. | 1.4.3 | No para el candidato. Fallo histórico. |
| F005B5-08 · Functional issue potencial / Manual validation pending | Field con error corregido, blanco | Enviar vacío, editar y observar el estado antes de reenviar. El mensaje anterior persiste hasta el siguiente submit. | Confirmar que el momento de recuperación se entiende y que los anuncios no son excesivos. Mantener la política de envío hasta que una revisión humana decida su evolución. | 3.3.1 y 3.3.3 como criterios de evaluación | No. Comportamiento reproducible, impacto pendiente. |
| F005B5-09 · Perceptual hypothesis | SelectItem Highlighted sobre Muted simulado; Selection Hover/Active en Sand homónimo | Ajustar cada anfitrión en las matrices. El relleno y el anfitrión coinciden, 1:1. Las señales persistentes medidas se conservan. | Evaluar la detección del feedback transitorio en contexto. Mantener abierta su eficacia perceptiva. | — | No. Límite contextual, sin regresión nueva. |
| F005B5-10 · Manual validation pending | Field/Radio Group, controles nativos, portal y preferencias reales | Ejecutar guiones del apartado siguiente. La evidencia actual es DOM, árbol de Edge y emulación. | Confirmar anuncios, comandos, visibilidad y operación en la configuración real; comprobar repetición de legend y nombre de grupo. | 1.3.1, 2.4.7, 2.4.11, 4.1.2 y 4.1.3 según caso | No para investigar. Pendiente para ampliar la evidencia. |

## 20. Backlog manual

1. Con lector de pantalla y teclado, enviar vacío, recorrer errores, corregir y enviar. Registrar etiqueta, Required, descripción, Invalid, estado de solo lectura y anuncios de output. Abrir Select, mover foco fuera de la opción seleccionada y verificar qué anuncia. Escuchar el doble nivel de agrupación de Radio.
2. En Edge, Firefox y Safari, repetir a 200 % de texto, zoom real, 320 CSS px y espaciado 1.4.12. Verificar el baseline comparativo, caret, selección múltiple, autopaste, autofill con perfil de prueba y arrastre del tirador de Textarea.
3. En Windows High Contrast real y en dispositivos táctiles físicos, confirmar error con y sin foco, check Selected y Disabled. Revisar flechas de scroll, grupos etiquetados, listas extensas y comportamiento cerca de los bordes del viewport.
4. En formularios densos y overlays, medir obstrucción, recorte, orden del foco y alcance de los tokens del portal. Variar Enabled, Read-only y Disabled con un valor ya editado y foco presente.
5. Con personas usuarias, evaluar foco sobre error, percepción de Expanded, distinción de selección y resaltado, capas transitorias coincidentes y reconocimiento de Disabled. Mantener abiertas S005A2-02 y S005A2-03.

## 21. Consolidation readiness

| Componente | Estado | Motivo |
| --- | --- | --- |
| Input y Textarea | Ready for consolidation with documented limitations | Evidencia de edición, contraste y envío en Edge. Falta ratificar foco con error y completar casos manuales y multimotor. |
| Field, Label, Description y mensajes | Ready for consolidation with documented limitations | Asociación y recuperación comprobadas. Quedan anuncios, agrupación y reconocimiento del momento de corrección. |
| SelectTrigger | Requires further refinement | Reflow de la composición comparativa y tratamiento Expanded abierto. |
| SelectContent | Requires further refinement | Portal funcional en el laboratorio; falta contrato de alcance de preferencias y validación en overlays. |
| SelectItem | Requires further refinement | Selección persistente visual con pérdida de aria-selected fuera de foco. |
| Checkbox, Radio Group, Switch y Button | Ready for consolidation with documented limitations | Suites relevantes pasan. Permanecen las limitaciones perceptivas, de AT y de composición documentadas. |

## 22. Recomendaciones

Investigar roles separados para selección, foco, perímetro, texto de error y Disabled. Registrar anfitrión y alcance del tema como dimensiones independientes de cada rol. Priorizar el reflow del comparador y la semántica persistente del Select antes de promover esos patrones. Resolver Expanded y el foco en Invalid mediante revisión humana con la evidencia de interacción. Preservar el tratamiento de validación tras submit hasta que esa revisión evalúe comprensión y anuncios.

### Fuentes

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) establece los requisitos normativos y sus excepciones. [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/) aporta las explicaciones informativas.
- [Radix Select](https://www.radix-ui.com/primitives/docs/components/select) y la implementación instalada de @radix-ui/react-select 2.4.1, particularmente SelectItem, SelectContent y el select auxiliar. [Paquete publicado](https://www.npmjs.com/package/@radix-ui/react-select/v/2.4.1)
- [React 19.3 · Input](https://react.dev/reference/react-dom/components/input), [Tailwind 4.3 · field-sizing](https://tailwindcss.com/docs/field-sizing) y [shadcn 4.23.1](https://github.com/shadcn-ui/ui/releases/tag/shadcn%404.23.1). La referencia Maia efectiva es el [código incorporado](../../components/ui/) y el [lockfile](../../pnpm-lock.yaml).

## Task 005B.6 · Resolución técnica y estado de adopción

### F005B5-01 · Reflow de la composición Maia

Reproducción en Edge a 320 × 480 CSS px en Standard Light. La prueba retiene las solicitudes de scripts de Next en una única navegación hasta medir HTML y CSS con las fuentes listas. Al liberar los scripts, espera la aparición del valor largo en los triggers Disabled e Invalid + Focus-visible simulado.

| Medida en CSS px | Original antes de hidratar | Original hidratado | Corregido antes de hidratar | Corregido hidratado |
|---|---:|---:|---:|---:|
| Ancho del viewport | 320 | 320 | 320 | 320 |
| `scrollWidth` del documento | 320 | 585 | 320 | 320 |
| Pista del Field | 258 | 553,53 | 258 | 258 |
| Ancho del trigger con valor largo | 48 | 553,53 | 48 | 258 |
| Borde derecho del trigger | 79 | 584,53 | 79 | 289 |
| Altura del trigger | 36 | 36 | 36 | 76 |

El panel conserva 288 px de ancho y 258 px interiores. El wrapper original usa `w-fit`, flex, `white-space: nowrap`, altura fija y valor limitado a una línea. Al montar Radix el texto del ítem en el trigger, el contenido de una línea aporta 553,53 px de ancho con el icono, gap, bordes y padding de Maia. El Field ya tenía mínimo cero, pero su pista implícita admite el mínimo intrínseco del hijo. El auto-fit exterior ya ajusta correctamente el panel. El desbordamiento de la página surge al combinar esa referencia con la pista interior de la composición.

El ajuste local fija una pista `minmax(0, 1fr)` para Field vertical dentro de los paneles Maia, acota el trigger con `max-inline-size: 100%` y mínimo cero y permite al valor flex encogerse y envolver. Retira el clamp y conserva la altura nominal de 36 px en el caso de una línea, con crecimiento para mostrar las tres líneas del valor largo. Se conserva el wrapper común, sus props y su pintura Maia. El candidato conserva su tratamiento anterior por ancho completo y altura mínima. El texto sigue apareciendo al hidratar, con crecimiento vertical medido. La corrección cierra el desbordamiento horizontal en las condiciones de Edge ensayadas. Zoom real y otros motores siguen pendientes. [Wrapper de referencia](../../components/ui/select.tsx) · [Estilos locales](../../app/lab/form-controls/form-controls.module.css)

### F005B5-02 · Selección confirmada y exploración en Radix 2.4.1

La prueba registra valor confirmado, texto del trigger, instantáneas de trigger y listbox, foco DOM, `data-highlighted`, `data-state`, `aria-selected`, check visible y valor de `FormData` por transición. El último paso captura `FormData` en el evento de envío válido del formulario.

| Paso | Foco y resaltado | Opción confirmada, check y árbol | Trigger y formulario |
|---|---|---|---|
| Elegir Correo electrónico con Enter | Vuelve al trigger | Lista cerrada | Árbol del combobox y DOM con Correo electrónico, `email` en FormData |
| Reabrir con Space | Correo electrónico | Checked, check visible, `aria-selected=true` y opción seleccionada en el árbol | Texto del trigger conservado en DOM, `email` |
| ArrowDown | Correo postal, salta Teléfono Disabled | Correo electrónico sigue checked y con check. Su `aria-selected=false` y el árbol pierde la marca de selección. Postal está unchecked y sin selección | Mismo texto y `email` |
| ArrowUp | Correo electrónico | Vuelve la marca accesible a la opción con check | Mismo texto y `email` |
| ArrowDown y Escape | Postal durante exploración, trigger tras cerrar | Correo electrónico pierde la marca accesible durante la exploración. El menú se cierra | El árbol del combobox vuelve a mostrar Correo electrónico, `email` |
| Reabrir y confirmar Postal | Primero Email, luego Postal y finalmente trigger | El check cambia al confirmar. Al reabrir, Postal recibe foco, check y selección accesible | Árbol cerrado y DOM muestran el valor largo. `post` en FormData y en el evento de envío |

El foco DOM y Highlighted identifican qué opción se explora. La exploración conserva el valor hasta confirmación. La primitive usa `isSelected && isFocused` para `aria-selected`, mientras `data-state` y el ItemIndicator derivan del valor confirmado. Radix aplica `hideOthers` a la lista abierta. Durante la exploración, el trigger queda fuera de su instantánea accesible. El texto conservado en DOM y el select auxiliar de formulario no garantizan acceso al valor desde un lector de pantalla en esa fase. [API de Select](https://www.radix-ui.com/primitives/docs/components/select) · [Código de Select](https://github.com/radix-ui/primitives/blob/main/packages/react/select/src/select.tsx)

### Upstream y normas

El comentario de Radix atribuye la condición al tartamudeo de VoiceOver. Una comparación aislada de los artefactos publicados en npm encontró la misma condición en 1.0.0, 2.3.8, 2.4.1, 2.4.2 y 2.4.3. El bundle de 1.0.0 conserva también el comentario. El primer commit que introdujo la condición y el guion original de VoiceOver quedan sin identificar. Los manifiestos de 2.3.8 y 2.4.x declaran peers compatibles con React y React DOM 19. Se inspeccionaron los bundles en memoria. Dado que conservan la condición, las versiones alternativas quedan descartadas como corrección de este hallazgo en la comparación estática. [1.0.0](https://www.npmjs.com/package/@radix-ui/react-select/v/1.0.0) · [Historial de Select](https://github.com/radix-ui/primitives/blob/main/packages/react/select/CHANGELOG.md) · [Versiones publicadas](https://www.npmjs.com/package/@radix-ui/react-select?activeTab=versions)

La incidencia #4110 documenta un problema distinto de anuncios de posición en VoiceOver al abrir sin preselección y remite a #4109 y a la propuesta #4112. #4250 documenta la interacción de `hideOthers` con el foco inicial del trigger en Chromium. PR #3960 modifica el valor vacío y su relación con el placeholder. Estos antecedentes muestran qué interacciones son sensibles a cambios en foco, atributos y valor. Ninguno aporta una resolución confirmada de F005B5-02. El comportamiento se clasifica como decisión deliberada de interoperabilidad con una discrepancia semántica observada. [#4110 y PR relacionados](https://github.com/radix-ui/primitives/issues/4110) · [#4250](https://github.com/radix-ui/primitives/issues/4250) · [PR #3960](https://github.com/radix-ui/primitives/pull/3960)

WAI-ARIA 1.2 define la semántica de `option`, `aria-selected` y `combobox`. `aria-selected=false` comunica que el elemento seleccionable no está seleccionado. WCAG 2.2 4.1.2 exige determinación programática y disponibilidad de cambios de nombre, rol, estado y valor en los términos del criterio. APG es orientación informativa. Listbox distingue foco y selección y admite modelos según el widget. Combobox describe la selección que sigue al foco en su popup de lista. El ejemplo select-only mantiene el foco DOM en el combobox con `aria-activedescendant` y representa la opción explorada con `aria-selected` sin confirmarla hasta el gesto correspondiente. Radix enfoca opciones directamente, conserva el valor hasta confirmación y deja todas las opciones sin marca accesible durante parte de la exploración. Esa diferencia y la semántica de `false` justifican el hallazgo. La evidencia disponible no basta para concluir un incumplimiento de 4.1.2 del control completo en las combinaciones objetivo. [WAI-ARIA · option](https://www.w3.org/TR/wai-aria/#option) · [aria-selected](https://www.w3.org/TR/wai-aria/#aria-selected) · [WCAG 2.2 · 4.1.2](https://www.w3.org/TR/WCAG22/#name-role-value) · [APG Listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) · [APG Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) · [Ejemplo select-only](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/)

| Alternativa | Evaluación y condiciones |
|---|---|
| A · Conservar Radix 2.4.1 | Se aplica durante la investigación. Trigger cerrado y opción confirmada al reabrir exponen el valor en el árbol. Hay un vacío semántico al explorar otras opciones y falta verificar qué puede recuperar la persona por voz. |
| B · Versión upstream compatible | Los bundles comparados conservan la condición. Evaluar aisladamente una versión futura si cambia el mecanismo y comprobar foco, navegación, anuncios, envío, tacto y Disabled frente a 2.4.1. |
| C · Corrección local mediante API | El wrapper reenvía props y `Select.Item` aplica `...itemProps` después del atributo interno. Un valor controlado permitiría calcular el atributo persistente. El contrato de foco, teclado, puntero y envío seguiría en Radix en principio. Los anuncios podrían recuperar el problema que motivó la condición. Una comparación aislada exigiría probar foco y cancelación, cambio único de valor, envío, táctil y salto de opciones Disabled. Se conserva la semántica instalada hasta contar con esa evidencia. |
| D · Otra primitive o HTML nativo | Una primitive distinta implicaría portar estilos, menú y portal, teclado, typeahead, validación, valores y pruebas de interoperabilidad. Un `select` nativo delega operación y compatibilidad en plataforma, con límites de pintura de lista, geometría, estados y comportamiento de apertura según navegador y sistema. Sirve de referencia manual para comparar anuncios, especialmente en móvil. |

**F005B5-02 sigue bloqueando la adopción de Select.** La automatización puede contrastar árboles, estados, foco, persistencia, envío y emulación de tacto. Falta escuchar con VoiceOver y Safari (macOS e iOS), NVDA con Edge y Firefox, y JAWS con Chrome o Edge. Registrar al abrir con y sin valor, al explorar en ambas direcciones, al regresar al confirmado, cancelar, confirmar y enviar. Anotar si puede recuperarse el valor previo durante exploración, si se distinguen opción actual, confirmada e indisponible y si hay anuncios entrecortados, repetidos o ausentes. Incluir tacto físico. Estas comprobaciones quedan pendientes.

### F005B5-05 · Traspaso de tematización

En el flujo funcional, SelectContent del candidato conserva su portal a `body` con clase explícita de fuente y variables. El tema local del panel y las preferencias de ámbitos anidados requieren un contrato de resolución. El alcance, la precedencia, High Contrast, Low Cognitive Load y los overlays pasan a Task 006 como requisito y bloqueo para adoptar la tematización. [Requisitos y alternativas de Foundations](../research/FOUNDATIONS_REQUIREMENTS.md#f005b5-05--alcance-de-tema-y-portal)

### Resultados y reproducción de 005B.6

| Suite | Pasan | Fallan |
|---|---:|---:|
| form-controls.spec.mjs | 10 | 0 |
| form-controls-technical.spec.mjs | 8 | 0 |
| selection.spec.mjs | 10 | 0 |
| button.spec.mjs + button-resilience.spec.mjs | 12 | 0 |
| **Total** | **40** | **0** |

Edge, Windows, Node 24.19.0 y Next local. La pasada completa confirma el reflow de Standard Light, el escalado CSS al 200 %, el espaciado y el estrés combinado histórico. Las aserciones de contraste histórico del placeholder Maia y del Destructive Maia siguen registrando las infracciones esperadas. Cero regresiones nuevas en la cobertura ensayada. Los dos casos añadidos también pasaron en una repetición focalizada que incluye el último paso de envío real. La discrepancia semántica se caracteriza como resultado observado y permanece abierta.

```powershell
$env:BUTTON_BASE_URL = 'http://localhost:3000'
$env:BUTTON_BROWSER_CHANNEL = 'msedge'
$env:PLAYWRIGHT_JSON_OUTPUT_NAME = 'test-results/task-005b6-evidence.json'
node node_modules/@playwright/test/cli.js test form-controls.spec.mjs form-controls-technical.spec.mjs selection.spec.mjs button.spec.mjs button-resilience.spec.mjs --reporter=list,json --output=test-results/task-005b6
```

La prueba histórica conserva la igualdad entre ancho visible y ancho de scroll. El caso nuevo registra ambas fases en `maia-hydration.json`. La secuencia de semántica y envío guarda `radix-select-semantics.json`. Los adjuntos están en el informe JSON de Playwright.

**Component Research — Ready for Foundations Investigation with outstanding component blockers.** La corrección de reflow habilita el cierre técnico de la comparación en las condiciones verificadas. Select y la tematización de portales mantienen sus bloqueos de adopción. Los casos perceptivos F005B5-03, 06, 08 y 09 quedan abiertos. Disabled conserva el límite voluntario de 4,27:1 en Sand/200. La publicación y adopción en producción quedan sujetas a comprobaciones manuales, multimotor, de producto y con personas. [Síntesis conjunta](../research/COMPONENT_RESEARCH_SUMMARY.md)
