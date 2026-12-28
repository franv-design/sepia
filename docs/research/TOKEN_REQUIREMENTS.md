# Task 006A.1 · Token Requirements & Responsibility Mapping

## 1. Purpose and Scope

Auditoría de Baseline Radix Maia y Adaptive Candidate en los laboratorios Button, Selection y Form Controls. El alcance es Standard Light y sus comparaciones documentadas. El código determina qué se consume y cómo se resuelve. Las decisiones humanas se aplican en el ámbito registrado, y las hipótesis quedan abiertas para Foundations. Los identificadores de esta auditoría sirven para relacionar requisitos, consumidores y evidencia.

## 2. Research Evidence

| Referencia | Evidencia y alcance |
|---|---|
| Proyecto | [Project Brief](../PROJECT_BRIEF.md), [síntesis](COMPONENT_RESEARCH_SUMMARY.md), [requisitos de Foundations](FOUNDATIONS_REQUIREMENTS.md), [decisiones](../DECISIONS.md), [hallazgos](../audit/FINDINGS.md) e [inventario](../audit/TOKEN_INVENTORY.md). |
| B · Button | [Especificación](../specifications/BUTTON.md), [síntesis](BUTTON_RESEARCH_SUMMARY.md), [laboratorio](../experiments/BUTTON_LAB.md), [validación](../validation/BUTTON_REPORT.md) y [resiliencia](../validation/BUTTON_RESILIENCE_REPORT.md). Código en el [wrapper Maia](../../components/ui/button.tsx), [composición](../../app/lab/button/button-lab.tsx) y [estilos locales](../../app/lab/button/button-lab.module.css). |
| S · Selection | [Decisiones visuales y regresión](../experiments/SELECTION_LAB.md). [Checkbox](../../components/ui/checkbox.tsx), [Radio Group](../../components/ui/radio-group.tsx) y [Switch](../../components/ui/switch.tsx) de Maia, [composición Radix](../../app/lab/selection/selection-lab.tsx) y [estilos locales](../../app/lab/selection/selection-lab.module.css). |
| F · Form Controls | [Especificación experimental](../experiments/FORM_CONTROLS_LAB.md) e [informe técnico](../experiments/FORM_CONTROLS_VALIDATION_REPORT.md). [Input](../../components/ui/input.tsx), [Textarea](../../components/ui/textarea.tsx), [Select](../../components/ui/select.tsx) y [Label](../../components/ui/label.tsx) de Maia, [adaptador](../../app/lab/form-controls/controls.tsx), [Field](../../app/lab/form-controls/field.tsx), [formularios y matrices](../../app/lab/form-controls/form-controls-lab.tsx), [matriz de ítems](../../app/lab/form-controls/select-item-matrix.tsx) y [estilos](../../app/lab/form-controls/form-controls.module.css). |
| G · Foundations efectivas | [CSS global](../../app/globals.css), [layout](../../app/layout.tsx), [proveedor de tema](../../components/theme-provider.tsx), módulos locales de [Disabled](../../app/lab/disabled.module.css) e [interacción](../../app/lab/interaction.module.css) y [exportación de primitivos](../figma/primitive-colors.tokens.json). |

La auditoría se basa en inspección estática y en resultados previos. Los informes distinguen matrices simuladas, ejemplos vivos, revisión de diseño y ensayos automatizados. 005B.6 documenta 40 pruebas en Edge en las condiciones ensayadas. Los casos con AT real, otros motores y personas permanecen abiertos.

## 3. Responsibility Domains

Los doce dominios aprobados organizan esta auditoría. En la columna final, **T** significa Token candidate, **V** Visual policy, **B** Behavior, **C** Composition y **?** Requires investigation. Un literal o valor derivado es una asignación existente. Un rol es el propósito de esa asignación. La columna de mecanismos registra propuestas salvo las políticas experimentales ya aprobadas que se citan por tarea. Las letras de evidencia remiten a la sección 2 y los números de tarea a [Decisions](../DECISIONS.md).

| ID · Dominio | Responsabilidad y consumidores efectivos | Implementación efectiva | Evidencia y decisiones | Mecanismos y validación pendiente |
|---|---|---|---|---|
| SUR1 · Surfaces | Fondo propio y adyacencia. Button, Selection, campos y menú. | Maia aporta `background`, `input/30`, `muted` y `popover`. Paneles simulan anfitriones. Selection pinta cuerpo blanco en Checkbox y Radio y track propio en Switch. Campos candidatos pintan `--background`, Read-only usa Muted. Content adjunta `--popover: var(--background)`. | B/S/F/G, 005B.2 y 005B.4.1. | T/V/C/? · Medir fondo efectivo interior y exterior, transparencias y overlays. |
| CNT1 · Content | Tinta, glifos, contenido auxiliar y legibilidad. Todos, con texto en Button, campos, ítems y composiciones. | Maia usa pares foreground y placeholder Muted, más utilidades de peso y tamaño. El candidato conserva el peso del ítem, aplica Muted foreground a placeholders y SVG de campos, y ensaya Atkinson por ámbito. Selection asocia texto y ayuda desde la fila. | B/S/F/G, 004B y 005B.4. | T/V/C · Verificar iconos, fuentes de respaldo, espaciado real, texto largo y legibilidad. |
| BND1 · Boundaries | Separar estructura, límite operativo y track Off. Panel/Field, Button Outline, Checkbox, Radio, Switch, Input, Textarea, Trigger y Content. | Panel `--border` estructural. Maia Outline usa `border-border`, campos y controles pequeños `border-input`, Switch Off `bg-input`. Candidato Outline Sand/400, Selection `--selection-input` y `--switch-track-off` Sand/500, campos y menú `--input` Sand/500. | B/S/F/G, 004D.1, 005A.3 y 005B.2. | T/V/? · Probar independencia de límites y contraste del track con thumb y fondo. |
| ACT1 · Actions | Jerarquía y semántica de acción. Button y composición de envío. | CVA define seis variantes. Laboratorio aporta pares locales y profundidad por variante. Link es una variante visual y sus muestras de botón conservan semántica de botón. La navegación del laboratorio usa enlaces con href. El formulario usa Button de envío. | B/F, 004A.4, 004A.6 y 004B. | T/V/B/C · Evaluar jerarquía en producto y elección de elemento HTML según destino o acción. |
| INT1 · Interaction | Hover, Active y Highlighted transitorios. Button, Selection, campos e ítem. | Button usa tintas/rellenos por variante, pseudo-elemento e inset de 2 px con desplazamiento interno habitual de 1 px, y subrayado en Link con etiqueta. Selection usa `.frame::before` exterior de 4 px, Sand/100 y /200 por defecto, con estado de puntero/teclado de la fila. Campos usan borde Hover Sea/500 y doble perímetro en Active. Ítem usa relleno Neutral/100 y /200 vía `--interaction-hover/active`. | B/S/F, 004D.1, 004E, 005B.2 y 005B.4.1. | T/V/B/C/? · Validar prioridad, coincidencia con anfitrión, tacto y señal icon-only con reducción de movimiento. |
| INT2 · Interaction | Apertura, exploración, confirmación y cierre. Trigger, Content e Item. | Radix expone apertura en Trigger, mueve foco al menú, gestiona flechas, typeahead, Escape y devolución de foco. Las reglas candidatas del Trigger cubren Hover, Active, Focus e Invalid. Expanded carece de pintura candidata dedicada. | F, 005B.5–6, F005B5-06. | V/B/C/? · Definir señal persistente Expanded y comprobar foco al cerrar y al reabrir. |
| SEL1 · Selection | Valor e indicador persistente. Checkbox, Radio, Switch, campos y Select. | Radix conserva checked e indeterminate, valor único, posición del thumb o check de opción. Maia usa Primary para rellenos Selection. Candidato usa `--selection` Sea/500 con glifo blanco, punto `currentColor` o thumb propio. Input y Textarea conservan valor nativo. Trigger muestra valor confirmado, Item pinta check Sea/500 con foreground textual estable. | S/F, 005A.2–3, 005B.4.1 y 005B.6. | T/V/B/? · Verificar tinta de indicadores y exposición accesible persistente de Select (F005B5-02). |
| FOC1 · Focus | Señal, tinta, grosor, separación y ubicación. Button, Selection, campos, Item y contenedores. | Maia usa borde `ring` y anillo de 3 px con `ring/50` donde aplica, e Item depende del relleno Accent en foco. Button y Selection candidatos usan outline exterior de 2 px a 2 px, Sea/500. Campos usan 2 px a 2 px, con borde interior y reglas diferenciadas para foco de edición, Focus-visible e Invalid. Item usa outline interior de 2 px con offset −2 px. | B/S/F, 004E, 005B.2, 005B.4 y F005B5-03. | T/V/C/? · Evaluar color, grosor y separación configurables, posición por patrón, recorte, solapes y percepción con Invalid. |
| AVL1 · Availability | Indisponibilidad y preservación de información. Button, Selection, campos e Item. | Maia atenúa el conjunto con `opacity-50`. Candidato usa `--disabled-foreground` y `--disabled-border` por separado con Neutral/700. Contornos aplicables discontinuos, Link e Item carecen de ese borde. Checkbox/Radio conservan marca cuando corresponde y Switch conserva posición. Item conserva check y texto explícitos. Disabled excluye activación y, en campos, envío. | B/S/F/G, 005A.5–6 y 005B.2–4. | T/V/B/? · Evaluar cada tinta y la regla de trazo por patrón. Sand/200 queda en 4,27:1 frente al objetivo voluntario de 4,5:1. |
| AVL2 · Availability | Read-only en Input y Textarea. | `readOnly` nativo conserva foco, selección, copia y envío. Candidato aplica fondo Muted mediante `[readonly]`. `Control` solo pasa la prop a los campos HTML. | F, 005B.2 y 005B.5. | T/V/B/? · Verificar reconocimiento y anuncios con AT. Select carece de esta modalidad. |
| VAL1 · Validation | Perímetro inválido. Input, Textarea y Trigger, condicionado por Field. | Maia combina borde Destructive y anillo con alfa. Candidato usa `--form-error-border`, Terracota/400 y /500 contextual en Sand/200 por defecto. Invalid conserva borde de error al enfocar y el outline toma `--ring` con Focus-visible. | F, 005B.2 y F005B5-03. | T/V/C/? · Validar perímetro doble, geometría y distinción conjunta de foco y error. Los wrappers Button y Selection admiten estilos Invalid de Maia fuera del ensayo candidato de formulario. |
| VAL2 · Validation | Mensaje, obligatoriedad y recuperación. Field y formulario, con Input, Textarea y Trigger asociados. | `aria-describedby` enlaza ayuda/error y `aria-invalid` marca el control. Label enlaza por id, la obligación visual acompaña a required del control. Error combina texto e icono decorativo y `--form-error-foreground` Terracota/400 o /600 en Sand/100–200, con fallback Destructive. Maia usa validación nativa en el formulario. Candidato usa `noValidate`, lee `validity` y el canal de Radix, enfoca el primer error, recalcula errores al enviar y limpia el resultado al editar. | F, 005B.2 y 005B.5–6, F005B5-08. | T/V/B/C/? · Revisar cuándo limpiar errores, asociación, anuncios y comprensión del mensaje. |
| GEO1 · Geometry | Alturas mínimas, wrapping, tipografía y espaciado. Button, campos, Content, Item y Field; tamaños propios en Selection. | Tailwind aporta `--spacing`, radios derivados y utilidades de texto. Button deriva mínimo de escala Maia y redistribuye padding. Input y Trigger candidatos parten de 2,25 rem. Textarea usa `max(4rem, calc(2lh + 1.5rem + 2px))` y ensayo de resize. Field ajusta grid y permite crecimiento del Trigger Maia en la comparación. Content usa datos Radix de espacio disponible y ancho del trigger, Item puede envolver. | B/S/F/G, 004E y 005B.6. | T/V/C/? · Verificar zoom real, hidratación, otros motores, tamaños pequeños y listas largas. |
| GEO2 · Geometry | Caja operativa, forma y reserva de pintura. Button, Selection, perímetros de campos, Item, Content y composiciones. | Button ensaya áreas ampliadas y holgura de foco. Selection conserva radios, posición del thumb y área de activación de la fila o expansiones Maia según muestra. Capa exterior y outline quedan fuera del flujo. Doble contorno de campos combina borde, ancho y separación de outline. Item pinta hacia dentro. Content limita altura y desplaza con Popper. | B/S/F, 004E, 005A.1 y 005B.4. | V/C/B/? · Medir hit targets, separación, scroll y obstrucción en composiciones reales. |
| MOT1 · Motion | Reducir desplazamiento y animación preservando información. Button, Switch y Content, con transiciones Maia en otros controles. | Maia usa translate y transiciones, más `tw-animate-css` en menú. Button candidato cancela desplazamiento con `prefers-reduced-motion` y conserva inset donde existe. Switch cancela transición del thumb y conserva su posición. Menú candidato cancela animación y mantiene apertura Radix. | B/S/F/G, 004E y validación 005B.5. | V/B/? · Revisar cobertura en wrappers, preferencias reales y alternativas de feedback sin movimiento. |
| ADP1 · Adaptation | Preferencias de contraste, legibilidad, densidad, movimiento, contenido e interacción. Transversal. | Tema raíz por `next-themes`, variantes `dark`, overrides locales, fuentes por laboratorio, densidad de filas y simulaciones de texto. CSS local trata forced colors y reduced motion con alcance específico de selector. | B/S/F/G y D05. | T/V/B/C/? · Probar combinaciones y precedencia. Cambios de contenido o interacción requieren semántica y composición. |
| ADP2 · Adaptation | Coherencia entre ámbito local y portal. Trigger, Content, Item y anfitriones. | Radix monta Content bajo `body`. El adaptador pasa clase de menú, tokens y fuente al candidato. Variables de panel y selectores de ancestro quedan fuera de esa rama. | F/G, 005B.6 y F005B5-05. | T/V/B/C/? · Resolver ámbitos hermanos y anidados, cambios en vivo y overlays antes de adoptar. |

## 4. Component Responsibility Mapping

**D** directa en la implementación, **C** contextual por anfitrión o composición, **P** pendiente para el aspecto indicado, **—** sin responsabilidad aplicable al patrón ensayado. Los IDs enlazan con el detalle anterior. Las dos mitades comparten las mismas filas.

| Componente | Surfaces | Content | Boundaries | Actions | Interaction | Selection |
|---|---|---|---|---|---|---|
| Button | D SUR1 | D CNT1 | D BND1 Outline | D ACT1 | D INT1 | — |
| Checkbox | D SUR1 | D glifo, C etiqueta CNT1 | D BND1 | — | D INT1 | D SEL1 checked/mixed |
| Radio Group | D SUR1 en ítem | D punto, C nombre de grupo CNT1 | D BND1 | — | D INT1, flechas | D SEL1 valor único |
| Switch | D SUR1 track | D thumb, C etiqueta CNT1 | D BND1 track Off | — | D INT1 | D SEL1 posición On/Off |
| Input | D SUR1 | D CNT1 valor/placeholder | D BND1 | — | D INT1 | D SEL1 valor nativo |
| Textarea | D SUR1 | D CNT1 texto multilínea | D BND1 | — | D INT1 | D SEL1 valor nativo |
| SelectTrigger | D SUR1 | D CNT1 valor/placeholder e icono | D BND1 | — | D INT1/2, P Expanded | D SEL1 valor confirmado |
| SelectContent | D SUR1 | D foreground heredado CNT1 | D BND1 | — | D INT2 apertura/scroll | C SEL1 lista |
| SelectItem | D SUR1 relleno, C Content | D CNT1 texto/check | — límite operativo propio | — | D INT1/2 | D SEL1 check, P semántica |
| Field y formulario | C SUR1 panel | D CNT1 etiqueta/ayuda/error | C BND1 panel | C ACT1 envío | C INT2 por Select | C SEL1 asociación y envío |

| Componente | Focus | Availability | Validation | Geometry | Motion | Adaptation |
|---|---|---|---|---|---|---|
| Button | D FOC1 exterior, C reserva | D AVL1, excepción Link | C estilos Invalid Maia | D GEO1, C GEO2 grupo | D MOT1 inset/desplazamiento | D ADP1 local |
| Checkbox | D FOC1 exterior | D AVL1 marca | C estilos Invalid Maia | D GEO2 forma, C área | D transición Maia, P cobertura MOT1 | D ADP1, C fila |
| Radio Group | D FOC1 en ítem | D AVL1 punto, C grupo | C estilos Invalid Maia | D GEO2 forma, C grupo | P cobertura MOT1 | D ADP1, C densidad/grupo |
| Switch | D FOC1 exterior | D AVL1 posición | C estilos Invalid Maia | D GEO2 thumb y track | D MOT1 thumb | D ADP1, C densidad |
| Input | D FOC1, P Invalid | D AVL1/2 | D VAL1 nativa, C VAL2 | D GEO1/2 mínimo | D transición Maia, regla local sin transición | D ADP1, C Field |
| Textarea | D FOC1, P Invalid | D AVL1/2 | D VAL1 nativa, C VAL2 | D GEO1/2 multilínea/resize | D transición Maia, regla local sin transición | D ADP1, C Field |
| SelectTrigger | D FOC1, P Invalid | D AVL1, Read-only — | D VAL1, C VAL2 | D GEO1/2 valor largo | D transición Maia, regla local sin transición | D ADP1, P ADP2 |
| SelectContent | C FOC1 gestión y recorte | — | — | D GEO1/2 Popper | D MOT1 animación | D clases ADP2, P alcance |
| SelectItem | D FOC1 interior | D AVL1 texto/check, Read-only — | — | D GEO1/2 wrapping y foco | C MOT1 por Content | D ADP1 colores de sistema, C/P ADP2 |
| Field y formulario | D VAL2 foco al error, C FOC1 espacio | C AVL1/2 por control | D VAL2 y asociación VAL1 | D GEO1/2 grid, orden y wrapping | C por control | C ADP1 y P ADP2 en overlays |

En la matriz, una indicación de transición describe la cobertura del wrapper. Las clases de simulación y las variantes históricas aportan comparaciones de pintura. Los resultados de operación corresponden a ejemplos vivos.

## 5. Resolution Mechanisms

| Mecanismo | Evaluación propuesta |
|---|---|
| Token candidate | Comparar ejes de color con consumidores y razón de cambio independiente. Investigar borde operativo, track Off, selection foreground, foco, tintas Disabled, error y roles contextuales. Evaluar grosor y separación de foco cuando haya necesidad de configuración compartida. |
| Visual policy | Evaluar ubicación de foco según patrón, capa exterior frente a relleno, geometría de doble contorno, profundidad y desplazamiento de Active, trazo discontinuo, crecimiento, selección persistente perceptible y reducción de movimiento. Las combinaciones aprobadas mantienen el alcance de su laboratorio. |
| Behavior | Preservar semántica y operación HTML/Radix. Verificar selección, expansión, Disabled frente a Read-only, ciclo de error y foco tras envío. Las preferencias de contenido e interacción pueden requerir cambios de comportamiento. |
| Composition | Resolver Label, ayuda y error, espacio de foco, densidad, wrapping y contexto de superficie mediante anfitriones y patrones. Evaluar ámbito de portal y distribución de preferencias. |
| Requires investigation | Mantener abiertas las combinaciones con Invalid y Expanded, coincidencias visuales, reconocimiento Disabled, anuncios de Select y precedencia de preferencias. Las comprobaciones de percepción requieren personas y AT reales. |

## 6. Semantic Dependencies

Compartir un primitivo permite que dos roles tengan el mismo valor en una configuración. Compartir la referencia semántica hace que el cambio de un rol afecte a sus consumidores comunes.

| Dependencia | Acoplamiento actual y pregunta para Foundations |
|---|---|
| Primary, Selection y Focus | Maia reutiliza Primary para selección y `ring` para foco. En los candidatos el relleno de selección, el indicador y Focus-visible tienen responsabilidades independientes, con coincidencias Sea/500. Link referencia los valores de Primary estándar. ¿Qué debe poder cambiar de forma independiente? |
| Structural border y operative boundary | `--border` y `--input` coinciden en Maia claro, difieren en oscuro y Outline Maia consume el estructural. ¿Qué límites necesitan una garantía de contraste por su función? |
| Input border y Switch track Off | Maia reutiliza `input`; candidatos comparten Sand/500 con referencias distintas para el control y track. Content candidato añade un consumidor directo de `--input`. ¿Qué cambios deben diferenciar campos, track y contorno de overlay? |
| Interaction feedback y Surface Context | Capas y rellenos pueden coincidir con anfitrión, y la mezcla depende de la superficie efectiva. Contrastar adyacencias, opacidad y cambios contextuales. |
| State Layer exterior y List Item fill | 005B.4 compartió Neutral como ensayo. 005B.4.1 recuperó Sand para capa exterior y conservó Neutral en ítems. La geometría, origen del estado y área pintada condicionan reutilización. |
| Destructive y Validation | Maia usa Destructive en acción, Invalid y foco de variante destructiva. El candidato de campos usa Terracota contextual con roles propios, y el mensaje conserva fallback Destructive. Evaluar independencia aun con primitivos compartidos. |
| Error perimeter y error message | Tienen adyacencias, función y asignaciones contextuales distintas. El perímetro vive en el control y el mensaje en Field, asociado por id. Revisar también cómo se anuncia. |
| Focus y Geometry | Exterior exige espacio y puede recortarse. Interior consume área del ítem. Campo usa dos perímetros y alterna tinta al enfocar Invalid. Revisar color, ancho, separación y posición como variables de evaluación distintas. |
| Disabled y Persistent State | Maia reduce opacidad de todo el control. Candidatos conservan marcas/posición/valor según patrón. Confirmar reconocimiento junto con el estado indisponible. |
| Disabled y Read-only | Disabled restringe operación y envío según semántica. Read-only conserva foco y envío de campos nativos. Revisar percepción y anuncios según componente. |
| Global theme, preferencias locales y portal | El tema raíz alcanza body. La clase adjunta restituye valores del candidato, mientras las preferencias del panel requieren alcance y precedencia explícitos. F005B5-05 cubre el contrato y F005B5-02 la semántica de opción. |
| Hover de campo, foco y SVG | Hover candidato cae en `--ring` y los SVG de campo reciben Muted foreground. En SelectItem la regla cromática de SVG pinta el check real y simulado. Revisar qué consumidores adicionales quedarían acoplados al agregar adornos o iconos. |

## 7. Existing Contract Coverage

Comparación con el contrato **instalado** de shadcn/ui y Radix Maia. El inventario original conserva valores, alias y consumidores de referencia. [Token inventory](../audit/TOKEN_INVENTORY.md)

| Cobertura | Contrato y alcance observado |
|---|---|
| Adecuada para usos de referencia | Pares Background/Foreground, Popover/Popover foreground, Muted y variantes de acción cubren la pintura de referencia. Radix y HTML aportan estado, teclado y formulario. Utilidades Tailwind de tipografía, espaciado, radios derivados y posicionamiento siguen aportando la base de las muestras. |
| Parcial o compartida | Primary sirve también a checked y a tinta Link Maia. Input participa en borde, fill alfa y track Off. Ring participa en borde de foco y anillo. Accent combina feedback y foreground de Item. Destructive reúne acción, foco e Invalid. Reflow del valor largo exigió un ajuste en Field Maia del laboratorio. |
| Opacidad y mezclas | `primary/80`, `input/30`, `input/50`, `ring/50`, `destructive/20` y los modificadores dark dependen de la adyacencia y pueden componer alfa ya presente. `opacity-50` atenúa simultáneamente valor, borde y glifo. Secondary Maia mezcla Foreground al 5 %. Content usa `ring-foreground/5`. |
| Extensiones de laboratorio | Button `--lab-*`; Selection `--selection-*`, `--selection`, `--switch-track-off`, `--switch-thumb` y `--layer-*`; módulos `--disabled-*` y `--interaction-*`; Form Controls `--form-*` y overrides de roles Maia. Valores como Sand/500 y Sea/500 reaparecen mediante exportación, variables o literales. |
| Foundations importadas y datos de runtime | Tailwind aporta espaciado, tipografía, breakpoints, elevación y transiciones. `shadcn/tailwind.css` aporta utilidades/variantes y `tw-animate-css` aporta animaciones. Radix aporta dimensiones disponibles y origen de transformaciones del overlay. El layout instala Inter y Geist Mono. |
| CSS directo y composición | Outline offsets interior/exterior, capa de 4 px, trazo discontinuo, inset, tamaño del thumb, altura mínima, grid de Field, wrapping, media queries de preferencias y excepciones por patrón. |
| Sin representación explícita suficiente | Selection foreground configurable para todos los indicadores, tinta/borde Disabled independientes en Maia, Read-only visual compartido, doble contorno adaptable, Expanded candidato, resolución contextual de superficie, política de portal y precedencia de preferencias. La exposición accesible persistente de Select requiere evaluar comportamiento. Loading figura en el Project Brief y carece de muestra específica en estos laboratorios. Su tratamiento queda como requisito sin evidencia experimental aquí. |

### Matices y discrepancias verificados

- La síntesis describe roles Sea de Link propios. En código, `--lab-link-ink` y `--lab-link-hover-ink` referencian `--lab-primary-standard` y `--lab-primary-standard-hover`. Los valores aprobados coinciden y la dependencia impide considerar independientes sus asignaciones actuales. Las muestras `variant="link"` del laboratorio son botones. La frase de la síntesis sobre navegación describe el patrón semántico, aplicable a enlaces con destino. [Button CSS](../../app/lab/button/button-lab.module.css#L206) · [Muestra](../../app/lab/button/button-lab.tsx#L96)
- La descripción resumida del Popper destaca su superficie Background. Además, `.menu` pinta borde con `--input`, mantiene utilidades Maia de elevación y recibe tokens adjuntos. La superficie seleccionada en la matriz pinta únicamente la muestra estática de ítem. Los Select vivos de esa sección reciben la clase propia del menú. [CSS](../../app/lab/form-controls/form-controls.module.css) · [Matriz](../../app/lab/form-controls/select-item-matrix.tsx) · [Adaptador](../../app/lab/form-controls/controls.tsx)
- El lenguaje abreviado de «doble contorno en Active» cubre también pintura candidata en Focus-visible y, en Input y Textarea, foco de edición por `:focus`. Invalid puede tener perímetro doble en reposo. Focus-visible sobre Invalid cambia la tinta exterior, manteniendo grosor y separación. La documentación de validación ya recoge el límite perceptivo. [CSS](../../app/lab/form-controls/form-controls.module.css) · [Informe](../experiments/FORM_CONTROLS_VALIDATION_REPORT.md#13-geometría-y-foco)

## 8. Architectural Hypotheses

| Hipótesis para investigar | Punto de partida con alcance aprobado |
|---|---|
| Independencia semántica de Primary, Selection y Focus, y de Destructive y Validation. | Los candidatos separan señales con coincidencias de primitivo. La aprobación local de aspecto corresponde a 004A–E, 005A y 005B. |
| Primitivos reutilizables con roles independientes y roles de interacción reutilizables por estrategia visual. | 005B.4.1 separa capa Sand e ítem Neutral en los laboratorios. Probar superficies y otros patrones antes de generalizar. |
| Cierta geometría puede resolverse localmente con utilidades y composición. | Reflow y reserva de foco de 004E y 005B.6. Comparar dimensiones y efectos cuando cambian fuente, tamaño, modo o contenedor. |
| Disabled foreground y Disabled border pueden evolucionar de forma independiente. | 005A.6 comparte Neutral/700 mediante dos referencias locales. Contrastar requisitos de texto, indicador, límite y excepción de anatomía. |
| Determinados roles requieren resolución contextual. | 005B.2 aporta pares Terracota por anfitrión y 005B.4.1 aporta estrategias por área pintada. Probar precedencia y adyacencias reales. |
| Las foundations existentes pueden cubrir parte del diseño adaptable. | Comparar los requisitos con escalas, radios, fuentes y datos Radix actuales según D04. |
| Preferencias independientes y combinables con resolución efectiva a través de portales. | D05 y los fixtures de 005B.6 orientan la comparación entre tema raíz, contenedor de portal por ámbito y propagación explícita. |

## 9. Human Review

Los principios **006A.1-D01 a D05** están aprobados para orientar la investigación. Las configuraciones históricas retienen el alcance que establece cada decisión. Las clasificaciones y preguntas de este documento quedan como propuesta para revisión del mapeo. [Decisiones de Task 006A.1](../DECISIONS.md#task-006a1--token-requirements--responsibility-mapping)

Revisar el límite entre color configurable y política en foco, Disabled y doble contorno. Confirmar si los perímetros de overlay y los roles de Link justifican independencia, y qué alcance tendrán las comprobaciones perceptivas de Expanded, error y feedback contextual. Acordar qué composiciones representarán hosts, overlays y preferencias simultáneas en la validación posterior.

## 10. Outstanding Questions

| Estado | Cuestión |
|---|---|
| Bloqueo del contrato de tematización · F005B5-05 | Resolver alcance, precedencia, actualizaciones en vivo y destino de portales en ámbitos hermanos y anidados. |
| Bloqueo independiente de Select · F005B5-02 | Verificar valor confirmado y anuncios con AT al abrir, explorar, cancelar, confirmar y enviar. Radix 2.4.1 liga `aria-selected` a valor confirmado y foco mientras check y valor persisten. |
| F005B5-03, 06, 08 y 09 | Distinguir Focus con Invalid, decidir pintura Expanded, revisar recuperación tras edición y detectar feedback en superficies cromáticamente coincidentes. |
| F005B5-04 y 10 | Revisar el objetivo voluntario de Disabled sobre Sand/200 (4,27:1 frente a 4,5:1). Quedan pendientes AT real, multimotor, tacto físico, preferencias reales y overlays de producto. |
| Otros límites | Mantener seguimiento de recorte de foco, reconocimiento de valor, agrupación Radio, zoom real, autofill e IME; contrastes históricos Maia siguen documentados y F005B5-01 queda cerrado en la composición comparativa. |
| Entrada para Task 006A.2 | ¿Qué valores provienen de Tailwind, paleta exportada, CSS local, sistema o geometría Radix calculada? ¿Qué coincidencias son asignaciones compartidas y cuáles tienen referencias independientes? ¿Qué dimensiones necesitan escala base, qué unidades conservan crecimiento y qué derivaciones conviene inventariar? ¿Qué combinaciones de superficie, glifo, borde y opacidad servirán de referencia? |

**Estado recomendado:** Task 006A.1 preparada para revisión humana de cierre. Component Research conserva **Ready for Foundations Investigation with outstanding component blockers**.
