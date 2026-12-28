# HC.2.3–4 · Consolidación e integración adaptativa

High Contrast Light se aplica a los componentes compartidos. El Playground permite activar Contrast y Motion por separado. El laboratorio compara Standard Light y HC-B con los mismos componentes y añade Selection Geometry. HC.2 se completó y ratificó tras la revisión humana del 14 de diciembre de 2026.

## Cierre de HC.2 · 14 de diciembre de 2026

En el cierre de HC.2, HC-AD06 fijó la escala de la cara de Button Active en 0,94, con texto e iconos al 100 %, transición de 120 ms y compensación geométrica en botones anchos y altos. La revisión posterior en HC.3 fija el valor vigente en 0,96. SelectContent conserva el borde base de 1 px y el outline exterior de 1 px. Balanced Selection Geometry se ratifica como Shared Foundations. El contrato conserva 50 primitivos, 58 roles públicos cromáticos y tres tokens de geometría adaptativa. Contrast, Color Scheme, Legibility y Motion se mantienen como ejes independientes. [Revisión contextual de HC-AD06](CONTEXTUAL_PRODUCT_INTEGRATION.md#refinamiento-de-interacción)

Evidencia final de HC.2.5 en producción. Chrome aprobó 86 de 86 pruebas y Edge aprobó las tres pruebas dirigidas. Lint, Typecheck y Build finalizaron correctamente. Las observaciones de contraste, geometría, contexto y tecnologías de asistencia conservan su seguimiento en el registro. La siguiente aplicación del sistema es la [integración contextual HC.3.2](CONTEXTUAL_PRODUCT_INTEGRATION.md). [Decisiones](../DECISIONS.md#hc2--ratificación-y-cierre) · [Hallazgos](../audit/FINDINGS.md)

## Mapping efectivo

El recuento de declaraciones únicas verifica 50 primitivos, 58 roles públicos de color y los tres tokens de geometría adaptativa. Destructive Surface, Destructive Foreground y Validation Border conservan sus asignaciones compartidas. Primary Active Inset conserva Sea/700 para el sombreado Standard. [CSS semántico](../../app/tokens/semantic.css) · [Inventario](../audit/TOKEN_INVENTORY.md#hc23--inventario-vigente)

| Roles | Standard Light | High Contrast Light |
| --- | --- | --- |
| muted-foreground, disabled-foreground, disabled-border | Neutral/700 | Neutral/800 |
| primary, link-foreground | Sea/600 | Sea/700 |
| primary-interaction, link-interaction | Sea/500 | Sea/600 |
| ring, selection, control-hover-border | Sea/500 | Sea/700 |
| input, overlay-border, switch-track-off | Sand/500 | Sand/600 |
| outline-action-border | Sand/400 | Sand/600 |
| validation-message, destructive-interaction | Terracota/400 | Terracota/500 |
| ghost-interaction | Neutral/200 | Neutral/300 |

## Button y refuerzo operativo

Standard conserva el relleno de Hover durante Active, el inset y el desplazamiento interior de 1 px con Motion Standard. High Contrast pinta tinta y fondo en el mismo fotograma y conserva la raíz interactiva. Las asignaciones privadas de Secondary y Outline son independientes. Link engrosa su subraya durante Active. Expanded, Invalid y Disabled conservan selectores propios. El feedback táctil optativo del ámbito se limpia con liberación, cancelación, pérdida de captura, desplazamiento, cambio a Disabled o pérdida de foco de la ventana. La acción se ejecuta mediante el click nativo. [Estados compartidos](../../app/tokens/component-states.css) · [Estados adaptativos](../../app/tokens/adaptive-states.css) · [Feedback táctil](../../components/adaptive/button-touch-feedback.ts)

| Variante | Relleno / tinta Active en High Contrast | Ratio sRGB medido |
| --- | --- | --- |
| Default | Sea/900 / Sea/50 | 17,88:1 |
| Secondary | Sand/600 / Sand/50 | 8,29:1 |
| Destructive | Terracota/700 / Terracota/50 | 12,69:1 |
| Outline | Sand/600 / Sand/50 | 8,29:1 |
| Ghost | Neutral/800 / Sand/50 | 11,99:1 |
| Link | Transparente / Sea/600 | Depende de la superficie |

**Ensayo previo a la aprobación de HC-AD06.** Se añadió un wrapper flex a un Button real con un icono de hijo directo. El padding de icono se conservó en 11 px y un selector de hijo directo dejó de aplicar su opacidad de 0,4. Con display: contents se conservan las cajas flex hijas y se pierde la caja que necesita la escala. En asChild, Slot entrega props, refs y eventos a un único elemento. Un wrapper en ese nivel cambiaría el receptor. Envolver el interior de un componente slotted opaco puede cambiar sus hijos y su contrato de composición. La opción B se presentó a revisión humana. Aplicaba .98 a la cara del relleno, conserva texto e iconos en su tamaño y funciona con hijos directos. El caso Focus + Invalid conserva el borde de validación y el anillo en la raíz.

El refuerzo privado añade 1 px al borde operativo de campos, Checkbox, Radio y Outline. Los campos y Outline compensan el padding. Checkbox y Radio absorben el borde dentro de su caja. En HC.2.3–4, SelectContent añadía un trazo interior de 1 px a −2 px y mantenía el borde base y el rectángulo de Popper. El trazo prevalecía sobre el reset en línea de Radix. Focus, borde decorativo, Disabled y tamaño del target tienen responsabilidades propias.

## Balanced y objetivos interactivos

| Elemento | Dimensión visible compartida |
| --- | --- |
| Checkbox / marca | 20 × 20 / 16 px |
| Radio / indicador | 20 × 20 / 10 px |
| Switch Default / thumb | 40 × 24 / 18 px |
| Switch Small / thumb | 32 × 20 / 14 px |
| SelectItem | Contenedor de check de 20 px, icono de 16 px y 4 px adicionales de reserva al final |

Los dos Switch conservan 2 px de inset en cada extremo. El thumb usa el eje lógico inline para invertir el recorrido en RTL. La altura de los ítems de Select se deriva del contenido y del padding existente.

En la fila horizontal del laboratorio HC-B, los sondeos sobre los ejes centrales midieron aproximadamente 29 × 29 px para Checkbox y Radio, 51 × 35 px para Switch y 43 × 31 px para Small RTL. Son extensiones medidas sobre dos ejes, sujetas a la forma y a las capas de cada composición. Un Label asociado del Playground se amplió en el navegador a 115,66 × 44 px y activó el control a 40 px del origen de la etiqueta. El área de la etiqueta es una opción en composiciones que pueden reservar el espacio. FHC14-01 sigue abierto.

WCAG 2.5.8 (AA) requiere 24 × 24 CSS px o una excepción aplicable, como separación suficiente alrededor de objetivos pequeños. 2.5.5 (AAA) fija 44 × 44 CSS px con sus propias excepciones. En este proyecto 44 px es un objetivo contextual. 2.5.2 contempla ejecutar en la liberación o conservar una vía de cancelación. 1.4.11 exige 3:1 para las señales no textuales necesarias de controles activos contra los colores adyacentes y 2.4.7 exige un foco de teclado visible. [Target Size Minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [Target Size Enhanced](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) · [Pointer Cancellation](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html) · [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

## Preferencias, portales y colores forzados

Contrast y Legibility resuelven persona, preset y default en ese orden. Motion prioriza la reducción del sistema. Color Scheme se resuelve por el documento con next-themes o mediante una composición que identifica explícitamente el esquema local. El identificador interno high convive con hc-b para las referencias experimentales. El mapping HC Light usa ámbitos CSS y conserva la paleta provisional cuando el esquema efectivo es Dark. El selector del Playground conserva la preferencia mientras la página está montada. Legibility diagnóstica sigue en el fixture 006A.8. [Resolver compartido](../../components/adaptive/preferences.ts)

Select, Dialog y su scrim, y Tooltip aplican el binding en el portal Radix. Baseline usa la herencia de body. El host local conserva herencia DOM y puede recortar al dueño o su scrim. La propagación explícita de identificadores mantiene el portal bajo body por defecto y permite actualizar estilos mientras está abierto. Alcanza los ejes, la dirección, el esquema local explícito y la geometría diagnóstica. Las variables arbitrarias y selectores de ancestro siguen sujetos a las decisiones de composición registradas en 006A.4. Select y Dialog conservan el contenedor configurable. [Investigación de portales](../architecture/ARCHITECTURE_READINESS_REPORT.md)

La CSS compartida de Motion prevalece sobre las utilidades de animación de Tailwind. Reduced Motion conserva la pintura, elimina el shift y la escala y detiene las animaciones de Select, Dialog, Tooltip y las transiciones afectadas, incluido Switch. Focus conserva su outline inmediato. Forced Colors aplica colores del sistema y preserva el trazo estructural y el feedback discontinuo. Los opt-outs existentes de ajuste automático se limitan a Selection y SelectItem, cuyas señales usan colores del sistema. Las paletas nativas y AT siguen en revisión.

## Superficies y consumidores

Las metas de proyecto son Standard 4,5:1 para texto normal y 3:1 para texto grande, límites e indicadores. High Contrast usa 7:1 para texto y 4,5:1 para límites e indicadores. Disabled mantiene 4,5:1 para texto y 3:1 para indicadores como metas voluntarias. La Surface Responsibility Policy conserva White, Neutral/50 y Neutral/100 como referencia y Sand/50–200 como estrés. Los ratios entre estados sirven para diagnóstico perceptivo. [Foundations Requirements](FOUNDATIONS_REQUIREMENTS.md)

En Active, Link midió 8,16 / 7,83 / 7,32 en referencia HC Light y 7,36 / 6,37 / 4,65 sobre Sand/50–200. Las parejas opacas de Button conservaron los ratios de la tabla en esas seis superficies. Standard Link Active midió 5,98 / 5,74 / 5,36 y 5,39 / 4,67 / 3,41 respectivamente. Sand/100 y Sand/200 siguen condicionando el uso de Link HC, y Sand/200 el de Standard Link. Los hallazgos de Validation y Ghost en estrés conservan seguimiento.

| Consumo | Resultado |
| --- | --- |
| Badge, bg-primary, text-primary | Default consume Sea/700 y su pareja de texto mide 10,83:1 en HC. Link consume Sea/700 a través de la utilidad. Hover con alfa requiere verificar la superficie. |
| Badge Outline, bg-input/30 y Focus | En HC el texto sobre el lavado midió de 11,72:1 en blanco a 7,41:1 en Sand/200. El lavado frente a la superficie midió 1,69 a 1,52:1 y la responsabilidad decorativa sigue pendiente. El anillo de foco usa alfa al 50 % y requiere revisión por superficie. |
| Card, Dialog y Field | La tinta auxiliar consume Neutral/800. Los pares de Card y Popover siguen siendo contextuales. Field usa validation-message para el error. |
| SelectTrigger, SelectItem y Tailwind | El chevrón y los labels usan Neutral/800. La marca persistente usa Sea/700 desde selection y el indicador de foco usa ring con su geometría propia. |
| Tooltip | La superficie invertida usa el par foreground/background y su responsabilidad conserva seguimiento. El portal aplica el binding de Motion, Contrast y esquema. |

## Guía de la revisión inicial de HC.2.5

1. Abrir Playground y High Contrast Lab. Verificar el cambio de esquema con D, Contrast y Motion de forma independiente, y los límites de la paleta provisional Dark.
2. Comparar Active de Default, Destructive, Outline Invalid y Link mediante ratón, teclado y tacto. Resolver HC-AD06 con una decisión explícita sobre la escala del contenido.
3. Revisar Selection a 320 CSS px y en composiciones densas. Medir target, etiquetas, proximidad, RTL, geometría y legibilidad de la marca. Mantener FHC14-01 abierto hasta revisar el resultado.
4. Abrir Select dentro de Dialog en Integration Lab, probar recorte, retorno de foco, scroll y cambio con el portal abierto. Revisar Tooltip, Forced Colors real, Reduced Motion real y tecnologías de asistencia.
5. Agrupar la decisión visual y los hallazgos FHC14-01, F005B5-02/03/04/05/06/08/09/10, F006A6-01/03 y F006A8-01–03 antes de concluir HC.2.5. [Registro de findings](../audit/FINDINGS.md)


## Referencias de implementación y cambios

- **Creación.** [adaptive-states.css](../../app/tokens/adaptive-states.css), [preferences.ts](../../components/adaptive/preferences.ts), [button-touch-feedback.ts](../../components/adaptive/button-touch-feedback.ts), [high-contrast-shared.spec.mjs](../../tests/validation/high-contrast-shared.spec.mjs) e informe actual. Preferences sustituye el resolver local de Integration Lab.
- **CSS y composiciones.** [globals.css](../../app/globals.css), [semantic.css](../../app/tokens/semantic.css), [component-states.css](../../app/tokens/component-states.css), [Playground](../../app/design-system.tsx), [High Contrast Lab](../../app/lab/high-contrast/high-contrast-lab.tsx), [CSS del laboratorio](../../app/lab/high-contrast/high-contrast.module.css), [fixture adaptativo](../../app/lab/integration/adaptive-readiness-fixture.tsx) y [CSS de Integration Lab](../../app/lab/integration/adaptive-readiness-fixture.module.css).
- **Componentes y pruebas.** [Checkbox](../../components/ui/checkbox.tsx), [RadioGroup](../../components/ui/radio-group.tsx), [Switch](../../components/ui/switch.tsx), [Input](../../components/ui/input.tsx), [Textarea](../../components/ui/textarea.tsx), [Select](../../components/ui/select.tsx), [Dialog](../../components/ui/dialog.tsx), [Tooltip](../../components/ui/tooltip.tsx) y [regresión de integración](../../tests/validation/integration.spec.mjs).
- **Documentación.** [Decisiones](../DECISIONS.md), [Findings](../audit/FINDINGS.md), [Inventario](../audit/TOKEN_INVENTORY.md), [Arquitectura semántica](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md), [Architecture Readiness](../architecture/ARCHITECTURE_READINESS_REPORT.md), [Foundations](FOUNDATIONS_REQUIREMENTS.md), [Component Research](COMPONENT_RESEARCH_SUMMARY.md), [Informe HC.1](HIGH_CONTRAST_RESEARCH_REPORT.md), [High Contrast Lab](../experiments/HIGH_CONTRAST_LAB.md) y [AI Log](../AI_LOG.md).

### Adyacencias de color seleccionadas

Ratios sRGB calculados a partir de los colores efectivos de cada rol y superficie. El orden de cada celda es White, Neutral/50 y Neutral/100, seguido de Sand/50, Sand/100 y Sand/200. Los valores del borde de validación son comunes a ambos modos.

| Señal | Standard Light | High Contrast Light |
| --- | --- | --- |
| Borde de campo | 6,72 / 6,45 / 6,03 · 6,06 / 5,25 / 3,83 | 9,19 / 8,82 / 8,25 · 8,29 / 7,17 / 5,24 |
| Foco | 5,98 / 5,74 / 5,36 · 5,39 / 4,67 / 3,41 | 11,30 / 10,84 / 10,14 · 10,19 / 8,82 / 6,44 |
| Borde de validación | 5,21 / 5,00 / 4,68 · 4,70 / 4,07 / 2,97 | 5,21 / 5,00 / 4,68 · 4,70 / 4,07 / 2,97 |
| Mensaje de validación | 5,21 / 5,00 / 4,68 · 4,70 / 4,07 / 2,97 | 8,65 / 8,30 / 7,77 · 7,81 / 6,75 / 4,93 |
| Texto Disabled | 7,49 / 7,19 / 6,72 · 6,76 / 5,85 / 4,27 | 13,29 / 12,75 / 11,93 · 11,99 / 10,37 / 7,58 |

Una misma señal puede tener varias adyacencias. En Invalid sobre Sand/200, el borde contrasta 5,00:1 con la superficie interior Neutral/50 y 2,97:1 con el anfitrión Sand/200. Esta composición sigue sujeta al hallazgo contextual de Focus + Invalid y a la responsabilidad de superficie. Los cálculos de roles opacos complementan las mediciones de Badge con mezcla alfa y las pruebas de estados efectivos.


## Evidencia técnica

Entorno de validación Windows con Node 24, npm.cmd y los ejecutables locales del proyecto. Lint, TypeScript y el build de producción finalizaron correctamente. La ejecución de TypeScript se volvió a lanzar tras terminar el build, porque una ejecución simultánea leyó los tipos de ruta mientras Next los regeneraba.

Las cuatro pruebas nuevas pasaron en Chrome sobre producción. Cubren el mapping fuera del laboratorio y su restauración, el ámbito Standard anidado, fallback Dark, Buttons con texto directo y Slot, portales y Motion, además de reflow y targets, activación por etiqueta, cancelación y Focus + Invalid + Selection. El sondeo adicional con documento Dark y ámbito Light verificó un Listbox bajo body, esquema light, borde Sand/600, trazo interior de 1 px, animation-name none y retorno de foco al pulsar Escape.

La primera ejecución completa de desarrollo en Edge 159 produjo 79 pases y cinco fallos. Tres correspondían a los localizadores y al sondeo de objetivos de las pruebas nuevas. Un sondeo de geometría detectó la superposición del indicador de desarrollo de Next y se centró el elemento antes de medir. Otro fallo detectó una referencia residual del medidor a la propiedad privada del laboratorio y se corrigió. El fallo histórico restante comparaba el orden del shorthand outline. Un botón de prueba independiente reprodujo el orden de Edge 159, mientras que Chrome 158 conserva el esperado por la prueba. Se conservó la aserción histórica y se usó Chrome para la regresión final.


Un sondeo táctil con CDP retiró la pintura tras un movimiento de 20 px y tras deshabilitar el botón durante la pulsación. En ambos casos el contador de activación quedó vacío. La comprobación de ámbitos CSS se ejecutó en Chromium. Quedan pendientes otras familias de navegador, zoom nativo, tacto físico, AT y configuraciones reales de Forced Colors.


**Regresión final de producción.** Chrome 158.0.8127.109, 84 pruebas aprobadas en 5,6 minutos con un worker. Se ejecutó el CLI local de Playwright contra el build servido en localhost, tras completar lint, typecheck y build. El resultado incluye las suites históricas, las pruebas de portales y la cobertura nueva. HC.2.5 conserva la revisión humana de la candidata de Button y de los findings abiertos.


## HC.2.5 · Revisión humana y refinamiento

Antes del cierre, la revisión inicial de HC.2.5 aprobó componentes compartidos, preferencias adaptativas, Balanced Selection Geometry y composición contextual. Active Scale y portales se aprobaron con observaciones. HC-AD06 aprobó la técnica Surface-only scale y dejó la intensidad y el contorno exterior para la comprobación final. FHC14-01 permanece abierto para validación perceptiva con personas y comprobaciones de composición.

### Comparativa de Button Active

El control «Escala Active en High Contrast» de High Contrast Lab aplica los tres valores sobre el mismo Button. La muestra compuesta incluye una etiqueta larga y dos iconos. Link conserva su subraya, la tinta de interacción y la ausencia de cara escalable. El movimiento de la cara dura 120 ms y la tinta y el relleno se aplican juntos.

| Escala | Estado | Retroceso por lado en una cara de 24 px | Retroceso por lado en una cara de 120 px |
| --- | --- | ---: | ---: |
| 0,98 | Referencia de HC.2.3–4 | 0,24 px | 1,20 px |
| 0,96 | Candidata preferente para revisión | 0,48 px | 2,40 px |
| 0,94 | Alternativa expresiva e implementación provisional | 0,72 px | 3,60 px |

El retroceso geométrico se calcula como la mitad de la dimensión multiplicada por la reducción de escala. El ensayo ancho mostró que un retroceso proporcional podía alcanzar un icono lateral. El plano de relleno compensa su tamaño cuando el retroceso supera 5 px por lado inline o 3 px por lado block, medidos desde su borde de referencia. Se interpola esa compensación junto con la escala. En controles muy anchos o altos se atenúan las diferencias entre escalas. El propio CSS de cada composición determina la separación disponible entre la tinta y el perímetro. Las composiciones con padding personalizado requieren su propia comprobación.

La prueba de cobertura compara capturas con y sin tinta, sobre el mismo relleno. Prueba las tres escalas con texto e iconos en una composición XS e Invalid y con viewports de 320 y 1600 CSS px. Los píxeles de tinta detectados permanecen sobre Sand/600. Los rectángulos de Button e iconos y sus puntos de hit testing se conservan. La regresión incluye foco, Reduced Motion, Forced Colors, texto directo, asChild y los tamaños icon-only.

### SelectContent exterior

El outline de 1 px con desplazamiento 0 usa el rol overlay-border y conserva el borde base de 1 px. El contorno sigue el radio de 2xl del menú. El CSS se limita a SelectContent en High Contrast y usa CanvasText en Forced Colors. El trazo queda fuera del área pintada por Highlighted y Active y el indicador de foco de SelectItem conserva su offset interior de −2 px.

La prueba coloca el trigger al borde inferior derecho de un viewport de 320 × 420 CSS px dentro de una composición con recorte. Popper invierte el lado a top y el menú conserva espacio para el píxel exterior. Al retirar y reponer el outline coinciden el rectángulo de Popper, el rectángulo de SelectContent y la altura interior medida. La navegación del menú y el retorno de foco por Escape se verifican en el portal de body. Con el contenedor configurable, el trazo exterior requiere al menos 1 px de espacio respecto de cualquier borde que recorte pintura. Un contenedor explícito que recorta justo en el límite del menú puede recortar ese trazo.

### Guía utilizada para la comprobación final

1. Comparar 0,98 / 0,96 / 0,94 en High Contrast Lab, con tamaños XS, icon-only y la muestra de etiqueta larga con dos iconos. Confirmar cuál es la intensidad adecuada.
2. Abrir Select cerca de los bordes del viewport y en composiciones con scroll. Revisar la continuidad del contorno con Highlighted, Active y foco interior, incluidos colores forzados reales.
3. Registrar ambas comprobaciones antes del cierre definitivo. La revisión de diseño de Balanced se conserva y FHC14-01 sigue abierto.


Un sondeo adicional en Chrome contó las 40 combinaciones de las cinco variantes con cara escalable y los ocho tamaños a 0,94. Link carecía de cara en sus ocho muestras. En Select, la captura del borde superior mostró dos píxeles consecutivos Sand/600, el exterior y el borde base. El píxel siguiente correspondía a la superficie circundante. El radio computado del menú fue 18 px y la opción pulsada conservó el relleno de Active. Los sondeos y las pruebas específicas no sustituyen la comprobación humana de la intensidad ni la revisión en configuraciones reales de Forced Colors.

En Edge, las tres pruebas dirigidas de producción pasaron. Incluyen la comparación de escala, Select exterior y el caso histórico del foco de SelectItem con comprobaciones individuales de color, estilo y grosor de outline. Lint, Typecheck y Build finalizaron correctamente.


Un sondeo de Button asChild en el Playground verificó la cara a 0,94, la caja estable y la navegación nativa del enlace al soltar el botón del ratón.

**Regresión final de HC.2.5.** Las 86 pruebas de producción pasaron en Chrome en 2,8 minutos con dos workers. Edge aprobó las tres pruebas dirigidas de producción. La comprobación humana del 14 de diciembre ratificó la intensidad del relleno y el trazo exterior en los términos del cierre.

## HC.3.4 · Cierre y preparación para beta

High Contrast estudió cómo hacer reconocibles el contenido, los límites operativos y los estados de interacción desde Standard Light. Los requisitos combinan metas de contraste sobre superficies efectivas, foco y contexto de activación, geometría operativa y preferencias independientes. La exploración comparó Chromatic, Structural Enhancement y Maximum Clarity. Se eligió Structural Enhancement por su refuerzo selectivo de límites y estados. Las alternativas cromáticas, geométricas y de movimiento descartadas siguen documentadas. [Problema, requisitos y alternativas](HIGH_CONTRAST_RESEARCH_REPORT.md)

El diseño vigente integra High Contrast Light en los componentes compartidos mediante el mapping semántico consolidado y el refuerzo estructural de límites operativos. Button usa Surface-only Active a **0,96** con raíz, texto e iconos estables. Conversation History fija **1** y conserva el relleno, la tinta y la selección persistente. Balanced Selection Geometry es Shared Foundations. SelectContent conserva borde base y trazo exterior de 1 px cada uno. Contrast, Color Scheme, Legibility y Motion se resuelven como ejes independientes, con precedencia de la reducción de movimiento del sistema y reglas de Forced Colors. Select, Dialog y Tooltip reciben la configuración adaptativa en sus portales. La aplicación contextual de estas decisiones está en `/demo/chat`. [Mapping e implementación](#mapping-efectivo) · [Integración contextual](CONTEXTUAL_PRODUCT_INTEGRATION.md)

La exploración mostró que escalar la raíz altera la geometría interactiva y que envolver el contenido puede romper selectores de hijos directos. Separar el relleno de la raíz conserva esa geometría. La evidencia de Select muestra que una marca visible, el valor confirmado y la selección expuesta por ARIA pueden divergir. La aprobación de Balanced confirma la dirección de diseño. Su efecto en percepción y precisión sigue en investigación. [Decisiones](../DECISIONS.md#hc34--cierre-de-high-contrast-y-estrategia-de-publicación) · [Evidencia de Select](CONTEXTUAL_ACCESSIBILITY_REPORT.md#select-y-modalización)

| Dimensión de cierre | Evaluación |
| --- | --- |
| Design closure | Cerrado para High Contrast Light. HC.3.3B aprobó las ocho áreas de revisión experta sin observaciones. |
| Engineering closure | Cerrado para el alcance implementado. HC.3.3A documenta Chrome 97/97, Edge 33/33 dirigidas, Lint, Typecheck y Build correctos, seis escenarios de teclado, contrastes efectivos y hallazgos de axe abiertos. HC.3.4 revisó el código y la documentación existentes. Las cifras corresponden a ejecuciones históricas en Chromium. |
| Beta readiness | High Contrast Light puede integrar la primera beta dentro del alcance documentado. La publicación del sistema depende de completar las tres experiencias y de resolver o proporcionar una alternativa accesible para cualquier barrera esencial confirmada. La evaluación cubre los entornos registrados. La conformidad WCAG completa y los beneficios perceptivos siguen sin demostrarse. |
| User research closure | Abierto. La validación con participantes pasa a después del lanzamiento público. |

La cobertura de Firefox y WebKit, High Contrast Dark y el seguimiento de interoperabilidad, portales, mensajes y geometría figuran en el registro de limitaciones. [Evidencia técnica y revisión experta](CONTEXTUAL_ACCESSIBILITY_REPORT.md) · [Limitaciones y prioridades](../audit/FINDINGS.md#hc34--clasificación-para-beta) · [Entrada a Low Cognitive Load](../PROJECT_BRIEF.md#entrada-a-low-cognitive-load)
