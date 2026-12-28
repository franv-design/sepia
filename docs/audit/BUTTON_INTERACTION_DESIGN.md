# Button · Investigación de estados de interacción

Se consultaron la captura y los metadatos del nodo **Button** de Figma. La copia local esperada en `docs/research/figma/button-states.png` no estaba presente. La captura permite describir el aspecto y los metadatos confirman nombres y dimensiones nominales. Los valores exactos de rellenos, trazos, radios, opacidades y efectos quedan pendientes de inspección de capas. La referencia de código es el Button **radix-maia instalado** y los valores de su tema local. Figma, nodo 11:208 (archivo de diseño, nodo 11:208) · [Button](../../components/ui/button.tsx#L6-L39) · [Tema](../../app/globals.css#L41-L82)

## Comparación

| Dimensión | Observación en Figma | shadcn/ui instalado |
|---|---|---|
| Background color | Primary azul, secondary beige, outline visualmente sin relleno en reposo, ghost sin superficie en reposo, destructive coral y link sin relleno. Hover oscurece o introduce superficies. En disabled desaparece el relleno diferenciado de las variantes con cuerpo. | Default usa primary con /80 en hover. Secondary mezcla 5% de foreground al hover. Outline usa input/30 → /50, ghost muted al hover, destructive /10 → /20 en claro y /20 → /30 en oscuro. Link carece de relleno propio. |
| Foreground color | Claro sobre primary activo, oscuro sobre secondary/outline/ghost/destructive, azul en link. En disabled con contorno, el texto y los iconos adquieren tonos de su familia; link se aclara. | Primary y secondary usan sus pares foreground, destructive y link usan el color semántico correspondiente. Outline y ghost parten del texto heredado. Disabled atenúa conjuntamente texto, icono, borde y superficie. |
| Border color | Outline presenta trazo cálido. En Active se distingue una línea superior más oscura en botones con superficie. Disabled usa trazos de color según variante, excepto link. | Base transparente y outline con border. Focus-visible usa ring, con excepción destructive. Invalid usa destructive. |
| Border width | Se aprecia un trazo fino en outline y disabled. La imagen no permite medirlo ni aislar un cambio de grosor respecto del efecto de profundidad. | La utilidad border reserva 1 CSS px en todos los estados. El anillo de foco de 3 px se dibuja fuera del flujo. |
| Border style | Outline habilitado con línea continua. Primary, secondary, outline, ghost y destructive deshabilitados muestran superficie visualmente transparente y contorno discontinuo, también en ejemplos icon-only. Link deshabilitado se trata con atenuación visual sin contorno discontinuo. | Borde sólido. Disabled usa opacidad 50% y desactiva eventos de puntero mediante selector nativo. |
| Border radius | Silueta de píldora con texto y circular en icon-only. El contorno exterior parece estable entre estados. | rounded-4xl usa 2.6 × el radio base, nominalmente 26 px con raíz de 16 px. |
| Elevation and inset shadows | En Active se aprecia un borde o sombreado superior que produce una lectura de hundimiento, especialmente en las variantes con superficie. La captura deja abierto si se implementó con sombra interior, trazo, relleno o capas superpuestas. | :active solicita translate-y-px si falta aria-haspopup. El desplazamiento visual no refluye los hermanos. No hay sombra de presión dedicada. |
| Opacity | Se observa menor intensidad en link deshabilitado. La captura tampoco permite distinguir un relleno sin pintura de uno que coincida con el fondo ni verificar alfa del nodo. | Modificadores de alfa por variante y disabled:opacity-50 para el conjunto. |
| Component sizing | Cuatro tamaños con texto y cuatro icon-only. En la muestra primary, el marco de cada configuración conserva dimensiones entre default, hover, active y disabled. | Alturas y cuadrados ligados a las utilidades de spacing. El ancho con texto depende de contenido y padding. |
| Icon placement | Metadatos de icon: sin icono, inline-start, inline-end, inicio + fin y only. La captura muestra un círculo al inicio o como único icono y un chevron al final. | Flex con gap y ajustes de padding mediante data-icon. El mismo Button puede componer ambos extremos. SVG de 16 px por defecto, 12 px en xs/icon-xs si el icono carece de tamaño explícito. |
| Interaction feedback | Cuatro estados nominales. Hover cambia superficie o tono; Active añade una señal aparente de profundidad; Disabled modifica superficie y contorno cuando procede. En link predomina el cambio tonal. El nodo carece de una variante explícita de Focus-visible. | Hover por variante, subrayado de link, desplazamiento transitorio al presionar, anillo de foco, y reglas aria-expanded para outline, secondary y ghost. No hay estilo propio para aria-pressed. |

## Dimensiones nominales y área interactiva

Figma indica unidades del lienzo. Los CSS px del baseline se calculan con su escala habitual y raíz de 16 px. La medida del marco en Figma no acredita el área clicable de una implementación.

| Tamaño | Figma, primary | Baseline |
|---|---:|---:|
| xs | 52 × 24, sin icono | 24 px de alto |
| sm | 56 × 28, sin icono | 32 px de alto |
| default | 62 × 32, sin icono | 36 px de alto |
| lg | 68 × 36, sin icono | 40 px de alto |
| icon-xs | 24 × 24 | 24 × 24 px |
| icon-sm | 28 × 28 | 32 × 32 px |
| icon | 32 × 32 | 36 × 36 px |
| icon-lg | 36 × 36 | 40 × 40 px |

## Interpretaciones y validación

- **Disabled.** La combinación de superficie sin relleno visible y trazo discontinuo aporta una segunda señal perceptiva. Como hipótesis, puede preservar mejor la legibilidad que atenuar todo el botón, siempre que el nuevo foreground conserve contraste sobre el fondo real. El trazo también podría confundirse con un indicador de foco u otro código visual y perder detalle en xs. Probar reconocimiento con y sin color, fondos claros y oscuros y colores forzados. Mantener semántica y comportamiento de disabled según el nodo HTML real. Si se explora aria-disabled para mantener una acción enfocable, probar su anuncio y bloquear la activación por todas las entradas pertinentes.
- **Active y estabilidad.** La profundidad puede comunicar presión sin trasladar la caja. Los marcos estables de la muestra respaldan la intención geométrica. Medir caja y zona operable durante pointerdown, activación con teclado y cambio de escala. Reservar un ancho de borde constante o dibujar el efecto fuera del flujo para evitar desplazamientos. Probar si Active se distingue de Hover cuando la sombra desaparece o el color se reduce. :active es transitorio. aria-pressed describe un toggle persistente cuando el patrón lo necesita.
- **Focus-visible combinable.** Explorar una señal independiente del fondo de estado, el trazo discontinuo y la profundidad. Verificar default + foco, hover + foco, active + foco y expanded/pressed/invalid + foco cuando apliquen. En el Button nativo disabled no participa en el recorrido de foco; un caso aria-disabled enfocable requeriría su propia comprobación. Revisar recorte, contraste y persistencia al interactuar con teclado.
- **Objetivos y nombres.** Probar icon-xs y xs con tamaño de texto real, superficies contiguas y zoom. Ambos parten de un eje de 24 unidades o px según fuente y quedan justo en el mínimo AA si ambas dimensiones efectivas alcanzan 24 CSS px. Medir el rectángulo operable y las excepciones de separación; comprobar el nombre accesible de icon-only y la comprensión del chevron.

## Criterios normativos

WCAG 2.2 exige contraste de texto de 4.5:1 en tamaño normal y 3:1 en texto grande para AA (1.4.3), y 3:1 para la información no textual necesaria de controles y estados (1.4.11), con excepciones para componentes inactivos. Preservar legibilidad en disabled sigue siendo una hipótesis de diseño evaluable. El color como único medio visual se evalúa según 1.4.1. El foco de teclado debe ser visible (2.4.7) y el componente enfocado no puede quedar completamente oculto por contenido del autor (2.4.11). El criterio AAA 2.4.13 añade condiciones sobre área y contraste de la indicación. El objetivo mínimo AA es 24 × 24 CSS px o una excepción aplicable (2.5.8); el criterio AAA mejorado usa 44 × 44 (2.5.5) con sus propias excepciones. Nombre, rol y estado requieren comprobarse en la implementación (4.1.2). Una captura no permite determinar conformidad. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Candidatos para tokens y estilos locales

| Propiedad | Nivel de resolución a explorar |
|---|---|
| Background, foreground y border color | Roles semánticos temables cuando varias variantes o componentes compartan una intención. Pares explícitos por estado cuando una mezcla impida ajustar contraste. Una variable de Button puede resolver efectos exclusivos con necesidad comprobada de adaptación. |
| Foco y límite operativo | Rol semántico de color de foco y, si se repite, grosor/separación del indicador y ancho de límite. Aplicación con outline, ring o pseudo-elemento mediante estilo local. |
| Opacidad y profundidad | Transparencia de disabled puede expresarse como valor local. Dar un token al efecto de presión si la profundidad se reutiliza o debe cambiar con el tema; conservar localmente el mecanismo de pintura y evitar atenuar texto por arrastre si las pruebas lo desaconsejan. |
| Borde discontinuo y radio | Resolver la elección sólido/discontinuo y sus selectores en estilos de variante/estado. Reutilizar la escala de radios para la silueta y considerar un rol específico solo si necesita control independiente. |
| Sizing e iconos | Escala compartida de densidad y objetivo mínimo si se adopta transversalmente. Altura, padding, gap y tamaño del icono pueden reutilizar foundations; el orden de iconos, las reglas de posición y la composición icon-only corresponden al componente. |
| Feedback y combinaciones | Mantener selectores, precedencia, activación nativa, advertencias de semántica y transiciones en el componente. Compartir valores de duración o perfiles de movimiento cuando exista una política común. |

Los candidatos quedan sujetos a pruebas de legibilidad, reconocimiento de estado y estabilidad. El hallazgo principal para la siguiente fase es comprobar si el tratamiento de Disabled y la señal de profundidad de Active justifican valores controlables por modo sin multiplicar tokens para combinaciones que puedan expresarse con estilos.
