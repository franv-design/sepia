# Hallazgos priorizados

> Registro de evidencia por etapa. Buscar el identificador y sus reapariciones antes de clasificar un riesgo. Para la beta, revisar HC.3.4, LCL.4A/B, BR.1 y BR.4 según el caso. Las comprobaciones posteriores de rutas se registran en [Experiencia pública](../PUBLIC_EXPERIENCE.md#comprobaciones-locales--20-de-diciembre).

P1 merece revisión temprana por su efecto potencial sobre operación o percepción. P2 informa la investigación de patrones y arquitectura. La clasificación indica el grado y tipo de evidencia. Los fragmentos son extractos del código.

| ID | Prioridad · categoría · clasificación | Evidencia y comportamiento | Limitación e impacto potencial | Alternativas de mejora | Validación pendiente |
|---|---|---|---|---|---|
| F01 | Resuelto en BR.1 | Se eliminó el listener de D del proveedor. | Se evita la activación accidental del esquema por carácter único (2.1.4). | Preferencias explícitas y sistema. | Regresión de teclado y compositor. |
| F02 | P1 · Contraste no textual · Pending validation | [CSS, 66–68](../../app/globals.css#L66-L68), [Input, 10](../../components/ui/input.tsx#L10). `--input: oklch(0.922 0 0)`, `border-input bg-input/30`. El borde claro y relleno están próximos al blanco; el contorno depende del fondo adyacente. | Posible pérdida de identificación de controles, especialmente vacíos. | Diferenciar el rol de borde operativo; reforzar límite o superficie. | Medir frente a superficies reales y determinar si el límite requerido alcanza 3:1. |
| F03 | P1 · Foco y preferencias del sistema · Pending validation | [Input, 10](../../components/ui/input.tsx#L10), [Select, 114](../../components/ui/select.tsx#L114). `outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50` y `outline-hidden ... focus:bg-accent`. Vías de foco diferentes entre trigger y opciones. | El indicador puede debilitarse en superficies claras, forced colors o cuando otro estado toma su anillo. | Outline con color del sistema en forced colors, rol de foco más fuerte, señal geométrica adicional. | Contraste, visibilidad, clipping y estados combinados con zoom y Windows High Contrast. |
| F04 | P1 · Tematización · Architecture limitation | [Button, 7–20](../../components/ui/button.tsx#L7-L20), [CSS, 100–103](../../app/globals.css#L100-L103). `hover:bg-primary/80`, `focus-visible:ring-ring/50`, `--input: oklch(1 0 0 / 15%)`. El mismo rol deriva varias apariencias y puede acumular alfa. | Ajustar un rol para foco, hover o borde puede cambiar varios componentes y fondos. | Mantener mezclas que pasen validación; probar roles de estado y variables locales donde haga falta independencia. | Medir matriz de impacto al cambiar un rol y comparar variantes. |
| F05 | Resuelto en BR.1 | Dialog comparte «Cerrar» entre icono y pie. | Idioma coherente. | Se conserva «Cerrar preferencias» en chat. | Teclado, nombre y retorno al trigger. |
| F06 | P2 · Estados · Design opportunity | [Checkbox, 13–27](../../components/ui/checkbox.tsx#L13-L27), [ejemplo, 350–362](../../app/design-system.tsx#L350-L362). `<CheckboxPrimitive.Indicator> ... <CheckIcon`. El indicador usa el mismo glifo en checked e indeterminate. | La señal visual sola puede confundir selección total y parcial. | Glifo diferenciado para mixed y etiqueta contextual en grupos. | Comparar representación visual y anuncio de checked/mixed con teclado y lector. |
| F07 | P2 · Movimiento · Architecture limitation | [Dialog, 42 y 64](../../components/ui/dialog.tsx#L42), [Switch, 26](../../components/ui/switch.tsx#L26). `data-open:animate-in`, `data-open:zoom-in-95`, `transition-transform`. La duración y el tipo de transición se eligen en clases. | Una política transversal de movimiento necesita interceptar varias utilidades y prever la salida de portales. | Variantes motion-reduce, reglas comunes o variables de duración donde exista reutilización. | Apertura, cierre y cambio de estado con movimiento reducido y restauración de foco. |
| F08 | P2 · Errores · Design opportunity | [Input, 10](../../components/ui/input.tsx#L10), [ejemplo, 297–304 y 580–598](../../app/design-system.tsx#L297-L304). `aria-invalid:border-destructive`, `aria-invalid="true"`, `required`. Los ejemplos aislados establecen ARIA de forma explícita; el formulario usa validación nativa. | Componentes reutilizables necesitan composición coherente de mensaje, vínculo y recuperación. | Patrón de campo con error cercano y asociado, con anuncios según el flujo y conservación de mensajes útiles del navegador. | Probar error de envío y corrección con teclado y lector de pantalla. |
| F09 | P2 · Carga cognitiva · Hypothesis | [Button, 7 y 22–32](../../components/ui/button.tsx#L22-L32), [Tooltip, 7–16](../../components/ui/tooltip.tsx#L7-L16). `"icon-xs": "size-6 ..."`, `delayDuration = 0`. Hay acciones compactas y ayuda contextual inmediata. | Etiquetas persistentes y objetivos más amplios podrían mejorar la comprensión en tareas prioritarias. | Variante con etiqueta, menor densidad o ayuda visible. | Comparar reconocimiento y éxito de tarea con usuarios, incluida preferencia por densidad. |
| F10 | P2 · Objetivos · Pending validation | [Badge, 7 y 35–42](../../components/ui/badge.tsx#L7), [playground, 489–497](../../app/design-system.tsx#L489-L497). `h-5`, `<Badge variant="outline" asChild>`. El Badge se usa como enlace de altura nominal 20 px. | Puede depender de la excepción por separación de 2.5.8. | Aumentar área del enlace o espaciado si la excepción no aplica. | Medir área efectiva y círculo de separación con los enlaces vecinos. |

## Task 004C · Button

| ID | Prioridad · origen · clasificación | Hallazgo | Revisión |
|---|---|---|---|
| B004C-01 | P1 · Maia · Fail | Destructive cae a 3,03:1 en Hover y 3,63:1 en Default/Active. | Revisar pares de tinta y fondo. |
| B004C-02 | P1 · Maia · Pending manual validation | Anillo exterior de 1,42–1,49:1 en la superficie más desfavorable. | Evaluar el indicador combinado con el borde y la superficie real. |
| B004C-03 | P2 · Candidato, prueba de estrés · Fail | El contenedor con recorte intencional oculta parte del indicador. | Comparar espacio exterior, indicador interior y contenedor sin recorte. |
| B004C-04 | P1 · Compartido · Pending manual validation | Altura fija con línea ampliada y scroll local para etiquetas largas. | Comprobar glifos y operabilidad con zoom y espaciado reales. |
| B004C-05 | P1 · Composición del laboratorio · Fail | 339 CSS px de ancho de página a 320 CSS px con ambos ajustes de texto. | Comparar composición equivalente en Maia y ensayar crecimiento y salto de línea. |
| B004C-06 | P2 · Candidato · Pending user validation | Link icon-only tiene la misma pintura en Hover y Active. | Evaluar señal de presión o alcance de la composición. |
| B004C-07 | P2 · Contextual · Pending manual validation | El reconocimiento de controles de bajo contraste perimetral depende de etiqueta, icono y contexto. | Comprobar si el límite añade información necesaria en un flujo real. |
| B004C-08 | P2 · Compartido · Pending manual validation | Las esquinas de xs, icon-xs e icon-sm quedan fuera del cuadrado muestreado. | Verificar excepción de separación en composiciones densas. |
| B004C-09 | P2 · Candidato · Pending user validation | Reconocimiento de Disabled y presión, foco en contexto y legibilidad óptica. | Validar con usuarios en tareas reales. |

## Task 004D · Seguimiento experimental

| Incidencia | Procedencia | Evidencia automatizada | Pendiente |
|---|---|---|---|
| B004C-03 | Patrón de composición | 4 px libres hasta el contenedor y 5 px entre vecinos mantienen el outline de prueba. | Verificar ancestros, overlays y colores forzados del sistema. |
| B004C-04 | Componente con dimensiones nominales de Maia | La altura mínima conserva la geometría nominal y se adapta a etiquetas multilínea. | Zoom real, hoja de usuario y lectura en contexto. |
| B004C-05 | Composición y etiqueta indivisible | Las referencias fijas desbordan localmente. Con el grupo adaptable, la jerarquía cabe en 320 CSS px. La composición inicial conserva el fallo. | Validar grupos reales y orden de foco. |
| B004C-06 | Feedback del componente | Link icon-only experimental baja 1 px en Active con caja estable y respeta movimiento reducido. | Decisión humana y prueba de percepción. |
| B004C-08 | Contorno Maia, área del componente y densidad del patrón | Se midieron esquinas no operables, separación en pares y clics fuera de la cara ampliada. | Comprobar vecinos de otras filas y clics accidentales en tacto físico. |

[Informe y evidencias 004D](../validation/BUTTON_RESILIENCE_REPORT.md)

[Reproducción, evidencias, criterios y alternativas](../validation/BUTTON_REPORT.md#incidencias-para-revisión-humana)

## Task 004E · Estado tras la adopción

| ID | Estado | Alcance y siguiente validación |
|---|---|---|
| B004C-01 | Resolved in tested conditions · candidato. Known limitation · Maia. | El candidato mantiene el contraste de Destructive en las superficies evaluadas. El escaneo sigue registrando el fallo de Maia como referencia. |
| B004C-02 | Mitigated. Pending manual validation. | El candidato adopta el outline independiente. Quedan por validar el indicador compuesto de Maia y el foco en otras superficies y sistemas. |
| B004C-03 | Mitigated. Pending manual validation. | La reserva conserva el indicador en la pista evaluada. Revisar ancestros, vecinos y overlays en cada patrón real. |
| B004C-04 | Resolved in tested conditions. Pending manual validation. | Etiquetas y caja crecen con los ajustes simulados. Falta zoom real, hoja externa y otros entornos tipográficos. |
| B004C-05 | Resolved in tested conditions. Known limitation · composición original. | El grupo predeterminado cabe en 320 CSS px bajo estrés. Se puede reproducir la referencia de 339 px. |
| B004C-06 | Resolved in tested conditions. Pending user validation. | Link icon-only responde a Active con movimiento admitido por las preferencias del usuario. Falta validar percepción y comparar Ghost. |
| B004C-07 | Pending manual validation. | El carácter necesario del perímetro y el reconocimiento de controles dependen de la superficie y la tarea. |
| B004C-08 | Mitigated. Pending manual validation. | El área ampliada funciona en el grupo preparado. El área nativa requiere comprobar separación y vecinos. Falta tacto físico. |
| B004C-09 | Pending user validation. | Revisar percepción de estado, reconocimiento de Disabled, legibilidad de Atkinson a 12 px y centrado óptico. |

[Resultados 004E](../validation/BUTTON_RESILIENCE_REPORT.md#regresión-004e)

## Task 005A.1 · Selection Lab

| ID | Hallazgo | Seguimiento |
|---|---|---|
| S005A1-01 | Sea/500 sobre Sand/300 opaco da 2,42:1 frente a 3,41:1 con Sand/200. | Mantener el foco adoptado. Revisar la adyacencia al comparar Sand/300 u opacidades alternativas y decidir en revisión humana. |
| S005A1-02 | A 14 px, la capa puede entrar en la caja de un control de la fila compacta o pintar bajo el inicio de su etiqueta. | Validar densidad y proximidad en la composición. Revisar recorte por ancestros y overlays antes de trasladar el patrón. |
| S005A1-03 | La extensión es pintura. El control aislado conserva las dimensiones Maia y la etiqueta asociada aumenta el área operativa solo por su comportamiento HTML. | Evaluar tamaño o separación de objetivos con vecinos reales y tacto físico. |
| S005A1-04 | Hover Sand/100 coincide con el fondo en la superficie Sand/100. | Comparar tonos de la paleta con la superficie efectiva y evaluar con usuarios en qué contextos se necesita esta señal. |

[Mediciones y reproducción](../experiments/SELECTION_LAB.md)

## Task 005A.2 · Selection Visual Refinement

| ID | Hallazgo | Seguimiento |
|---|---|---|
| S005A2-01 | Sand/400 da 2,93:1 sobre Hover Sand/100 y sobre la superficie Sand/100. Durante Active Sand/200, da 2,14:1. | Revisar la localización del Checkbox y Radio no seleccionados y el perímetro del Switch Off. Comparar un límite de mayor contraste, opacidad y cambios de adyacencia en revisión humana. |
| S005A2-02 | El thumb blanco en Off conserva 3,76:1 sobre el track. En On, el thumb y los demás indicadores blancos dan 5,98:1 sobre Sea/500. | Evaluar reconocimiento de posición y valor cuando el perímetro Off pierde contraste. |
| S005A2-03 | El outline y la capa alcanzan 4 CSS px por lado. El foco da 4,67:1 hacia Hover y 3,41:1 hacia Active. | Comprobar recorte, antialiasing en las curvas y superposición en composiciones reales. Sand/300 sigue disponible como alternativa experimental. |

[Contrastes y reproducción](../experiments/SELECTION_LAB.md)

## Task 005A.3 · Revisión de hallazgos

| ID | Estado | Evidencia y seguimiento |
|---|---|---|
| S005A2-01 | Resolved in tested conditions | Sand/500 da 5,25:1 frente a Sand/100 y 3,83:1 frente a Sand/200. El contorno no seleccionado de Checkbox y Radio y el track Off superan 3:1 durante Default, Hover y Active en las superficies evaluadas. |
| S005A2-02 | Pending user validation | El thumb blanco pasa de 3,76:1 a 6,72:1 sobre Off y conserva 5,98:1 sobre On. Sigue pendiente evaluar percepción de posición y valor. |
| S005A2-03 | Pending manual validation | El outline de 2 + 2 CSS px conserva 4,67:1 hacia Hover y 3,41:1 hacia Active. Sigue pendiente revisar recorte, superposición y antialiasing en composiciones de producto. |

[Configuración y comprobaciones](../experiments/SELECTION_LAB.md#task-005a3--contraste-contextual)

## Task 005A.5 · Disabled State Consolidation

| ID | Estado | Evidencia y seguimiento |
|---|---|---|
| S005A5-01 | Verified in Chrome | Neutral/700 sobre las cinco superficies del laboratorio da entre 4,27:1 y 7,49:1 para perímetro y valor persistente. Las etiquetas superan 4,5:1 con su tinta habitual. Son objetivos voluntarios del sistema para controles inactivos. |
| S005A5-02 | Verified in Chrome | Al alternar Disabled se conservan los rectángulos del control y sus indicadores y los valores Radix. Los controles deshabilitados se omiten en la navegación por teclado. Sus etiquetas y la pulsación directa conservan el valor y no generan State Layers. |
| S005A5-03 | Pending manual and user validation | Chrome emula colores forzados y movimiento reducido. Revisar paletas reales del sistema, lectores de pantalla y la percepción del patrón discontinuo y de cada valor a tamaño Maia, incluido Switch Small. Las capturas de la matriz aportan evidencia en blanco y a escala normal. |

[Configuración, contrastes y reproducción](../experiments/SELECTION_LAB.md#task-005a5--disabled-state-consolidation)

## Task 005A.6 · Cross-component Disabled Harmonization

| ID | Estado | Evidencia y seguimiento |
|---|---|---|
| S005A6-01 | Verified in Chrome | Neutral/700 da 7,49:1 sobre blanco, 7,19:1 sobre Neutral/50 y 6,76:1 sobre Sand/50 en las seis variantes. En Sand/200, el par daría 4,27:1. Alcanza 3:1 para perímetro e indicadores, y queda por debajo de 4,5:1 si se usa como tinta de texto. Las etiquetas de Selection conservan su tinta habitual. |
| S005A6-02 | Verified in Chrome | La matriz compara Default y Disabled con la misma caja, etiqueta y posición de iconos en las seis variantes y ocho tamaños. La emulación de colores forzados conserva la diferencia entre las variantes con trazo y Link. |
| S005A6-03 | Pending user validation | Link con texto indica indisponibilidad mediante la tinta y la retirada del subrayado. Link de solo icono depende de la tinta como señal visual. Queda por comprobar el reconocimiento en contexto sin una muestra habilitada al lado, además de los anuncios con lectores de pantalla y las paletas reales del sistema. |

[Configuración y reproducción](../experiments/BUTTON_LAB.md#task-005a6--cross-component-disabled-harmonization)


## Task 005B.1 · Form Controls Lab

| ID | Estado | Evidencia y seguimiento |
| --- | --- | --- |
| F005B1-01 | Verificado en Edge con axe-core | El placeholder de Select Maia da 4,42:1 sobre el fondo compuesto del trigger en blanco. La comparación preserva la referencia instalada. |
| F005B1-02 | Cálculo sRGB | En Sand/200, Terracota/400 da 2,97:1 para el borde exterior y Terracota/500 da 4,93:1. Neutral/700 da 4,27:1 para el valor Disabled, por debajo del objetivo voluntario de texto. |
| F005B1-03 | Verificado en Edge | El menú Adaptive recibe los tokens en el portal. El teclado omite opciones deshabilitadas, el resaltado coexiste con la selección y Escape restaura el foco. Los errores junto a cada campo se asocian al control y se conserva el valor durante la corrección. |
| F005B1-04 | Pendiente | Revisar autofill real, portapapeles, tecnología de asistencia, contraste en las paletas del sistema y la percepción de las alternativas de interacción. |

[Auditoría, contrastes y reproducción](../experiments/FORM_CONTROLS_LAB.md)

## Task 005B.2 · Interacción y validación

| ID | Estado | Evidencia y seguimiento |
| --- | --- | --- |
| F005B2-01 | Contraste medido | Terracota/400 supera 4,5:1 para mensajes sobre Blanco, Neutral/50, Muted y Sand/50. Sand/100 y Sand/200 conservan Terracota/600, con 8,82:1 y 6,44:1. Para el perímetro en Sand/200, /400 alcanza 2,97:1 y la configuración predeterminada usa /500 con 4,93:1. |
| F005B2-02 | Configuración experimental | Invalid conserva su borde durante Hover, Active y Focus. Focus-visible usa Sea/500 en el outline y mantiene el mensaje asociado. Sigue pendiente comprobar si el foco simultáneo se reconoce cuando la diferencia cromática es difícil de percibir. |
| F005B2-03 | Validación en curso | La separación de 2 CSS px y el outline de 2 CSS px necesitan revisión visual en composiciones densas y contenedores con recorte. Revisar paletas reales de colores forzados, tacto físico y anuncios con lectores de pantalla. |
| F005B2-04 | Límite conocido | Texto Disabled sobre Sand/200 conserva 4,27:1 frente al objetivo voluntario de 4,5:1. |

[Contrastes, método y reproducción](../experiments/FORM_CONTROLS_LAB.md#task-005b2--interacción-y-validación)

## Task 005B.4 · Armonización de interacción

| ID | Estado | Evidencia y seguimiento |
|---|---|---|
| F005B4-01 | Verificado en Edge | SelectItem conserva el texto, el check y la caja al resaltar o pulsar. Texto sobre Active da 15,22:1. Check y foco hacia Active dan 4,60:1. El foco interior conserva su propio indicador y la selección se obtiene de Radix. |
| F005B4-02 | Verificado en Edge | Los límites Sand/500 y el track Off superan 3:1 durante Default, Hover y Active. El lado exterior del foco alcanza al menos 3,40:1 en las superficies probadas. La interacción mantiene la capa exterior de 4 CSS px, las señales interiores y el área operativa. |
| F005B4-03 | Límite contextual | Hover desaparece cromáticamente cuando la capa coincide con Muted (1:1). Lo mismo ocurre al simular Highlighted con Muted como superficie de lista. El menú funcional usa Background y ahí el par da 1,06:1. Comparar la detección en tareas y revisar con personas si se justifica adaptar la composición o la capa cuando coinciden. |
| F005B4-04 | Objetivo voluntario | El texto de SelectItem Disabled sobre Sand/200 simulado da 4,27:1 frente al objetivo de 4,5:1. El check de esa opción y los contornos e indicadores de Selection Disabled superan el objetivo de 3:1. |
| F005B4-05 | Pendiente | Validar percepción de Default, Hover o Highlighted, Active, Selected y Disabled con personas. Comprobar foco y recorte en overlays de producto, zoom real, tacto físico, paletas del sistema y lectores de pantalla. |

[Regresión reproducible de ambos laboratorios](../experiments/SELECTION_LAB.md#regresión-conjunta-005b4)

## Task 005B.4.1 · Regresión de las State Layers Sand

| ID | Hallazgo | Seguimiento |
|---|---|---|
| S005B41-01 | Sand/500 da 5,24:1 frente a Hover y 3,83:1 frente a Active. Sea/500 da 4,66:1 y 3,40:1 respectivamente. Los ratios computados reproducen 005A.3, aquí truncados a dos decimales. | Revisar foco, recorte y adyacencias en composiciones de producto. |
| S005B41-02 | Hover sobre anfitrión Sand/100 y Active sobre Sand/200 coinciden con la superficie (1:1). Los pares necesarios para reconocer el control y el valor conservan el contraste. | Comprobar con personas cuándo importa reconocer el feedback transitorio en esas superficies. |
| S005B41-03 | La revisión de diseño prefirió Sand para las capas exteriores y Neutral Subtle para el relleno de SelectItem. | Validar la eficacia perceptiva de ambas estrategias con personas, además de comprobar paletas reales del sistema y tacto físico. |

[Configuración, contrastes y reproducción](../experiments/SELECTION_LAB.md#task-005b41--state-layers-sand)

## Task 005B.5 · Form Controls Technical Validation

| ID | Resultado de la revisión | Estado |
| --- | --- | --- |
| F005B5-01 | Desbordamiento de la matriz Maia en Standard Light, 585 px para 320 px disponibles. | Bloquea el cierre del laboratorio. |
| F005B5-02 | Radix Select 2.4.1 conserva check y valor, pero la opción persistente expone aria-selected=false al perder el foco. | Bloquea la adopción de Select. |
| F005B5-03 a 06 | Foco con Invalid distinguido por tinta, Disabled 4,27:1 en Sand/200, alcance del portal y pintura de Expanded. | Límites y decisiones abiertas. |
| F005B5-07 a 10 | Contraste histórico de Maia, momento de recuperación, rellenos coincidentes y verificación con preferencias y AT reales. | Contexto y validaciones pendientes. |

[Clasificación, reproducción e impacto por hallazgo](../experiments/FORM_CONTROLS_VALIDATION_REPORT.md#19-hallazgos)

## Task 005B.6 · Estado de los hallazgos de Form Controls

| ID | Resultado y estado |
|---|---|
| F005B5-01 | Cerrado en la composición comparativa. En Edge a 320 CSS px, pasa de 585 px hidratado a 320 px antes y después de hidratar. La muestra Maia presenta el valor completo en tres líneas y conserva el wrapper original. |
| F005B5-02 | Discrepancia confirmada. La selección accesible del ítem depende del foco por compatibilidad con VoiceOver. Las versiones comparadas conservan la condición. Select sigue experimental y la clasificación normativa queda pendiente de resolver el acceso al valor y sus anuncios. |
| F005B5-03 | Abierta la distinción perceptiva del foco con Invalid. |
| F005B5-04 | Neutral/700 sobre Sand/200 sigue en 4,27:1, por debajo del objetivo voluntario de texto Disabled. |
| F005B5-05 | Trasladado a Foundations como bloqueo de adopción del contrato de tema. Se investigarán alcances de raíz, contenedor de portal por ámbito y propagación explícita de preferencias. |
| F005B5-06 | Abierta la representación visual de Expanded. |
| F005B5-07 | Se conserva el hallazgo de contraste del placeholder Maia como resultado esperado en la regresión. |
| F005B5-08 | Abierto el momento de recuperación del error durante la edición. |
| F005B5-09 | Abierta la comprobación perceptiva de feedback sobre superficies coincidentes. |
| F005B5-10 | Pendientes AT, otros motores, tacto físico, preferencias reales y overlays de producto. |

[Evidencia y alternativas](../experiments/FORM_CONTROLS_VALIDATION_REPORT.md#task-005b6--resolución-técnica-y-estado-de-adopción) · [Requisito de portal](../research/FOUNDATIONS_REQUIREMENTS.md#f005b5-05--alcance-de-tema-y-portal)

## Task 006A.1 · Acoplamientos observados en el código

| ID | Hallazgo de auditoría estática | Implicación para Foundations |
|---|---|---|
| F006A1-01 | Link candidato tiene variables nominales propias que referencian los valores estándar de Primary. Las muestras Link del laboratorio renderizan Button. | Distinguir independencia del rol, dependencia de valor y semántica del elemento en la lectura de la síntesis. [CSS](../../app/lab/button/button-lab.module.css#L206) · [Muestra](../../app/lab/button/button-lab.tsx#L96) |
| F006A1-02 | El contorno de SelectContent candidato usa `--input`. La superficie de SelectItem elegida en la matriz pinta las muestras simuladas, mientras los menús vivos reciben los tokens locales adjuntos a Content. | Auditar el límite del overlay como consumidor de `--input` y comprobar el alcance de preferencias con Select vivo. F005B5-05 conserva su estado. [CSS](../../app/lab/form-controls/form-controls.module.css) · [Matriz](../../app/lab/form-controls/select-item-matrix.tsx) · [Adaptador](../../app/lab/form-controls/controls.tsx) |

[Contexto y dependencias](../research/TOKEN_REQUIREMENTS.md#6-semantic-dependencies)

## Task 006A.2 · Procedencia de foundations

| ID | Hallazgo verificado | Implicación para la integración |
|---|---|---|
| F006A2-01 | El antiguo HEX de Neutral/800 coincide con Neutral/700, que consume Disabled en los laboratorios. El de Sea/900 coincide con Sea/800. El alias histórico `card-foreground` de Standard apunta a Sea/900, mientras Card en el producto consume el rol OKLCH de Maia. | Verificar migraciones por identidad y consumidor. La corrección aislada conserva los usos efectivos. [Auditoría de color](../research/PRIMITIVE_FOUNDATIONS.md#4-paleta-cromática-y-metadatos) |
| F006A2-02 | Transparent tiene alfa residual de aproximadamente 0.0001 en Primitive colors y alfa 0 en Standard. La aplicación usa constantes y transparencias de CSS/Tailwind. | La procedencia y el alfa forman parte de la comparación de futuras asignaciones. [Primitivos exportados](../figma/primitive-colors.tokens.json#L42) · [Standard](../figma/standard-theme.tokens.json#L13) |
| F006A2-03 | El TTF Atkinson Hyperlegible Next ensayado en los laboratorios cubre la muestra española comprobada, pero carece de los caracteres de flecha izquierda/derecha y check verificados en Inter. | Comprobar el fallback y el layout efectivo con glifos de producto e idiomas de destino antes de sustituir la familia global. [Auditoría tipográfica](../research/PRIMITIVE_FOUNDATIONS.md#5-foundation-tipográfica) |

## Task 006A.X · Global Integration Preview

| ID | Hallazgo verificado | Estado |
| --- | --- | --- |
| F006AX-01 | El Select del laboratorio usa Popover global en Edge, incluido el menú abierto dentro de Dialog. Con Dark del sistema y un fixture claro, el botón en línea conserva Standard Light y el menú portado hereda Dark de la raíz. | Evidencia adicional para F005B5-05. El alcance local y los portales siguen abiertos. |
| F006AX-02 | El contraste nominal de Disabled foreground Neutral/700 sobre Sand/200 es 4,27:1. El fixture usa Terracota/500 en el perímetro Invalid y Terracota/600 en el mensaje. | Permanece el límite documentado frente al objetivo voluntario de 4,5:1 para texto Disabled. |

La cobertura de integración registra por separado el check persistente, Highlighted y el retorno de foco por teclado. F005B5-02 mantiene su bloqueo de adopción de Select. [Validación y capturas](../experiments/GLOBAL_INTEGRATION_PREVIEW.md#resultados-de-validación)

## Task 006A.3.3 · Surface & Content Roles

| ID | Hallazgo verificado | Seguimiento |
| --- | --- | --- |
| F006A33-01 | Badge Outline pinta `bg-input/30`, que en Standard Light compone un lavado Sand/500. Tooltip invierte los roles Background y Foreground para su superficie y texto. | Clasificar la responsabilidad de ambas superficies durante la revisión humana. |
| F006A33-02 | Con un Select abierto, axe sobre la página completa detectó `aria-hidden-focus` en `main`, dos avisos de estructura en `html` (`landmark-one-main` y `page-has-heading-one`) y `region` en el wrapper de Popper. Se reprodujo con el Select existente de datos personales y con el Select del fixture. El análisis acotado al listbox del fixture pasó. | Evaluar la modalización y el retorno de foco con tecnología de asistencia dentro de los bloqueos existentes. |

[Auditoría y validación](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md)

## Task 006A.3.7 · Semantic Role Architecture Consolidation

| ID | Hallazgo verificado | Seguimiento |
| --- | --- | --- |
| F006A37-01 | En Edge, el nuevo borde estructural Standard Light da 1,24:1 contra Background. El borde separado de SelectContent da 6,45:1 contra Popover en Standard Light y 5,54:1 en Dark. La comparación del fixture solo cambió píxeles en el perímetro. | Mantener el borde estructural en usos decorativos. Verificar las adyacencias de límites funcionales cuando se incorporen nuevas composiciones. |
| F006A37-02 | El menú portado responde al override global de `overlay-border`. Los overrides de `input` cambian el límite operativo del campo o trigger, según su ámbito, y el menú conserva su borde. | Evidencia de independencia de roles. F005B5-05 sigue abierto para preferencias locales. |

[Contraste y capturas](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md#validación-de-006a37)

## Task 006A.4 · Portal Context Architecture Research

| ID | Hallazgo verificado en Edge | Seguimiento |
| --- | --- | --- |
| F006A4-01 | El portal global usa los roles de `body` con overrides locales en el fixture. A y B reproducen los seis roles efectivos de ámbitos hermanos y anidados, y actualizan fondo, borde y resaltado con el menú abierto sin perder el foco ni contaminar el ámbito hermano. | F005B5-05 sigue abierto hasta revisión humana y validación de la estrategia seleccionada. |
| F006A4-02 | Las tres configuraciones siguen el scroll con Popper. Al aplicar `contain: paint` al propietario, A pierde el hit test en el extremo del menú y reduce el scrim al ancho local. Baseline y B conservan el hit test y el scrim de ancho completo. | Verificar las restricciones de los ancestros para cualquier host local de overlay. |
| F006A4-03 | En la composición sin recorte del propietario, las tres configuraciones mantienen el menú por encima de Dialog en el punto probado. Las pruebas de teclado pasan y dos Escape consecutivos cierran Select y Dialog, con devolución de foco a sus respectivos triggers. | F005B5-02 sigue abierto. Quedan pendientes los anuncios y la modalización con tecnología de asistencia real. |

[Matriz, límites y reproducción](../experiments/PORTAL_CONTEXT_RESEARCH.md)

## Task 006A.4–006A.7 · Validación consolidada

| ID | Hallazgo verificado en Edge | Seguimiento |
| --- | --- | --- |
| F006A6-01 | Las medidas predeterminadas reproducen las referencias de 2 px de grosor, 2 px de separación exterior, −2 px de offset interior y 4 px de extensión. Los overrides de 3 px, 5 px y 6 px cambian solo su medida y sus dependencias. El offset interior sigue al grosor y la opción enfocada cabe en el viewport del menú probado. | Validar otras composiciones, escalas y motores antes de generalizar la evidencia de clipping. |
| F006A6-02 | El campo inválido conserva borde de error y outline de foco al volver con teclado. Texto y mensaje alcanzan 4,5:1 y el borde frente a ambas adyacencias y el foco frente al exterior alcanzan 3:1 sobre White, Neutral/50 y Neutral/100 en el fixture. | F005B5-03 sigue abierto para la distinción perceptiva de las dos señales. |
| F006A6-03 | Checkbox, Radio y Switch conservan su valor con Hover y Focus-visible. La opción de Select conserva el check al quedar Highlighted. Checkbox marcado y Disabled conserva la marca, y el campo Read-only conserva valor y foco. | F005B5-02 sigue abierto para la representación accesible de Select al perder el foco. |

[Pruebas del laboratorio](../../tests/validation/integration.spec.mjs)

## Task 006A.8–006A.9 · Composición y propagación

| Evidencia | Resultado | Alcance |
| --- | --- | --- |
| F006A8-01 | El prototipo de B transporta los identificadores de contraste, legibilidad y movimiento, la dirección y una geometría semántica. Los estilos pactados se recomponen en ambos portales bajo `body`. | F005B5-05 sigue abierto. Pendientes validación de producto y revisión humana por patrón de portal. |
| F006A8-02 | Un override local de `--overlay-border` sin identificador cambia en el propietario y queda fuera del ámbito efectivo del menú portado. | Se conserva el ensayo B con valores explícitos para comparación. Selectores de ancestro, variables arbitrarias y herencia DOM requieren un mecanismo explícito o un host con límites probados. |
| F006A8-03 | El sistema puede reducir el movimiento de los overlays del fixture aunque la persona seleccione Standard. Forced Colors desactiva el mapping cromático de diagnóstico y conserva el ajuste nativo. | Emulación Chromium. F005B5-10 sigue abierto para condiciones reales. |

F005B5-02, 03, 05, 06, 08, 09 y 10 conservan sus estados. [Informe de cierre](../architecture/ARCHITECTURE_READINESS_REPORT.md)

## HC.1.4 · Human Review

| ID | Hallazgo | Estado y seguimiento |
| --- | --- | --- |
| FHC14-01 | Selection Controls Visual Size. Accesibilidad perceptiva y geometría de componente. | Abierto. Prioridad propuesta media. No bloquea HC.1. Impacto sobre la adopción final de Selection pendiente de evaluar en HC.2. |

El 11 de diciembre de 2026 se percibieron como pequeños los controles de selección pese al refuerzo cromático y estructural de HC-B. El alcance inicial comprende Checkbox, RadioGroupItem, Switch e indicadores de SelectItem.

> No sé si aumentaría los tamaños de estos elementos dado que los percibo demasiado pequeños. Pendiente de revisar criterios de accesibilidad y posibles soluciones.

Investigar si las dimensiones visibles y la marca interna permiten reconocer el control y su estado, si el target efectivo cumple los requisitos aplicables y si una geometría mayor mejora la percepción con un coste aceptable en densidad. Evaluar si conviene una geometría compartida o adaptativa. La relación con Contrast, Legibility o las foundations generales es una hipótesis.

Medir el punto de partida y comparar 16, 20 y 24 px donde proceda. Registrar por separado tamaño visible, área interactiva efectiva, tamaño de la marca, foco, alineación, espaciado, tacto y densidad contextual. Para el target efectivo, revisar 2.5.8 (AA, 24 × 24 CSS px con excepciones) y 2.5.5 (AAA, 44 × 44 CSS px con excepciones). Para señales visuales, revisar 1.4.11. [2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum) · [2.5.5](https://www.w3.org/TR/WCAG22/#target-size-enhanced) · [1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast)

La ratificación visual conserva el estado de los hallazgos previos. [Seguimiento en el informe HC.1](../research/HIGH_CONTRAST_RESEARCH_REPORT.md#hallazgos-abiertos)

## HC.1 · Cierre técnico

| Seguimiento | Evidencia y alcance |
| --- | --- |
| F006A4-02 | La caja animada del menú alteró la medición inicial de scroll. El wrapper y el trigger se desplazaron 8 CSS px en las capturas fallidas. La prueba espera el fin de la animación antes de medir. El recorte de portales con ancestros restrictivos conserva su seguimiento. |
| F005B5-10 | En el fixture de Portal Context, el menú reprodujo su animación de entrada con movimiento reducido emulado. La utilidad de entrada prevalece sobre la regla de componentes en el CSS compilado. Queda pendiente evaluar el alcance con las preferencias reales y otros patrones. |

[Diagnóstico y trazas de Popper](../research/HIGH_CONTRAST_RESEARCH_REPORT.md#diagnóstico-de-popper-y-corrección)


## HC.2.3–4 · Evidencia preliminar

- **FHC14-01, abierto.** Balanced ya está en los componentes compartidos. Los sondeos de 24 px y la prueba de Label de 44 px aportan evidencia en muestras concretas. La percepción y los límites contextuales siguen en revisión.
- **F006A4-02 y F006A8-01–03, abiertos.** Select, Dialog y Tooltip transportan identificadores en el portal. Se verifican el movimiento efectivo y el trazo interior de Select. Las composiciones de producto, overrides arbitrarios, AT y preferencias reales conservan seguimiento.
- **HC-AD06, pendiente de decisión en HC.2.5.** La candidata mantiene la escala de la cara del relleno. La prueba de envoltura cambió el resultado de un selector de hijo directo.

[Mediciones, alcance y guía de revisión](../research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md)


## HC.2.5 · Observaciones de revisión humana

- **Active de Button.** La revisión del 14 de diciembre ratificó 0,94 para la escala exclusiva del relleno en HC.2. La evaluación contextual de HC.3 revisó HC-AD06 a 0,96. [Decisión](../DECISIONS.md#hc32--integración-contextual)
- **SelectContent.** El segundo trazo interior podía interferir visualmente con Highlighted y Active. La revisión del 14 de diciembre ratificó el trazo exterior de 1 px junto al borde base.
- **FHC14-01, abierto.** Balanced Selection Geometry está aprobada en diseño. Continúan la validación perceptiva con personas y las comprobaciones contextuales de objetivos, densidad y proximidad.

[Observaciones y comprobación agrupada](../research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md#hc25--revisión-humana-y-refinamiento)


## HC.3.2 · Integración contextual

| ID | Tipo | Observación y seguimiento |
| --- | --- | --- |
| FHC32-01 | Necesidad de producto | Historial de conversaciones con selección explícita y borrador por hilo. En pantallas estrechas se apila y, cuando crece, la lista se desplaza dentro de la navegación. Evaluar acceso al compositor y recuperación del hilo con historial extenso, zoom nativo y tacto. |
| FHC32-02 | Limitación de investigación | La demo anuncia inicio, resultado, error y detención aparte de los bloques progresivos. Comprobar con AT frecuencia, comprensión y foco al reintentar, y revisar etiquetas de las acciones icon-only y ayuda de Tooltip. |
| F005B5-02 / F006A6-03 | Componente compartido | Con el menú abierto, la opción confirmada mantiene su marca al enfocar otra y expone aria-selected=false. Las pruebas seleccionan un modelo y comprueban valor visible y retorno de foco. Sigue pendiente verificar los anuncios con AT. |
| F006A33-02 | Componente compartido | Axe sobre el documento con Modelo abierto reproduce aria-hidden-focus en el árbol de fondo oculto por Select. La exploración, confirmación y Escape funcionan en las pruebas de teclado. Validar modalización y navegación con AT. |

FHC14-01 permanece abierto. La evidencia de la ruta amplía las composiciones de portal de F005B5-05 y F006A8-01–03. El par invertido de Tooltip conserva F006A33-01. Focus + Invalid y Badge Focus siguen sus comprobaciones en los fixtures existentes. [Escenarios y evidencias](../research/CONTEXTUAL_PRODUCT_INTEGRATION.md)

**FHC32-03 · Defecto de integración corregido.** La etiqueta «Actual» podía partirse en varias líneas y reducir el ancho disponible del título. El historial local usa un check persistente, título flexible e iconos con ancho estable. El seguimiento de navegación de FHC32-01 permanece abierto. [Refinamiento](../research/CONTEXTUAL_PRODUCT_INTEGRATION.md#refinamiento-de-interacción)

## HC.3.3A · Revisión técnica

- **F005B5-02 / F006A6-03.** El árbol de Chromium pierde la exposición de la selección confirmada durante la exploración. El valor vuelve a estar disponible al cerrar y la reapertura enfoca la opción confirmada. La evaluación con AT tiene prioridad.
- **F006A33-02.** Axe señala los controles de fondo bajo aria-hidden. Se revisaron guards y portal. El foco de teclado queda dentro de la lista mientras está abierta y regresa al activador al cerrar. Pendiente comprobar navegación virtual con AT.
- **FHC32-02.** Reintentar y Regenerar devuelven el foco al compositor y permiten que el navegador lo desplace a la vista. Las confirmaciones de texto idéntico y el orden de locución requieren revisión con AT.
- **FHC32-01 / FHC14-01.** Se comprobó un historial de 20 filas a 320 CSS px y se midieron objetivos efectivos del chat. Siguen pendientes zoom nativo, tacto y evaluación de proximidad y percepción. [Matriz de evidencias](../research/CONTEXTUAL_ACCESSIBILITY_REPORT.md#matriz-de-hallazgos)

## HC.3.4 · Clasificación para beta

HC.3.3B aprobó las ocho áreas de revisión experta sin observaciones. Se conserva el estado de cada hallazgo y la necesidad de evidencia reproducible. El registro actual carece de una barrera confirmada que impida completar una tarea esencial. Si se confirma una, se mantiene como bloqueo de publicación hasta su resolución o hasta disponer de una alternativa accesible. [Revisión experta](../research/CONTEXTUAL_ACCESSIBILITY_REPORT.md#hc33b--revisión-experta)

| Clasificación | Hallazgos abiertos | Evidencia pendiente |
| --- | --- | --- |
| Posibles bloqueos de publicación | F005B5-02 / F006A6-03, selección persistente y ARIA de Select. F006A33-02, aria-hidden-focus del fondo. | Priorizar interoperabilidad con AT. Comprobar si la exploración, la identificación del valor confirmado, la navegación virtual, la confirmación y el retorno de foco permiten completar la tarea. |
| Limitaciones conocidas de la beta | FHC32-02, anuncios del chat. | Verificar secuencia, repetición, cambios rápidos de hilo y comprensión de la recuperación con AT. Escalar si se confirma una barrera esencial. |
| Limitaciones conocidas de la beta | F005B5-05, F006A4-02 y F006A8-01–03, portales y overrides contextuales. Preferencias con pulsación breve. | Ampliar composiciones con overrides, AT y preferencias nativas. Verificar pulsaciones físicas breves en radios. |
| Limitaciones conocidas de la beta | Firefox y WebKit. High Contrast Dark. | Completar cobertura de motores. El esquema Dark conserva la paleta provisional y su mapping de alto contraste sigue pendiente. |
| Investigación post-beta | FHC14-01, Balanced Selection Geometry. FHC32-01, historiales extensos. | Evaluar percepción de señales y escala, precisión, proximidad, densidad y acceso al compositor con historiales reales, zoom nativo y tacto. |
| Investigación post-beta | Validación con participantes. | Evaluar beneficios perceptivos, comprensión de anuncios y acciones icon-only, y completar tareas en contextos representativos. |

Los incompletos de axe conservan su seguimiento técnico, incluidos contraste contextual de la transcripción, guards y bypass. Las categorías indican cómo gestionar cada pendiente en beta y permiten escalar cualquier barrera esencial confirmada. [Evidencia de axe](../research/CONTEXTUAL_ACCESSIBILITY_REPORT.md#axe-y-regresión)

## LCL.2 · Exploración funcional

| Clasificación | Hallazgo | Evidencia y seguimiento |
| --- | --- | --- |
| Beta scope | **FLCL2-01 · Defecto corregido.** El interlineado mejorado del formulario se resolvía a 20 px con texto de 14 px. | En el Playground, seleccionar Legibilidad Mejorada y consultar el interlineado computado de las instrucciones. La utilidad `text-sm` tenía precedencia sobre la regla en la capa de componentes. La regla de lectura se acota al consumidor y aplica 1,65 sobre el tamaño vigente. |
| Beta scope | **FLCL2-02 · Limitación de cobertura.** Reflow a 320 CSS px y espaciado personalizado se evalúan en navegador mediante viewport y estilos de prueba. | Las comprobaciones de zoom nativo, tecnologías de asistencia y paletas reales de Forced Colors quedan pendientes. Revisar la confirmación de valoración y recuperación de errores junto con FHC32-02. |
| Post-beta backlog | **FLCL2-03 · Hipótesis.** La explicitud, el interlineado y la organización de secciones podrían facilitar el reconocimiento y la lectura. | A 320 CSS px con el espaciado personalizado de la prueba, las cuatro acciones explícitas ocupan varias filas. Comparar el coste de espacio con la comprensión de las acciones y la conservación del contexto con participantes. |

El seguimiento de posibles Beta blockers históricos se mantiene. Escalar cualquier barrera esencial confirmada según el criterio de HC.3.4. [Decisiones y revisión](../DECISIONS.md#lcl2--exploración-funcional)

## LCL.3 · Consolidación y validación

| Evidencia | Resultado y seguimiento |
| --- | --- |
| Automatizada | A 320 CSS px y con espaciado personalizado se comprobó el reflow en los estados cubiertos. Axe revisó la página en las cuatro configuraciones Light y el diálogo con High Contrast Light, con y sin el preset. En la combinación High Contrast Light con Low Cognitive Load, «Copiar» midió 18,87:1 para texto e icono y 10,84:1 para el foco sobre la superficie de la transcripción. Los resultados se limitan a esos estados y elementos. |
| Inspección visual | En capturas de Chrome a 320 × 800 CSS px, el diálogo permitió desplazar su contenido hasta «Cerrar preferencias». Las acciones explícitas se distribuyeron en dos filas en la respuesta revisada. En Forced Colors emulado se distinguieron el texto, el icono y el contorno enfocado de «Copiar». |
| Posibles bloqueos de publicación | **F005B5-02 / F006A6-03** y **F006A33-02** siguen abiertos. El check de Select persiste cuando otra opción recibe foco, mientras la opción confirmada expone `aria-selected="false"`. Axe reproduce `aria-hidden-focus` al abrir el menú, aunque el recorrido de teclado y el retorno de foco funcionan. Verificar identificación del valor, navegación virtual, confirmación y salida con tecnologías de asistencia reales. |
| Cobertura pendiente | Continúan FLCL2-02, FLCL2-03 y el seguimiento de FHC32-01/02. Faltan zoom nativo, paletas del sistema, tacto, anuncios con AT y evaluación con participantes. La cobertura se concentra en Chromium. Dark sigue siendo provisional. |

En las tareas y estados cubiertos no se observó una nueva barrera esencial atribuible al preset. La clasificación de los hallazgos históricos sigue el criterio de publicación de HC.3.4. [Pruebas del preset](../../tests/validation/low-cognitive-load.spec.mjs) · [Pruebas del chat](../../tests/validation/chat-demo.spec.mjs)

## LCL.4A · Accessibility Release Gate

Inspección del 14 de diciembre de 2026 sobre `d883605`. Los findings históricos conservan su estado. La unidad de evaluación es la tarea de identificar el valor vigente, explorar, elegir o cancelar y retomar el formulario o el compositor.

### Diagnóstico técnico

- **Radix.** El wrapper usa `radix-ui@1.8.1`, que resuelve `@radix-ui/react-select@2.4.1` en la instalación y en el lockfile. El botón tiene rol `combobox`, `aria-expanded` y `aria-controls` hacia el `listbox` mientras está desplegado. Cada `option` se nombra con `ItemText`. SMS expone `aria-disabled=true` en Playground. El listbox no tiene nombre explícito en estas composiciones. Cuando corresponde a un formulario, Radix puede renderizar un select nativo auxiliar oculto para la integración con HTML.
- **Sistema e integración.** El wrapper compartido aplica estilos, indicador persistente y preferencias adaptativas al contenido portalizado. Playground usa la etiqueta HTML «Canal», valor inicial «Correo» y posición `item-aligned`. En el chat, «Modelo» recibe un nombre explícito mediante `aria-label`, usa Popper y mantiene el valor controlado por el compositor. Tras hidratar, CDP separó nombre y valor en ambos navegadores: «Canal» con «Correo» y luego «Aplicación», y «Modelo» con «Guía» y luego «Guía detallada». La posición del menú cambia por contexto y ambos reciben las mismas reglas de foco y selección.
- **F005B5-02 / F006A6-03.** Al abrir, Radix enfoca la opción confirmada y expone `aria-selected=true`. Al mover el foco DOM con una flecha, el item confirmado mantiene `data-state=checked`, el indicador y el valor del activador. Radix calcula `aria-selected` con `isSelected && isFocused`, condición que el código comenta como compatibilidad con VoiceOver. Durante ese tramo, el árbol de Chromium muestra ambas opciones habilitadas sin selección. Volver a la opción original permite recuperar el estado en el DOM. Tras Escape se conserva el valor y tras Enter se actualiza. En ambos casos vuelve el foco al activador una vez desmontado el popup. En el chat se observó un intervalo de cierre durante el que el foco seguía en la opción, por lo que la comprobación espera al retorno efectivo.
- **F006A33-02.** Radix usa `hideOthers` sobre el contenido portalizado, una capa que bloquea interacción exterior, `FocusScope` con captura mientras está abierto y dos guards de foco en los límites del documento. Los guards tenían `tabIndex=0` y quedaban bajo la ocultación de Radix en el DOM inspeccionado. Axe señaló el contenedor de fondo de cada ruta por sus descendientes enfocables y dejó ambos guards como incompletos. Tab y Mayús+Tab quedaron dentro de la lista, y el fondo y el activador volvieron a estar expuestos tras cerrar. La navegación virtual tiene su propio cursor y sigue pendiente.
- **Referencia normativa.** WAI-ARIA requiere exponer el estado de expansión y la relación de control, y define `aria-selected` como estado de selección. El patrón listbox distingue foco y selección. El ejemplo select-only de APG conserva el foco DOM en el combobox con `aria-activedescendant` y permite salir con Tab. Radix mueve el foco DOM a la opción e intercepta Tab, y admite Escape para cancelar y recuperar el foco. El patrón de diálogo modal sirve de referencia para aislamiento y retorno de foco. El popup observado tiene rol listbox. El resultado ACT/axe sobre descendientes enfocables exige investigar si el fondo se puede alcanzar o si se pierde el contexto durante la tarea. [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) · [APG Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) · [Ejemplo select-only](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) · [APG Listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) · [APG Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) · [Regla ACT 6cfa84](https://www.w3.org/WAI/standards-guidelines/act/rules/6cfa84/) · [Radix Select](https://www.radix-ui.com/primitives/docs/components/select)

### Evidencia automatizada de esta intervención

Windows, Playwright 1.65.2 con Chrome 158.0.8127.109 y Edge 159.0.4402.55 en headless, servidor local de desarrollo en el puerto 3104 y axe-core 4.14.1. La configuración de partida fue esquema claro y viewport de 1280 × 900 CSS px. Las pruebas existentes también ejercitan 320 px y distintas preferencias.

| Comprobación | Chrome | Edge |
| --- | --- | --- |
| Cuatro pruebas dirigidas de teclado/portales, estados de axe, reflow/foco y Playground | 3/4 en la primera corrida. La prueba de axe se detuvo por `color-contrast` al cerrar Preferencias en High Contrast Light. Dos repeticiones posteriores de esa prueba pasaron y ambas alcanzaron «Modelo abierto». Causa de la primera incidencia sin verificar. | 4/4 en la primera corrida. |
| Sondeo DOM, árbol de accesibilidad y foco de «Canal» y «Modelo» en Standard Light | Nombres y valores comprobados tras hidratar y confirmar. Discrepancia de selección al explorar, Tab contenido y retorno tras Escape/Enter en ambas rutas. | Mismo resultado. |
| Axe con Select abierto | En ambas rutas, `aria-hidden-focus` en el fondo, guards incompletos y, sin filtro de etiquetas, avisos `landmark-one-main`, `page-has-heading-one` y `region`. Axe acotado al listbox sin infracciones ni incompletos. | Mismo resultado. |

El barrido sin filtro en Playground también señaló un elemento destructivo del fondo con contraste de 4:1 en ambos motores. Está fuera de la tarea de Select evaluada. El fallo inicial del chat se conserva como observación sin atribuirlo a ese elemento. Las pruebas con filtro WCAG esperan `aria-hidden-focus` en «Modelo abierto». Pasar esa prueba significa que se reprodujo el hallazgo. Los 102/102 de Chrome, 9/9 de Edge, lint, typecheck y build corresponden a LCL.3. [Pruebas del chat](../../tests/validation/chat-demo.spec.mjs) · [Pruebas del preset](../../tests/validation/low-cognitive-load.spec.mjs)

### Protocolo humano con NVDA · pendiente

En Windows, iniciar NVDA con configuración habitual y abrir el Visualizador de voz. Registrar versión de Windows, NVDA, Chrome y Edge, idioma y sintetizador, disposición de teclado, ajustes de modo foco automático, revisión probada, tema y preferencias. Empezar con zoom al 100 %, esquema claro y Forced Colors desactivado. Usar una pestaña nueva por variante. Desde el repo, usar el servidor local de la revisión probada, por ejemplo `pnpm dev --hostname 127.0.0.1 --port 3104`, y esperar a que la página responda a teclado.

| Ruta y control | Valor inicial → alternativo | Configuración |
| --- | --- | --- |
| `http://127.0.0.1:3104/` · primer «Canal» de tamaño estándar, con id `select-default` | Correo → Aplicación. SMS está deshabilitado. | En el encabezado, usar «High Contrast» y «Usar preset Low Cognitive Load». Dejar los ajustes de exploración en sus valores iniciales. |
| `http://127.0.0.1:3104/demo/chat` · «Modelo», en el compositor | Guía → Guía detallada. | En «Preferencias», elegir «Claro» en «Esquema de color». Alternar «Standard»/«High Contrast» en «Contraste» y «Estándar»/«Activada» en «Lectura y comprensión». Cerrar Preferencias antes de probar el Select. |

En cada navegador y ruta, recorrer Standard Light, Low Cognitive Load en claro, High Contrast Light y la combinación del preset con High Contrast Light. Recargar antes de configurar cada variante para partir del valor inicial y volver a comprobar el estado de las preferencias. En los grupos de radio se llega con Tab y se cambia con flechas.

1. Llegar con Tab hasta «Canal» o «Modelo». Registrar si se puede identificar el propósito, el rol, el estado contraído y el valor por separado. Usar NVDA+Tab para releer el foco si hace falta y distinguir el anuncio inicial del obtenido a petición.
2. Abrir con Espacio. Debe quedar operable la lista y reconocerse la opción inicial confirmada. Registrar el modo de NVDA y si se anuncia su nombre, selección y posición. Si NVDA conserva modo exploración e intercepta flechas, cambiar a modo foco con NVDA+Espacio y registrar si fue necesario.
3. Pulsar Flecha abajo. Identificar la opción enfocada y comprobar si se puede saber cuál sigue confirmada sin cerrar. Volver con Flecha arriba y comprobar si se recupera esa referencia. En Playground, desde «Aplicación», probar otra Flecha abajo para comprobar que SMS no se puede seleccionar. Si la navegación virtual alcanza SMS, registrar cómo se anuncia su indisponibilidad.
4. Enfocar la alternativa y pulsar Escape. Verificar que se anuncia el control contraído con el valor inicial, que NVDA+Tab identifica el foco en el activador y que el siguiente Tab permite seguir por la página. Si el primer Escape solo cambia el modo de NVDA, anotar el efecto y completar el cierre.
5. Reabrir con Espacio, pulsar Flecha abajo y Enter. Verificar el valor nuevo, el retorno del foco y que la reapertura sitúa el foco en el valor nuevo. En el chat, tras cerrar, enviar «Comprueba el modelo» y verificar que se puede continuar en el compositor y reconocer el modelo junto a la respuesta.
6. Reabrir y explorar otra opción. En modo foco probar Tab y Mayús+Tab, y luego cambiar deliberadamente a modo exploración con NVDA+Espacio. Usar Flecha arriba/abajo, H y Mayús+H y la lista de elementos (NVDA+F7, encabezados). Registrar si se pueden leer encabezados o controles de fondo, si hay silencios o saltos, y si el cursor virtual se separa del foco DOM. Cerrar primero la lista de elementos de NVDA si está abierta, recuperar modo foco si es necesario y pulsar Escape para cerrar Select. Comprobar que vuelven a estar disponibles la navegación virtual y los controles de fondo.

Por corrida, guardar ruta, navegador, variante, pasos, palabras exactas del Visualizador de voz, modo de NVDA en cada punto, foco al cerrar y si la tarea se completó sin ayuda, con recuperación o quedó bloqueada. Para una barrera, conservar la secuencia mínima, repetirla desde el valor inicial y anotar qué recuperación funcionó. Registrar por separado la opción enfocada, el valor confirmado y la posibilidad de reconocerlo durante la exploración. La evidencia humana de este protocolo está pendiente.

### Impacto provisional

| Finding | Clasificación | Condición de decisión |
| --- | --- | --- |
| F005B5-02 / F006A6-03 | **Potential beta blocker**, abierto | Escalar si la pérdida de referencia impide conocer o cambiar de forma fiable un valor necesario para la tarea, incluso al volver a la opción o al cerrar. Si la tarea es viable y la pérdida intermedia es reproducible, registrar su alcance y recuperación como **Known beta limitation**. |
| F006A33-02 | **Potential beta blocker**, abierto | Escalar si la navegación virtual se pierde en el fondo, impide operar la lista o deja a la persona sin salida o sin contexto para continuar. Si el impacto reproducido es recuperable y la tarea viable, puede quedar como **Known beta limitation**. |

La evidencia actual no confirma un **Confirmed beta blocker**. Una barrera reproducible que impida completar una tarea esencial bloquea la publicación hasta resolverla o validar una alternativa accesible. La validación perceptiva con participantes conserva su lugar en **Post-beta backlog**. Si aparece una barrera, comparar primero «Canal» y «Modelo» para distinguir el etiquetado, la configuración del portal o un problema común de la primitiva. Corregir un defecto contextual localizado cuando se pueda verificar con el mismo guion. Si se reproduce en ambos contextos y se atribuye a Radix, comprobar si existe una corrección upstream compatible y validarla con NVDA y las combinaciones afectadas. Someter a revisión humana cualquier sustitución de la primitiva o cambio sustancial de comportamiento. La evidencia actual justifica mantener la implementación y ejecutar la revisión humana.

## LCL.4B · Seguimiento con NVDA

Estado actualizado para Modelo en Windows, Chrome y NVDA en desarrollo. [Transcripciones, interpretación y límites](../research/NVDA_VALIDATION_REPORT.md). El protocolo completo de LCL.4A sigue pendiente.

| Finding | Clasificación vigente | Motivo y seguimiento |
| --- | --- | --- |
| F005B5-02 / F006A6-03 | **Known beta limitation** en la combinación observada. **Potential beta blocker** pendiente de evaluación en los demás contextos del protocolo. | Persisten las dos opciones con `aria-selected=false` al explorar. Se pudo confirmar, recuperar el foco y continuar. La selección al volver fue implícita en B. Contrastar con Canal, otros navegadores, AT y preferencias registradas. |
| F006A33-02 | **Potential beta blocker** abierto | Sin bloqueo funcional demostrado. Se conserva `aria-hidden-focus`. El cierre inicial tiene causa desconocida. En la repetición el menú siguió visible sin registro de voz. Repetir C en producción para evaluar navegación virtual y recuperación. |

Se conserva el criterio de HC.3.4 para barreras esenciales. [Evaluación global y prioridades](../research/BETA_READINESS_REPORT.md)

## BR.1 · Consolidación

- BR-C01 y BR-C03 resueltos en las composiciones de Playground. Badge destructive incumplía 1.4.3. Badge Outline tenía un halo débil junto al borde de foco.
- F005B2-04 y referencias F005B1-02, F005B4-04, F005B5-04 y F006AX-02. Corrección local en Sand/200. Los cálculos históricos con Neutral/700 siguen siendo válidos fuera de esas superficies.
- BR-C02 inconcluyente al cerrar Preferencias. Continúan los límites de Select, portales y validación perceptiva de LCL.4B.

[Mediciones y matriz BR.1](../research/BETA_FOUNDATION_CONSOLIDATION.md)

## BR.4 · Integración local · 18 de diciembre de 2026

BR.2 y BR.3A fijan los fondos Neutral/800 y Neutral/900, el inset inferior de Standard Dark y las progresiones de Secondary, Destructive y Outline en High Contrast Dark. Los scripts verifican 110/110 y 116/116 objetivos respectivamente. Siguen pendientes la percepción de pulsaciones breves, las pruebas con participantes, tecnología de asistencia y otros motores. Las menciones anteriores al mapping pendiente describen el estado de cada auditoría. La evidencia técnica no acredita conformidad WCAG completa.

## RR.1 · Revisión de riesgos para la beta

Clasificación ratificada por el autor al cierre de RR.1 sobre la candidata `2f3db4c`, sin eliminar registros históricos. [Dictamen y límites](../research/BETA_READINESS_REPORT.md#rr1--dictamen-de-cierre) · [Evidencia humana declarada y transcripciones](../research/NVDA_VALIDATION_REPORT.md).

| Hallazgo | Clasificación de cierre | Evidencia y seguimiento |
| --- | --- | --- |
| F006A33-02 | Known beta limitation en el contexto observado | El autor confirma aislamiento de encabezados con Select abierto y recuperación al cerrar; axe sigue reproduciendo `aria-hidden-focus`. Producción manual no acreditada, repetir protocolo C dirigido antes de RR.4. |
| F005B5-02 / F006A6-03 / RR-03 | Known beta limitation en los contextos observados | 10/10 comprobaciones declaradas en Canal y Modelo; conservar discrepancia semántica e intermitencia histórica. Ampliar contexto y AT tras beta. |
| FHC32-02 | Known beta limitation | 5/5 recorridos de chat declarados; locuciones de generación, finalización, detención, valoración y copia aportadas. No se registra literalmente error ni secuencia completa de cambio de hilo. Evaluar comprensión y frecuencia con AT y participantes. |
| BR-C02 | Inconclusive, sin nueva reproducción | Tres repeticiones del test de axe de producción satisfactorias tras cerrar Preferencias, Chromium alternativo. Conservar evidencia previa. |

No se acredita una barrera esencial en la cobertura examinada. No se infiere conformidad WCAG; cualquier barrera esencial confirmada deberá corregirse o contar con alternativa accesible verificada antes de publicar.
