# Form Controls Lab

**Task 005B.2 · Interacción y validación refinadas · Validación técnica y perceptiva en curso**

El [laboratorio](../../app/lab/form-controls/page.tsx) (`/lab/form-controls`) compara los componentes instalados de Maia con un primer candidato para Input, Textarea y Select. El comparador y la matriz muestran simulaciones estáticas. Los formularios ejercitan el comportamiento del navegador y de Radix, incluidas las combinaciones con errores. Los archivos históricos aportan la paleta y una matriz de Button. No hay una matriz histórica de Form Controls.

## Baseline Radix Maia

La referencia es el código instalado por Task 001 con shadcn 4.23.1, preset `bbVJxYW` (`radix-maia`). Select usa `radix-ui` 1.8.1 y `@radix-ui/react-select` 2.4.1 según el lockfile. El paquete local confirma el select auxiliar para formularios, el portal, la gestión de foco y el estado de cada opción. [Origen de la instalación](../DECISIONS.md#task-001--referencia-de-shadcnui) · [Lockfile](../../pnpm-lock.yaml)

| Anatomía y API | Geometría y tipografía | Pintura y estados |
| --- | --- | --- |
| [Input](../../components/ui/input.tsx). Wrapper de `input` que pasa props nativas como `type`, `required`, `readOnly`, `disabled`, `name`, `minLength` y `autoComplete`. | `h-9`, ancho completo con mínimo cero, `rounded-4xl`, `px-3 py-1`. Texto base que pasa a `text-sm` desde `md`. | Borde `input` y superficie `input/30`, placeholder `muted-foreground`. Foco con borde `ring` y anillo de 3 px al 50%. Disabled usa 50% y `pointer-events-none`. Incluye estilos nativos de archivo fuera del alcance del ensayo. |
| [Textarea](../../components/ui/textarea.tsx). Wrapper de `textarea` con props HTML. | Ancho completo, `min-h-16`, `rounded-xl`, `px-3 py-3`, texto base → `text-sm` en `md`. Usa `field-sizing: content` y desactiva el tirador de redimensionado. | Comparte tokens de fondo, borde, placeholder, foco y error con Input. Disabled usa 50% y cursor de indisponibilidad. El crecimiento depende del soporte de `field-sizing`. |
| [Select Trigger](../../components/ui/select.tsx). Root gestiona valor, apertura, required, disabled y name. Trigger expone combobox y el slot Value representa el valor o placeholder. Icono Lucide decorativo. | `w-fit`, sin salto de línea, valor limitado a una línea, alturas 36/32 CSS px a 16 px raíz, `rounded-4xl`, `px-3 py-2`, `gap-1.5`, texto pequeño e icono de 16 px. | Comparte el borde, superficie, anillo, error y opacidad de los campos. Placeholder por `data-placeholder`. Hover de superficie `input/50` en oscuro. `aria-expanded` representa apertura. Read-only queda limitado a Input y Textarea. |
| Select Content. Portal a body, Content por defecto `item-aligned`, Viewport, flechas de scroll y agrupación opcional. | Mínimo `min-w-36`, radio `rounded-2xl`, altura máxima declarada mediante variable Radix. La disponibilidad de viewport sigue el posicionamiento efectivo. | `popover`, `popover-foreground`, sombra `2xl`, anillo `foreground/5`. Animaciones de 100 ms y desplazamientos según el lado para popper. |
| Select Item. ItemText, indicador Check, opción y estado disabled. | Radio `rounded-xl`, texto pequeño, `py-2 pr-8 pl-3`. Reserva 16 px para el indicador. | `focus` usa `accent` y `accent-foreground`. Disabled aplica 50% y bloquea eventos de puntero. `data-state=checked` expresa selección persistente y `data-highlighted` refleja el foco. En 2.4.1 `aria-selected` depende de selección y foco. |
| Field. Ausente de `components/ui`. | El laboratorio incluye el subconjunto de composición de shadcn y reutiliza Label. Los campos simples se presentan en vertical y Checkbox y Switch en horizontal. Radio Group tiene leyenda y nombre propio. | Label enlaza el control por ID. La descripción y el error se asocian en ese orden con `aria-describedby`. El texto «obligatorio» acompaña la semántica HTML o Radix. El icono de error es decorativo. |

Los tres controles vinculan Invalid a `destructive` en el borde y a un anillo de 3 px al 20%. En oscuro el borde usa 50% y el anillo 40%. A 16 px raíz, `--radius` vale 10 px, con 26 px para `4xl`, 14 px para `xl` y 18 px para `2xl`. Se mantienen la escala de espaciado y las tipografías nominales de la referencia. La comparación estática emula el anillo de foco de Maia sin dar foco a la muestra. [Tokens Maia](../../app/globals.css)

## Modelo y alternativas de Task 005B.1

Interacción (Default, Hover, Active, Focus y Focus-visible), disponibilidad (Enabled, Disabled y Read-only), contenido (vacío, placeholder, con valor y autofill) y validación (Neutral, Invalid y envío válido) se evalúan como dimensiones independientes. Required es una condición. El formulario mantiene sus valores al corregir errores y solo aplica `aria-invalid` tras un intento fallido. El resultado de envío válido aparece en el output. Se puede combinar error y foco, solo lectura y foco, valor conservado y Disabled, y opción resaltada y seleccionada. El autofill real depende del navegador y del perfil. El laboratorio habilita `email` y `new-password` en los campos correspondientes.

| Ensayo | Hipótesis inicial |
| --- | --- |
| Base de Adaptive Candidate | `--input` Sand/500, `--foreground` Neutral/900, `--background` Neutral/50 y Atkinson Hyperlegible Next. Se conservan radios y escala Maia. Input y Trigger usan 36 px nominales de altura mínima. El texto y el interlineado pueden aumentar la caja. Trigger permite saltos para valores largos. |
| Hover A / B / C | A conserva borde y superficie. B usa Sand/600 con grosor constante. C usa `--muted` Neutral/100. Active conserva la pintura base como hipótesis inicial. Caret, selección de texto y apertura aportan información funcional. |
| Foco | `--ring` Sea/500, outline sólido de 2 px con 2 px de separación. Coexiste con el borde de error. `:focus-visible` sigue la heurística del navegador, incluso cuando un campo de edición recibe foco mediante puntero. Al abrir Select, Radix mueve el foco a una opción. El menú usa el realce de la opción enfocada como indicador. |
| Disabled | Fondo transparente, borde discontinuo y contenido Neutral/700 con opacidad completa. Reutiliza `--disabled-border` y `--disabled-foreground` de Button y Selection. Los valores siguen visibles. El contraste sobre el anfitrión depende de la superficie y se observa por separado. |
| Read-only A / B | A mantiene la superficie original. B usa `--muted`. Ambas conservan contorno sólido, copia y foco de HTML. Las descripciones aclaran la condición en el ejemplo contextual. |
| Invalid | Borde Terracota/400 o /500. Texto e icono Terracota/600. Los dos roles locales permiten ajustar el contraste de la frontera y de texto por separado. El error textual aporta identificación y una corrección concreta. |
| Textarea | Crecimiento por contenido con mínimo de dos líneas y padding Maia, frente a altura intrínseca con resize vertical y scroll. Un futuro composer debería ensayar una altura máxima, scroll y visibilidad del caret con mensajes largos y ventanas pequeñas. |
| Select | Popper permite ensayar el espacio disponible, respetar el viewport y envolver opciones largas. El contenido recibe directamente la clase de tokens y fuente al renderizarse en el portal. El check y el peso distinguen selección persistente. El outline y la superficie del ítem distinguen el resaltado. Escape restaura el foco al trigger. |

El comparador mide dimensiones, tipografía, colores computados, tokens, estados y contrastes contra el fondo efectivo en muestras opacas. Convierte el color computado a sRGB con Canvas. Los resultados con opacidad global o colores forzados quedan sin cálculo. Se reutilizan `input`, `foreground`, `background`, `muted`, `muted-foreground`, `ring`, `popover`, `accent` y sus respectivos roles de texto. Placeholder y Read-only empiezan con roles existentes. Selección y realce pueden evolucionar de forma independiente si la revisión identifica una necesidad. [Primitivos históricos](../figma/primitive-colors.tokens.json)

## Hallazgos técnicos iniciales

| Par de colores | Blanco | Neutral/50 | Sand/50 | Sand/200 |
| --- | ---: | ---: | ---: | ---: |
| Sand/500 · borde predeterminado | 6,72:1 | 6,45:1 | 6,06:1 | 3,83:1 |
| Sand/600 · borde Hover B | 9,19:1 | 8,82:1 | 8,29:1 | 5,24:1 |
| Sea/500 · outline | 5,98:1 | 5,74:1 | 5,39:1 | 3,41:1 |
| Neutral/700 · Disabled | 7,49:1 | 7,19:1 | 6,76:1 | 4,27:1 |
| Terracota/400 · borde Invalid | 5,21:1 | 5,00:1 | 4,70:1 | 2,97:1 |
| Terracota/500 · borde Invalid | 8,65:1 | 8,30:1 | 7,81:1 | 4,93:1 |
| Terracota/600 · texto e icono Invalid | 11,31:1 | 10,85:1 | 10,20:1 | 6,45:1 |

Los pares sRGB comparan cada tinta con la superficie de la columna. El texto y el placeholder del candidato sobre Neutral/50 dan 18,96:1 y 7,19:1. Hover C usa Neutral/100 y conserva 17,73:1 para texto, 6,72:1 para placeholder y 6,03:1 hacia el interior del borde. Sand/200 expone dos límites para revisión humana. Neutral/700 queda por debajo del objetivo voluntario de texto Disabled y Terracota/400 queda por debajo de 3:1 como señal de borde frente al anfitrión.

axe-core detecta 4,42:1 en el placeholder del Select Maia sobre el fondo compuesto de 30% sobre blanco. El escaneo del candidato con errores visibles devuelve cero infracciones. La prueba de envío confirma que las entradas de solo lectura se incluyen y las deshabilitadas se omiten.

## Accesibilidad y reproducción

WCAG 2.2 exige según aplicabilidad contraste de texto (1.4.3), contraste de información visual de controles activos (1.4.11), reflow (1.4.10), texto a 200% (1.4.4), espaciado ajustable (1.4.12), operabilidad por teclado (2.1.1), foco visible y sin obstrucción mínima (2.4.7 y 2.4.11), objetivos de puntero con excepciones (2.5.8), identificación e instrucciones de error (3.3.1–3.3.3) y nombre, rol y valor (4.1.2). El objetivo voluntario de Disabled mantiene 4,5:1 para texto y 3:1 para indicadores y contorno cuando la superficie lo permita. La guía COGA recomienda instrucciones claras junto al campo y ayuda concreta al corregir errores, como orientación complementaria. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [W3C COGA](https://www.w3.org/TR/coga-usable/)

```sh
pnpm exec playwright test form-controls.spec.mjs
```

Las cinco pruebas pasaron en Edge (Chromium). Reutilizan la configuración Playwright, axe-core y el helper de geometría del repositorio. Es posible apuntar a un servidor existente con `BUTTON_BASE_URL` y usar Edge instalado con `BUTTON_BROWSER_CHANNEL=msedge`. La cobertura incluye estilo computado, flujo de envío, foco, portal, teclado, reflow a 320 CSS px, tamaño de controles, crecimiento y scroll de Textarea y un ensayo combinado de espaciado, escalado y preferencias.

### Revisión manual pendiente

- Probar autofill con perfil real, caret, selección, portapapeles, IME y teclado virtual. Contrastar el foco con teclado, puntero y foco programático en diferentes navegadores.
- Verificar anuncios de descripción, Required, Invalid y Read-only con tecnología de asistencia. Comparar `aria-errormessage` según soporte y comprobar si añadir un resumen de errores ayuda en formularios de mayor tamaño.
- Revisar percepción de Hover y Read-only, señales de indisponibilidad y error, y distinción entre resaltado, selección y apertura con personas.
- Inspeccionar zoom y reflow en los motores objetivo, scroll y resize de Textarea, y posicionamiento y restauración de foco de Select en viewport corto. Inspeccionar colores forzados del sistema y su interacción con invalidación, iconos y superficies.
- Aprobar roles cromáticos de error, tratamiento de Disabled sobre superficies de contraste reducido y la política de altura del candidato tras comparar sus resultados.

## Task 005B.2 · Interacción y validación

Las decisiones humanas adoptadas son Muted para solo lectura, Sea/500 para Hover, doble contorno para Active e Invalid y Terracota/400 para mensajes cuando alcanza 4,5:1. Usa el comparador para combinar interacción, disponibilidad, contenido y validación. «Restablecer ajustes» recupera los valores aprobados y borra la lectura anterior. Las variantes Hover A/B/C, Read-only Original y los dos tonos de perímetro siguen disponibles para comparación.

| Estado | Adaptive Candidate |
| --- | --- |
| Default, Filled | Borde Sand/500 y superficie Neutral/50. Filled conserva el valor y mantiene la misma pintura. |
| Hover | En dispositivos con hover, el borde pasa a Sea/500. Invalid conserva el borde de error. |
| Active, Focus, Focus-visible | Active usa borde Sea/500 y outline sólido del mismo color a 2 px con 2 px de separación. Input y Textarea mantienen el doble contorno en `:focus`. Select Trigger lo muestra en `:active` y `:focus-visible`. Expanded se expresa con `aria-expanded`. Al abrirse, el foco real pasa al indicador existente del menú. |
| Read-only | Input y Textarea conservan Muted durante Hover y Focus. Los campos siguen admitiendo foco, selección, copia y envío. |
| Invalid | Borde y outline comparten el rol experimental `form-error-border`. El valor se conserva y el mensaje con icono se vincula mediante `aria-describedby` junto a la descripción. |
| Invalid + Focus-visible | Borde de error y outline Sea/500. Si el navegador no activa `:focus-visible`, se conserva el doble contorno de error. |
| Disabled | Fondo transparente, Neutral/700, borde discontinuo y opacidad completa. Los estilos interactivos se aplican exclusivamente a controles habilitados. |

El candidato reutiliza `input`, `ring`, `muted`, `foreground` y los roles Disabled. El comparador usa una variable local de Hover para las alternativas históricas. La geometría del outline se comparte entre foco y error, y el color del mensaje se controla con `form-error-foreground`, separado de `destructive`. Los contextos de superficie se declaran en CSS. Terracota/400, /500 y /600 proceden de la paleta histórica. [Primitivos](../figma/primitive-colors.tokens.json)

### Contraste por superficie

Ratios sRGB de los colores opacos, truncados a dos decimales. El anfitrión es la superficie exterior del borde y del outline y la superficie que pinta detrás del mensaje. La cara interior del campo se mide por separado.

| Tinta / anfitrión | Blanco | Neutral/50 | Muted | Sand/50 | Sand/100 | Sand/200 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sand/500 · borde Default | 6,72 | 6,44 | 6,03 | 6,06 | 5,24 | 3,83 |
| Sea/500 · borde Hover y foco, outline de foco | 5,97 | 5,73 | 5,36 | 5,39 | 4,66 | 3,40 |
| Terracota/400 · candidato para borde, outline y mensaje | 5,21 | 4,99 | 4,67 | 4,69 | 4,06 | 2,97 |
| Terracota/500 · perímetro adoptado en Sand/200 | 8,65 | 8,30 | 7,76 | 7,80 | 6,75 | 4,93 |
| Terracota/600 · mensaje en Sand/100 y Sand/200 | 11,30 | 10,84 | 10,14 | 10,19 | 8,82 | 6,44 |
| Neutral/700 · contenido y perímetro Disabled | 7,49 | 7,18 | 6,72 | 6,75 | 5,84 | 4,27 |

En la cara interior Neutral/50, el borde Default da 6,44:1, Sea/500 da 5,73:1 y el borde Invalid da 4,99:1 con Terracota/400 u 8,30:1 con /500. Sobre Muted, el contenido Read-only da 17,73:1 y el borde Sea/500 da 5,36:1. El placeholder da 7,18:1 sobre Neutral/50 y 6,72:1 sobre Muted. El perfil predeterminado usa Terracota/400 para Invalid donde alcanza 3:1. La selección manual de Terracota/400 reproduce el límite de 2,97:1 en Sand/200. Allí permanece el déficit del objetivo voluntario de 4,5:1 para texto Disabled.

WCAG 2.2 distingue el uso de color (1.4.1), 4,5:1 para texto de este tamaño (1.4.3), 3:1 para información visual requerida de controles activos y sus estados (1.4.11), foco visible por teclado (2.4.7) y descripción textual de errores detectados automáticamente (3.3.1). El mensaje, el icono y su asociación semántica acompañan el perímetro. La elección de dos trazos, su separación exacta y el objetivo de contraste Disabled son decisiones del proyecto. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### Reproducción y revisión perceptiva

Ejecuta `pnpm exec playwright test form-controls.spec.mjs` desde la raíz. Con Edge instalado, configura `BUTTON_BROWSER_CHANNEL=msedge`. Si ya hay servidor local, configura `BUTTON_BASE_URL` con su URL. El comparador permite reproducir las mediciones de ambas adyacencias del borde, el outline y el anfitrión del mensaje con «Medir estilos y contraste».

Las ocho pruebas de 005B.2 pasaron en Edge (Chromium). Cubren estilos computados, cajas y puntos de impacto, pulsación real, foco por puntero, teclado y script, validación con datos conservados, copia y envío de solo lectura, apertura y restauración del foco de Radix, emulación táctil, axe-core, reflow a 320 CSS px y ajustes simulados de texto y preferencias. La comprobación geométrica espera a que Radix resuelva el valor del Select durante la hidratación. Se observó un desplazamiento inicial de 40 CSS px en la matriz al aparecer el valor largo. Tras la hidratación, las mediciones comprueban la estabilidad durante la interacción y la separación de etiqueta, descripción y error. La inspección visual de Input en blanco muestra la separación y las curvas del doble contorno. Queda pendiente extender la inspección a contenedores con recorte, vecinos densos y paletas reales de colores forzados. También quedan pendientes otros motores, tacto físico, zoom real, autofill y lectores de pantalla.

La persistencia del doble contorno durante Focus, la geometría exacta de Invalid, la combinación de borde de error y outline Sea/500, la selección de tonos para el perímetro y el contrato semántico de los roles siguen en evaluación. En la combinación, el texto y el icono mantienen identificable el error, pero distinguir a simple vista el foco en el propio campo puede depender de reconocer el cambio de tinta del outline. Si la revisión perceptiva identifica confusión, comparar una señal de foco de geometría diferente o un indicador de error persistente junto a la etiqueta.

## Task 005B.4 · SelectItem Neutral Subtle

La revisión humana aprueba Neutral Subtle como configuración predeterminada de Adaptive Candidate. El menú conserva Background (Neutral/50, #FBFAF9). El ítem mantiene `foreground` (#0C0A08) y el mismo peso en todos sus estados habilitados. Highlighted usa Neutral/100 (#F5F2F0). Active usa Neutral/200 (#E7E1DA) y tiene precedencia cuando coincide con Highlighted. La pulsación por puntero muestra Active mientras se mantiene presionado. Enter y Space confirman la opción siguiendo los tiempos propios de Radix.

Radix determina la selección. Su ItemIndicator muestra el check Sea/500 (#0065B3) al 100 % y el espacio queda reservado tanto con check como sin él. `data-highlighted` pinta el fondo transitorio. `:focus-visible` pinta de forma independiente un outline Sea/500 sólido de 2 CSS px con offset de −2 px, dentro del rectángulo de la opción. Disabled conserva la semántica Radix y aplica Neutral/700 (#625241) al texto y al check, fondo transparente y opacidad 1. El foco y el relleno en colores forzados responden a la paleta del sistema.

Neutral Subtle permite distinguir la selección persistente, el feedback transitorio y el foco sin cambiar la tinta ni la posición del texto. Sand SelectItem, Neutral Balanced y Neutral Emphasized quedan registradas como alternativas exploradas y descartadas como configuración inicial. El repositorio de partida no contiene sus asignaciones completas, por lo que su registro conserva los nombres sin reconstruir colores. La menor saturación no demuestra una reducción de carga cognitiva.

La matriz incluye los estados individuales y combinados, con dos ejemplos Radix para probar un valor disponible y uno previamente seleccionado que está deshabilitado. La matriz permite cambiar el fondo de la lista simulada, medir desde estilos computados y restablecer Background. El portal funcional conserva su superficie propia al situarse sobre distintos anfitriones. `--interaction-hover` y `--interaction-active` vienen del módulo compartido con Selection Lab. La geometría del relleno y del foco pertenece a SelectItem.

| Superficie adyacente | Foreground | Sea/500 para check y foco | Neutral/700 para Disabled |
|---|---:|---:|---:|
| Blanco | 19,76:1 | 5,97:1 | 7,49:1 |
| Background | 18,95:1 | 5,73:1 | 7,18:1 |
| Muted / Highlighted | 17,73:1 | 5,36:1 | 6,72:1 |
| Active | 15,22:1 | 4,60:1 | 5,77:1 |
| Sand/50 | 17,82:1 | 5,39:1 | 6,75:1 |
| Sand/100 | 15,42:1 | 4,66:1 | 5,84:1 |
| Sand/200 | 11,26:1 | 3,40:1 | 4,27:1 |

Ratios sRGB truncados a dos decimales. Se aplican 4,5:1 al texto habilitado y 3:1 al check y al foco. Los dos lados del foco se comparan con el relleno efectivo y la superficie exterior. Para Disabled, Sand/200 conserva el objetivo voluntario de 3:1 del check y queda por debajo de 4,5:1 para texto. La fila Active en la columna Neutral/700 representa un par hipotético, ya que el ítem deshabilitado permanece transparente. [WCAG 2.2 · Contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

Highlighted da 1,06:1 frente al Background real del menú. Sobre Muted simulado coincide con la lista (1:1) y sobre Sand/50 da 1,00:1 tras truncar. Highlighted frente a Active da 1,16:1. Estos pares describen la proximidad de los rellenos. La matriz permite comparar Default con Highlighted, Highlighted con Active, Selected con Highlighted y Enabled con Disabled. Queda por comprobar con personas si detectan el relleno transitorio sin foco visible y si distinguen el valor seleccionado de la opción explorada. [Reproducción y alcance de la regresión](SELECTION_LAB.md#task-005b4--state-layers-neutrales)

### Task 005B.4.1 · Estrategia cromática de List Items

Neutral Subtle sigue siendo la configuración aprobada de SelectItem. Los roles `--interaction-hover` y `--interaction-active` del módulo experimental se consumen ahora exclusivamente en Form Controls Lab. El ensayo 005B.4 los compartía con Selection Lab, que recupera sus propios roles para la capa exterior Sand. La superficie del ítem completo y la capa exterior de 4 CSS px ofrecen señales visuales distintas. La revisión humana mantiene Neutral para la primera y Sand para la segunda. La coincidencia de Highlighted con Muted y la perceptibilidad del relleno en tareas siguen pendientes de validación con personas. [Decisión](../DECISIONS.md#task-005b41--estrategias-cromáticas-independientes)

## Referencias oficiales

- [shadcn/ui · Input](https://ui.shadcn.com/docs/components/radix/input)
- [shadcn/ui · Field](https://ui.shadcn.com/docs/components/radix/field)
- [shadcn/ui · Select](https://ui.shadcn.com/docs/components/radix/select)
- [Radix Primitives · Select](https://www.radix-ui.com/primitives/docs/components/select)
- [Paquete publicado de Radix Select 2.4.1](https://www.npmjs.com/package/@radix-ui/react-select/v/2.4.1)

Las guías vigentes sirven como referencias de composición. La auditoría de versión se basa en los wrappers y el paquete instalado.

## Task 005B.5 · Validación técnica

**Requires further refinement.** En Edge pasaron las 10 pruebas existentes de Form Controls y cinco de las seis comprobaciones complementarias. La matriz Maia desborda la página a 320 CSS px en Standard Light. Al navegar por el Select, Radix 2.4.1 conserva el check y el valor, pero deja de exponer la opción persistente como seleccionada cuando pierde el foco. Expanded y la distinción del foco sobre Invalid requieren revisión. [Informe, reproducción y estado por componente](FORM_CONTROLS_VALIDATION_REPORT.md)

## Task 005B.6 · Reflow y límites de adopción

En los paneles Maia, Field vertical acota la pista, y el trigger conserva su ancho de contenido hasta el límite disponible. El valor puede envolver, la altura crece con las líneas y el contenido permanece legible al hidratar. La regla pertenece a la composición del laboratorio. El wrapper original sigue disponible con su tamaño intrínseco. La pintura de Maia y del candidato conserva su trazabilidad para la comparación.

La regresión en Edge pasa 40 pruebas. Radix Select mantiene el check y el valor confirmado al recorrer opciones, con selección accesible ligada al foco. Sigue en investigación experimental hasta validar anuncios reales. El alcance del portal pasa a Foundations. Siguen abiertas Expanded, la distinción de Invalid y Focus, la recuperación de errores y el feedback en superficies coincidentes. Disabled conserva el límite voluntario de Sand/200. [Mediciones, alternativas y reproducción](FORM_CONTROLS_VALIDATION_REPORT.md#task-005b6--resolución-técnica-y-estado-de-adopción)
