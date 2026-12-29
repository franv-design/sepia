# Registro de IA

## Task 001 · Inicialización

Codex integró la plantilla oficial de shadcn/ui y compuso el playground. El repositorio de trabajo se sincronizó primero con el commit inicial de documentación. El acceso directo al registro de shadcn/ui quedó bloqueado por la política de red del entorno y se reprodujo el registro Maia con el código oficial etiquetado. El acceso a Google Fonts por HTTP también quedó bloqueado y la aplicación carga las familias originales desde archivos locales. El procedimiento y las versiones se recogen en [las decisiones técnicas](DECISIONS.md).


## Task 002 · Auditoría inicial

Codex inspeccionó la implementación local y contrastó los criterios aplicables con documentación oficial. Los resultados y sus referencias se recogen en el [informe de auditoría](audit/README.md). La revisión fue estática. Los resultados funcionales de Task 001 se citan como antecedente y las pruebas de renderizado, tecnologías de asistencia y evaluación con usuarios quedan pendientes.

## Task 003 · Exploración de la arquitectura de tokens

Codex comparó tres contratos de tokens y tres modelos de preferencias, inspeccionó los exports y la captura de Figma, calculó contrastes sRGB y especificó el experimento de Button. La asignación de capas de Figma, los contrastes renderizados y las pruebas de interacción quedan pendientes. Las hipótesis y decisiones para revisión humana están en [OPEN_DECISIONS.md](architecture/OPEN_DECISIONS.md).


## Task 004A · Button Interaction Lab

La revisión humana aprobó ocho hipótesis para el laboratorio. Codex registró los ADR, implementó la ruta con Button Maia compartido y acotó la pintura experimental a sus muestras. La guía recoge cómo reproducir las comparaciones y el alcance de las pruebas. [Button Interaction Lab](experiments/BUTTON_LAB.md)


## Task 004A.5 · Feedback de interacción aprobado

Codex ajustó el desplazamiento inicial del Adaptive Candidate a 1 CSS px, recalculó los contrastes de la paleta implementada y registró la configuración aprobada. Proposal D se mantiene como dirección de diseño. En esa revisión todavía faltaba el mapa cromático de la propuesta. [Button Interaction Lab](experiments/BUTTON_LAB.md)


## Task 004A.4 · Balanced Primary

Con el mapa aprobado por el diseñador, Codex aplicó Proposal D a Primary del Adaptive Candidate, conservó la asignación previa como comparación y recalculó sus contrastes. Queda pendiente comprobar la percepción de la profundidad y los estados. [Button Interaction Lab](experiments/BUTTON_LAB.md)


## Task 004A.6 · Variantes restantes

Codex amplió el laboratorio a Outline, Ghost y Link, con una composición de las seis variantes, un ejemplo de navegación real y contrastes calculados. La guía distingue la referencia de Figma de las decisiones exploratorias y recoge la ratificación humana de las tres primeras variantes. [Button Interaction Lab](experiments/BUTTON_LAB.md)


## Task 004A.7 · Outline, Link y foco

Codex aplicó los colores aprobados y añadió los ajustes experimentales de foco y el caso de recorte. Los cálculos de contraste y los límites de validación se documentan en la guía. [Button Interaction Lab](experiments/BUTTON_LAB.md)

## Task 004B · Consolidación del diseño de Button

Codex integró la fuente local, amplió la matriz y registró las comprobaciones en Chrome headless. La simulación al 200% reveló que en `xs` la línea puede superar la altura fija. Se documentaron opciones para una revisión posterior y los límites de la evaluación. [Especificación de Button](specifications/BUTTON.md)

## Task 004C · Validación técnica de Button

Codex incorporó Playwright y axe-core, comparó las dos muestras y documentó un fallo de reflow reproducible. Contrastó los resultados automáticos con capturas del laboratorio y dejó registradas las limitaciones de las simulaciones tipográficas, táctiles y del sistema. [Informe](validation/BUTTON_REPORT.md)

## Task 004D · Resiliencia adaptativa

Codex implementó las comparaciones de crecimiento, reflow, recorte, pulsación y objetivos en el laboratorio. Reutilizó Playwright para medir geometría y operación y conservó las aserciones fallidas de 004C. Las métricas se obtuvieron en Chrome headless. El zoom real, la tecnología de asistencia, los dispositivos físicos y la evaluación con usuarios quedan pendientes. [Informe](validation/BUTTON_RESILIENCE_REPORT.md)

## Task 004D.1 · Borde y profundidad de Button

Codex trasladó la decisión de revisión visual a la capa de pintura del candidato, comparó capturas antes y después y añadió una regresión que lee píxeles en el centro del borde superior. La comprobación de colores forzados se ejecutó por emulación. [Comparación](experiments/BUTTON_LAB.md#task-004d1--borde-y-profundidad)

## Task 004E · Adopción de las mejoras de Button

Codex promovió las soluciones aprobadas en el laboratorio, mantuvo las referencias reproducibles y distinguió la regresión del candidato de la caracterización del desbordamiento original. Actualizó los hallazgos y preparó preguntas para Selection Lab. Las pruebas automatizadas se realizaron con Chrome headless y las validaciones manuales y con usuarios siguen abiertas. [Síntesis](research/BUTTON_RESEARCH_SUMMARY.md)

## Task 005A.1 · Selection Lab

Codex implementó el laboratorio local sobre las primitives de Radix y añadió comprobaciones de interacción, pintura y contraste. La rama disponible partía de Button Lab. Para suministrar una comparación equivalente, creó un candidato de control con la misma pintura persistente y sin la capa Sand. Se documentaron las referencias históricas que faltan y el contraste de foco con Sand/300. [Experimento y límites](experiments/SELECTION_LAB.md)

## Task 005A.2 · Selection Visual Refinement

Codex implementó los valores aprobados, conservó la configuración inicial de 005A.1 como comparación y amplió las mediciones de contraste y reflow. Documentó los pares Sand/400 con Sand/100 y Sand/200 para revisión humana. [Hallazgos](audit/FINDINGS.md#task-005a2--selection-visual-refinement)

## Task 005A.3 · Selection Contrast Improvement

Codex aplicó Sand/500 a los roles locales aprobados, conservó 005A.2 como comparación con Sand/400 y añadió Neutral/50 como superficie de medición. La actualización de hallazgos distingue los pares comprobados de la evaluación perceptiva y contextual pendiente. [Mediciones](experiments/SELECTION_LAB.md#task-005a3--contraste-contextual)

## Task 005A.5 · Disabled State Consolidation

Codex trasladó al candidato la decisión visual aprobada, mantuvo las variantes atenuadas como referencia y conservó el estado Radix al alternar Disabled. Añadió Sand/200 al selector de superficies para reproducir el contraste del contexto más oscuro solicitado y comprobó los valores y la geometría con Playwright. La revisión perceptiva y las pruebas en configuraciones reales de asistencia quedan pendientes. [Hallazgos](audit/FINDINGS.md#task-005a5--disabled-state-consolidation)

## Task 005A.6 · Cross-component Disabled Harmonization

Codex alineó las dos responsabilidades de color en un módulo local de los laboratorios, conservó la paleta histórica de Button en un control de comparación y amplió la inspección de contraste al trazo de los iconos. Las comprobaciones de Chrome cubren pintura, geometría y contenido en los ocho tamaños. La evaluación perceptiva de Link y las comprobaciones con tecnología de asistencia quedan pendientes. [Hallazgos](audit/FINDINGS.md#task-005a6--cross-component-disabled-harmonization)


## Task 005B.1 · Form Controls Lab

Codex auditó los wrappers instalados, implementó el comparador y documentó los resultados de Playwright y axe-core. La revisión humana deberá evaluar la percepción de los estados, el uso con tecnologías de asistencia y la posible promoción de roles al contrato global. [Form Controls Lab](experiments/FORM_CONTROLS_LAB.md)

## Task 005B.2 · Form Controls Interaction & Validation Refinement

Codex aplicó las decisiones de interacción al candidato local, añadió contextos de color de error y amplió las mediciones del comparador y la cobertura Playwright. La revisión perceptiva y las pruebas con tecnologías de asistencia y preferencias reales del sistema siguen pendientes. [Hallazgos](audit/FINDINGS.md#task-005b2--interacción-y-validación)

## Task 005B.4 · Armonización de interacción

Codex implementó los colores aprobados y reutilizó roles cromáticos en ambos laboratorios, añadió una matriz de SelectItem y verificó los resultados con Playwright en Edge. Se documentó la coincidencia entre Hover y Muted, el objetivo voluntario de texto Disabled sobre Sand/200 y la falta de asignaciones completas para las alternativas históricas de SelectItem. Quedan pendientes las pruebas de producto y la evaluación con personas. [Hallazgos](audit/FINDINGS.md#task-005b4--armonización-de-interacción)

## Task 005B.4.1 · Estrategias cromáticas independientes

Codex recuperó Sand como configuración predeterminada de Selection Lab, dejó Neutral disponible como referencia histórica y actualizó las mediciones de adyacencia y las comprobaciones del restablecimiento. La decisión visual procede de la revisión humana de diseño. [Hallazgos](audit/FINDINGS.md#task-005b41--regresión-de-las-state-layers-sand)

## Task 005B.5 · Validación técnica de Form Controls

Codex comparó estilos computados, geometría, flujo de envío, árbol accesible y preferencias en Edge. Añadió pruebas complementarias para condiciones independientes, captura de estilos y reflow en Standard Light. La evidencia detectó el desbordamiento de la composición Maia y una discrepancia entre la selección visual y aria-selected en Radix. La revisión manual con tecnología de asistencia y personas queda pendiente. [Metodología y resultados](experiments/FORM_CONTROLS_VALIDATION_REPORT.md)

## Task 005B.6 · Reflow, interoperabilidad y Foundations

Codex reprodujo el desbordamiento, acotó localmente el tamaño de las muestras Maia y añadió pruebas de hidratación y de selección confirmada con captura de envío. Comparó bundles de Radix y fuentes públicas para documentar la motivación del atributo ligado al foco y las limitaciones de las alternativas. Sintetizó decisiones humanas, evidencia y requisitos para Task 006. La interoperabilidad con lectores de pantalla y la investigación con personas permanecen pendientes. [Resultados](experiments/FORM_CONTROLS_VALIDATION_REPORT.md#task-005b6--resolución-técnica-y-estado-de-adopción)

## Task 006A.1 · Token Requirements & Responsibility Mapping

Codex contrastó wrappers, módulos CSS y composiciones de los laboratorios con las decisiones humanas y los resultados de validación previos. Registró consumidores, acoplamientos y preguntas de investigación para Foundations. La comprobación de esta tarea fue estática. Los resultados de navegador, AT y percepción conservan el alcance de sus informes. [Auditoría](research/TOKEN_REQUIREMENTS.md)

## Task 006A.X · Global Integration Preview

Codex trasladó al contrato global los estados estudiados y fijó los wrappers previos dentro de los laboratorios históricos. La revisión de la integración combina estilos computados, entradas reales con teclado y puntero, capturas, Playwright y axe-core. Las decisiones provisionales y las comprobaciones perceptivas, de tecnología de asistencia y de alcance de portales se registran en el informe. [Informe](experiments/GLOBAL_INTEGRATION_PREVIEW.md)

Codex reprodujo la discontinuidad de las esquinas de Active a escala fraccionaria, unificó la pintura del botón y amplió las pruebas de geometría, foco y preferencias. La evidencia usa Chrome con zoom CSS y preferencias emuladas. [Corrección y capturas](experiments/GLOBAL_INTEGRATION_PREVIEW.md#corrección-geométrica-de-active-en-button)

## Task 006A.3.3 · Surface & Content Roles

Codex implementó el rol de superficie operativa aprobado, auditó los consumidores activos y añadió al laboratorio una variación local por superficie. El menú del fixture recibe sus asignaciones directamente en el portal. Se contrastaron las 17 entradas del inventario de 006A.3.1 y 006A.3.2 con sus antecedentes. La procedencia y ratificación individual quedan pendientes del acta original. [Contrato y evidencia](architecture/SEMANTIC_ROLE_ARCHITECTURE.md)

## Task 006A.3.7 · Semantic Role Architecture Consolidation

Codex migró el contrato activo, extrajo el inventario de las declaraciones CSS y comprobó los roles con overrides controlados en Edge. La evidencia del borde compara el fixture de producción con el valor anterior aplicado localmente. El registro distingue las instrucciones humanas disponibles de las actas originales pendientes de localizar. [Contrato y validación](architecture/SEMANTIC_ROLE_ARCHITECTURE.md)

Tras un fallo de compilación en desarrollo, el padding horizontal de Button se trasladó a su CSS de componente. Turbopack recibía una referencia CSS inválida cuando Tailwind interpretaba el guion bajo de la variable privada dentro de los valores arbitrarios. Se verificaron la compilación local con Next dev, tres pruebas de integración en Edge, ESLint y el build de producción.

## Task 006A.4 · Portal Context Architecture Research

Codex implementó el fixture aislado, cotejó la API oficial con los paquetes instalados y comparó las tres estrategias en Edge. Se corrigieron dos problemas en las pruebas durante la investigación. El selector de estrategia necesitaba una etiqueta explícita para la consulta exacta por nombre. La medición geométrica del Trigger abierto necesitaba un localizador DOM porque Radix oculta el Trigger del árbol de accesibilidad durante la apertura. El acta registra los siete enunciados confirmados por el usuario. La recomendación experimental queda sujeta a revisión humana y a validación en composiciones de destino. [Informe](experiments/PORTAL_CONTEXT_RESEARCH.md)

## Task 006A.4–006A.7 · Consolidación de contexto, interacción y componentes

Se revisaron las decisiones humanas, las foundations y las composiciones activas. Se migraron las medidas de foco y de capa de selección a tokens semánticos, con verificación de sus consumidores en el laboratorio existente. La auditoría A7 recoge dependencias locales y queda pendiente de revisión humana. Las observaciones de Portal Context Research se integraron como evidencia experimental.

## Task 006A.8–006A.9 · Preparación y revisión de arquitectura

Se añadieron un modelo tipado local, identificadores en línea y portados, y un fixture de Select dentro de Dialog en el laboratorio existente. En el árbol inicial ya estaban los cambios 006A.4–006A.7. Se conservaron el ensayo de portales por valores, los mappings activos, la paleta y las referencias históricas. La geometría de foco de 3 px y la tipografía monoespaciada son diagnósticas. La lectura de CSS computado y la emulación cubren los casos enumerados en el informe. La equivalencia de herencia CSS arbitraria, el comportamiento con tecnologías de asistencia y la ratificación humana siguen pendientes. [Informe de cierre](architecture/ARCHITECTURE_READINESS_REPORT.md)

## HC.1.3 · High Contrast experimental

Codex cotejó la exploración HC-B con el código consolidado, implementó la comparación sobre los componentes compartidos y añadió pruebas de pintura, hit testing, geometría, foco, portal y preferencias. Se calculó el contraste por luminancia sRGB y se registraron la coincidencia entre Destructive y su Hover y las combinaciones de estrés por debajo de los objetivos voluntarios. La escala de la pintura se ensaya en una capa decorativa y sobre el contenido existente. [Informe del laboratorio](experiments/HIGH_CONTRAST_LAB.md)

### Refinamiento de Standard Light

Codex actualizó los roles consumidos por Button, los medidores de los laboratorios y las pruebas de regresión. Calculó los ratios sRGB y documentó el margen de Destructive y los límites contextuales de Ghost. La evaluación perceptiva de las superficies de estrés sigue pendiente de revisión humana.

## HC.1.4 · Consolidación de la investigación

Codex documentó la revisión humana suministrada, contrastó el registro histórico de Figma con el código y verificó la última iteración de Standard Light. Lint, TypeScript y build pasaron con npm porque pnpm no estaba en PATH. La regresión de Edge obtuvo 79/80 y la repetición diagnóstica de Popper, 8/9. La causa de la medición intermitente queda pendiente. El trabajo se limitó a documentación y verificación. [Informe HC.1](research/HIGH_CONTRAST_RESEARCH_REPORT.md)

## HC.1 · Diagnóstico técnico de Popper

Codex instrumentó temporalmente la prueba para registrar 30 aperturas y desplazamientos. La traza identificó el transform de apertura del menú como causa de la lectura inicial desviada. La prueba espera el fin de esa animación y conserva sus comprobaciones de scroll, alineación y recorte. La observación de movimiento reducido en el fixture quedó asociada al seguimiento de preferencias. [Evidencia, intervención y regresión](research/HIGH_CONTRAST_RESEARCH_REPORT.md#diagnóstico-de-popper-y-corrección)


## HC.2.3–4 · Consolidación e integración de High Contrast

Codex trasladó el mapping y los estados operativos a CSS compartida, integró Balanced y propagó el binding adaptativo a tres portales. La prueba de envoltura de Button conservó el padding de icono y cambió un selector de hijo directo. La cara escalable queda como candidata para revisión. Durante la implementación se corrigieron la tokenización de una utilidad Tailwind, la precedencia de la CSS de Motion y la interacción del trazo interior con el reset de Radix. [Evidencia y limitaciones](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md)


## HC.2.5 · Refinamientos

Codex incorporó la comparativa de escala y probó la cobertura del relleno mediante diferencias de píxeles con y sin tinta. El ensayo con contenido separado en un botón ancho motivó limitar el retroceso del plano de pintura. Se trasladó el trazo de SelectContent al exterior y se descompuso una aserción de outline para cubrir el color, el estilo y el grosor en Chrome y Edge. [Evidencia](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md#hc25--revisión-humana-y-refinamiento)


## HC.3.2 · Integración contextual de producto

A partir de la ratificación humana del 14 de diciembre de 2026 indicada en el encargo, se registró el cierre de HC.2. Se consultaron las referencias oficiales y el registry de shadcn/ui. La asistencia implementó la demo con composición local, componentes Radix existentes, datos reproducibles y automatización Playwright y axe.

En la primera ejecución, el localizador de Tooltip detectó dos instancias durante la transición entre acciones. El selector quedó vinculado al nombre de la acción esperada. Otro caso comparó un borrador con el valor anterior a Enter durante la composición simulada, aunque el navegador ya había insertado un salto de línea. La prueba de cancelación del puntero ahora compara el valor tras la composición. En Edge, la prueba del modelo espera a que el movimiento de foco de Radix termine antes de confirmar. La verificación con IME real, AT, paletas del sistema y participantes queda pendiente. [Informe](research/CONTEXTUAL_PRODUCT_INTEGRATION.md)

En el refinamiento de HC.3.2 se registró la revisión de HC-AD06 a 0,96 y se añadió una prueba del historial a 320 CSS px. La captura con Forced Colors emulado detectó que Chromium insertaba un fondo blanco detrás del título seleccionado. Se corrigió el ajuste del color en esa fila con el par del sistema SelectedItem y SelectedItemText y se volvió a inspeccionar la captura. [Refinamiento](research/CONTEXTUAL_PRODUCT_INTEGRATION.md#refinamiento-de-interacción)

## HC.3.3A · Auditoría técnica contextual

Codex aplicó la configuración privada al historial y habilitó el desplazamiento al campo de mensaje cuando recibe foco desde Reintentar o Regenerar. En las primeras pruebas se enviaron teclas consecutivas antes de que Radix terminara el movimiento de foco. La prueba de Select espera la opción enfocada antes de confirmar. La prueba de radio mantiene la flecha pulsada hasta que se aplica el valor, con la pulsación breve anotada para evaluación física. Se recogieron evidencia del árbol de Chromium, informes completos de axe, medidas de contraste y sondeos de geometría. La evaluación con AT y participantes queda pendiente. [Informe](research/CONTEXTUAL_ACCESSIBILITY_REPORT.md)

## HC.3.4 · Cierre documental y preparación para beta

La IA contrastó las decisiones vigentes con el código y los informes, incorporó la revisión experta HC.3.3B comunicada por el responsable del proyecto y consolidó el alcance de beta y los hallazgos abiertos. Las cifras proceden de HC.3.3A. El trabajo se limitó a ocho documentos Markdown, con comprobación estática y sin nuevas ejecuciones funcionales. [Resumen de cierre](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md#hc34--cierre-y-preparación-para-beta)

## LCL.2 · Exploración funcional

Codex implementó el preset experimental y sus consumidores en Playground y chat. La primera prueba de valores computados encontró que `text-sm` prevalecía sobre el interlineado de la candidata en el formulario. Se corrigió la precedencia de la regla de lectura y se conservó la comprobación dirigida. La valoración de los cambios en comprensión y densidad queda pendiente de investigación con participantes. [Decisiones](DECISIONS.md#lcl2--exploración-funcional) · [Hallazgos](audit/FINDINGS.md#lcl2--exploración-funcional)

La primera pasada dirigida en Edge agotó la espera de la respuesta simulada en un caso histórico al ejecutarse junto a Chrome. En solitario, ese caso pasó y una comprobación de axe capturó los controles de Preferencias durante el cierre animado del diálogo. La prueba espera ahora a que el diálogo desaparezca antes de medir el estado cerrado.

### Refinamiento de LCL.2 · LCL-AD05

Codex aplicó la decisión ratificada al chat con los grupos de radios existentes y vinculó la composición estructurada local a Presentation. El Playground conserva la comparación por dimensión. Las pruebas verifican la activación y restauración en el chat, su combinación con preferencias independientes, el portal de Preferencias y la conservación del estado. La revisión experta de la candidata y la evaluación con participantes siguen pendientes. [Decisión y guía de revisión](DECISIONS.md#lcl-ad05--unified-cognitive-experience-configuration)

## LCL.3 · Consolidación y validación

Codex incorporó la valoración experta comunicada por el responsable del proyecto, contrastó los valores con el CSS y ubicó los controles de investigación junto al Playground. La aserción inicial de jerarquía buscaba un encabezado en la conversación breve de ejemplo. Se trasladó a «Programa de la sesión», que contiene secciones. Se inspeccionaron capturas a 320 CSS px, incluidas las acciones con Forced Colors emulado. [Evidencia y límites](audit/FINDINGS.md#lcl3--consolidación-y-validación)

Las ejecuciones concurrentes agotaron la espera de cinco segundos de «Respuesta lista» en el recorrido histórico de teclado a 320 CSS px. El caso High Contrast Light pasó aislado. Se amplió a diez segundos esa espera de prueba para la revelación progresiva de la respuesta simulada.

## LCL.4A · Accessibility Release Gate

Se inspeccionó la implementación instalada de Radix Select y se contrastó con WAI-ARIA y APG. Playwright, CDP y axe aportaron evidencia nueva en Chrome y Edge. Se documentó la incidencia de contraste de la primera corrida de Chrome y las dos repeticiones posteriores. Los resultados describen DOM, árbol de Chromium, foco de teclado y reglas de axe. La revisión de anuncios y navegación virtual requiere ejecutar el protocolo con NVDA. [Evidencia y protocolo](audit/FINDINGS.md#lcl4a--accessibility-release-gate)

## LCL.4B · NVDA y preparación para beta

Codex consolidó el registro aportado por el responsable, revisó código, decisiones, informes y pruebas y contrastó F01 con W3C. La IA no ejecutó NVDA ni observó el cursor virtual en esta intervención. La vuelta en A fue inconcluyente y la repetición de C carece de locución registrada. Se distinguieron la evidencia histórica, el test que espera una infracción de axe y las comprobaciones locales de esta revisión. [Informe de NVDA](research/NVDA_VALIDATION_REPORT.md) · [Evaluación de beta](research/BETA_READINESS_REPORT.md)

## BR.1 · Consolidación

Codex retiró D, localizó Dialog, reprodujo el fallo de Badge y ajustó contraste, foco y superficies Disabled. Una primera ejecución detectó una expectativa inglesa omitida en adaptive-readiness. Se corrigió y se repitió la regresión. El episodio del chat sigue sin causa demostrada. No se ejecutó NVDA ni se validaron preferencias físicas. [Método, resultados y límites](research/BETA_FOUNDATION_CONSOLIDATION.md)

### Ajuste posterior de Badge

Codex compartió estilos con Button default y alineó el orden de las variantes en Playground. La comparación de estilos calculados detectó una diferencia de 1 px entre borde y padding. Se compartió también la regla de compensación. [Mediciones actualizadas](research/BETA_FOUNDATION_CONSOLIDATION.md#ajuste-posterior--badge)

Por decisión de diseño se recuperó la altura de 20 px de Badge. Se adaptó la prueba para distinguirla de los 36 px de Button default.

### PC.1 · Public Launch Strategy

La IA contrastó las decisiones aprobadas por el autor con el brief, los hallazgos y los informes de validación. Documentó la sustitución del requisito de Standard Dark de BR.1 y propuso criterios de recuento para los objetivos orientativos. La revisión fue documental. No se realizaron nuevas pruebas de accesibilidad ni se autorizó la publicación.

## PC.2.4a ? 15 de diciembre de 2026

La IA implement? [Sepia Visual Lab](SEPIA_VISUAL_SYSTEM.md), presets exploratorios y pruebas de Playwright. Consult? registros y extractos indexados ante bloqueos de acceso directo. Corrigi? la saturaci?n del control de densidad y selectores ambiguos de las pruebas. Next regener? tipos obsoletos de /lab/dark al iniciar desarrollo. Pasaron lint, typecheck, build y dos pruebas en Chrome de producci?n. Las rutas existentes respondieron HTTP 200. Diez pulsaciones de densidad hasta actualizaci?n del DOM tardaron 42?127 ms incluyendo automatizaci?n. No se midieron fotogramas ni se ejecut? toda la suite hist?rica. Pendientes revisi?n art?stica, Figma, tecnolog?as de asistencia y evaluaci?n humana.

### PC.2.4a ? Edge Definition y Multi-pigmentation

Se separ? la apariencia de la geometr?a, se migr? JSON v1 a v2 y se validaron filtros, gradientes y descargas. Tras corregir un error inicial de JSX pasaron lint, typecheck, build y las cuatro pruebas de Sepia en Chrome. En una medici?n previa, 1918 filtros individuales aplicados con radio y variaci?n altos tardaron hasta 3,1 s por cambio. Se estabilizaron identificadores y agruparon ediciones. En una prueba final de 12 eventos r?pidos hasta radio 12 sin variaci?n hubo una actualizaci?n de la etiqueta del SVG en unos 611 ms incluyendo eventos y dos cuadros. No son mediciones comparables ni garant?as de rendimiento. Figma sigue pendiente.

### PC.2.4a · Retirada del desenfoque

Se retiraron controles, temporizador y filtros SVG. Se actualizaron la migración y las pruebas de compatibilidad y exportación.

## PC.3.2b · 16 de diciembre de 2026

Codex implementó la [candidata de Sepia](PUBLIC_EXPERIENCE.md), conectó los consumidores durante la navegación interna y añadió pruebas. La revisión de teclado detectó contornos al borde del viewport. Se añadió margen de desplazamiento y se corrigió el recuento de la prueba para excluir el control auxiliar de Radix con tabindex negativo. Chrome y axe aportan evidencia parcial. Quedan pendientes revisión humana, pruebas con participantes y autorización de publicación.

## 16 de diciembre de 2026 · Public App Shell

Codex consolidó la navegación y el diálogo, aisló los ajustes de exploración y añadió la selección bilingüe al pie y pruebas de continuidad. La primera auditoría de contraste del chat al cerrar el panel dio un aviso que no se reprodujo al repetirla. Se espera al cierre antes de medir. La regresión de Badge reveló que el estilo de foco del shell afectaba a los enlaces de componentes. Se restringió a enlaces sin data-slot. La revisión de traducciones, el uso con lectores de pantalla y las pruebas con participantes siguen pendientes. No se ha publicado.

La prueba con almacenamiento bloqueado detectó que los metadatos estáticos podían reemplazar el título traducido durante la navegación. Se consolidaron título y descripción en la composición pública, manteniendo robots en Home y la descripción previa en los laboratorios.

Se corrigieron los enlaces de Home a laboratorios internos y el uso de un selector HTML en el pie. Las pruebas comprueban los destinos locales, el teclado y el portal de Select. Se aisló el proveedor de temas en los laboratorios.

## 17 de diciembre de 2026 · PC.3.3a

Codex adaptó el Playground a Explorar, integró notas bilingües a partir del código y los informes internos y actualizó las regresiones de navegación. La revisión de estructura detectó y corrigió la posición de Research en la cuadrícula. La selección editorial de Checkbox es provisional. No hubo validación nueva con lectores de pantalla ni participantes.

Codex simplificó los controles locales y amplió las fichas en ambos idiomas. Al revisar Input corrigió una descripción que confundía el placeholder del campo deshabilitado con un valor guardado. Las notas siguen pendientes de revisión editorial.

Se corrigió el uso de casillas nativas en los controles de Explorar. Las tres opciones reutilizan Checkbox y Label mediante Choice. La regresión comprueba el componente compartido, la activación por etiqueta y teclado y la reducción de movimiento impuesta por el dispositivo.

## 17 de diciembre de 2026 · Exploración del hero de Sepia

Codex integró el SVG original 445105922 como fondo estático a sangre en /sepia. El recorte y la posición de las superficies opacas quedan pendientes de revisión humana. Pasaron tres pruebas de experiencia pública en Chrome. Se revisó la composición entre 320 y 1440 px y la sincronización de los interruptores con teclado. La revisión visual no acredita conformidad ni valida la carga cognitiva con participantes.

En la segunda exploración, el autor pidió separar el bloque editorial de los bordes, redondearlo y sustituir la comparación de contraste. Codex propuso una muestra de lectura con tres tamaños locales. Se probaron con teclado en cinco anchos de 320 a 1440 px y pasaron las tres pruebas de experiencia pública seleccionadas. La comprensión de la muestra queda pendiente de revisión humana.

## Visual Lab · Comparación de familias

Codex separó escala, agrupación y cortes de región por familia. El resto de los ajustes se comparte. Las cinco pruebas de Sepia pasaron en Chrome. El JSON reconstruido con la semilla 445105922 produjo un SVG idéntico byte a byte al original. Los valores que no afectan a la exportación transparente aleatoria, como el fondo oculto, se tomaron de la configuración inicial. La elección de las variantes queda pendiente.

## Hero · Selector de patrones

Codex sustituyó la muestra de lectura por los tres SVG v1 del autor. La transición de escala y opacidad actúa sobre capas completas porque las exportaciones tienen cantidades distintas de células. Cuatro pruebas de experiencia pública pasaron en Chrome. Se comprobó también que el ajuste local de movimiento reducido desactiva la transición con High Contrast y Structured Clarity. El efecto perceptivo queda pendiente de revisión humana.

## 17 de diciembre de 2026 · PC.3.6a · Inventario de Explore

Codex contrastó documentación, código y pruebas existentes para preparar la [matriz de Foundations y Research](EXPLORE_EDITORIAL_INVENTORY.md). Distinguió revisiones sucesivas de Badge, la muestra histórica del hero y los límites de la evidencia con NVDA. La estructura, las traducciones propuestas, el inventario derivado y el plan requieren revisión humana. Auditoría estática sin ejecutar pruebas de producto, medir estilos, validar con participantes ni modificar la implementación.

## 17 de diciembre de 2026 · PC.3.6b · Muestra de Explore

Codex implementó el [recorrido bilingüe](EXPLORE_EDITORIAL_SAMPLE.md), la extracción cromática y las comprobaciones dirigidas. La revisión visual a 320 px reveló fragmentación de los identificadores y motivó una fila propia. Las primeras pruebas usaban una lista que cambiaba al desplegar grupos y comparaban dos representaciones CSS del blanco como cadenas distintas. Se corrigieron los localizadores y la normalización del blanco. Pasaron 18 pruebas en Chrome local. Quedan pendientes revisión humana, otros entornos y evaluación con participantes.

## 17 de diciembre de 2026 · PC.3.6b.2 · Foundations

La verificación final de Codex amplió la prueba de teclado de los ocho apartados y la comparación de fondos fijos. Pasaron los 20 casos dirigidos en una sola ejecución en Chrome.

Codex desarrolló la documentación bilingüe, el índice contextual, la ampliación del inventario y las pruebas de [Foundations](EXPLORE_FOUNDATIONS_DOCUMENTATION.md). Corrigió un error de sintaxis al separar Research y un localizador que cambiaba al desplegar los detalles. La primera ejecución contra 127.0.0.1 no mostró el estado interactivo esperado. Se repitió en localhost. La regresión de experiencia pública detectó una mención al esquema aplazado y la descripción imprecisa de la capa de Dialog. Se retiró la mención y se documentó la opacidad. Las traducciones y correspondencias con Figma son propuestas para revisión del autor.


## BR.2B · Standard Dark D

A petición del diseñador se trasladó la paleta D al contrato cromático global. Se eliminaron del laboratorio las alteraciones de interacción de los botones reales. La IA adaptó pruebas de color y añadió una comparación geométrica en Playground. Solo se comprobaron estáticamente los alias y la sintaxis de las pruebas. Pendientes build, regresión en navegador y revisión perceptiva.


### BR.2B · Inversión de saltos cromáticos

Se revisaron las transiciones de Standard Light y se invirtieron en Dark manteniendo la geometría. El cálculo estático sobre 88 pares sólidos pasó en Node. Se ajustaron tinta destructiva, enlace, selección y trazo activo. Ver STANDARD_DARK_D.md. Quedan pendientes la inspección de la pintura efectiva y la ejecución de Playwright.

### BR.2B · Refinamiento cromático para revisión visual

La IA calculó los contrastes de las alternativas solicitadas, propuso Terracota/300 frente a /500 y /400 por su contraste sobre Neutral/800, y adaptó Secondary con inversión de tinta. Actualizó los tokens, selectores compartidos, muestras estáticas y pruebas dirigidas sin alterar geometría. Pasó el script de 97 pares sólidos en Node y la comprobación sintáctica de la prueba Playwright; quedan pendientes build, regresión y revisión visual en el navegador. No se concluye conformidad WCAG ni se ratifica la versión.

### BR.2B · Inset de Active en Dark

La IA incorporó los tres valores solicitados al contrato cromático y actualizó las comprobaciones dirigidas. La ejecución en Node identifica y documenta 2 pares por debajo de la meta de 3:1 (Primary y Ghost), y 97 de 99 que la alcanzan. La prueba de color mantiene visibles esas excepciones de revisión; no acredita el feedback perceptivo. Sintaxis de Playwright comprobada, ejecución en navegador pendiente.

**Ajuste posterior:** Secondary inset pasa a Sand/600; se actualizan las pruebas y se informa explícitamente la tercera excepción de contraste. Node: 96/99 pares alcanzan su objetivo. Sintaxis Playwright comprobada, pintura real pendiente.

## BR.2C · Validación de Standard Dark · 2026-12-18

La IA amplió el validador de pares y contrastó los resultados con Chrome, Playwright y axe. Detectó un rótulo de laboratorio con contraste insuficiente, cuatro metas internas pendientes y un fallo previo en Secondary Active de HC Light. Los sondeos de navegador son parciales y la percepción sigue pendiente de revisión humana. Se conservaron los colores y los specs originales. Véase el [informe y la matriz](research/STANDARD_DARK_VALIDATION_REPORT.md).

### BR.2D · 18 de diciembre de 2026

Codex conservó la paleta manual y el rótulo ya corregido, implementó la dirección de Active, ajustó la cascada de HC Light y amplió la matriz y las regresiones. La primera corrección de tinta no cubría el fondo Hover con movimiento reducido. Un sondeo adicional reveló la combinación, corregida y cubierta por una prueba específica. También se observó contacto táctil sin :active y una medición anterior al montaje de SelectValue. [Informe y límites](research/STANDARD_DARK_VALIDATION_REPORT.md). La valoración perceptiva y la decisión final corresponden al diseñador.


### BR.3 · 18 de diciembre de 2026

La persona responsable fijó Neutral/900, los objetivos de contraste y la conservación cromática de los esquemas previos. Codex propuso el resto del mapping, trasladó los valores existentes a primitivos, adaptó ámbitos y referencias, generó el inventario y amplió las pruebas. La primera solución de especificidad dejó ganar a Hover en Primary Dark y Secondary Light. La medición del navegador permitió corregir la resolución local de tinta. También se corrigieron supuestos de serialización CSS y expectativas históricas de Dark. [Informe y evidencia](research/HIGH_CONTRAST_DARK_REPORT.md). La validación combina cálculo estático, pruebas de Chrome y composición uniforme. No establece percepción humana, conformidad completa ni aprobación cromática de la propuesta.

### BR.3A · 18 de diciembre de 2026

A partir de la paleta aprobada por el diseñador, Codex conservó Sand/300 ya presente en Secondary Active, conectó los roles privados de Destructive y la tinta de Outline, y reutilizó el borde semántico como relleno. Corrigió la prioridad de tinta Destructive y comprobó las muestras compartidas sin duplicar estilos en Dark Lab. Actualizó la matriz y las pruebas de navegador. Lint, typecheck y build correctos, 116/116 objetivos HC Dark, 110/110 Standard Dark y 122/122 pruebas Playwright en Chrome. El sondeo inicial del panel HC Lab conservaba el límite Light. Al retirarlo solo en el DOM de prueba se verificaron los iconos y asChild en Dark. La coincidencia entre Invalid y Destructive Active requiere revisión visual, especialmente sin retracción. [Resultados y límites](research/HIGH_CONTRAST_DARK_REPORT.md#br3a--adyacencias-y-revisión-visual).

## BR.4 · Integración local · 18 de diciembre de 2026

Codex integró los cambios de presentación y navegación de main con BR.2 y BR.3. Detectó que las pruebas asumían políticas incompatibles de esquema. El autor eligió el cambio manual por visita. Se ajustaron los escenarios a ese flujo, conservando las comprobaciones de Light ante preferencias del sistema y temas anteriores.

La primera ejecución pasó 141/145. Se corrigieron la clasificación del inventario Light, los destinos de Button y Form Controls y la espera de retorno de foco tras cambiar el idioma. Sobre el build final pasaron lint, typecheck, inventario, contraste Standard Dark (110/110), High Contrast Dark (116/116) y Playwright en Chrome (145/145, tres workers). La navegación interna mantuvo Oscuro entre portada, Explorar y Chat. Una recarga volvió a Claro sin escribir el tema en localStorage. La validación queda limitada a los escenarios ejecutados.

## 20 de diciembre de 2026 · Revisión pública

El autor definió las áreas, las restricciones cromáticas y el alcance de revisión. Codex inventarió enlaces en Chrome, reorganizó las vistas y textos ES/EN y amplió el generador y las pruebas. La primera comparación de cadenas CSS confundía abreviaturas y mayúsculas con cambios de color. Se normalizó el hexadecimal. La comprobación de móvil detectó que el índice desplazaba el planteamiento de investigación. Se adelantó la introducción. Siguen abiertos el criterio visual sobre los portales Dark, el aislamiento virtual y los anuncios de Select. No se realizaron nuevas sesiones de NVDA ni estudios con participantes.

## 20 de diciembre de 2026 · Pruebas de las skills editoriales

El autor definió cinco responsabilidades y conserva la decisión editorial. Codex creó las skills en .agents/skills y comprobó las cinco con quick_validate.py. Tres agentes aplicaron las instrucciones en sesiones de solo lectura. Se cotejaron los resultados con las fuentes.

- research-storytelling propuso abrir con la marca persistente o con la capa compartida. En SELECTION_LAB, 2,42:1 y 3,41:1 comparan alternativas frente al foco. La distinción perceptiva sigue abierta.
- research-visualization reconstruyó los cuatro tamaños de BUTTON_RESILIENCE_REPORT, 004D. Las doce cifras de exceso del grupo coinciden con el registro. La tabla pública muestra dos tamaños. El 200 % era simulado.
- design-system-documentation separó la consulta local de Dark en app/explore-color.tsx del esquema de sesión en app/preference-session.tsx. La prueba de teclado propuesta queda sin ejecutar.
- evidence-review descartó garantizar aislamiento virtual a partir de Tab. En NVDA_VALIDATION_REPORT, LCL.4B C, falta locución en la repetición dirigida.
- documentation-review detectó que el enlace del chat en app/explore-research.tsx abre otra pestaña. Para conservar Structured Clarity conviene distinguirlo de la navegación interna en ambos idiomas.

Son propuestas derivadas de lectura de código e informes. No se repitieron pruebas de navegador ni de NVDA, ni se evaluó la comprensión con participantes. La validación no implica aprobación editorial.

## 21 de diciembre de 2026 · Refinamiento de Home

Con estructura y textos aprobados por el diseñador, Codex contrastó las fuentes, recuperó tres recortes originales de Figma, implementó la composición bilingüe y actualizó las regresiones. Detectó que la regla de lectura del chat podía heredar el espaciado enhanced del anfitrión al elegir Standard. Acotó la corrección a la muestra y comprobó el espaciado en las ocho combinaciones globales con movimiento reducido.

Lint, typecheck y build correctos. En producción local Chrome pasó 16 pruebas de public-experience y public-routes, incluidas comprobaciones con axe, teclado, sesión y foco del enlace de validación. En Standard Light se comprobó la coincidencia del fondo, la capa y el contorno entre la tercera casilla y el control con hover y foco visible. Sin desbordamiento de página en ES/EN a 320, 390, 768, 1024 y 1440 CSS px, con espaciado personalizado y tamaño raíz al 200 % por separado. Revisión visual con capturas de Playwright a 320 y 1440 en español. Browser no respondió. Pendientes zoom nativo, otros motores, nueva revisión con tecnologías de asistencia y participantes. Sin declaración de conformidad ni publicación.

## Research · 21 de diciembre de 2026

El autor definió el enfoque y los trece estudios. Codex cotejó registros y código, preparó las dos versiones, las figuras, las muestras locales y las regresiones. Los tres recortes recuperados de Figma coincidieron byte a byte con app/sepia/hc-a.png, hc-b.png y hc-c.png. Se reutilizan esos archivos. Las cuatro capturas nuevas proceden de la demo local con la interfaz de desarrollo oculta. [Fuentes y alcance](PUBLIC_EXPERIENCE.md#research--21-de-diciembre-de-2026).

Incidencias resueltas. Next dev ya estaba activo en 3000 y se aprovechó esa sesión. Se usó @playwright/test tras fallar la importación directa de playwright. Un error de sintaxis en la adaptación de la prueba de títulos impidió el primer arranque. Tras corregirlo pasaron 27 casos de Chrome, incluidos los 11 de chat-demo. Axe detectó texto atenuado en la ilustración de Maia. Se sustituyeron las etiquetas simuladas por Button e Input HTML deshabilitados, con el texto explicativo fuera de la atenuación. El sondeo adicional detectó enlaces con contraste insuficiente en Standard Dark y desbordamiento en ejemplos a 320 y 1024 con texto y espaciado ampliados. Se aplicó --link-foreground y se adaptaron columnas y espaciados al ancho del contenedor dentro de Research.

Resultado final en producción local. Lint, typecheck y build correctos. Chrome pasó 23 casos de research, public-experience, public-routes y explore-color. Incluye la migración de la raíz y los trece fragmentos, foco, teclado, cambio de idioma, estado local, preferencias, reducción de movimiento emulada y axe. La suite específica del chat se ejecutó antes de los últimos ajustes locales de Research. Revisión visual de los trece estudios en español mediante capturas a 320 y 1280. Sondeo ES/EN en Standard y High Contrast, Claro y Oscuro a 320, 390, 768, 1024 y 1440 CSS px con raíz al 200 % y espaciado ampliado sin exceso horizontal de los artículos. Axe acotado a Research a 1440 tras retirar esa simulación sin infracciones detectadas en esas ocho combinaciones.

Pendientes zoom nativo, otros motores, tacto físico, nueva observación con NVDA y evaluación con participantes. La simulación y las comprobaciones técnicas no acreditan eficacia perceptiva ni conformidad. Sin publicación, cambios de visibilidad ni reclasificación de riesgos.

## Design System · 21 de diciembre de 2026

Codex adaptó la documentación ES/EN de la raíz, las comparaciones de Foundations, la consulta del inventario y los bloques opcionales de Components. Conservó el contexto de sesión y aisló las comparaciones también en portales. La tarjeta queda limitada al ejemplo para mantener la superficie de referencia. Sin cambios en componentes compartidos, tokens ni Demo.

El inventario generado coincide con el CSS. Los 43 roles públicos son un subconjunto de los 58 históricos. Quedan fuera dos de Accent, cinco de Chart y ocho de Sidebar. Las variables privadas de estado y las opciones de laboratorio no amplían la referencia.

Se ajustaron las pruebas al encabezado nuevo, los dos extremos y los ámbitos de comparación. Se añadió cobertura de filtros, copia, persistencia de valores y portales. Typecheck coincidió con la regeneración de tipos de Next en una ejecución y pasó al repetirlo después del build. Lint y build correctos. En producción local Chrome pasó 43 de 44 casos dirigidos. En low-cognitive-load.spec.mjs línea 138 el diálogo del chat espera Neutral/800 en High Contrast Dark. El navegador muestra Black, coherente con --popover en semantic.css. La prueba y la Demo quedan intactas.

Revisión visual en Chrome y comprobaciones ES/EN con Structured Clarity en las cuatro combinaciones de esquema y contraste. Sin exceso horizontal del documento a 320, 390, 768, 1024 y 1440 CSS px con raíz al 200 % y espaciado ampliado. Axe en main a 1440 sin infracciones detectadas en esas ocho combinaciones tras retirar la simulación. Pendientes zoom nativo, otros motores, tacto físico, lector de pantalla y evaluación con participantes. Sin publicación ni afirmación de conformidad.


## 21 de diciembre de 2026 · Catálogo y composición de Sepia

Codex sustituyó las notas estáticas de la raíz por doce ejemplos ES/EN en app/catalog.tsx con herramientas compartidas en app/catalog-tools.tsx. La selección de grupo, el borrador de edición y el envío local pertenecen a la composición. Se conservaron los anchors de secciones y formulario, los providers, las APIs, los tokens y la Demo. Se corrigió durante el typecheck una retirada accidental del estado de intro-title.

Contraste con app/tokens/adaptive-states.css, semantic.css, component-states.css y components/ui. La escala 0,96 es privada y condicional. El ring de Card usa foreground al 10 %. En oscuro con High Contrast, --popover se resuelve a Black y --card a Neutral/800. Se actualizaron las dos expectativas históricas de portal en high-dark y low-cognitive-load sin cambiar los mappings. La nota de Select conserva la incertidumbre documentada en NVDA_VALIDATION_REPORT.md y FINDINGS.md.

Lint, typecheck y build correctos. En Chrome local se comprobaron 43 casos distintos en varias ejecuciones y repeticiones dirigidas de catalog, br, explore-color, explore-pairs, high-contrast-shared, high-dark, low-cognitive-load y public-experience. Incluyen comprobaciones de contraste con axe, teclado, portales, copia, sintaxis TSX y reflow a 320 CSS px con raíz al 200 % y espaciado ampliado. El análisis sintáctico no verifica los imports ni ejecuta cada fragmento de forma aislada.

Tooltip permaneció visible al mover el puntero al contenido y se cerró con Escape. Al tabular desde Dialog con desplazamiento de la página, el botón recibió foco pero la ayuda no se mantuvo visible. Con el botón ya en pantalla se comprobó apertura por Tab y cierre con Escape. La prueba automatizada cubre este último caso. Revisar la interacción con scroll y la separación de ejemplos en el refinamiento visual. Pendientes zoom nativo, otros motores, tacto físico, locución y navegación virtual. Sin nueva sesión con NVDA ni declaración de conformidad.


## VR.1 y VR.2 · Identidad editorial y navegación pública

Codex implementó la medida común, la escala de titulares y el ajuste de cabecera, pie y diálogo. Las decisiones se recogen en [Editorial Layout](EDITORIAL_LAYOUT.md). La revisión de capturas a 320 px con texto al 200 % y espaciado ampliado llevó a permitir que marca y botón se apilen. La etiqueta puede partirse en dos líneas. Se revirtió el cambio de orden de los grupos que desplazaba el foco inicial de Contraste.

Lint, typecheck y build correctos. En Chrome sobre producción pasaron los 20 casos de public-experience, public-routes y research, incluido el enlace antiguo que agotó la espera en desarrollo. Se revisaron capturas en ambos idiomas, modos combinados y colores forzados emulados. Axe no detectó incidencias en cabecera y pie en la comprobación específica de Investigación a 320 px con tema oscuro, contraste alto, Structured Clarity y movimiento reducido. Sin pruebas nuevas de zoom nativo, otros motores, NVDA ni participantes. Pendiente revisión humana antes de VR.3.


## VR.3 · Home

Codex refinó la composición de Home y añadió una prueba de edición bidireccional del ejemplo de contacto. Se documentan las decisiones en [Editorial Layout](EDITORIAL_LAYOUT.md). La revisión a 320 px motivó apilar las etiquetas de estados. Al añadir la columna de historial, una prueba buscó Copiar en el primer botón del historial. Se acotó a las acciones del mensaje. Un enlace histórico a Investigación agotó la espera en desarrollo y pasó en producción.

Lint, typecheck y build correctos. En Chrome sobre producción pasaron 17 casos de public-experience y public-routes, incluidas comprobaciones con axe. Tras comprobar que en colores forzados el selector seguía disponible sin gráfico, se usó CanvasText con los SVG como máscaras y se subrayó la selección. Se repitieron el build, las tres pruebas de reflow, patrón y ruta de Home y la selección por teclado con colores forzados emulados a 320 y 1280 px.

Capturas de 320 a 1440 px, español e inglés, incluida la combinación de oscuro, alto contraste, movimiento reducido y Structured Clarity. Se comprobó el ancho del documento con raíz al 200 % y espaciado ampliado. Pendientes zoom nativo, otros motores, tacto físico, locución y participantes. Las capturas y pruebas técnicas no cambian los estados de validación.


## VR.4 · Investigación

Codex refinó la portada, el índice único, las figuras, las anotaciones y el cierre. Los trece estudios conservan sus identificadores. Se contrastaron las cotas del foco con el CSS, B004C-05 con FINDINGS y BUTTON_RESILIENCE_REPORT, y los valores históricos de HC.2 con HIGH_CONTRAST_CONSOLIDATION_REPORT. Véase [Editorial Layout](EDITORIAL_LAYOUT.md).

En la primera revisión, axe señaló contraste insuficiente del texto pequeño en Sea en oscuro estándar. Se reutilizó una tinta con más contraste sin cambiar el mapa de roles. El gráfico del espacio libre se apila en móvil y se corrigió el hueco entre el título y el cuerpo del hallazgo. La prueba de enlaces antiguos agotó la espera en desarrollo y pasó en producción.

Lint, typecheck y build correctos. En Chrome de producción pasaron los diez casos de research y public-routes. Tras incorporar el enlace de cierre se repitieron los cinco casos específicos de la ruta y los estudios. El recorrido comprueba también el desplegable con teclado. Se revisaron capturas entre 320 y 1440 px, ambos idiomas, temas claro y oscuro, High Contrast, Structured Clarity, movimiento reducido y colores forzados emulados. Las pruebas incluyen axe y reflow con raíz al 200 % y espaciado personalizado. Sin zoom nativo, otros motores, pruebas físicas ni nueva sesión de NVDA o con participantes. La síntesis editorial no cambia el estado de la investigación.


## VR.5 y VR.6 · Revisión y regresión · 22 de diciembre de 2026

Codex comparó Home, Investigación, Sistema y Demo. Se ajustaron la cabecera y el pie de tablet, el diálogo con texto ampliado y los números de capítulo. Véase [Editorial Layout](EDITORIAL_LAYOUT.md). Sin cambios internos en Demo, el catálogo ni los componentes compartidos.

### Alcance de las comprobaciones

Chrome 158 y Edge 159 en Windows, con Playwright sobre producción local. La matriz visual combinó 320, 390, 704, 768, 834, 896, 1024, 1088 y 1440 px, español en claro e inglés en oscuro con High Contrast y Structured Clarity. Se emuló movimiento reducido. No se observó desplazamiento horizontal del documento en esas combinaciones. A 320 px con raíz al 200 % y espaciado personalizado se comprobó también el foco del diálogo con y sin colores forzados. Los cuatro análisis adicionales de axe en Chrome en oscuro estándar a 1280 px no comunicaron infracciones en el estado inicial de cada página.

Lint, typecheck y build correctos. La primera ejecución en Chrome pasó 37 de 38 casos de public-experience, public-routes, research, chat-demo, br y br-keyboard. La prueba restante esperaba dos controles con el nombre Cerrar. El catálogo anterior a VR ya usaba Cancelar y Cerrar. Se comprobó cada nombre por separado y la restitución del foco mediante Enter, Espacio y Escape. En Edge pasaron 8 de 9 casos dirigidos. La nueva comprobación de numeración detectó saltos de línea en la versión anterior al ajuste. Tras recompilar, pasaron los cinco casos dirigidos de Chrome y los cuatro de Edge, incluidas las dos correcciones. No se ejecutó el conjunto completo de laboratorios.

La prueba del selector de modelo abierto sigue registrando la incidencia conocida aria-hidden-focus. Que la prueba pase no indica que la incidencia haya desaparecido. El zoom CSS y el aumento de la raíz no equivalen a zoom nativo. El atajo enviado en las sesiones automatizadas no cambió la escala. Quedan fuera Firefox, WebKit, dispositivos táctiles físicos, nuevas sesiones de NVDA y pruebas con participantes. La revisión no acredita conformidad ni modifica el estado de publicación.

## VR.7A · Sistema · 22 de diciembre de 2026

Codex reorganizó el borrador y sus controles, reutilizó la retícula y el índice de Research e incorporó muestras de color, tipografía, geometría e interacción en los ocho apartados existentes. Composición tiene enlace propio junto a Fundamentos, Tokens y Componentes. Las pruebas abren el índice móvil con teclado y cuentan los doce componentes por separado.

La primera revisión mostró el campo demasiado abajo en móvil. Se adelantó el borrador y se separó la numeración del texto de los títulos tras dos fallos de idioma. Lint, typecheck y build correctos. Pasaron 19 casos de foundations, explore-color, explore-pairs y public-experience en Chrome. Capturas a 320 y 1366 px. Pendientes la revisión humana, el zoom nativo y las pruebas con tecnologías de asistencia. Sin cambios en componentes compartidos ni resolución de preferencias.

## VR.7B · Tokens de diseño y componentes · 22 de diciembre de 2026

Codex trazó el uso de --primary en .adaptive-button-default, comparó cuatro roles en cuatro contextos desde el inventario existente y reorganizó las muestras, controles y ejemplos de los doce componentes. Se mantuvo la superficie Card para conservar el contexto de contraste de Checkbox. Sin modificaciones de tokens, componentes compartidos ni preferencias.

La revisión corrigió una referencia inicial a bg-primary, acotó al selector la prueba de copia y añadió verificaciones de las 16 asignaciones. Dos casos con Structured Clarity detectaron que la cuadrícula estiraba los botones junto a textos de dos líneas. Se ajustaron las columnas al espacio disponible y se alinearon las muestras al inicio. Tras el build se repitió typecheck para evitar la regeneración simultánea de .next/types. Lint, typecheck y build correctos. Pasaron 17 casos de catalog, explore-color, explore-pairs, foundations y br en Chrome. Capturas a 320 y 1366 px. Las pruebas de contraste son parciales y quedan pendientes la revisión humana y VR.7C.

## VR.7C · Composición interactiva y revisión final

Codex reorganizó la introducción y el formulario local en proporción 4/8 cuando hay espacio y reutilizó el cierre Sea de Research. Se mantienen los campos, los mensajes, el envío local, los enlaces y la resolución de preferencias. En Chrome el aviso nativo de nombre obligatorio puede cubrir temporalmente parte del mensaje en línea. Se conservó la validación nativa.

En Chrome pasaron 41 casos iniciales. La inspección adicional a 320 px con tamaño raíz al 200 % detectó desbordamiento interno en la anatomía de Checkbox. Sus columnas ahora responden al ancho disponible. Tras la corrección pasaron 14 casos de foundations, catalog y public-routes, incluida la nueva regresión. Build de producción, typecheck y lint correctos. Capturas a 1366 y 320 px con formulario, error, resultado, cambio de idioma, contraste alto oscuro, Structured Clarity y colores forzados. Se comprobó zoom CSS y aumento de la raíz, sin comprobar zoom nativo, lectores de pantalla ni dispositivos táctiles físicos. La revisión técnica no acredita conformidad. Pendiente revisión visual humana.

## 22 de diciembre de 2026 · Consolidación documental

Codex condensó el brief, clasificó las fuentes y contrastó rutas, idioma, sesión y referencias de portales con el repositorio. Se mantuvieron los registros en origen. El alcance de Research Labs y la referencia de dark-d requieren revisión humana. Revisión limitada a Markdown, enlaces y diff, sin ejecución de la aplicación ni evaluación visual.

## 22 de diciembre de 2026 · Visual Assets · R02 (revisión)

ChatGPT propuso una secuencia visual de cuatro muestras para la figura de Geometría adaptativa de Research. Se conservan las dos capturas de 004D y se reconstruyen en CSS dos muestras de Primary de 004C, con ratios históricos en HTML y sin controles simulados operables. Los valores visuales se fijan en las muestras para conservar su contexto histórico, no como tokens del sistema. Se separan las mediciones y las ilustraciones de las conclusiones de accesibilidad. Sin cambios en componentes compartidos, navegación ni R03. Se comprobó el marcado estático aislado en ambos idiomas y el balance de llaves CSS. El entorno no permitió ejecutar Chromium ni el build de la aplicación. Pendientes revisión visual humana, build y regresiones sobre la aplicación completa.

## 23 de diciembre de 2026 · Visual Assets · R03 (revisión)

ChatGPT sustituyó el esquema de Focus de Research por una anatomía vectorial ampliada sin texto incrustado, con cotas y dos intervalos iguales para width y offset (2 CSS px cada uno, total exterior 4 CSS px). Contrastó los valores con app/tokens/semantic.css y app/tokens/component-states.css. El dibujo sigue los roles Primary, Ring, Background y Foreground y contempla colores forzados. No introduce tokens ni modifica la geometría de los componentes. Se actualizaron exclusivamente el texto alternativo y el pie de R02 para identificar los nuevos SVG de clearance aportados por Fran como reconstrucciones de 004D; las imágenes originales de validación permanecen en el repositorio. Revisión estática de geometría, JSX y CSS; pendientes build y revisión visual en la aplicación completa.

## 23 de diciembre de 2026 · Visual Assets · R05 (revisión)

ChatGPT amplió la bifurcación semántica que ya existía en Research, sin añadir otra figura: el ejemplo Standard Light conecta Sand/500 con los roles independientes --input y --overlay-border y muestra, mediante esquemas CSS, Input y SelectContent como consumidores representativos. Se contrastaron asignaciones y consumo en app/tokens/semantic.css y app/tokens/component-states.css, y lectura/presentación en components/adaptive/preferences.ts. La prueba interactiva Roles se conserva y no se añade R04 como recurso independiente. El diagrama no pretende inventariar toda la arquitectura ni certificar accesibilidad. Sin cambios en componentes, tokens, navegación ni R02/R03. Comprobación estática del marcado y de las clases CSS; pendientes build y revisión visual en la aplicación completa.

## 23 de diciembre de 2026 · Visual Assets · R07 (revisión)

ChatGPT transformó el hallazgo B004C-05 en una comparación de anchos de página de escala común, 339 frente a 320 CSS px (exceso 19 frente a 0). Los resultados proceden de BUTTON_RESILIENCE_REPORT.md, B004C-04 y B004C-05, y no constituyen una medición nueva. La tabla de exceso interno del grupo se conservó en un desplegable con su unidad y condiciones diferenciadas. No se modificaron componentes, navegación ni las figuras R02, R03 y R05. Comprobación estática de las proporciones, los estilos y la conservación de la tabla. Pendientes build y revisión visual en la aplicación completa.

## 23 de diciembre de 2026 · Visual Assets · R08 (revisión)

ChatGPT sustituyó la tabla de síntesis de validación por una composición editorial de resultados y límites adyacentes. Se preservan las cifras históricas HC.3.3A (Chrome 97/97, Edge 33/33 dirigidas), el hallazgo esperado de axe, la revisión experta HC.3.3B y el alcance de NVDA LCL.4B. Se explicita que la investigación con participantes está pendiente y que no existe una puntuación global ni evidencia de conformidad WCAG o beneficios cognitivos. Fuentes: CONTEXTUAL_ACCESSIBILITY_REPORT.md, NVDA_VALIDATION_REPORT.md, BETA_READINESS_REPORT.md. No se modifican las evidencias detalladas de Select, las rutas, los componentes ni los tokens. Comprobación estática del marcado, clases CSS y conservación de los registros detallados. Pendientes build y revisión visual en la aplicación completa.

## 23 de diciembre de 2026 · Visual Assets · R09 (revisión)

ChatGPT refinó la comparación LCL.2 existente, manteniendo ambos controles locales y mostrando Standard y la configuración explorada con anchuras equivalentes. El estado inicial compara Structured Clarity con Standard; se pueden explorar las otras combinaciones. Se reutilizan la respuesta del hilo workshop, su traducción, los estilos de Chat y las cuatro acciones Ghost reales (Copy, Regenerate, Helpful, Unhelpful), renderizadas como spans sin comportamiento operable. El coste de espacio se vincula a FLCL2-03 y no se presenta como medición nueva ni beneficio cognitivo confirmado. Se actualizó la regresión de Research para comprobar el estado inicial, cambios de tamaño y ausencia de botones simulados operables. Sin modificación de Demo, navegación, componentes compartidos ni tokens. Pendientes build, ejecución de las pruebas y revisión visual.

## 23 de diciembre de 2026 · Visual Assets · Home · Select/NVDA (revisión)

ChatGPT sustituyó el resumen textual de dos valores de Select en el Research Showcase de Home por un espécimen HTML/CSS con foco interior en Guía y marca persistente en Guía detallada, conectados a sus anotaciones. La relación se contrastó con NVDA_VALIDATION_REPORT.md LCL.4B A, el registro de hallazgos y los estilos actuales de SelectItem; el esquema no reproduce la configuración cromática desconocida de aquella sesión, no es captura ni menú operable. Se mantiene la locución registrada y la discrepancia temporal de aria-selected. No se modifica la otra figura de investigación, la navegación ni los componentes compartidos. Se añadió una comprobación al test de reflow de Home para nombre accesible, ausencia de controles ficticios y ancho disponible. Pendientes build, ejecución de las pruebas y revisión visual.

## 23 de diciembre de 2026 · Visual Assets · Home · arquitectura semántica (revisión)

ChatGPT refinó la bifurcación Sand/500 → --input / --overlay-border existente en Home, con siluetas de sus dos consumidores representativos. Se extrajeron únicamente los dos esquemas decorativos de R05 a app/semantic-specimen.tsx y su CSS compartido, manteniendo sus dimensiones y asignaciones, sin alterar la composición de Research. Home conserva la referencia Standard Light y sus etiquetas HTML, con ramas verticales o paralelas según espacio. Sin cambios en roles semánticos, componentes interactivos, navegación ni Research Showcase. Se añadió una comprobación al test de reflow de Home para ambos esquemas y su ancho. Pendientes build, ejecución de las pruebas y revisión visual.

## Visual assets · HC.1 · High contrast beyond colour

Se reemplaza la visualización pública de los PNG originales de 162–166 px de ancho por tres SVG en `docs/img/research/hc-{a,b,c}.svg`. Reconstrucciones vectoriales a partir de los diseños históricos: se conservan los colores muestreados y las diferencias de grosor del borde de validación y el indicador de foco; los radios se aproximan. El componente HighContrastDirections comparte las láminas entre Home e Investigación, con etiqueta breve localizada en HTML y descripciones visibles. No son capturas actuales ni nueva evidencia de validación; los PNG originales se preservan. Comprobación de build y reflow en navegador pendiente.

Ajuste editorial ratificado por el autor: las tres láminas adoptan la silueta pill de Button (actionBase `rounded-4xl`, 26 px nominales a 16 px/rem, limitado por la mitad de la altura). Los contornos interior y exterior conservan separaciones, colores y grosores de los SVG previos. La geometría redondeada es una adaptación visual actual, no una reproducción exacta del diseño histórico. Sin cambios en los tokens ni los componentes reales.

Refinamiento por revisión del autor: la visualización pública de HC.1 deja de escalar un SVG con el ancho de la columna. HighContrastDirections renderiza las tres muestras en HTML/CSS no interactivo, con ancho máximo de 10,5 rem, altura mínima de campo de 2,25 rem (como Input y Button), radio `rounded-4xl`, y trazos históricos de 1/2 px (borde) y 2/3 px (foco). Las dimensiones responden al tamaño del texto, con adaptación a columnas estrechas. Se conservan los SVG en docs/img como recursos de documentación y los PNG históricos. No se modifican tokens ni controles del sistema. Se añade una prueba de regresión de dimensiones y trazos en ambas rutas. No se pudo ejecutar Chromium local (binario ausente); quedan pendientes build, prueba y revisión visual integrada.

## Visual assets · S07 · Spacing & Geometry

Revisión de Sistema: el atlas funcional de apertura, color, tipografía, preferencias y comparativas existentes se conservan. Se unifica el esquema de cuatro geometrías y las tres fichas repetidas de tokens en SelectionGeometrySpecimen. Representación HTML/CSS a 3:1 del Checkbox seleccionado, con tamaño nominal, pseudoelemento inset −6 px, foco 2 + 2 px y capa Active de 4 px separados. El modelo usa borde base de 1 px y el pseudoelemento se posiciona desde el padding edge, sin inferir un tamaño de objetivo de 32 px. La marca y los colores conservan su correspondencia con los roles activos; las muestras no son controles ni capturas. Forced Colors mantiene las geometrías mediante trazos del sistema. Se conserva el laboratorio interactivo de separación y pulsación. Sin cambios en tokens, componentes reales, preferencias ni navegación. Añadida comprobación de regresión de las capas a 3:1 y reflow. Pendiente ejecución, revisión visual integrada y build.

## Visual assets · S13 · Token Architecture

La cadena textual del ejemplo existente se convierte en TokenMappingSpecimen, una secuencia HTML/CSS de primitiva → rol semántico → Button default. Se mantiene el selector de los cuatro mappings, el ámbito local de Comparison y el contador real de Button. Se verificaron los cuatro orígenes de primary en color-inventory.json y semantic.css (Sea/600, /700, /400 y /200 para Standard Light, High Contrast Light, Standard Dark y High Contrast Dark, respectivamente). Las muestras cromáticas se pintan desde las variables CSS efectivas; la etiqueta de primitiva procede del inventario. La secuencia representa el consumo semántico directo de Button en reposo, no un modelo universal: se conservan las categorías y especializaciones del modelo híbrido. En Forced Colors se distingue explícitamente la primitiva nominal del rol efectivo y del botón, que pueden diferir. Sin cambios en tokens, estados ni navegación. Se añade una prueba de mapping, conservación del contador y reflow. Pendiente build, revisión visual integrada y ejecución de pruebas.

## Visual assets · S17 · Button specimens

Se mejora la presentación del catálogo de Button sin incorporar ilustraciones ni controles adicionales. Se centra el botón configurable y se separa visualmente su contador; las seis variantes conservan sus acciones contextuales y se alinean en una rejilla con nombre y propósito. La escala de tamaños pasa a filas comparables: tamaño nominal, Button con texto e Icon Button con su nombre, conservando el componente real, sus dimensiones y la posibilidad de envoltura. No se altera el contador compartido, las configuraciones, los ejemplos Active ni la semántica. Las nuevas reglas de presentación se aíslan en catalog-specimens.module.css. Añadida prueba de variantes, tamaños, contador y reflow. Pendiente ejecución, build y revisión visual integrada.

## Visual assets · S19 · Input and Textarea specimens

Se acota la anchura de las muestras configurables de Input (24 rem) y Textarea (32 rem) sin limitar su crecimiento vertical. El escenario real de validación conserva Field, el vínculo de error y su recuperación por teclado; la secuencia textual redundante se sustituye por una leyenda HTML/CSS de los dos canales coexistentes (borde de validación y anillo de foco), usando roles efectivos y geometría compartida. Las muestras existentes Read-only y Disabled comparten valor, ancho, superficie anfitriona y alineación, con una descripción breve de su disponibilidad. Se preserva el ejemplo de archivo y la inserción de texto largo. Sin cambios en componentes, estados, tokens ni comportamiento. Añadida prueba de asociación del error, colores de borde/foco, disponibilidad y reflow. Pendiente ejecución, build y revisión visual integrada.

## Visual assets · S18 · Selection Controls

Se refina la muestra de Checkbox para que la relación entre el selector general y las tres opciones dependientes sea visible mediante agrupación e indentación HTML/CSS (sin alterar su lógica ni añadir controles). Radio Group se presenta como grupo con ancho acotado y la configuración después del ejemplo, siguiendo el patrón del catálogo; el modo horizontal sigue disponiendo del ancho necesario. Switch conserva el ejemplo sm y compara On/Off Disabled con el mismo tamaño default, eliminando el tamaño como variable de comparación. Las parejas Disabled de Checkbox y Switch comparten la retícula de disponibilidad de Input. Se conserva la validación, los nombres, IDs, estados persistentes y ejemplos funcionales. No se repite el diagrama S07 ni se modifican tokens o componentes reales. Añadida prueba del estado persistente, tamaños comparables y reflow. Pendiente ejecución, build y revisión visual integrada.

## Visual assets · S20–S21 · Overlay specimens

Se reorganizan los ejemplos existentes, sin añadir representaciones estáticas de los portales. Select agrupa el trigger con el valor confirmado en una composición compacta, preservando la anchura de estrés del trigger y la evidencia histórica de NVDA; el resultado sigue siendo un output real. Dialog presenta el nombre guardado y su activador como una única composición de perfil; el DialogContent y su flujo de foco no se modifican. Tooltip agrupa el mensaje de demostración, las acciones reales y el resultado en un fragmento contextual acotado. Se eliminan dos cadenas textuales que repetían la estructura ya documentada por los ejemplos de código. Se conservan las preferencias, la recuperación del foco, la advertencia de colisiones de Tooltip, la semántica y todos los IDs. Sin cambios en componentes o tokens. Añadida prueba de cancelación, retorno de foco, acciones reales y reflow. Pendiente ejecución, build y revisión visual integrada.

## Visual assets · D01–D02 · Demo

Revisión de código de la experiencia conversacional: la Demo ya es la prueba contextual y no necesita imágenes dentro de la interfaz. Se preservan su layout, historial, conversación, compositor y estados. Home ya muestra un fragmento adaptable y Research conserva sus capturas históricas de escritorio/móvil y las comparativas de presentación. Para reutilización editorial, se añade un script optativo de capturas reales a 2× con una escena y borrador constantes: Standard Light, High Contrast Light, Structured Clarity Light y Standard Dark. El procedimiento genera PNG en docs/img/demo, sin sustituir la evidencia histórica ni alterar la web. Script comprobado sintácticamente; ejecución y revisión de capturas pendientes en el entorno local de Sepia.

## 23 de diciembre de 2026 · RR.1.1 · RR-01

Tras integrar el autor la rama Motion Studio en `main` (base `a3bd172`), ChatGPT corrigió el ancho intrínseco de las muestras históricas HC.1 compartidas entre Home y Research: `.direction { grid-template-columns: minmax(0, 1fr) }`. Se conserva su geometría, dibujo, colores y semántica. En la candidata previa, con viewport de 320 CSS px, tamaño base de fuente CSS al 200 %, espaciado personalizado y detalles abiertos, el espécimen medía 336 px en una columna de 256 px y el documento 368 px. Se amplió el test existente de HC.1 para exigir que las muestras y el documento no desborden en ambas rutas sin cambiar expectativas previas. En producción, Node 24.24.0, pnpm 11.25.0 y Chromium alternativo 158 (Playwright 1.65.2), pasaron lint, build, typecheck, los scripts Dark (110/110 y 116/116 objetivos), y las 19 pruebas de public-experience y research. No equivale a zoom nativo ni a conformidad WCAG. RR-02 mantiene Neutral/900 por decisión del autor, a la espera de revisión visual del panel antes de actualizar la referencia de regresión; no se modifican sus pruebas.

Seguimiento RR-03: cinco repeticiones del test de cancelación y confirmación de Canal sin modificación de su código ni expectativas; cuatro pasan y una conserva «Correo» tras Space → End → Enter en vez de confirmar «Carta». Se conserva el hallazgo intermitente para investigación dirigida, sin atribuirlo a Radix, al navegador o a una carrera de foco sin evidencia.

## 23 de diciembre de 2026 · RR.1.1 · RR-02

El autor revisa visualmente Select Standard Dark y confirma que la separación del panel es correcta; se conserva Neutral/900. ChatGPT confirma el mapping de `--popover` y la primitiva #0C0A08 en código, y actualiza la única referencia de color obsoleta en `dark-d.spec.mjs`. No se modifica la implementación ni ninguna otra expectativa, incluidos selección, Escape y retorno de foco. La decisión corresponde al mapping aprobado, no a la necesidad de obtener una suite verde.

Regresión completa de producción: 169/172, 3 fallos, sin omisiones (Chromium alternativo 158, 3 workers; comprobaciones aisladas con 1 worker). El informe existente [Beta Readiness](research/BETA_READINESS_REPORT.md#regresión-completa-tras-rr-02) conserva identificación, limitaciones y resultados de sondeos temporales. Los tests originales restantes no se modifican. Se registra RR-02 como validación humana y técnica cerrada, no como aprobación de publicación.


## 23 de diciembre de 2026 · RR.1.1 · Form Controls Standard Dark

El autor ratifica Neutral/800 (#372E25) para el fondo de Input, Textarea y Select trigger. ChatGPT comprueba el mapping vigente y la delimitación del formulario Standard Dark en Integration Lab antes de modificar exclusivamente la expectativa obsoleta en `tests/validation/integration.spec.mjs`. No cambia la implementación ni el contrato del portal Select RR-02. El caso dirigido pasa 1/1 en producción (Chromium alternativo 158, Playwright 1.65.2). Se conserva la regresión histórica y se clasifican los dos fallos restantes sin alterar los tests. El autor autoriza incorporar esta corrección a main y avanzar a RR.1.2, no publicar.


## 23 de diciembre de 2026 · RR.1.2–RR.1.3

ChatGPT ejecuta 38/38 pruebas dirigidas de experiencia pública, rutas, research, demo y Motion Studio en producción; sondeo de navegación a 390 CSS px y suspensión del hero fuera del viewport. El autor informa revisión manual de zoom al 200 %, teclado/móvil en Living Patterns y Button compuesto sin problemas. Se registra RR.1.2 como cerrado con cobertura limitada. En RR.1.3, tres repeticiones del test de axe de chat pasan, sin repetir BR-C02, con el hallazgo esperado `aria-hidden-focus` intacto. NVDA requiere participación humana. No se modifica código ni tests; informe local pendiente de incorporar al repositorio tras validación y autorización.


## 23 de diciembre de 2026 · RR.1 · Dictamen propuesto

El autor comunica resultados NVDA satisfactorios en aislamiento y recuperación de Modelo, diez comprobaciones de Canal/Modelo y cinco recorridos de chat. ChatGPT interpreta las transcripciones aportadas sin inferir locuciones ni sincronización de foco no registradas; se confirma que Select estaba cerrado al anunciar el fondo. Se actualizan localmente los informes Beta Readiness, NVDA y findings conservando evidencia original y limitaciones, incluyendo ausencia de revisión/versiones de entorno manual verificables y repetición C en producción no acreditada. Se propone Go con limitaciones para preparación de RR.2/RR.3, no autorización de publicación, con comprobación C dirigida antes de RR.4. No se alteran tests ni implementación.

El autor aprueba el dictamen Go con limitaciones documentadas y autoriza incorporar exclusivamente la documentación de cierre de RR.1 a main e iniciar RR.2.1 en lectura, sin apertura ni publicación del repositorio.

## 23 de diciembre de 2026 · RR.2.1 · Indexación de laboratorios

El autor aprueba mantener acceso directo a los laboratorios y excluirlos de indexación. ChatGPT añade `robots: { index: false }` a `app/lab/layout.tsx`; las dos páginas de Sepia Lab conservan su política previa `noindex, nofollow`. No cambia navegación, acceso HTTP ni comportamiento de componentes. Pasan lint, build y typecheck; las 12 rutas comprobadas en producción local responden 200 y los ocho laboratorios emiten noindex. Las cuatro rutas públicas mantienen sus metadatos anteriores. Cambios locales, sin actualizar la rama remota ni realizar acciones sobre el historial.

## 23 de diciembre de 2026 · RR.2.1–2.2 · Preparación pública

El autor aprueba un repositorio independiente con historial inicial de beta, conservando el repositorio original privado sin reescritura. Esto evita trasladar metadatos personales históricos y conserva la evidencia documental. ChatGPT prepara localmente la revisión de referencias públicas en ES/EN y actualiza las afirmaciones de Research con los resultados y límites de RR.1.3, preserva las referencias técnicas originales y corrige dos enlaces de archivos históricos ya no presentes. No se modifica la arquitectura, pruebas ni diseño; no se activan enlaces a destinos privados. El renombrado selectivo de documentos sigue pendiente de aprobación específica. No se crea ni abre repositorio remoto ni se actualiza main.

Comprobaciones dirigidas de la copia revisada: lint, build y typecheck satisfactorios; 10/10 pruebas Research y public routes sobre build de producción local (Chromium alternativo, 2 workers). Comprobación estática de 1.028 referencias relativas y 197 anchors Markdown, sin destinos ausentes; 182 enlaces externos o de runtime excluidos. Exportación de 277 archivos versionados desde la revisión remota de referencia `5fbecd4`, con siete archivos modificados localmente: nuevo Git local sin commits, sin remote ni historial anterior. No constituye aprobación final de la candidata, licencia ni apertura.

## 23 de diciembre de 2026 · RR.2.2 · Ratificación

El autor aprueba las cuatro denominaciones descriptivas y las correcciones editoriales anteriores. ChatGPT actualiza 21 referencias a los nombres antiguos en ocho documentos, preservando los identificadores de fase, títulos históricos y fechas. La revisión de los 277 archivos en la nueva copia local confirma ausencia de referencias a las rutas antiguas, 1.028 referencias relativas y 197 anchors Markdown sin destinos ausentes; 182 enlaces externos o de runtime no comprobados. Lint, build y typecheck pasan de nuevo. No se repiten las pruebas de navegación porque el cambio desde la revisión dirigida 10/10 es exclusivamente Markdown. Se mantiene la copia local independiente sin commits ni remote; main original sigue en 5fbecd4.

RR.2 · Licencia (propuesta, no ratificada): los metadatos de las dependencias directas instaladas indican MIT, ISC, Apache-2.0 y MPL-2.0 (este último en @axe-core/playwright, desarrollo); se conservan los cuatro avisos SIL OFL 1.1 en app/fonts. Se identifica la necesidad de preservar la licencia MIT original de shadcn/ui (código derivado) y revisar las atribuciones pertinentes de Radix y demás dependencias, sin declarar una auditoría exhaustiva de licencias transitivas. Se propone MIT para implementación original, CC BY 4.0 para contenido original de investigación y documentación, y exclusión explícita de identidad de marca y material de terceros. Pendientes: ratificación del autor, titularidad de recursos, alcance de las excepciones, avisos de terceros y comprobación del nombre. No se añade ni aplica ninguna licencia todavía.

## 23 de diciembre de 2026 · RR.2.3–2.4 · Licencias y README público

El autor ratifica MIT para código, CC BY 4.0 para investigación/documentación original, reserva de identidad y licencias originales de terceros. ChatGPT incorpora LICENSE (titular público Fran Valero), LICENSE-CONTENT.md y THIRD_PARTY_NOTICES.md con alcance, excepciones y avisos textuales de los paquetes instalados shadcn, Radix y Lucide/Feather, preservando los cuatro OFL de fuentes. El inventario directo registra versiones y licencias declaradas. El comando pnpm licenses list no concluye por índice local del store ausente; una inspección alternativa de metadatos de dependencias de runtime instaladas recorre 325 instancias, sin dependencias requeridas no resueltas en ese recorrido, con 34 nombres de peers/opcionales no instalados; incluye BlueOak, caniuse-lite CC BY y sharp/libvips LGPL en Linux. No acredita todas las obligaciones de builds o plataformas: revisar el despliegue y avisos de artefactos distribuidos en RR.4. No incluir node_modules ni builds ni modificar dependencias. Se prepara el README público en inglés con alcance, rutas, ejecución reproducible de producción, investigación, límites, contribución y licencias; enlaces externos de sitio/canales pendientes. Comprobaciones: textos de licencia originales verificados contra paquetes locales, 1.062 referencias relativas y 197 anchors sin destinos ausentes; 184 externas/runtime fuera de alcance. 280 archivos idénticos entre la candidata y la nueva copia local; lint, build y typecheck satisfactorios. No se repiten regresiones funcionales por ser cambios documentales. Main original permanece en 5fbecd4; la nueva copia no tiene commits ni remote. No hay publicación ni afirmación de conformidad integral.

## 23 de diciembre de 2026 · RR.2.5–2.6 · Feedback y metadatos

El autor aprueba Issues, Discussions y LinkedIn, aporta el perfil y elige subdominio gratuito de Vercel (nombre sin confirmar). ChatGPT prepara formularios Issue e Ideas en .github siguiendo los esquemas de GitHub, con ES/EN, advertencia de exposición pública y contexto voluntario; YAML parseado y campos/IDs comprobados localmente. No se crea ninguna incidencia ni discusión. Se actualiza el cierre bilingüe de Home y README, con enlace confirmado por el autor de LinkedIn y sin enlaces a GitHub todavía inaccesibles. El favicon genérico de Vercel se sustituye por la inicial del wordmark, y el preview OG 1200×630 usa una composición del SVG Disruptive existente, colores y tipografía del sistema (sin nuevo diseño de páginas). Se incluyen ambos recursos en las excepciones de identidad de LICENSE-CONTENT. Se configura noindex raíz durante la preparación, conservando nofollow de los dos Sepia Lab. En build local Next avisa de metadataBase no definido y usa localhost:3000 para OG/Twitter; no se inventa una URL canónica. Configurar el subdominio real y comprobar previews externas en RR.4. Lint, build y typecheck satisfactorios; 21/21 pruebas existentes de public-experience y public-routes en producción (Chromium alternativo, 2 workers). Comprobación HTTP de 12/12 rutas con noindex; las cuatro públicas tienen exactamente un title y description, OG con alt y recurso PNG servido al consultar su ruta en el origen local, Twitter summary_large_image con la misma imagen, favicon servido. No se ha revisado render social externo ni el acceso de LinkedIn sin autenticación; test de formularios en GitHub pendiente. No se modifica la rama main original (5fbecd4), no se crea repositorio remoto ni se despliega. Quedan documentados los pasos de RR.4 en PUBLIC_EXPERIENCE.

## RR.2 · Integración autorizada

El autor solicita consolidar todos los cambios de RR.2 en main del repositorio privado original y se reserva la duplicación del repositorio y la configuración de Vercel. La revisión de referencia remota continúa en 5fbecd4; la candidata local contiene 284 archivos versionados y las comprobaciones de RR.2 ya registradas. Preparar una integración fast-forward que conserve la historia y no altere permisos, ramas, despliegues ni indexación pública; verificar el árbol remoto frente a la candidata antes de mover main.

## 27 de diciembre de 2026 · RR.4 · Candidata 0.1.0-beta

El autor ratificó el plan y los destinos. Codex adaptó App Router, navegación, enlaces de feedback, textos, metadatos de servidor, sitemap, robots, pruebas y documentación. Se interpretó la URL partida del portfolio como https://franvalero.com. Se conservaron los identificadores de nodos de Figma y el número de la PR privada sin distribuir enlaces de trabajo. Se revisaron rutas, datos de ejemplo, patrones de secretos, avisos de dependencias directas, metadatos y miniaturas de los 40 PNG. No se auditó el historial Git ni se comprobó disponibilidad externa.

Producción local en Windows con Chrome 159.0.8154.113. Instalación congelada con pnpm 11.25.0 y el almacén original tras detectar una ruta local distinta. Sin cambios del lockfile. Lint, build y typecheck satisfactorios. Primera pasada Playwright dirigida de 90 casos, 87 correctos. Dos recorridos de Investigación heredaban el inglés de Home desde antiguos marcadores y una prueba esperaba la descripción anterior de Demo. Se corrigió el idioma de entrada y se ajustó la expectativa a la descripción de respuestas simuladas. Tras reconstruir pasaron los 26 casos de public-experience, public-routes y research. Los otros 64 no se repitieron. Sin cambios de tokens o componentes compartidos.

Comprobación de escritorio y móvil en las cuatro rutas, 67 enlaces internos por tamaño en las vistas iniciales, redirecciones 308, metadatos y noindex en las doce páginas. No se acredita conformidad WCAG, validación con participantes ni repetición manual de NVDA. Queda el protocolo C antes del Go. Sin exportación, activación de indexación ni publicación.

## 28 de diciembre de 2026 · RR.4 · Seguimiento de NVDA

Codex registró el resultado favorable comunicado por el autor para la repetición en producción y actualizó el estado de preparación. La prueba fue manual y la realizó el autor. No se infirieron versiones ni resultados por pulsación.

**Corrección y cierre.** Codex clasificó inicialmente como producción una repetición que el autor aclaró que había ejecutado con `npm run dev`. Tras actualizar `main`, el autor realizó una nueva prueba en producción local y facilitó la transcripción de NVDA. Codex incorporó extractos y corrigió el informe. Esta última ejecución sustenta el cierre del protocolo C.

## H03 · 29 de diciembre de 2026

Codex sustituyó la comparación de contacto por una agenda simulada y actualizó las pruebas de Home. La primera prueba de Radio Group soltaba la flecha antes del cambio de foco y se corrigió siguiendo el patrón del Playground. Revisión en Chrome local, sin pruebas con usuarios. Al no localizar SEPIA_VISUAL_ASSETS_RESEARCH_COMMUNICATION.md se registró la evolución en EDITORIAL_LAYOUT.md, Home · VR.3.
