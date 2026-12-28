# Semantic Role Architecture · 006A.3.7

Standard Light es la referencia. Constrained Hybrid Role-based Architecture aplica consumo semántico directo por defecto y especializaciones justificadas bajo revisión humana. Tailwind conserva el puente shadcn/ui mediante `@theme inline`. Las secciones recogen etapas sucesivas. Consultar 006A.5–7 para estados y especialización, HC.2.3 para contraste, LCL.3 para claridad y BR.4 para esquema y portales. [Decisiones](../DECISIONS.md)

`--control-background` referencia `--primitive-neutral-50` directamente en la raíz y en el fixture Standard Light. Standard Dark usa Neutral/900 y High Contrast Dark usa Black para los controles. Los controles consumen el rol desde la regla CSS compartida y conservan la cascada de estados. [Asignaciones](../../app/tokens/semantic.css) · [Pintura de controles](../../app/tokens/component-states.css)

## Contenido principal y auxiliar

Neutral/900 y Neutral/700 forman los dos niveles de contenido general en Standard Light. Card y Popover conservan su par contextual. Los valores operativos y de solo lectura reutilizan `foreground`. Descripciones, placeholders, rótulos auxiliares de Select y el chevrón del trigger comparten inicialmente `muted-foreground`. El chevrón aporta una pista de apertura y se verifica contra su superficie operativa. Los iconos decorativos siguen la tinta de su composición y se ocultan del árbol accesible cuando su información es redundante. Los iconos funcionales toman la tinta de la acción o del contexto y los indicadores de estado conservan sus roles, como el check de Select y los glifos de selección. La asignación depende de la función del icono.

## Neutral Surface Policy y auditoría

Background, Card, Popover, Muted, Control surface, Read-only y futuras superficies de contenido general admiten Neutral/50–900, blanco nativo y negro nativo. Sand, Sea, Terracota y Lime quedan fuera de ese uso. Cada par superficie–tinta requiere verificar su contraste. Las excepciones funcionales se evalúan según su finalidad. Dark documenta sus excepciones en BR.2 y BR.3 y los futuros presets requieren sus propias decisiones.

| Clasificación | Consumo activo y resultado |
| --- | --- |
| General surface | Body y anfitrión del fixture usan Background. Card, cabecera y paneles usan Card. Dialog y el contenido y botones de scroll de Select usan Popover. El escenario del laboratorio usa Muted. Las asignaciones de referencia son neutras. Dialog Overlay usa negro al 80 % como scrim de modalización. |
| Operative surface | Input, Textarea y SelectTrigger usan Control surface. Input y Textarea de solo lectura usan Muted. Los controles Disabled transparentes revelan su superficie anfitriona. |
| Action fill | Primary, Secondary, Destructive y los fondos análogos de Badge conservan sus asignaciones. Los tonos Sea, Sand y Terracota cumplen una función de acción o énfasis de variante. |
| Selection fill | Checkbox y Radio desmarcados reutilizan Card. Marcados, Switch activado, sus indicadores y el acento del range de diagnóstico conservan los roles de selección. El track Off conserva Sand/500 como anatomía funcional. |
| Interaction feedback | Hover y Active de Button, capas Sand de selección, Highlighted y Active de SelectItem y hover de Badge conservan los roles y geometría existentes. |
| Validation feedback | La validación pinta perímetro y mensaje Terracota. El relleno subyacente del campo sigue su superficie operativa. |
| Historical or stress-test fixture | Se conservan snapshots y candidatos históricos, fondos Sand/50–200 de la matriz, controles nativos de revisión sobre Background y muestras cromáticas de Foundations. El nuevo fixture prueba un único cambio a Neutral/200. |
| Pending classification | El relleno invertido de Tooltip reutiliza `foreground` y `background`. Badge Outline reutiliza `input` al 30 %, un lavado Sand en Standard Light. Ambos casos quedan para revisión humana de responsabilidad. Accent se conserva por compatibilidad según 006A.5. |

La auditoría de la portada, estilos globales, componentes compartidos y laboratorio activo identificó el lavado cromático localizado de Badge Outline y los fondos Sand deliberados de la matriz. Los contenedores generales de referencia consumen fuentes neutras. [Estilos globales](../../app/globals.css) · [Componentes](../../components/ui) · [Laboratorio](../../app/lab/integration)

## Límites y acciones

En Standard Light, `border` pasa a Neutral/200. Sus usos activos son separadores de Select, perímetros de muestras, marcos de paneles y swatches, divisiones del formulario de revisión y Badge Outline. El criterio SC 1.4.11 exige 3:1 contra las adyacencias cuando un límite transmite información necesaria para reconocer un control o estado. Los marcos inventariados son decorativos en sus composiciones. El Badge Outline enlazado de la portada se reconoce por el texto y su contexto, con foco propio. Se conserva para la investigación de Badge, en especial si se reutiliza donde el borde sea su única señal. Card y Dialog mantienen sus anillos Maia. [WCAG 2.2 SC 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)

`input` conserva el límite operativo de campos y selección desmarcada. `overlay-border` conserva el perímetro de SelectContent con una fuente independiente en ambos temas. El portal normal lee los roles globales. El fixture de superficies aplica Standard Light y su override de Popover directamente al menú. Los overrides de una composición local siguen sujetos a F005B5-05.

Button conserva las seis variantes, la semántica HTML por defecto y la composición de enlaces mediante `asChild`. Outline y Ghost comparten `neutral-action-foreground`. Outline consume `outline-action-border` para el límite en reposo y el inset de Active. Secondary, Destructive y Ghost conservan la sombra negra al 28 % en Active. El desplazamiento y la pintura de Active comparten la caja del botón según la corrección documentada. `destructive` conserva el mapping de compatibilidad de shadcn/ui para Badge. `destructive-surface` sirve a Button. Validación mantiene sus propios roles. [Corrección de Active](../experiments/GLOBAL_INTEGRATION_PREVIEW.md#corrección-geométrica-de-active-en-button)

## Nombres y dependencias

| Anterior | Consolidado |
| --- | --- |
| `outline-action-foreground` | `neutral-action-foreground` |
| `primary-hover` | `primary-interaction` |
| `secondary-hover` | `secondary-interaction` |
| `destructive-hover` | `destructive-interaction` |
| `outline-action-hover` | `outline-action-interaction` |
| `ghost-hover` | `ghost-interaction` |

`interaction` agrupa el mapping compartido por Hover y Active. Link mantiene `link-interaction`. Selection conserva nombres por estado porque sus capas difieren. Los nombres de primitivos siguen `--primitive-{family}-{step}`. Los roles semánticos se nombran por responsabilidad, con `--{responsibility}-{property}` o `--{responsibility}-{state}-{property}` según proceda. Los nombres específicos siguen `--{component}-{responsibility}` cuando se justifica la especialización. Las variables privadas de Button siguen `--_{component}-{purpose}`, una convención documental de CSS.

Los roles de color apuntan directamente al primitivo o al literal de su tema. Dark conserva el valor efectivo de sus antiguos aliases, ahora explícito, para que Primary y Link y las demás responsabilidades puedan variar de forma independiente. Las utilidades de Tailwind conservan sus referencias a los roles en `@theme inline`. Outline comparte deliberadamente el mismo rol para borde e inset, y Switch activado consume `selection-foreground` para el thumb. Los overrides locales de validación y las reglas de colores forzados aplican en sus respectivos ámbitos.

Las superficies Dark conservan los grises acromáticos de Maia expresados en OKLCH. Sus valores intermedios quedan fuera de la lista literal de Neutral/50–900, White y Black de Standard Light. Su revisión queda diferida.

## Inventario efectivo

58 roles de color. Los prefijos `--primitive-` indican una referencia directa. [Roles](../../app/tokens/semantic.css) · [Puente y compatibilidad](../../app/globals.css)

| Rol | Standard Light | Dark | Consumidores o responsabilidad |
| --- | --- | --- | --- |
| `background` | `--primitive-neutral-50` | `oklch(0.145 0 0)` | Body, fixture y Tooltip invertido |
| `control-background` | `--primitive-neutral-50` | `oklch(0.145 0 0)` | Input, Textarea y SelectTrigger |
| `foreground` | `--primitive-neutral-900` | `oklch(0.985 0 0)` | Body, fixture y Tooltip invertido |
| `card` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | Card y controles de selección desmarcados |
| `card-foreground` | `--primitive-neutral-900` | `oklch(0.985 0 0)` | Card y paneles |
| `popover` | `--primitive-neutral-50` | `oklch(0.205 0 0)` | Dialog y SelectContent |
| `popover-foreground` | `--primitive-neutral-900` | `oklch(0.985 0 0)` | Dialog y SelectContent |
| `primary` | `--primitive-sea-600` | `oklch(0.922 0 0)` | Button y Badge |
| `primary-foreground` | `--primitive-sea-50` | `oklch(0.205 0 0)` | Button y Badge |
| `secondary` | `--primitive-sand-100` | `oklch(0.269 0 0)` | Button y Badge |
| `secondary-foreground` | `--primitive-sand-900` | `oklch(0.985 0 0)` | Button y Badge |
| `muted` | `--primitive-neutral-100` | `oklch(0.269 0 0)` | Read-only y superficies auxiliares |
| `muted-foreground` | `--primitive-neutral-700` | `oklch(0.708 0 0)` | Placeholder, Description, SelectLabel y chevrón |
| `accent` | `--primitive-sea-100` | `oklch(0.269 0 0)` | Compatibilidad shadcn/ui |
| `accent-foreground` | `--primitive-neutral-900` | `oklch(0.985 0 0)` | Compatibilidad shadcn/ui |
| `destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | Badge Maia |
| `border` | `--primitive-neutral-200` | `oklch(1 0 0 / 10%)` | Divisores, marcos y Badge Outline |
| `input` | `--primitive-sand-500` | `oklch(0.65 0 0)` | Campos, selección desmarcada, Badge Outline y controles de revisión |
| `overlay-border` | `--primitive-sand-500` | `oklch(0.65 0 0)` | SelectContent |
| `ring` | `--primitive-sea-500` | `oklch(0.8 0 0)` | Foco de controles, Badge y SelectItem |
| `primary-interaction` | `--primitive-sea-500` | `oklch(0.922 0 0)` | Button Primary |
| `primary-active-inset` | `--primitive-sea-700` | `oklch(0.985 0 0)` | Button Primary |
| `secondary-interaction` | `--primitive-sand-200` | `oklch(0.269 0 0)` | Button Secondary |
| `destructive-surface` | `--primitive-terracota-100` | `oklch(0.704 0.191 22.216)` | Button Destructive |
| `destructive-foreground` | `--primitive-terracota-600` | `oklch(0.145 0 0)` | Button Destructive |
| `destructive-interaction` | `--primitive-terracota-400` | `oklch(0.704 0.191 22.216)` | Button Destructive |
| `neutral-action-foreground` | `--primitive-sand-900` | `oklch(0.985 0 0)` | Button Outline y Ghost |
| `outline-action-border` | `--primitive-sand-400` | `oklch(0.65 0 0)` | Button Outline, borde e inset |
| `outline-action-interaction` | `--primitive-sand-100` | `oklch(0.269 0 0)` | Button Outline |
| `ghost-interaction` | `--primitive-neutral-200` | `oklch(0.269 0 0)` | Button Ghost |
| `link-foreground` | `--primitive-sea-600` | `oklch(0.922 0 0)` | Button Link y enlaces del laboratorio en reposo |
| `link-interaction` | `--primitive-sea-500` | `oklch(0.922 0 0)` | Button Link |
| `selection` | `--primitive-sea-500` | `oklch(0.922 0 0)` | Checkbox, Radio, Switch y marca de SelectItem |
| `selection-foreground` | `#FFFFFF` | `oklch(0.205 0 0)` | Glifos de Checkbox y Radio y thumb de Switch activado |
| `switch-track-off` | `--primitive-sand-500` | `oklch(0.48 0 0)` | Switch apagado |
| `switch-thumb` | `#FFFFFF` | `oklch(0.985 0 0)` | Switch apagado |
| `selection-hover` | `--primitive-sand-100` | `oklch(0.32 0 0)` | Capas de Checkbox, Radio y Switch |
| `selection-active` | `--primitive-sand-200` | `oklch(0.39 0 0)` | Capas de Checkbox, Radio y Switch |
| `list-highlighted` | `--primitive-neutral-100` | `oklch(0.269 0 0)` | SelectItem |
| `list-active` | `--primitive-neutral-200` | `oklch(0.36 0 0)` | SelectItem |
| `control-hover-border` | `--primitive-sea-500` | `oklch(0.75 0 0)` | Input, Textarea y SelectTrigger |
| `validation-border` | `--primitive-terracota-400` | `oklch(0.74 0.13 24)` | Perímetro Invalid |
| `validation-message` | `--primitive-terracota-400` | `oklch(0.78 0.12 24)` | Mensaje de Field |
| `disabled-foreground` | `--primitive-neutral-700` | `oklch(0.708 0 0)` | Tinta y bordes de controles Disabled |
| `disabled-border` | `--primitive-neutral-700` | `oklch(0.708 0 0)` | Tinta y bordes de controles Disabled |
| `chart-1` | `oklch(0.87 0 0)` | `oklch(0.87 0 0)` | Paleta Chart de compatibilidad |
| `chart-2` | `oklch(0.556 0 0)` | `oklch(0.556 0 0)` | Paleta Chart de compatibilidad |
| `chart-3` | `oklch(0.439 0 0)` | `oklch(0.439 0 0)` | Paleta Chart de compatibilidad |
| `chart-4` | `oklch(0.371 0 0)` | `oklch(0.371 0 0)` | Paleta Chart de compatibilidad |
| `chart-5` | `oklch(0.269 0 0)` | `oklch(0.269 0 0)` | Paleta Chart de compatibilidad |
| `sidebar` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | Sidebar de compatibilidad |
| `sidebar-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Sidebar de compatibilidad |
| `sidebar-primary` | `oklch(0.205 0 0)` | `oklch(0.488 0.243 264.376)` | Sidebar de compatibilidad |
| `sidebar-primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.985 0 0)` | Sidebar de compatibilidad |
| `sidebar-accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | Sidebar de compatibilidad |
| `sidebar-accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | Sidebar de compatibilidad |
| `sidebar-border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` | Sidebar de compatibilidad |
| `sidebar-ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` | Sidebar de compatibilidad |

## Validación de 006A.3.7

ESLint, TypeScript y el build de producción pasaron. En Edge contra ese build pasaron las 40 pruebas históricas y las 13 de integración. La ronda inicial completó 51 pruebas. Las dos nuevas comprobaciones de independencia pasaron en una repetición focalizada tras corregir los localizadores del trigger oculto por Radix y del texto del enlace. El análisis axe de la configuración inicial del laboratorio y el análisis acotado al listbox del fixture con Popover en Neutral/200 pasaron.

Los estilos computados comprobaron los overrides de Background y Control background en el fixture, Input y Overlay border con el menú portado, Primary y Link, y Selection, Focus y Control Hover. La prueba del menú distingue el override local del campo de los overrides globales que alcanzan el portal. Las regresiones de integración cubren Active en los ocho tamaños a escalas CSS de 100 %, 125 % y 200 %, Focus-visible, Disabled, Invalid, Read-only y preferencias emuladas. Quedan pendientes Safari, Firefox, zoom nativo al 200 %, colores forzados reales de Windows, tacto físico, tecnología de asistencia y evaluación perceptiva con personas. [Suite de integración](../../tests/validation/integration.spec.mjs)

| Par efectivo | Standard Light | Dark |
| --- | ---: | ---: |
| Input / Control background | 6,45:1 | 6,12:1 |
| Overlay border / Popover | 6,45:1 | 5,54:1 |
| Overlay border / Background | 6,45:1 | 6,12:1 |
| Overlay border / Card | 6,72:1 | 5,54:1 |
| Outline action border / Background | 3,60:1 | 6,12:1 |
| Control hover border / Background | 5,74:1 | 8,92:1 |
| Foreground / Background | 18,96:1 | 18,97:1 |
| Muted foreground / Muted | 6,72:1 | 5,86:1 |

Se calcularon los ratios nominales desde los colores CSS efectivos en Edge, con conversión a sRGB. Neutral/200 contra Background da 1,24:1 y queda reservado al límite decorativo. Los 45 roles declarados por tema resuelven desde primitivos o literales. La comprobación estática encontró nombres coincidentes por tema y cero aliases entre roles semánticos o referencias a primitivos ausentes. Edge resolvió los 58 roles de color del inventario y los 50 primitivos en ambos temas.

La comparación de Edge usa el mismo fixture en producción. La captura Maia restaura únicamente el valor previo de `border`. La comparación registró 2.838 píxeles distintos en el perímetro y ninguno en el interior con un recorte de 10 px por lado. [Borde Maia](../validation/evidence/006A37/structural-border-maia.png) · [Borde Neutral/200](../validation/evidence/006A37/structural-border-neutral-200.png)

## Evidencia previa de A3.3 y responsabilidades aplazadas

En `/lab/integration`, elige una superficie en **Variar una superficie del fixture**. El fixture usa Card, Input, Textarea, un Input de solo lectura y Select compartidos. Cada opción cambia un único rol a Neutral/200. Al abrir el menú, el fixture aplica Standard Light y la posible variación de Popover directamente a SelectContent en el portal. El menú normal del laboratorio continúa usando el tema global. [Pruebas](../../tests/validation/integration.spec.mjs)

Los pares nominales de Standard Light dan 18,96:1 para contenido principal sobre Background, Popover y Control surface, 19,76:1 sobre Card y 17,73:1 para el valor de solo lectura sobre Muted. La tinta auxiliar da 7,19:1 sobre Background, Popover y Control surface, 7,49:1 sobre Card y 6,72:1 sobre Muted. La validación evalúa los umbrales con ratios sin redondear. Estas medidas cubren pares concretos y forman parte de la evaluación de accesibilidad. [Metadatos y método](../research/PRIMITIVE_FOUNDATIONS.md#método-y-límites)

Axe-core pasó en la página inicial y en el listbox del fixture con Popover en Neutral/200. El análisis de documento completo con Select abierto sí registró avisos de estructura y `aria-hidden-focus`, reproducidos también con el Select existente de datos personales. [Hallazgos](../audit/FINDINGS.md#task-006a33--surface--content-roles)

ESLint, TypeScript y el build de producción pasaron. Playwright completó 49 pruebas en Edge contra ese build, 40 históricas y nueve de integración. Los estilos computados confirmaron las cinco asignaciones independientes del fixture, la compatibilidad Dark, Read-only, Disabled e Invalid. Las regresiones de Button Active cubrieron tamaños, zoom CSS, foco y preferencias emuladas. La interacción con lectores de pantalla, las preferencias reales del sistema y la evaluación perceptiva siguen pendientes.

Read-only conserva Muted según 006A.6. Siguen aplazados el contenido inverso, las tintas terciarias, el foreground específico de control, la superficie de selección desmarcada y la precedencia de preferencias. F005B5-02 sigue bloqueando la adopción de Select y F005B5-05 la del contrato de tema en ámbitos anidados. [Bloqueos y evidencia previa](../experiments/GLOBAL_INTEGRATION_PREVIEW.md#límites-abiertos)

## Supported Surface Contexts · 006A.4

White, Neutral/50 y Neutral/100 son las superficies de referencia de Standard Light. Background, Card, Popover, Muted y Control surface son roles de pintura con asignaciones independientes. Se evalúan sus adyacencias efectivas, incluidas las superficies superpuestas. Las demás combinaciones Neutral requieren validación explícita. Sand/50, Sand/100 y Sand/200 permanecen como contextos extendidos de ensayo, con sus adaptaciones históricas. Dark mantiene compatibilidad provisional.

### Contextual Contrast Policy

Se mide la tinta sobre el relleno efectivo, el límite operativo frente al exterior y, cuando corresponda, frente al interior, la marca persistente sobre su relleno y el foco donde queda pintado. Se componen transparencias sobre el fondo real antes de calcular el ratio y se compara con el umbral sin redondear. WCAG 2.2 AA exige 4,5:1 para texto normal y 3:1 para texto grande y señales no textuales necesarias. Disabled de controles inactivos está exento en ambos criterios. Para su legibilidad se conserva el objetivo voluntario de 4,5:1 de texto, frente al 4,27:1 de Neutral/700 sobre Sand/200. Los pares cromáticos sirven para evaluar contraste nominal. La detección perceptiva de feedback y el recorte de foco requieren pruebas adicionales. [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

Se prioriza una asignación compartida robusta. Cuando una adyacencia justifica adaptación, se cambia el rol afectado en la composición. Sand/100 adapta el mensaje de validación y Sand/200 adapta también el límite. Se conserva un único vocabulario semántico para las superficies.

### Portal Context Research

El portal global conserva la configuración de raíz y pierde overrides locales del propietario. El host dentro del ámbito (A) y la propagación explícita de variables (B) preservaron los seis roles probados, actualizaciones en caliente y el retorno de foco. Con `contain: paint`, A recortó el área operable y el scrim. B conservó ambos en ese ensayo, con alcance limitado a las asignaciones CSS explícitas del fixture. 006A.8 amplía B con identificadores efectivos en Select dentro de Dialog. La adopción queda sujeta a revisión humana y F005B5-05 sigue abierto. [Método, resultados y límites](../experiments/PORTAL_CONTEXT_RESEARCH.md)

## Interaction taxonomy · 006A.5

| Patrón | Feedback vigente |
| --- | --- |
| Action | Relleno por variante o cambio de tinta para Link. Active añade el inset, el desplazamiento sujeto a preferencias o el cambio de subrayado que corresponda. |
| Selection | Hover y Active pintan una capa exterior con `selection-hover` y `selection-active`. El relleno marcado y sus indicadores pertenecen al valor. |
| List Item | Radix publica `data-highlighted` con teclado o puntero. `list-highlighted` y `list-active` pintan el ítem y mantienen el check. |
| Form Control | Hover de puntero cambia el límite por `control-hover-border`. Active y foco de edición siguen las reglas del doble contorno. |

Accent y Accent foreground conservan el puente de compatibilidad con shadcn/ui. La información necesaria debe estar disponible al operar sin Hover. Highlighted modela el ítem de navegación y puede existir sin puntero.

### Channel-based state composition

| Canal | Señal y precedencia |
| --- | --- |
| Persistent value | Check, guion, punto, thumb y valor de Select se mantienen durante Hover, Active y Highlighted. La marca de Select se distingue del foco de exploración. |
| Interaction feedback | Active puede sustituir Hover o Highlighted dentro de su patrón. Se reutilizan las reglas del patrón para componer estados sin tokens de combinaciones. |
| Boundary | El límite operativo y el de overlay conservan responsabilidades separadas. Un campo inválido mantiene el borde de error bajo Focus-visible. |
| Focus | Outline exterior para acciones, selección y campos. Outline interior para opciones. Focus-visible de un campo inválido toma `ring`. |
| Availability | Disabled impide operar y conserva el valor y sus marcas con la pintura correspondiente. Un patrón que admite foco aun deshabilitado debe conservar su señal. |
| Validation | El mensaje y el límite son independientes. Field vincula error con el control mediante `aria-describedby` y `aria-invalid`. |

## Persistent State Preservation y disponibilidad · 006A.6

Selection es independiente de Action. Checkbox, Radio, Switch y Select conservan sus representaciones persistentes en la composición. La exposición del valor de Select a tecnologías de asistencia sigue sujeta a F005B5-02. Disabled conserva `disabled-foreground` para contenido y marcas y `disabled-border` para el trazo discontinuo donde existe límite. En los controles nativos Disabled bloquea operación y excluye el control de la navegación y el envío. Read-only de Input y Textarea usa Muted, conserva valor y admite foco, copia y envío. Si una composición usa `aria-disabled` manteniendo foco, debe impedir la activación en su comportamiento además de comunicar indisponibilidad.

### Semantic geometry

| Token | Valor inicial | Consumidores |
| --- | --- | --- |
| `--focus-width` | 2 px | Outline exterior de Button, Input, Textarea, SelectTrigger, Checkbox, Radio y Switch. Outline interior de SelectItem. |
| `--focus-offset` | 2 px | Separación exterior en los mismos componentes, excepto SelectItem. |
| `--selection-layer-extent` | 4 px | Spread de Hover y Active en Checkbox, Radio y Switch. El contorno de la capa se deriva de la forma del control mediante box-shadow. |

SelectItem deriva el offset interior como `calc(-1 * var(--focus-width))`. La arista exterior del outline coincide con la caja del ítem. El doble contorno de validación sin Focus-visible conserva su geometría local. El Active inset de Button, su desplazamiento, la separación física del thumb, la expansión de targets y los acentos locales de laboratorio conservan sus propios valores y responsabilidades.

## Component Token audit · 006A.7

Constrained Hybrid Role-based Architecture prioriza los roles semánticos directos. Las categorías siguientes describen la responsabilidad del código actual.

| Clasificación | Configuración y consumidores |
| --- | --- |
| Shared semantic token | Button consume roles de Action y foco. Checkbox, Radio y Switch consumen Selection, borde, foco y Availability. Input, Textarea y SelectTrigger consumen Control surface, borde operativo, Hover, Muted donde aplica, foco y Validation. SelectContent consume Popover y Overlay border. SelectItem consume List, Selection y Focus. Field consume Validation message. |
| Component token | El contrato cromático vigente de Switch conserva `switch-track-off` y `switch-thumb` para la pista desactivada y su pulgar. La pista marcada consume Selection y su thumb Selection foreground. |
| Private CSS variable | Button despacha el relleno de interacción y la tinta de inset por variante con `--_button-interaction` y `--_button-inset`. Las variables `--_button-*` de alto, línea, padding, borde y desplazamiento forman su configuración privada. Los alias de pintura son útiles porque comparten las reglas de activación entre variantes. El alfa del inset se repite en Secondary, Destructive y Ghost. Se conserva local por su función en cada variante. |
| Derived value | Button deriva padding del alto, línea y borde y compensa el desplazamiento en sentidos opuestos. SelectItem deriva el offset interior del grosor. Switch usa el 50 % para trasladar el thumb sobre la pista. Textarea calcula su altura mínima desde dos líneas, padding y borde. |
| Runtime value | Radix proporciona espacio disponible, ancho del activador y origen de la transformación para Select Popper. El laboratorio obtiene estilos calculados y controla los overrides de los fixtures. |
| Inherited foundation | Espaciado, tipografía y radios de Maia y Tailwind se reutilizan en Button, campos, Select, Field y muestras. `@theme inline` enlaza roles con utilidades como `bg-popover` y `text-muted-foreground`. |
| Visual policy | Radios y marcas locales de selección, hit target ampliado de selección, borde discontinuo Disabled, doble contorno Invalid, inset de Button, tiempos y movimiento reducido, y colores del sistema en Forced Colors. Se conserva la geometría aprobada de pista y thumb de Switch. |
| Behavior | HTML y Radix gestionan edición, foco, valor, teclado, Disabled, ARIA, cierre y retorno de foco. Se conservan props, slots y composición `asChild` donde existen. |
| Composition | Field vincula etiqueta, descripción y error. Los targets ampliados de Button pequeño dependen del espacio reservado por el contenedor. Dialog, Select y Tooltip componen wrappers Radix con portal. |

El par de variables privadas de pintura en Button evita repetir selectores de Hover y Active. Hay dependencias locales de geometría entre los mínimos de Button y sus dimensiones para calcular el padding, entre padding, borde y mínimo de Textarea, y entre los tamaños de track y thumb para que el desplazamiento del 50 % preserve el encaje. Agrupar por simple coincidencia de 2 px o 4 px mezclaría responsabilidades. Se mantienen los wrappers shadcn/ui y su puente Tailwind sin ampliar la API de tokens de componente.

### Especializaciones y responsabilidades aplazadas

| Candidato para revisión humana | Responsabilidad, alternativas e impacto |
| --- | --- |
| Tooltip y Badge Outline | Tooltip necesita tinta invertida para burbuja y flecha, hoy `foreground`/`background`. Badge Outline usa `input` al 30 % para un borde de etiqueta. Un override independiente sería útil si las composiciones demuestran que cambian por motivos distintos de sus roles actuales. Comparar consumo compartido, política privada o rol semántico dedicado. Un rol nuevo ampliaría el contrato de tema y requeriría justificar consumidores y contraste. |
| Doble contorno de Validation | Evaluar legibilidad y percepción en Input, Textarea y SelectTrigger. El perímetro de validación en reposo conserva sus medidas locales y Focus-visible usa geometría compartida. Una especialización solo tendría sentido si las pruebas demuestran que el perímetro de error necesita configuración independiente por patrón. |
| Inset de Button Active | El inset tiene un único consumidor y su tinta depende de la variante. Se mantiene la configuración local. La alternativa de un token público añadiría un ajuste al contrato sin otro consumidor demostrado. |

Expanded, Loading, recuperación de error, superficie desmarcada, contenido invertido y alcance de preferencias quedan pendientes de la evidencia correspondiente. Read-only conserva Muted. Se mantienen abiertos los hallazgos de contraste perceptivo, motores y tecnologías de asistencia. [Registro de hallazgos](../audit/FINDINGS.md)

## Preference composition · 006A.8

El fixture del laboratorio resuelve preferencias por dimensión y usa CSS para mapearlas sobre roles y foundations ya existentes. La tipografía y los roles cromáticos de diagnóstico son independientes. React resuelve la precedencia de movimiento, CSS protege Forced Colors y el sistema conserva Color Scheme mediante ThemeProvider. El contexto local hereda dirección y geometría independientemente de las preferencias de la persona. Las APIs de los wrappers permiten aplicarlo al Select portado dentro de Dialog con el destino estándar de Radix. [Informe de cierre y evidencia](ARCHITECTURE_READINESS_REPORT.md)

HC.1 incorpora `hc-b` como identificador experimental del eje Contrast en los fixtures. HC.1.4 ratificó la dirección visual y la política de superficies. La auditoría del mapping, de las propiedades privadas y de su propagación en producto se propone para HC.2. [Informe HC.1](../research/HIGH_CONTRAST_RESEARCH_REPORT.md)


## HC.2.3 · Mapping compartido

High Contrast Light reasigna 17 roles existentes dentro del ámbito efectivo de contraste. Las parejas Active de Button y el refuerzo operativo son privados. El contrato conserva 58 roles públicos y tres tokens de geometría adaptativa. [Mapping y consumidores](../research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md)

## LCL.3 · Responsabilidades de Low Cognitive Load

`lowCognitiveLoadPreset` configura Legibility como `enhanced` y Presentation como `explicit` en el resolver compartido. Los ajustes individuales prevalecen sobre el preset y los valores predeterminados. La reducción de movimiento del sistema prevalece sobre la configuración de Motion. Contrast conserva su eje y ThemeProvider resuelve el esquema de color. En el chat, «Lectura y comprensión» selecciona el preset de forma reversible sin remontar la conversación.

| Nivel | Adaptación efectiva | Consumidores |
| --- | --- | --- |
| Foundations | `data-legibility="enhanced"` actúa sobre `.lcl-reading`. Medida máxima de 65ch, interlineado 1,65, alineación al inicio y margen de 1em entre párrafos contiguos. El tamaño, tracking y Atkinson Hyperlegible Next se heredan del consumidor. | Instrucciones y resultado del formulario del Playground, mensajes del usuario y texto de respuestas del chat. El grid de lectura de respuestas ajusta su separación a 1em. |
| Capacidades de componentes | Button admite icono con texto y el tamaño existente, Label y RadioGroup componen la configuración, Field asocia el error al campo y Select, Dialog y Tooltip reutilizan el binding adaptativo. | Las acciones del chat añaden Copiar, Regenerar, Útil y No útil como etiquetas visibles con nombres accesibles correspondientes. En el Playground, «Volver al inicio» permite comparar la capacidad. Los portales reciben Contrast, Legibility y Motion. Presentation se aplica en los consumidores locales. |
| Patrones de composición | En el chat, Presentation explícita aplica `data-structured` local. El espacio entre turnos es de 2,5rem, el grid de turno usa 1,5rem, el bloque usa 0,5rem y su encabezado usa 1,125rem con interlineado 1,35. Las acciones se separan con borde de 1px y 0,75rem de padding inicial. | Transcripción y acciones de respuesta del chat. En Explorar, Presentation explícita activa la composición estructurada del formulario. Los fieldsets y sus nombres se mantienen y la comparación cambia la visibilidad de los legend y el espacio entre grupos y campos. |
| Comportamiento de producto | Historial plegable, acciones de envío y detención, estado por hilo y recuperación de errores disponibles en todas las configuraciones. | El chat conserva el hilo, borradores, valoración, modelo y estado de la interfaz al cambiar preferencias. El formulario del Playground conserva validación nativa, asociación del error y retorno a la tarea. |

El preset usa los roles existentes. El selector tipográfico pertenece a Legibility y la estructura del chat a su módulo de composición. Explorar expone Structured Clarity como un único ajuste local. El laboratorio de integración conserva el binding de diagnóstico. [Decisión y evidencia](../DECISIONS.md#lcl3--consolidación-y-validación)

## BR.3 · Inventario local del 18 de diciembre de 2026

[Mapping con primitivos y valores efectivos en las cuatro configuraciones](../research/HIGH_CONTRAST_DARK_REPORT.md#inventario). Esta revisión sustituye los recuentos anteriores para la candidata. Se conservan 50 muestras de familias, dos acromáticos compartidos, dos valores experimentales y doce muestras heredadas aisladas. Los últimos dos grupos reproducen valores preexistentes y no amplían la escala aprobada.

| Rol | Responsabilidad y consumidores | Override de contraste |
|---|---|---|
| focus-width | Grosor del foco | — |
| focus-offset | Separación del foco | — |
| selection-layer-extent | Extensión de la capa de selección | — |
| background | Lienzo de página y tinta inversa de Tooltip | Dark |
| control-background | Input, Textarea y SelectTrigger | Dark |
| foreground | Texto general, campos y fondo de Tooltip | — |
| card | Card y control de selección vacío | Dark |
| card-foreground | Contenido de Card | — |
| popover | Superficie de Dialog y SelectContent | Dark |
| popover-foreground | Texto de Dialog y opciones | — |
| primary-foreground | primary · tinta base de Button y Badge | — |
| secondary | secondary · relleno base de Button y Badge | Dark |
| secondary-foreground | secondary · tinta base de Button y Badge | — |
| muted | Fondo secundario y campos de solo lectura | — |
| accent | Fondo de acento shadcn | — |
| accent-foreground | Tinta de acento shadcn | — |
| destructive | Compatibilidad de error shadcn, distinta de la cara de Button | — |
| border | Separadores y estructura de Card | Dark |
| button-active-inset-offset | Dirección y tamaño del inset Standard | — |
| button-active-content-shift | Desplazamiento Standard con movimiento | — |
| primary-active-inset | primary · inset de Button Standard | — |
| secondary-active-inset | secondary · inset de Button Standard | — |
| destructive-active-inset | destructive · inset de Button Standard | — |
| ghost-active-inset | ghost · inset de Button Standard | — |
| secondary-interaction | secondary · fondo Hover de Button y Badge enlazado | Dark |
| primary-interaction-ink | primary · tinta Hover de Button y Badge enlazado | Dark |
| secondary-interaction-ink | secondary · tinta Hover de Button y Badge enlazado | — |
| destructive-surface | destructive · relleno base de Button y Badge | — |
| destructive-foreground | destructive · tinta base de Button y Badge | — |
| destructive-interaction-ink | destructive · tinta Hover de Button y Badge enlazado | — |
| neutral-action-foreground | Texto e icono Outline y Ghost | — |
| outline-action-interaction | Outline Hover y Expanded | — |
| selection-foreground | Check, mixta, radio y thumb On | Dark |
| switch-thumb | Thumb Off | — |
| selection-hover | Capa Hover de Checkbox, Radio y Switch | — |
| selection-active | Capa Active de Checkbox, Radio y Switch | — |
| list-highlighted | Opción destacada de Select | Dark |
| list-active | Opción pulsada de Select | — |
| validation-border | Perímetro Invalid de controles | Dark |
| primary | primary · relleno base de Button y Badge | Light y Dark |
| muted-foreground | Ayuda, placeholders, chevrón y rótulos | Light y Dark |
| input | Borde de campos, Checkbox y Radio | Light y Dark |
| overlay-border | Contorno de SelectContent y Dialog HC Dark | Light y Dark |
| ring | Foco de controles, opciones e historial | Light y Dark |
| primary-interaction | primary · fondo Hover de Button y Badge enlazado | Light y Dark |
| destructive-interaction | destructive · fondo Hover de Button y Badge enlazado | Light |
| outline-action-border | Perímetro Outline, inset Standard y relleno Active HC | Light y Dark |
| ghost-interaction | Ghost Hover y Expanded | Light |
| link-foreground | link · tinta base de Button y Badge | Light y Dark |
| link-interaction | link · tinta Link Hover y Active | Light y Dark |
| selection | Relleno seleccionado y check de SelectItem | Light y Dark |
| switch-track-off | Track Off | Light |
| control-hover-border | Borde Hover de campos | Light |
| validation-message | Mensaje de Field y errores | Light |
| disabled-foreground | Texto, marcas y thumb inactivos | Light |
| disabled-border | Perímetro inactivo de controles | Light |
| chart-1 | Serie 1 de Chart, reserva shadcn | — |
| chart-2 | Serie 2 de Chart, reserva shadcn | — |
| chart-3 | Serie 3 de Chart, reserva shadcn | — |
| chart-4 | Serie 4 de Chart, reserva shadcn | — |
| chart-5 | Serie 5 de Chart, reserva shadcn | — |
| sidebar | Sidebar shadcn, reserva de superficie | — |
| sidebar-foreground | Sidebar shadcn, reserva de foreground | — |
| sidebar-primary | Sidebar shadcn, reserva de primary | — |
| sidebar-primary-foreground | Sidebar shadcn, reserva de primary-foreground | — |
| sidebar-accent | Sidebar shadcn, reserva de accent | — |
| sidebar-accent-foreground | Sidebar shadcn, reserva de accent-foreground | — |
| sidebar-border | Sidebar shadcn, reserva de border | — |
| sidebar-ring | Sidebar shadcn, reserva de ring | — |
| _hc-primary-fill | Button Active privado, primary-relleno | Light y Dark |
| _hc-secondary-fill | Button Active privado, secondary-relleno | Light y Dark |
| _hc-secondary-ink | Button Active privado, secondary-tinta | Light y Dark |
| _hc-destructive-fill | Active Destructive, Terracota 700 en Light y 200 en Dark | Light y Dark |
| _hc-destructive-ink | Active Destructive, Terracota 50 en Light y 900 en Dark | Light y Dark |
| _hc-outline-ink | Active Outline, Sand 50 en Light y 900 en Dark | Light y Dark |
| _hc-ghost-fill | Button Active privado, ghost-relleno | Light y Dark |
| _hc-ghost-ink | Button Active privado, ghost-tinta | Light y Dark |

Los tres roles interaction-ink se comparten con Badge. La pintura de Button resuelve _button-active-fill e _button-active-ink por variante. _button-pressed-ink evita que Hover imponga la tinta incorrecta durante la pulsación. Los ajustes _hc quedan privados. Los roles de selección, foco, validación y estructura conservan responsabilidades separadas aunque coincidan sus valores.

En BR.3A Outline resuelve --_button-active-fill directamente desde --outline-action-border (Sand 600 en HC Light y 200 en HC Dark). Invalid cambia border-color sin reasignar el rol. Destructive consume --_button-pressed-ink en las reglas Hover y Active con fallback a --destructive-interaction-ink. La cara y su tinta cambian juntas. El rol --destructive conserva su función independiente de --destructive-surface.

## BR.4 · Integración local · 18 de diciembre de 2026

PreferenceSession gestiona el esquema por visita. data-adaptive-scheme="dark" delimita la raíz pública oscura y los ámbitos portados. data-standard-light aísla las comparativas Light. El resolver mantiene contraste, legibilidad y movimiento independientes del esquema. Outline Active reutiliza --outline-action-border incluso cuando la validación cambia el borde visible.
