# 006A — Architecture Consolidated · Ready for Human Ratification

> Evaluación histórica. Ver 006A.9 y HC.2 en [DECISIONS](../DECISIONS.md) y el alcance posterior de los portales en HC.2.4 al final de este informe.

## Resumen ejecutivo

La arquitectura conserva Standard Light como referencia y reúne variantes adaptativas en los mismos componentes. El laboratorio `/lab/integration` combina dos preferencias visuales y una de comportamiento, propaga sus identificadores a Select dentro de Dialog y permite volver a Standard. La prueba da una base técnica para revisar High Contrast. La ratificación y la adopción del mecanismo en otros portales requieren revisión humana.

## Arquitectura efectiva y cambios

| Capa | Responsabilidad e inventario |
| --- | --- |
| Primitivos | 50 colores HEX sRGB de cinco familias y diez niveles. `primitives.css` es canónico y la exportación Figma documenta la procedencia. |
| Semántica | 45 claves cromáticas coincidentes en Standard Light y Dark provisional, más los 13 roles Chart y Sidebar del puente Maia. Las tres medidas compartidas son `focus-width`, `focus-offset` y `selection-layer-extent`. |
| Configuración de componente | Los roles existentes de track Off y pulgar de Switch conservan su especialización. Button conserva variables privadas para pintura y geometría. El fixture suprime el desplazamiento Active de su activador con la variable privada existente. |
| CSS y Tailwind | CSS asigna roles, geometría y tipografía. `@theme inline` expone el puente shadcn/ui. Los valores diagnósticos viven en el módulo del fixture. |
| React y Radix | React resuelve preferencias e identificadores. Radix conserva portal, geometría calculada de Popper, estados y manejo de foco. `overlayClassName` permite aplicar la política de movimiento al scrim desde la composición. |
| Navegador | ThemeProvider resuelve Color Scheme de manera independiente. Forced Colors, zoom y ajustes tipográficos conservan el control nativo. |

El inventario detallado, las asignaciones y los consumidores están en [Semantic Role Architecture](SEMANTIC_ROLE_ARCHITECTURE.md#inventario-efectivo). Las decisiones D08–D10 de A4, D01–D06 de A8 y D01–D02 de A9 figuran en el [registro de decisiones](../DECISIONS.md).

## Modelo de preferencias

| Entrada | Representación y resolución |
| --- | --- |
| Requested preferences | Ajustes parciales de contraste, legibilidad y movimiento. Un ajuste afecta a su dimensión. |
| Preset configuration | Configuración parcial coordinada. Standard usa los defaults. El preset de diagnóstico agrupa ambos tratamientos visuales y movimiento reducido. |
| System preference signals | `matchMedia` observa Reduced Motion en vivo. CSS protege esta opción desde la primera pintura y aplica la restricción de Forced Colors. |
| Effective preferences | Contraste y legibilidad resuelven persona → preset → default. Movimiento concede prioridad a la solicitud de reducción del sistema y luego aplica persona → preset → default. La selección Standard del fixture retira los ajustes del preset y conserva el movimiento reducido solicitado por el sistema. |
| Local composition context | Dirección y geometría se heredan del ámbito padre y las declaraciones locales cambian únicamente esos valores. El contexto local carece de acceso a la resolución de preferencias personales. |

El contraste de diagnóstico aplica una paleta a roles existentes. La legibilidad usa una fuente monoespaciada para distinguir el eje en la prueba. El grosor local de foco de 3 px demuestra geometría contextual, con 2 px en el hermano. Densidad, contenido e interacción quedan como dimensiones de investigación. Se difieren las configuraciones de High Contrast y Low Cognitive Load, el uso de `prefers-contrast`, los nombres públicos de los atributos y una política de portales de producto. Las señales detectadas en el fixture gobiernan movimiento y colores forzados. Las decisiones de adaptación cognitiva requieren investigación con personas.

## Propagación y alternativas

| Alternativa | Resultado y alcance |
| --- | --- |
| Global `body` | Conserva los valores raíz. Los cambios locales quedan en la rama de origen. |
| A · Host dentro del ámbito | Hereda estilos CSS del propietario. El ensayo 006A.4 mostró pérdida de área operable y de cobertura del scrim cuando el propietario aplica `contain: paint`. |
| B · Valores explícitos | Envía seis custom properties de diagnóstico con `style`. Conservó la colocación y el foco en el ensayo anterior. Requiere enumerar roles y ampliar el transporte para cada nuevo tipo de dato. |
| B · Identificadores efectivos | El mismo enlace del contexto se aplica en el origen, DialogContent y SelectContent. El CSS recompone las asignaciones pactadas. `dir` se pasa también al Select de Radix para su alineación RTL. El destino permanece bajo `body` al cambiar el contexto. |

Las comprobaciones de B por identificadores cubren cambio de contraste con el menú abierto, nodo y foco persistentes, geometría entre hermanos, herencia anidada, anchura y altura del scrim, hit testing por encima de Dialog, seguimiento del scroll, salida del recorte, tecla Tab, salto del ítem Disabled y devolución de foco a ambos activadores. Un override arbitrario de `--overlay-border` en el ámbito anidado se pierde en el menú, aunque el contexto pactado llega. También quedan fuera selectores de ancestro, fuentes heredadas ajenas al identificador y restricciones dependientes de otra rama DOM. Una necesidad de producto podría resolverse con un identificador CSS validado, un reenvío explícito acotado o un host seguro cuando el patrón mantenga cobertura y apilamiento. El ensayo original sigue disponible. [Investigación 006A.4](../experiments/PORTAL_CONTEXT_RESEARCH.md)

## Auditoría A1–A9 y criterios de ratificación

| Fase | Criterio | Estado | Evidencia y límite |
| --- | --- | --- | --- |
| A1 | Independencia de roles semánticos | Verified | El contrato separa Action, Selection, Link, Focus, límite de overlay, validación y disponibilidad. Se mantienen los roles por responsabilidad aunque compartan valor. |
| A2 | Propiedad y procedencia de primitivos | Verified | 50 declaraciones y 50 HEX distintos. Las referencias directas del código activo están en la asignación semántica y en muestras del laboratorio. Los wrappers compartidos y la hoja de estados consumen roles. |
| A3 | Neutral Surface Policy | Verified | White, Neutral/50 y Neutral/100 son las superficies de referencia. Neutral/200 conserva su función decorativa. Las muestras Sand permanecen como investigación extendida. |
| A3 | Naming & Aliasing | Verified with limitations | 45 claves coinciden en ambas variantes. La inspección estática de cuatro archivos CSS activos y del módulo del fixture no detectó ciclos, aliases entre roles semánticos ni primitivos sin resolver. Las referencias externas corresponden a fuentes del layout, espaciado Tailwind y geometría Radix. El registro de A3 conserva lagunas de procedencia de las actas originales. |
| A4 | Contextual Contrast Policy | Verified with limitations | Las pruebas cubren adyacencias efectivas de referencia, límites, tintas, Selection y Focus. El objetivo voluntario de Disabled sobre Sand/200 y la percepción de señales coincidentes conservan su seguimiento. |
| A5 | Composición de estados | Verified | La composición de interacción documentada se aplica por patrón. Highlighted responde a teclado. Active cambia pintura en su canal y la geometría de Button se conserva en las escalas ensayadas. |
| A6 | Persistent State Preservation | Verified with limitations | Se observaron valor y marcas persistentes con estados transitorios y Disabled. Select queda pendiente de anuncios con AT. Focus con Invalid conserva las dos señales en CSS y requiere revisión perceptiva. |
| A6 | Geometría semántica | Verified | Se conservan las tres medidas de referencia. El Select adaptativo recompone el contorno interior de 3 px del ámbito anidado y el hermano usa 2 px. |
| A7 | Especialización de componentes | Verified | La auditoría existente explica los roles propios de Switch y las variables privadas de Button. No se añaden nombres nuevos de tokens públicos. El alfa del inset de Button se repite en tres variantes por ownership local y los literales repetidos de roles mantienen independencia. |
| A7 | Compatibilidad shadcn/ui | Verified with limitations | Se conservan Tailwind, wrappers y APIs Radix. Tooltip, Badge Outline y otros patrones portados conservan sus alcances y candidatos de investigación documentados. |
| A8 | Composición de preferencias | Verified with limitations | El fixture prueba combinaciones de dos ejes visuales, reducción efectiva de movimiento, precedencia, restauración y separación de Color Scheme. Densidad, contenido e interacción requieren investigación antes de tener consumidores. |
| A8 | Propagación contextual | Verified with limitations | Equivalencia acotada al contrato del fixture, la dirección y Popper. Pendientes herencia arbitraria, otras composiciones, motores y AT. F005B5-05 sigue abierto. |
| A9 | Validación para ratificación | Verified with limitations | Pruebas automáticas y revisión técnica reproducibles dentro del alcance detallado abajo. |
| A9 | Ratificación humana | Pending | Validar criterios, límites y secuencia de adopción con la persona responsable. |

## Validación

En Edge sobre Windows, Playwright 1.65.2 completó las 68 pruebas de la ronda consolidada, incluidas las regresiones históricas de Button, Selection y Form Controls. Sobre el build final pasaron las 28 pruebas de los tres archivos de integración, portales y preferencias. Ambas rondas usaron el servidor de producción e incluyeron comprobaciones con axe-core 4.14.1. ESLint, TypeScript, el build de Next.js 16.4.6 y `git diff --check` pasaron.

Para repetir la comprobación, ejecutar `pnpm lint`, `pnpm typecheck` y `pnpm build`. En PowerShell, establecer `$env:BUTTON_BROWSER_CHANNEL = 'msedge'` y ejecutar `pnpm exec playwright test`. Para probar el build servido con `pnpm start`, establecer también `BUTTON_BASE_URL` con su URL. La ejecución registrada utilizó Node 24.19.0 y los binarios de las dependencias instaladas. [Pruebas adaptativas](../../tests/validation/adaptive-readiness.spec.mjs)

Las comprobaciones automáticas miden CSS calculado, rectángulos y foco, navegación de los estados, adyacencias de contraste y resultados de axe-core. Playwright emula Forced Colors y Reduced Motion, y las suites históricas incluyen reflow, tipografía modificada y escalas mediante zoom CSS. Quedan pendientes zoom nativo en varios motores, paletas del sistema operativo, interacción táctil física, tecnologías de asistencia y evaluación perceptiva con personas. El alcance de axe-core corresponde a las vistas y estados analizados. Los avisos ya documentados al analizar el documento completo con Select abierto (F006A33-02) siguen en seguimiento de modalización. Los análisis del fixture y del panel de Dialog se acotan a esos ámbitos.

## Hallazgos abiertos

| Hallazgo | Alcance que conserva |
| --- | --- |
| F005B5-02 | Adopción de Select y anuncios del valor confirmado con tecnologías de asistencia. La marca y el valor visibles se comprobaron por separado. |
| F005B5-03 | Distinción perceptiva de Focus junto con Invalid. |
| F005B5-05 | Adopción del contrato de portal en patrones de producto. |
| F005B5-06 | Pintura de Expanded. |
| F005B5-08 | Momento de recuperación de error durante la edición. |
| F005B5-09 | Percepción de feedback sobre superficies cromáticamente coincidentes. |
| F005B5-10 | AT, varios motores, tacto físico, preferencias reales y overlays de producto. |

F005B5-04 conserva el objetivo voluntario de Disabled sobre Sand/200. Los hallazgos vigentes permanecen en el [registro de auditoría](../audit/FINDINGS.md).

## Recomendación sobre High Contrast

Esta recomendación de 006A precede a la exploración HC.1. El informe de investigación recoge la ratificación de HC-B y las condiciones de entrada a HC.2. [High Contrast Research Report](../research/HIGH_CONTRAST_RESEARCH_REPORT.md)

Tras revisión humana, iniciar High Contrast como investigación de roles y adyacencias de Standard Light en las tres superficies de referencia. La independencia de los roles y la composición por dimensión permiten ensayar los mappings sobre los mismos componentes. Extender los mappings a portales de producto requiere evidencia de la composición concreta, incluidos clipping, apilamiento y foco, además de la revisión de F005B5-05. Las comprobaciones con AT de F005B5-02 siguen siendo una condición independiente para adoptar Select.

## Archivos y revisión del diff

- Modelo y fixture en `app/lab/integration/adaptive-preferences.ts`, `adaptive-readiness-fixture.tsx` y `adaptive-readiness-fixture.module.css`. `integration-lab.tsx` monta el fixture junto al ensayo anterior.
- `components/ui/dialog.tsx` añade la clase optativa del scrim junto a la API de contenedor preexistente. `tests/validation/adaptive-readiness.spec.mjs` cubre el nuevo comportamiento. `tests/validation/portal-context.spec.mjs` comprueba el desplazamiento del activador y admite hasta 1 CSS px de diferencia en el menú por el redondeo de Popper. El diagnóstico de HC.1 verificó que, en los fallos capturados, la desviación mayor procedía de medir el menú durante su animación de apertura. [Diagnóstico y corrección de la prueba](../research/HIGH_CONTRAST_RESEARCH_REPORT.md#diagnóstico-de-popper-y-corrección)
- Documentación actualizada en `docs/DECISIONS.md`, `docs/AI_LOG.md`, `docs/audit/FINDINGS.md`, `docs/architecture/SEMANTIC_ROLE_ARCHITECTURE.md` y `docs/experiments/PORTAL_CONTEXT_RESEARCH.md`, además de este informe.
- El árbol inicial ya contenía cambios de 006A.4–006A.7 en integración, tokens, wrappers, pruebas y documentación. Se conservaron. La comparación con HEAD confirma que los primitivos, los componentes históricos y las capturas históricas permanecen intactos.


## HC.2.4 · Adopción acotada

Select, Dialog y Tooltip reciben los identificadores efectivos desde el contexto compartido. Se conserva el montaje Radix bajo body por defecto y la herencia de esquema del documento. Los ámbitos con esquema local pasan ese valor de manera explícita. Los overrides CSS arbitrarios y el comportamiento en producto siguen en seguimiento. [Integración y validación preliminar](../research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md)
