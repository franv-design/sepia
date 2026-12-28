# Button · Adaptive Candidate

> Especificación histórica de laboratorio. Para el componente compartido, contrastar [Button](../../components/ui/button.tsx) y [estados](../../app/tokens/component-states.css) con HC.2 y BR.3A en [arquitectura](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md).

La consolidación se aplica al Adaptive Candidate en `/lab/button`. Las tres muestras comparan el mismo `Button` de Maia. Baseline hereda Inter del playground. La muestra histórica de Figma conserva Inter, el mapa cromático exportado y las aproximaciones documentadas de interacción. [Button de Maia](../../components/ui/button.tsx) · [Referencia histórica de Figma](../figma/button-states.png) · [Registro del laboratorio](../experiments/BUTTON_LAB.md)

## Foundations

El candidato usa Atkinson Hyperlegible Next mediante `next/font/local` y la variable `--font-button-candidate`. La fuente variable y su licencia OFL están en el repositorio. El peso de Button sigue siendo 500. `xs` usa 0,75 rem con interlineado de 1 rem. Los demás tamaños conservan 0,875 rem con interlineado de 1,25 rem. El espaciado de letras se hereda de Maia. Las clases del componente original resuelven tamaño, padding horizontal, gap e iconos. [Distribución oficial de la fuente](https://github.com/google/fonts/tree/main/ofl/atkinsonhyperlegiblenext)

| Tamaño de texto | Tamaño cuadrado | Altura a raíz de 16 px | SVG |
|---|---|---:|---:|
| `xs` | `icon-xs` | 24 px | 12 px |
| `sm` | `icon-sm` | 32 px | 16 px |
| `default` | `icon` | 36 px | 16 px |
| `lg` | `icon-lg` | 40 px | 16 px |

El laboratorio calcula el espacio vertical libre dentro de cada altura Maia. En Active transfiere 1 CSS px del padding inferior al superior, con la misma suma y la misma caja. Los iconos ocupan el mismo espacio y se desplazan junto a la etiqueta. Con movimiento reducido se omite el desplazamiento y se conserva la sombra.

## Diseño

| Variante | Fondo Default → Hover y Active | Tinta | Señal de Active |
|---|---|---|---|
| Primary (`default`) | Sea/600 → Sea/500 | Sea/50 | Sombra interior Sea/700 y desplazamiento |
| Secondary | Sand/100 → Sand/200 | Sand/900 | Sombra interior y desplazamiento |
| Destructive | Terracota/200 → Terracota/300 | Terracota/900 | Sombra interior y desplazamiento |
| Outline | Transparente con borde Sand/400 → Sand/100 | Sand/900 | Sombra interior del color del borde (Sand/400) y desplazamiento |
| Ghost | Transparente → Neutral/100 | Sand/900 | Sombra interior y desplazamiento |
| Link | Transparente en todos los estados | Sea/600 → Sea/500 | Subrayado de 2 px con etiqueta. En icon-only, desplazamiento interno de 1 px sujeto a la preferencia de movimiento |

Disabled conserva el atributo nativo, el fondo transparente y la tinta explícita sin opacidad global. Las variantes con cuerpo usan borde discontinuo. Link mantiene la excepción de 004A con tinta Neutral/700 sin subrayado ni contorno. Focus-visible usa un outline sólido Sea/500 opaco de 2 CSS px a 2 CSS px de la caja y coexiste con Hover y Active. Conserva el respaldo local con `--ring` y el color del sistema en forced colors. Estos valores son foundations candidatas para futura reutilización. [Decisiones de diseño](../DECISIONS.md)

## Tamaño adaptable y composición · Task 004E

- Los botones con texto usan la altura nominal como mínimo, conservan el padding de una línea nominal y crecen con las líneas. La etiqueta envuelve y puede partir palabras si el ancho lo exige. Icon-only conserva las cajas cuadradas de Maia. El contenido baja 1 px por redistribución del padding donde aplica; con movimiento reducido queda en reposo. Ghost puede ofrecer una señal más clara para acciones exclusivamente icónicas. Su reconocimiento requiere validación en contexto.
- El grupo funcional permite salto de fila, encogimiento de elementos y apilamiento local en anchos estrechos. Conserva el orden DOM, visual y de Tab. El umbral ensayado pertenece a la composición del laboratorio.
- La extensión del foco es de 4 px. El patrón reserva espacio en los límites y entre vecinos. Revisar por separado cada ancestro que recorta, separación entre filas y elementos superpuestos. Un contenedor con recorte para otro contenido puede separar esa capa de los controles enfocados. [W3C · Foco no oculto](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- El grupo «Área ampliada» aplica 2 px por lado a `xs`, `icon-xs` e `icon-sm`, con 8 px entre caras y espacio perimetral. El área nativa sigue disponible para composiciones que satisfacen la excepción de separación. Verificar límites de recorte, vecinos y punteros físicos antes de reutilizar el patrón. [W3C · Tamaño mínimo de objetivos](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

## Cobertura y procedimiento

1. Seleccionar una de las seis variantes, una superficie y una composición. Cada tamaño de texto admite texto corto, icono inicial, icono final, ambos iconos y texto largo. Cada tamaño cuadrado admite solo icono con nombre accesible.
2. Comparar Default, Hover, Active, Focus-visible, Disabled, Hover + Focus-visible y Active + Focus-visible. Disabled es nativo y excluye las combinaciones de activación y foco por teclado. Las muestras de la matriz son estáticas. Usar la sección de interacción para ratón, Tab, Enter y Espacio.
3. En «Leer estilos» registrar ancho y alto de la caja, métricas de etiqueta, centros verticales relativos, tamaños de iconos, gap, padding y desbordamientos. Repetir con `xs` y `icon-xs`, ambos iconos, etiqueta larga, las tres superficies y una ventana estrecha.
4. Repetir con «Texto al 200%» y «Espaciado de texto personalizado» por separado y juntos. El candidato crece con las etiquetas. Las referencias fijas permiten reproducir el desbordamiento original. [W3C · Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)

## Resultados históricos y límites · Task 004B

En Chrome headless sobre Windows se comprobaron 144 combinaciones de variante, tamaño y composición. Las alturas, el peso, el gap, el padding horizontal y el interlineado coincidieron con Baseline en condiciones iniciales. Los centros geométricos de la etiqueta y de los iconos coincidieron en reposo y se desplazaron juntos 1 CSS px al pulsar en las variantes con cuerpo. La caja conservó sus dimensiones. Se verificaron también el fondo Active igual a Hover, Disabled nativo y el foco combinado con Hover y Active. Una pulsación real en Primary `xs` con dos iconos y espaciado personalizado conservó la caja y el punto de clic central y activó el botón una vez.

| Prueba | Resultado medido |
|---|---|
| «Continuar», `xs`, dos iconos | La etiqueta midió 56,28 px con Inter y 52,61 px con Atkinson. Canvas midió 9 px de tinta sobre la línea base y 1 px por debajo en ambos casos. Se conservaron la línea de 16 px, los iconos de 12 px y el gap de 4 px. La captura del estado inicial mostró la etiqueta completa y separada de ambos iconos en las tres muestras. |
| Etiqueta larga, `default` | La etiqueta midió 426,64 px con Inter y 402,45 px con Atkinson. Las dos cajas mantuvieron 36 px de alto. |
| `xs` con espaciado personalizado | En Atkinson, «Continuar» pasó a 65,58 px de ancho y a una línea de 18 px, dentro de la altura de 24 px. |
| `xs` con texto al 200% | En Atkinson, la línea pasó a 32 px dentro de una caja de 24 px. Con espaciado personalizado simultáneo subió a 36 px. Es un desbordamiento de la caja de línea que requiere comprobar glifos, legibilidad y solapamientos en contexto. |
| Ventana de 320 CSS px, etiqueta larga con espaciado personalizado | La matriz mantuvo el desplazamiento horizontal dentro de su región de comparación. Las etiquetas conservan el comportamiento de una sola línea de Maia y requieren espacio adicional en composiciones estrechas. |

La legibilidad a 12 px y el centrado óptico requieren más muestras y pruebas con usuarios. El desbordamiento se deja reproducible con la escala original. Se pueden evaluar una altura mínima que crezca con el texto ampliado y etiquetas de varias líneas con crecimiento vertical. Para composiciones concretas también se puede evaluar una etiqueta más corta cuando conserve el significado de la acción.

Quedan pendientes el zoom real de navegador, los estilos de usuario fuera del laboratorio, otras fuentes de respaldo y sistemas, el tacto físico, las tecnologías de asistencia y la validación del foco y de la percepción de estados en contexto. La evidencia de Task 004B cubre el comportamiento de este laboratorio.

## Validación técnica · Task 004C

La suite confirma la configuración aprobada de Standard Light en el candidato. Compara los ocho tamaños, el contraste por estado sobre tres superficies y el comportamiento de Primary con el Button original de Maia. El contenido baja 1 CSS px durante la pulsación normal y la caja permanece estable. Link con etiqueta usa el subrayado como señal de presión. En Link icon-only esa señal no se aplica y se mantiene pendiente de evaluación. Ghost y los valores concretos de Focus-visible conservan su condición experimental.

La prueba combinada de texto al 200% y espaciado personalizado produce un ancho de página de 339 CSS px en un viewport de 320 CSS px. El desbordamiento se origina en la sección «Jerarquía», principalmente en Secondary y Destructive. Ambas muestras presentan además desbordamiento local con etiquetas largas. La suite conserva el fallo para que se pueda reproducir durante la revisión. [Resultados, capturas e instrucciones](../validation/BUTTON_REPORT.md) · [Registro de hallazgos](../audit/FINDINGS.md)

## Alternativas experimentales · Task 004D

- Con texto, ensayar la altura nominal Maia como mínimo, conservar el padding vertical correspondiente a una línea nominal y permitir que la etiqueta envuelva. Active conserva la caja. Icon-only conserva sus cuatro cajas cuadradas.
- En grupos de acciones, permitir salto de fila, encogimiento de elementos y apilamiento en el ancho estrecho del laboratorio. El grupo con crecimiento mantiene el orden DOM y las etiquetas completas.
- Para el outline experimental Sea/500 de 2 px con separación de 2 px, reservar un perímetro de 4 px frente al recorte y dar espacio entre vecinos. Repetir la verificación cuando cambie el contenedor o el indicador.
- Comparar Link icon-only actual con movimiento interno de 1 px en Active que desaparece con movimiento reducido. Link con etiqueta conserva la señal de subrayado de 004B.
- Evaluar la separación según los targets vecinos. El ensayo local de área ampliada reserva espacio entre extensiones y conserva el contorno nominal.

004E adopta estas alternativas en los contextos descritos arriba. [Mediciones, alcance y evidencia de 004D](../validation/BUTTON_RESILIENCE_REPORT.md)

## Refinamiento de pintura · Task 004D.1

Primary, Secondary, Destructive y Ghost habilitados conservan el borde transparente nativo de 1 px. En colores normales, la capa visual deja de reservar ese píxel para que el inset de 2 px alcance el perímetro. Outline conserva su borde y toma de él el color de la sombra interior. La geometría nominal, la posición de texto e iconos en reposo y el desplazamiento en Active se mantienen. Disabled conserva el borde discontinuo, Focus-visible permanece independiente y forced colors conserva el contorno del sistema. [Decisión de revisión humana](../DECISIONS.md#task-004d1--borde-y-profundidad-de-button)
