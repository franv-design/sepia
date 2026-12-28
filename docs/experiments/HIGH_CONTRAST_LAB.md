# High Contrast Lab

Abre `/lab/high-contrast` desde el Playground. Los dos paneles comparten superficie de ensayo, tamaño de Button y preferencia de movimiento. Cada panel permite operar sus propios controles y guardar una configuración de ejemplo. El laboratorio aplica Standard Light localmente incluso cuando el documento usa otro esquema.

La revisión HC.1.4 ratificó la dirección visual. Las ejecuciones y propuestas de HC.1.3 que aparecen aquí son evidencia histórica. [Resultados de HC.1.4, validación de cierre y condiciones para HC.2](../research/HIGH_CONTRAST_RESEARCH_REPORT.md)

## Uso actual en HC.2.3–4

Los paneles aplican el mapping y los estados compartidos. Las muestras estáticas, medidores y superficies de estrés siguen en el laboratorio. Selection Geometry compara las mismas cajas Balanced en Standard Light y HC-B, con estados seleccionados, parciales y RTL. El Playground permite probar la integración fuera del laboratorio. [Implementación vigente y guía de revisión](../research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md)

## Decisiones y alcance histórico de HC.1.3

- **HC-D02, aprobada.** HC-B refuerza el contraste cromático, los límites operativos y la diferenciación de estados. White, Neutral/50 y Neutral/100 son superficies de referencia. Sand/50, Sand/100 y Sand/200 son superficies de estrés.
- **HC-D04, aprobada.** Foco de 2 px con separación exterior de 2 px. Sea/700 es el candidato para `ring`. SelectItem conserva el outline interior de −2 px. La geometría, visibilidad, clipping y distinción frente a Validation y Selection siguen sujetos a revisión contextual.
- **HC-D05, dirección visual aprobada.** Active combina relleno completo, tinta explícita y escala .98 sobre el plano de relleno y el contenido centrado. La revisión descartó el desplazamiento de 2 px por percibirse confuso y poco natural. El borde funcional y el outline viven en la caja que conserva el hit area. Reduced Motion conserva la pareja cromática y elimina la escala. Forced Colors suprime la pintura de marca y usa un borde discontinuo durante Active junto a las señales del sistema. Link conserva la línea y aumenta su grosor.

HC-B ensaya transiciones de 120 ms con salida suave para superficies, bordes y tintas de los controles, el tratamiento de Link y la escala de Button. En Button Active, el relleno y la tinta invertida se aplican juntos para que no aparezcan combinaciones intermedias de bajo contraste. El foco aparece de inmediato. Las transiciones nuevas se desactivan con movimiento reducido y Forced Colors. El feedback táctil se mantiene entre el inicio del contacto y su liberación o cancelación en las muestras HC-B.

## Mapping cromático experimental

| Roles | Primitivo |
|---|---|
| `muted-foreground`, `disabled-foreground`, `disabled-border` | Neutral/800 |
| `primary`, `ring`, `control-hover-border`, `selection`, `link-foreground` | Sea/700 |
| `primary-interaction`, `link-interaction` | Sea/600 |
| `primary-active-inset` | Sea/900 |
| `outline-action-border`, `input`, `overlay-border`, `switch-track-off` | Sand/600 |
| `validation-border` | Terracota/400 |
| `validation-message` | Terracota/500 |
| `ghost-interaction` | Neutral/300 |
| `destructive-surface` | Terracota/100 |
| `destructive-foreground` | Terracota/600 |
| `destructive-interaction` | Terracota/500 |

El resto del mapping parte de Standard Light. El identificador de contraste `hc-b` usa el resolver experimental de 006A.8 con precedencia por dimensión. SelectContent recibe los mismos identificadores efectivos que el panel y recompone el CSS en el portal de Radix. El significado global de `primary-active-inset` conserva su consumidor histórico. El laboratorio reutiliza su valor como relleno para Default. Las demás parejas se expresan mediante variables privadas del laboratorio.

| Button en Active | Fondo / tinta | Ratio sRGB redondeado |
|---|---|---:|
| Default | Sea/900 / Sea/50 | 17,88:1 |
| Secondary | Sand/600 / Sand/50 | 8,29:1 |
| Destructive | Terracota/700 / Terracota/50 | 12,69:1 |
| Outline | Sand/600 / Sand/50 | 8,29:1 |
| Ghost | Neutral/800 / Sand/50 | 11,99:1 |

Default conserva la tinta original. Secondary, Outline y Ghost invierten Sand/900 a Sand/50. Destructive usa Terracota/600 en reposo y Terracota/50 en Hover y Active. Ghost sobre Neutral/700 daría 6,76:1, por debajo del objetivo de 7:1. El laboratorio trunca sus lecturas a dos decimales siguiendo el medidor existente para evitar redondear hacia arriba en un umbral.

## Geometría y alternativas

Input, Textarea y SelectTrigger ganan 1 px de borde hacia dentro, compensado por el padding. Checkbox y Radio usan caja fija con el indicador centrado. Outline compensa su borde con el padding privado y el menú suma un trazo interior de 1 px al borde existente para conservar geometría y espacio disponible en Popper. Disabled conserva el patrón discontinuo consolidado.

Escalar el botón completo encoge la caja de hit testing y el outline. Un contenedor visual dedicado permitiría escalar como unidad el relleno, los iconos y el texto, con impacto sobre slots, composición `asChild` y geometría. La muestra usa una sola capa de relleno mediante `::before` y escala el texto o icono que ya se renderiza. El relleno dibuja el perímetro de Outline durante Active y el borde Invalid conserva su trazo cuando coexiste con Active. Cada parte escala sobre su propio centro. La propiedad local `--_hc-active-scale` permite ajustar el candidato.

## WCAG 2.2 y objetivos de investigación

| Criterio | Nivel | Qué se revisa |
|---|---|---|
| 1.4.1 Use of Color | A | Mensaje, icono, borde o marca que acompaña el significado transmitido por color. |
| 1.4.6 Contrast (Enhanced) | AAA | Texto ordinario ≥ 7:1 y texto grande ≥ 4,5:1, con las excepciones del criterio. |
| 1.4.11 Non-text Contrast | AA | Información visual necesaria para identificar controles y estados ≥ 3:1 frente a colores adyacentes, cuando aplique. |
| 2.4.7 Focus Visible | AA | Indicador visible al operar con teclado. |
| 2.4.11 Focus Not Obscured (Minimum) | AA | El componente enfocado no queda totalmente oculto por contenido creado por el autor. |
| 2.4.13 Focus Appearance | AAA | Área al menos equivalente al perímetro de 2 CSS px y cambio de contraste ≥ 3:1 en los mismos píxeles, según condiciones y excepciones del criterio. |

[WCAG 2.2, recomendación del W3C](https://www.w3.org/TR/WCAG22/)

HC.1.4 ratificó 7:1 para texto normal y grande en High Contrast, 4,5:1 para límites e indicadores operativos en High Contrast y metas voluntarias de 4,5:1 para texto Disabled y 3:1 para indicadores Disabled en ambas experiencias. Los ratios cubren combinaciones concretas. La conformidad de la experiencia queda pendiente de una evaluación del conjunto. [HC-D01](../DECISIONS.md#hc-d01--contrast-targets)

## Validación reproducible

Pasaron ESLint, TypeScript, el build de producción y las ocho pruebas específicas de HC.1.3 sobre Edge. La suite del laboratorio usa los estilos calculados y un canvas sRGB para comprobar las parejas Active. Mide geometría y hit testing en mouse-down y teclado, foco durante Active, ocho tamaños, borde de controles, estado Disabled, coexistencia con Invalid y Expanded, foco y propagación en Select, movimiento reducido local y del sistema, Forced Colors emulado y activación táctil emulada.

La ejecución completa previa al ajuste de transiciones y tacto pasó 76 de 76 pruebas, incluidas las 68 de regresión existentes. Tras el ajuste, se repitieron ESLint, TypeScript, el build y las ocho pruebas del laboratorio. El ensayo final verifica la duración de transición, su desactivación con movimiento reducido y el inicio, la liberación y la cancelación de la pulsación táctil. Una comprobación visual en Edge revisó la comparación de Button y una comprobación separada a 320 CSS px verificó que el documento no desbordaba horizontalmente.

Para repetirla, ejecuta `pnpm lint`, `pnpm typecheck` y `pnpm build`. Sirve el build con `pnpm start`, configura `BUTTON_BASE_URL` con su URL y `BUTTON_BROWSER_CHANNEL=msedge`, y ejecuta `pnpm exec playwright test high-contrast`. Ejecuta `pnpm exec playwright test` para incluir la regresión histórica.

Las lecturas automatizadas cubren píxeles calculados, eventos y preferencias emuladas. La percepción de la escala, el zoom nativo, el feedback táctil real, las paletas del sistema operativo y los anuncios con tecnologías de asistencia requieren revisión humana.

## Hallazgos y revisión humana

- Destructive alcanza 8,14:1 en reposo y 7,57:1 en Hover con Terracota/500 y tinta Terracota/50. El fondo cambia 6,23:1 de reposo a Hover y 1,67:1 de Hover a Active.
- Ghost Hover usa Neutral/300 con la tinta Sand/900 (12,79:1). El contraste del relleno frente a Sand/200 es de 1,14:1. Sigue pendiente verificar la percepción en ese contexto de estrés.
- En Sand/200, Sea/700 da 6,44:1 y Sea/600 da 4,65:1 como tinta de Link. El mensaje de validación en Terracota/500 da 4,93:1. Estas combinaciones quedan por debajo del objetivo voluntario de texto informativo. El borde Terracota/400 da 2,97:1 frente a esa superficie de estrés y entre 4,68:1 y 5,21:1 frente a las tres superficies neutras de referencia.
- Revisa los tres neutros y el estrés Sand con Tab, Espacio, ratón y tacto físico. Prueba tamaños xs e icon, Outline expandido e inválido, y observa foco y bordes adyacentes. Comprueba percepciones de Active junto a Hover y Focus-visible, y la diferenciación Hover/Active en Link.
- Abre Select con teclado, recorre los ítems, comprueba el anillo interior y la marca del valor seleccionado, y cierra con Escape. Repite con zoom nativo, distintos motores, recorte y lectura mediante tecnologías de asistencia.
- Usa las opciones reales de Windows para colores forzados y movimiento reducido. Revisa el contraste de la selección y la señal de presión en la composición completa. Mantén en seguimiento los hallazgos previos de [arquitectura](../architecture/ARCHITECTURE_READINESS_REPORT.md#hallazgos-abiertos) y [auditoría](../audit/FINDINGS.md).

La ratificación visual de HC.1.4 queda registrada. La adopción del mapping, de las técnicas de escala y borde y del transporte a portales de producto corresponde a la evaluación de HC.2. La observación de tamaño de Selection se incorpora a [FHC14-01](../audit/FINDINGS.md#hc14--human-review).

## HC.1.3 · Refinamiento cromático de Standard Light

| Estado | Standard anterior, fondo / tinta | Standard actualizado, fondo / tinta | Ratio actualizado | HC-B, fondo / tinta | Ratio HC-B |
|---|---|---|---:|---|---:|
| Destructive Default | Terracota/200 / 900 | Terracota/100 / 600 | 8,1414211325:1 | Terracota/100 / 600 | 8,1414211325:1 |
| Destructive Hover | Terracota/300 / 900 | Terracota/400 / 50 | 4,5602448000:1 | Terracota/500 / 50 | 7,5743987091:1 |
| Destructive Active | Terracota/300 / 900 | Terracota/400 / 50 | 4,5602448000:1 | Terracota/700 / 50 | 12,6850427940:1 |

Ratios sRGB por luminancia relativa, medidos sobre el relleno bajo el contenido. El inset de Standard de 2 px oscurece el borde interior y queda fuera del área de texto. Terracota/400 supera 4,5:1 con un margen de 0,0602448. Terracota/500 con la misma tinta ofrece 7,5743987091:1 si se prioriza más margen en una revisión futura. [WCAG 2.2, 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

Standard aplica fondo y tinta en el mismo cambio de estilo, sin interpolación al entrar ni al salir. Active conserva el inset, el desplazamiento de 1 px por padding cuando el movimiento lo permite, la caja y el área interactiva. HC-B conserva el relleno específico y su escala de 0,98 cuando el movimiento lo permite. Ambas experiencias conservan el foco inmediato de 2 px con 2 px de offset.

| Superficie | Neutral/100 anterior | Neutral/200 Standard | Neutral/300 HC-B |
|---|---:|---:|---:|
| White | 1,1146 | 1,2979 | 1,5383 |
| Neutral/50 | 1,0691 | 1,2450 | 1,4756 |
| Neutral/100 | 1,0000 | 1,1645 | 1,3802 |
| Sand/50 | 1,0052 | 1,1706 | 1,3874 |
| Sand/100 | 1,1499 | 1,0127 | 1,2003 |
| Sand/200 | 1,5741 | 1,3518 | 1,1405 |

La tabla mide relleno Hover frente a la superficie. También mide el cambio Default → Hover porque Default es transparente. La tinta Sand/900 da 17,6479:1, 15,1552:1 y 12,7863:1 sobre Neutral/100, /200 y /300 respectivamente. Standard conserva el mismo relleno en Hover y Active (1:1), con un contraste local aproximado del inset frente al relleno de 1,98:1 antes y 1,95:1 ahora. HC-B cambia el relleno de Neutral/300 a Neutral/800 (8,64:1), con tinta Sand/50 en Active. Los ratios entre estados son indicadores de perceptibilidad. WCAG 1.4.11 evalúa la información visual necesaria frente a colores adyacentes. [WCAG 2.2, 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

Los tres roles de Destructive alimentan Button y los medidores de Integration y High Contrast. `ghost-interaction` alimenta Hover, Active y Expanded de Button Ghost y los medidores del laboratorio. El fixture de preferencias tiene un override deliberado de Ghost. El Button Interaction Lab conserva sus muestras históricas con paleta propia. Badge y las utilidades legacy usan `destructive`. Los controles usan los roles de validación. La tinta interactiva es una propiedad privada de Button con respaldo en la tinta de reposo en Dark provisional.

HC.1.4 ratificó el refinamiento de Standard Light y la política de superficies de estrés. El margen de Destructive, la señal de Ghost sobre Sand/100 en Standard y Sand/200 en HC-B, y las combinaciones con foco, Expanded y colores forzados conservan su seguimiento contextual. [Decisiones](../DECISIONS.md#hc14--ratificación-de-high-contrast)

### Validación de esta iteración

ESLint, TypeScript y el build de producción finalizaron con código 0. Se ejecutaron los scripts con `npm.cmd run` y la CLI local de Playwright porque `pnpm` no estaba disponible en PATH y Corepack no podía escribir en su caché. Playwright usó Edge (`BUTTON_BROWSER_CHANNEL=msedge`) y el build servido con `next start` mediante `BUTTON_BASE_URL`.

La ejecución completa de producción obtuvo 79 de 80 pruebas. En la prueba existente de Popper baseline, la posición del menú quedó a 1,403 px del desplazamiento esperado, frente a una tolerancia de 1 px. La misma prueba pasó al repetirla en aislamiento sobre el mismo build. La ejecución previa contra el servidor de desarrollo obtuvo 77 de 78. La medición de ancho de Select se sincronizó con el montaje del valor de Radix y las fuentes, y la prueba táctil espera ahora el tamaño aplicado. Tras esos ajustes, las 12 pruebas del laboratorio pasaron juntas en producción. La prueba de Dark compara colores efectivos en sRGB para admitir la serialización de OKLCH a Lab del build.
