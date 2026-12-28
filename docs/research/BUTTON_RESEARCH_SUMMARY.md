# Button · Síntesis de investigación 004E

**Button Proof of Concept — Accessibility improvements adopted. Technical regression testing and ongoing accessibility validation.** Adaptive Candidate de Standard Light en `/lab/button`. [Especificación actual](../specifications/BUTTON.md) · [Decisiones](../DECISIONS.md)

## De Maia al candidato

| Problema observado | Alternativas evaluadas | Solución seleccionada |
|---|---|---|
| Destructive de Maia pierde contraste de texto y los anillos con alfa se debilitan según la superficie. | Pares explícitos, propuestas de Primary, Outline y Link, y varios tonos y geometrías de foco. | Paleta aprobada y outline independiente Sea/500 sólido y opaco, de 2 px con 2 px de separación. El proveedor de tokens de shadcn/ui conserva la vía de respaldo con `--ring`. |
| Altura fija y una sola línea dejan fuera texto ampliado y etiquetas largas. | Referencias fijas, crecimiento con altura mínima y grupo adaptable con salto de fila y apilamiento. | La altura nominal se convierte en mínimo para etiquetas. Los icon-only conservan la caja cuadrada. El grupo controla los límites y el orden. |
| El efecto de presión trasladaba la caja de Maia. El candidato inicial pintaba una franja delante del inset y Link icon-only carecía de señal al pulsar. | Traslación exterior, desplazamiento interno, sombra y subrayado. Comparación de la sombra al borde y del Link icon-only con y sin movimiento. | Caja estable, desplazamiento interno de 1 px, continuidad de la sombra en botones con cuerpo. Outline comparte el color de borde e inset. Link mantiene la señal por subrayado con etiqueta y por movimiento en icon-only, sujeto a la preferencia del usuario. |
| Esquinas redondeadas reducen el área útil de los tamaños pequeños; el outline exterior puede quedar recortado. | Objetivo nativo con separación, extensión de 2 px por lado y reserva de espacio antes del límite de recorte. | El grupo habilita la extensión solo donde tiene espacio. La geometría del foco permite calcular la reserva local para ancestros y vecinos. |

[Exploraciones de diseño y evidencia 004D.1](../experiments/BUTTON_LAB.md) · [Contrastes 004C](../validation/BUTTON_REPORT.md) · [Comparación 004D](../validation/BUTTON_RESILIENCE_REPORT.md)

## Qué muestran las pruebas

- En 48 pares de configuraciones al 100%, el candidato con crecimiento conserva las dimensiones nominales del candidato fijo, la tipografía dimensional y la alineación relativa de texto e iconos. A 320 CSS px, con ambos ajustes de texto, la composición histórica mide 339 CSS px y la predeterminada de 004E mide 320 CSS px. Las composiciones funcionales ensayadas mantienen etiquetas completas y orden de teclado.
- El foco sobre las superficies libres ensayadas conserva un mínimo de 5,39:1. Outline mantiene al menos 3,39:1 hacia el exterior. Sus 2 px de inset comparten exactamente Sand/400 con el borde y dan 2,93:1 frente al relleno de Active. Su papel como señal necesaria debe comprobarse en contexto.
- Los ensayos de targets confirman clics en la extensión y un espacio sin activación en el grupo de 8 px de separación. El hit testing muestrea un patrón concreto. La excepción de separación requiere revisar los círculos de 24 CSS px y todos los vecinos, incluso entre filas. [W3C · Tamaño mínimo de objetivos](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

## Qué sigue abierto

Las mediciones se acotan al laboratorio y a sus superficies. El escaneo sigue registrando el caso conocido de Maia Destructive. Quedan pendientes lectores de pantalla, tacto físico, zoom real, hoja externa de espaciado, Windows High Contrast, foco en presencia de overlays y percepción de presión, indisponibilidad y legibilidad. La revisión de los nueve hallazgos indica en qué condiciones se resolvió cada problema. [Seguimiento B004C-01 a B004C-09](../audit/FINDINGS.md#task-004e--estado-tras-la-adopción)

## Preguntas para Task 005A · Selection Lab

Trasladar como hipótesis el foco independiente, la reserva de espacio, las etiquetas que crecen, la separación de objetivos y las pruebas de colores forzados y movimiento reducido. Separar la respuesta transitoria a la pulsación del estado persistente que el control anuncia y representa. Elegir primero la semántica y después la pintura.

| Control | Preguntas para el ensayo |
|---|---|
| Checkbox | ¿Qué glifos y anuncios distinguen unchecked, checked e indeterminate? ¿Puede la etiqueta asociada ampliar el área de activación en una fila con enlaces u otros controles? |
| Radio Group | ¿Se mantiene el orden de opciones al reflow? ¿Las flechas y Tab siguen el patrón de selección única, incluido el caso de toolbar si procede? ¿El indicador de selección se distingue del de foco? |
| Switch | ¿Se entiende el valor on/off con un nombre estable y una señal legible en colores forzados? ¿Cómo se conserva la posición informativa del indicador con movimiento reducido? |

[APG · Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) · [APG · Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) · [APG · Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/)

## Task 005A.6 · Lenguaje Disabled compartido con Selection

La revisión humana elige Neutral/700 para el texto, los iconos y los contornos existentes de las seis variantes de Button en Disabled. Se retira deliberadamente la jerarquía cromática mientras la acción está indisponible. Las etiquetas y los iconos conservan su información. La paleta anterior queda disponible para comparación en Button Lab.

`--disabled-foreground` y `--disabled-border` comparten primitivo y conservan responsabilidades independientes dentro de los dos laboratorios. En Selection, la pintura del check, el guion, el punto y el thumb conserva la geometría y posición que expresan el valor. La posible adopción en el contrato global queda pendiente.

Chrome comprueba las seis variantes y ocho tamaños, incluidos los botones de solo icono. Las superficies de Button Lab dan entre 6,76:1 y 7,49:1 con Neutral/700. En Sand/200, el par de 4,27:1 quedaría por debajo del objetivo voluntario de texto. Link conserva su anatomía sin borde. Evaluar si el cambio de tinta y la pérdida del subrayado comunican indisponibilidad en contexto, especialmente cuando un icono carece de etiqueta visible. [Configuración y resultados](../experiments/BUTTON_LAB.md#task-005a6--cross-component-disabled-harmonization)
