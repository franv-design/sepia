# HC.1 · High Contrast Research Report

**Estado a 11 de diciembre de 2026.** HC.1 cerrada en investigación, dirección de diseño y validación técnica. HC.2 queda preparada para inicio explícito.

## Objetivos y requisitos

HC.1 estudió cómo mejorar el contraste y el reconocimiento de límites y estados en un sistema de componentes compartido. Partió de Standard Light y del [contrato semántico 006A](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md). Los requisitos abarcan contraste aplicable, geometría operativa y foco, diferenciación perceptiva y composición independiente de preferencias. [Project Brief](../PROJECT_BRIEF.md) · [Foundations Requirements](FOUNDATIONS_REQUIREMENTS.md) · [Component Research](COMPONENT_RESEARCH_SUMMARY.md)

## Alternativas y dirección elegida

Figma conserva HC-A Chromatic, centrada en color, HC-B Structural Enhancement, con refuerzo selectivo de límites, y HC-C Maximum Clarity, con un refuerzo visual más amplio. La revisión seleccionó HC-B por combinar claridad de estados y límites con la conservación de la identidad y la jerarquía visual. HC-A y HC-C quedan como referencias históricas. Contextual Exploration en Figma (archivo de diseño, nodo 5:10)

También se descartaron el foco generalizado de 3 px por su peso visual, el desplazamiento Active de 2 px de HC-B por la percepción de un gesto confuso, la escala de la caja interactiva por su impacto en foco y hit testing y White como respaldo genérico por la pérdida de continuidad tonal. Ghost Active en Neutral/700 quedaba en 6,76:1 con Sand/50. Neutral/800 alcanza 11,99:1 en esa pareja. [Decisiones](../DECISIONS.md#hc14--ratificación-de-high-contrast) · [Laboratorio](../experiments/HIGH_CONTRAST_LAB.md)

## Revisión humana HC.1.4

Fecha de revisión, 11 de diciembre de 2026. Ocho áreas aprobadas, una aprobada con observaciones y cero rechazadas.

| Área | Resultado |
| --- | --- |
| Chromatic hierarchy | Approved |
| Button interaction | Approved |
| Destructive | Approved |
| Ghost | Approved |
| Structural enhancement | Approved |
| Focus appearance | Approved |
| Selection | Approved with observations |
| Contextual composition | Approved |
| Adaptive motion | Approved |

La revisión ratifica la dirección experimental. La evaluación completa de accesibilidad y las pruebas con participantes representativos siguen pendientes. Selection originó [FHC14-01](../audit/FINDINGS.md#hc14--human-review).

## Decisiones, contraste y superficies

Quedaron ratificadas HC-D01 Contrast Targets, HC-D02 Visual Direction, HC-D03 Disabled States, HC-D04 Focus Appearance y HC-D06 Surface Responsibility. HC-D05 quedó aprobada como dirección visual. También se ratificó la convergencia cromática selectiva de Destructive y Ghost en Standard Light. [Registro de decisiones y matriz de objetivos](../DECISIONS.md#hc14--ratificación-de-high-contrast)

Por cada combinación se debe distinguir el criterio WCAG aplicable, la meta voluntaria del sistema y la percepción contextual. High Contrast apunta a 7:1 para ambos tamaños de texto y 4,5:1 para límites e indicadores operativos. Disabled conserva sus metas voluntarias de 4,5:1 para texto y 3:1 para indicadores en ambas experiencias. La conformidad requiere evaluar páginas y procesos completos. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

White, Neutral/50 y Neutral/100 son superficies de referencia. Las superficies contextuales requieren una necesidad de producto y validación por rol y estado. Sand/50, /100 y /200 son superficies de estrés que permiten identificar límites. Cada uso real debe satisfacer los criterios normativos aplicables. Se mantiene la Neutral Surface Policy. [HC-D06](../DECISIONS.md#hc14--ratificación-de-high-contrast) · [Contrato de superficies](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md#neutral-surface-policy-y-auditoría)

## Exploración en código

| Verificación por inspección | Estado observado |
| --- | --- |
| Destructive y Ghost | Standard Light define Terracota/100 con Terracota/600 en reposo, Terracota/400 con Terracota/50 en Hover y Active, y Neutral/200 para Ghost Hover, Active y Expanded. La tinta invertida usa una propiedad privada con respaldo Dark. HC-B conserva Terracota/500 y /700, ambos con /50, en Hover y Active, y Neutral/300 para Ghost Hover. |
| Active | Standard conserva relleno Hover, inset y desplazamiento de 1 px por padding cuando el movimiento lo permite. HC-B pinta superficie completa y escala a 0,98 el plano visual y el contenido. El foco y la caja operativa residen en el botón. |
| Foco y preferencias | El contrato define 2 px de ancho, 2 px de offset exterior y offset interior derivado en SelectItem. HC-B usa transiciones de 120 ms con las excepciones documentadas en el laboratorio. Reduced Motion conserva la pareja cromática y elimina la escala. Forced Colors delega el color al sistema y añade señal de presión mediante borde discontinuo. El flujo táctil experimental contempla pulsación, liberación y cancelación. |
| Contrato y composición | `hc-b` es un identificador experimental de Contrast. El resolver mantiene ejes independientes y el fixture recompone las preferencias de su propietario en Select portado. La tinta nueva es privada. El diff no introduce roles públicos nuevos en el contrato CSS. |

[Roles Standard](../../app/tokens/semantic.css) · [Estados de componente](../../app/tokens/component-states.css) · [Pintura HC-B](../../app/lab/high-contrast/high-contrast.module.css) · Preferencias (implementación histórica: `app/lab/integration/adaptive-preferences.ts`; [resolver vigente](../../components/adaptive/preferences.ts)) · [Inventario](../audit/TOKEN_INVENTORY.md)

## Validación técnica

### Primera ejecución de cierre

Ejecución del 11 de diciembre de 2026 sobre el árbol de trabajo, con Node 24.19.0 y Next.js 16.4.6. `pnpm` no estaba en PATH. Los scripts se ejecutaron con npm y Playwright con la CLI local, sin reinstalar dependencias. Se usó Edge (`BUTTON_BROWSER_CHANNEL=msedge`) y el build servido con `next start` en `127.0.0.1:3164` mediante `BUTTON_BASE_URL`. Los puertos 3104 y 3105 estaban ocupados.

| Comprobación | Comando ejecutado | Resultado |
| --- | --- | --- |
| Lint | `npm.cmd run lint` | Correcto, código 0 |
| Typecheck | `npm.cmd run typecheck` | Correcto, código 0 |
| Build de producción | `npm.cmd run build` | Correcto, código 0. Incluyó `/lab/high-contrast`. |
| Regresión completa | `node node_modules/@playwright/test/cli.js test` | 79/80, código 1. Pasaron las 12 pruebas de High Contrast y las comprobaciones de independencia de preferencias y roles semánticos. |
| Repetición diagnóstica | Misma CLI, `test portal-context --grep "Popper tracks scroll" --repeat-each=3` | 8/9, código 1. Baseline y Scoped pasaron 3/3 cada uno. Explicit pasó 2/3. |

El caso Scoped falló en la suite completa con una desviación de 1,4093 CSS px frente a la tolerancia de 1 px en el seguimiento de scroll de 8 px. En la repetición falló la misma aserción en Explicit con 1,4031 CSS px. HC.1.3 ya registró el mismo patrón en Baseline. [Antecedente HC.1.3](../experiments/HIGH_CONTRAST_LAB.md#validación-de-esta-iteración)

### Diagnóstico de Popper y corrección

Se reprodujo sobre el build de producción, en Edge 158.0.4370.61, con la configuración del repositorio (un worker, viewport de 1280 × 900 CSS px y movimiento reducido solicitado por el fixture). Se ejecutaron diez repeticiones por estrategia. Para instrumentar la prueba se leyeron las coordenadas Y de viewport con `getBoundingClientRect()`, `scrollTop`, `performance.now()`, el transform calculado del listbox y su estado de animación con `getAnimations()`. La captura `before` se tomó tras el hit test y antes de escribir `scrollTop = 8`, `after` en la última evaluación de la aserción y `settled` tras finalizar las animaciones. Se mantuvo la tolerancia de 1 CSS px durante el diagnóstico. [30 muestras en JSON Lines](../validation/evidence/HC1/popper-before.jsonl)

| Estrategia | Fallos / ejecuciones antes de la corrección | Desviación al fallar |
| --- | ---: | ---: |
| Baseline | 0/10 | — |
| Scoped | 0/10 | — |
| Explicit | 2/10 | 1,4031 CSS px en ambos casos |

| Muestra fallida | Tiempo inicial → último sondeo (ms desde navegación) | Scroll | Trigger Y | Wrapper Y | Menú Y | Animación de entrada |
| --- | --- | --- | --- | --- | --- | --- |
| Explicit, repetición 1 | 428,6 → 5.462,8 | 0 → 8 | 418,5625 → 410,5625 | 455 → 447 | 457,5969 → 451 | Activa a 50 ms → finalizada |
| Explicit, repetición 5 | 565,7 → 4.568,3 | 0 → 8 | 418,5625 → 410,5625 | 455 → 447 | 457,5969 → 451 | Activa a 50 ms → finalizada |

**Causa confirmada de los fallos capturados.** La primera lectura del menú capturó la animación `enter` con escala y traslación. Popper movió su wrapper 8 CSS px, exactamente lo mismo que el trigger. La caja animada del menú partió de 457,5969 en lugar de su Y estable de 459. Al final quedó en 451 sin transform, lo que produjo un desplazamiento medido de 6,5969 y un error de 1,4031. Las 30 capturas finales sitúan el wrapper en 447 y el menú en 451. El trigger tiene una fracción de píxel y Floating UI redondea la posición de su wrapper según la densidad de pantalla. Ese redondeo conserva el delta de 8 CSS px en las capturas y resulta insuficiente para explicar el fallo. Las tres estrategias comparten este mecanismo. El anfitrión Scoped altera el clipping cuando se activa el recorte del propietario, un escenario distinto que sigue cubierto.

La inspección de las dependencias instaladas (Radix Select 2.4.1, Radix Popper 1.4.0 y Floating UI DOM 1.8.0) confirma que el wrapper recibe el transform de posicionamiento de `useFloating` y que `autoUpdate` escucha el scroll de los ancestros. La animación se aplica al contenido interior, que es el elemento medido. El fixture pidió movimiento reducido, pero el CSS compilado conserva `animate-in` en la capa de utilidades por encima de la regla de componentes `animation: none`. Se registra este comportamiento en el seguimiento de preferencias. [Implementación de Select](../../components/ui/select.tsx#L66) · [Hallazgos](../audit/FINDINGS.md#hc1--cierre-técnico)

La corrección comprueba con `getAnimations()` que el menú haya terminado de abrirse antes de leer su primera caja. Después del scroll, la aserción sigue sondeando la caja del propio menú hasta que su desplazamiento coincide dentro del mismo margen de 1 CSS px. Se descartó medir solo el wrapper porque perdería la cobertura sobre el menú visible, así como una espera fija, un margen mayor o desactivar las animaciones. [Prueba de posicionamiento y clipping](../../tests/validation/portal-context.spec.mjs#L151)

### Regresión posterior a la corrección

Se usaron los mismos scripts locales porque `pnpm` seguía fuera de PATH. Se sirvió el build con `node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3164`, `BUTTON_BASE_URL=http://127.0.0.1:3164` y `BUTTON_BROWSER_CHANNEL=msedge`. La instrumentación fue temporal. Las ejecuciones posteriores usan la prueba corregida y conservan la configuración de navegador y servidor.

| Comprobación | Comando ejecutado | Resultado |
| --- | --- | --- |
| Lint | `npm.cmd run lint` | Correcto, código 0 |
| Typecheck | `npm.cmd run typecheck` | Correcto, código 0 |
| Popper, antes y después | `node node_modules/@playwright/test/cli.js test portal-context --grep "Popper tracks scroll" --repeat-each=10 --reporter=line` | Antes 28/30, código 1. Después 30/30, código 0, diez por estrategia. |
| Regresión completa 1 | `node node_modules/@playwright/test/cli.js test --reporter=line` | 80/80, código 0 |
| Regresión completa 2 | `node node_modules/@playwright/test/cli.js test --reporter=line` | 80/80, código 0 |
| Build final | `npm.cmd run build` | Correcto, código 0 |

Ambas ejecuciones cubrieron Standard Light, las 12 pruebas de High Contrast, Select, foco, preferencias adaptativas y posicionamiento, contexto y clipping de portales. La evidencia de estabilidad se limita a estas repeticiones en Edge. La validación en otros motores, sistemas y composiciones sigue en el registro de hallazgos.

## Discrepancias y límites de investigación

La inspección de código confirmó las asignaciones ratificadas de Standard Light. El registro visual de Figma conserva hipótesis de etapas anteriores, entre ellas HC-D01 y HC-D03 pendientes y una propuesta de Active con 2 px de desplazamiento y escala 0,985. La sección de revisión posterior de esa página ya recoge el foco de 2 px. El registro vigente de HC.1.4 está en DECISIONS.md y la implementación efectiva se consulta en el código. Design Decisions en Figma (archivo de diseño, nodo 5:11)

La inspección y las pruebas del fixture cubren combinaciones concretas. Quedan pendientes tecnologías de asistencia, motores adicionales, zoom y reflow nativos, tacto físico, Forced Colors y preferencias reales de sistema, overlays y composiciones de producto, y evaluación perceptiva con personas. [Alcance del laboratorio](../experiments/HIGH_CONTRAST_LAB.md) · [Architecture Readiness](../architecture/ARCHITECTURE_READINESS_REPORT.md#hallazgos-abiertos)

## Hallazgos abiertos

| Seguimiento | Evidencia y alcance pendiente |
| --- | --- |
| FHC14-01 | Tamaño visual, marca interna y área interactiva de Selection. La adopción final queda sujeta a evaluación en HC.2. |
| F005B5-02 y F006A6-03 | Persistent Selection y representación ARIA de Select. Verificar el valor confirmado, Highlighted y anuncios al perder el foco. |
| F005B5-03, F006A6-01 y F005B4-05 | Focus + Invalid, Focus + Selection, clipping y apariencia contextual con overlays, portales y escalas. |
| F005B5-04 y S005A5-03 | Contraste Disabled en Sand/200, reconocimiento del borde discontinuo y percepción de Switch, incluido Small. |
| F005B5-05, F006A4-02 y F006A8-01–03 | Adopción de portal y contexto adaptativo en patrones de producto, incluidos overrides, ancestros, foco y apilamiento. |
| F005B5-06, F005B5-08 y F005B5-09 | Pintura de Expanded, momento de recuperación de error y feedback sobre superficies coincidentes. |
| F005B5-10 y F005B4-05 | AT, varios motores, zoom y reflow nativos, tacto físico y preferencias reales, incluido Forced Colors. |
| Superficies de estrés de HC.1.3 | Ghost sobre Sand/100 en Standard y Sand/200 en HC-B. En Sand/200 quedan límites de Link y Validation frente a las metas internas. |

[Registro de hallazgos con estados y evidencia](../audit/FINDINGS.md) · [Ratios y observaciones de estrés](../experiments/HIGH_CONTRAST_LAB.md#hallazgos-y-revisión-humana)

## Condiciones de entrada y propuesta para HC.2

Se cumplen las condiciones de entrada a HC.2. Se dispone de las decisiones y resultados humanos de HC.1.4, la última iteración de Standard verificada, el diagnóstico de Popper y dos suites completas satisfactorias, con los hallazgos trazables. La ratificación visual, la verificación experimental, la consolidación arquitectónica y la resolución basada en evidencia tienen estados propios. La adopción de Selection y portales sigue sujeta a sus hallazgos.

| Propuesta | Trabajo previsto |
| --- | --- |
| HC.2.1 · Semantic Mapping Audit | Comparar el mapping experimental con el contrato. Inventariar roles reutilizables, especializaciones justificadas, propiedades privadas y consumidores. Preparar alternativas para revisión humana. |
| HC.2.2 · Selection Geometry Research | Medir geometría visible e hit area. Comparar alternativas funcionales, compartidas o adaptativas, y realizar una revisión humana agrupada. |
| HC.2.3 · Component Consolidation | Integrar las soluciones ratificadas, retirar duplicidades cuando proceda y preservar el contrato público y los modelos de interacción diferenciados. |
| HC.2.4 · Adaptive Integration | Consolidar resolución y transporte de preferencias, evaluar alternativas de portal y preservar la independencia de Color Scheme, Contrast, Legibility y Motion. |
| HC.2.5 · Technical Validation | Validar mapping, ejecutar regresiones, actualizar documentación y preparar la entrada a HC.3 Contextual Validation. |

Esta hoja de ruta es una propuesta. HC.2 espera su inicio explícito.


## Continuación en HC.2.3–4

El mapping ratificado y la geometría Balanced se aplican mediante componentes compartidos. El informe de HC.2 recoge la ratificación del 14 de diciembre de 2026 y la evidencia final de Button y Select. [Informe de consolidación](HIGH_CONTRAST_CONSOLIDATION_REPORT.md)

## Continuación y cierre en HC.3.4

HC.2 trasladó Structural Enhancement y Balanced a la arquitectura compartida. HC.3 aplicó las decisiones en el chat y separó la evidencia técnica de la aprobación experta. La validación con participantes se realizará post-beta. El resumen de cierre enlaza el problema y las alternativas de este informe con las decisiones vigentes, la implementación, la evidencia y la investigación pendiente. [Cierre de High Contrast](HIGH_CONTRAST_CONSOLIDATION_REPORT.md#hc34--cierre-y-preparación-para-beta)
