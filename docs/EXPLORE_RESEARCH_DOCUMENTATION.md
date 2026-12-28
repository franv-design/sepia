# PC.3.6c · Research Documentation

> Archivo de Explorar · 17 de diciembre. Las propuestas, revisiones y pendientes corresponden a esa fecha. La [separación de Sistema e Investigación](PUBLIC_EXPERIENCE.md#recorridos-y-enlaces) sustituye la estructura de página única.

17 de diciembre de 2026 · Candidata local. El autor ha revisado visualmente [Foundations](EXPLORE_FOUNDATIONS_DOCUMENTATION.md) y considera suficiente la base para avanzar a Research. PC.3.6 permanece abierta. PC.3.6d queda pendiente de aprobación.

## Decisiones editoriales

La [matriz](EXPLORE_EDITORIAL_INVENTORY.md) orienta los trece artículos de [Research](../app/explore-research.tsx). Se conservan /#research y los fragmentos de contraste y validación de la [muestra](EXPLORE_EDITORIAL_SAMPLE.md). El [índice contextual](../app/explore.tsx) y el índice de lectura comparten títulos, orden y cinco grupos. El desplazamiento interior de la lista lateral mantiene el enlace activo a la vista sin mover el documento. Se conservan las cuatro áreas y el montaje de los ejemplos. La demo existente se abre en otra pestaña para evitar perder el trabajo de Explore. La nueva pestaña tiene sesión propia.

Cada artículo abre con una pregunta. El visitante puede contrastar la decisión con un ejemplo, una comparación o un registro, identificar sus límites y continuar mediante enlaces internos. Los textos ES/EN conservan nombres técnicos, referencias de revisión y las palabras originales en español del registro de voz, con explicación en inglés. Las referencias de origen se muestran por nombre e identificador. Los enlaces a archivos privados se mantienen en este documento.

Los controles funcionales se rotulan como pruebas interactivas. Los diagramas y propuestas se identifican como esquemas. Los resultados fechados, capturas y comparaciones históricas mantienen la revisión correspondiente. El cambio de preferencias no recalcula resultados. R4 y R11 reutilizan por separado los bloques de [contraste y mediciones](../app/explore-color.tsx). Los únicos recursos gráficos de archivo incorporados son los dos recortes de 004D con botones en español, sin datos personales ni interfaz de laboratorio.

## Trazabilidad y límites por artículo

Los destinos de la tabla llevan el prefijo /#research-. Las decisiones se contrastaron con [DECISIONS](DECISIONS.md), [FINDINGS](audit/FINDINGS.md), [AI_LOG](AI_LOG.md) y los consumidores indicados.

| Destino | Fuentes originales y aplicación vigente | Precaución editorial |
|---|---|---|
| overview | [Brief](PROJECT_BRIEF.md), [síntesis de componentes](research/COMPONENT_RESEARCH_SUMMARY.md) y [Explore](../app/design-system.tsx) | La secuencia orienta la lectura. No estima el impacto de cada fase. |
| state-composition | [Selection](experiments/SELECTION_LAB.md) y [estados](../app/tokens/component-states.css) | La casilla parcial e inválida es una demostración nueva. Las nueve pruebas pertenecen al ensayo original. |
| disabled | 006A.6-D05, HC-D03 y [BR.1](research/BETA_FOUNDATION_CONSOLIDATION.md) | El par de F005B2-04 pertenece a una opción simulada sobre Sand/200. No trasladarlo a todos los controles. |
| contextual-contrast | [BR-C01 y ajuste posterior](research/BETA_FOUNDATION_CONSOLIDATION.md), HC-D01 y [Badge](../components/ui/badge.tsx) | Separar WCAG 1.4.3 y 1.4.11 de los objetivos internos y de la medición local de Checkbox. |
| geometry | [Resiliencia de Button](validation/BUTTON_RESILIENCE_REPORT.md), [síntesis](research/BUTTON_RESEARCH_SUMMARY.md), [sin reserva](validation/evidence/004D/focus-without-clearance.png), [con reserva](validation/evidence/004D/focus-with-clearance.png) y [acciones](../components/ui/action-styles.ts) | El exceso medido es del grupo. La altura es del Primary. Los dos recortes no representan todos los contextos. |
| semantic-architecture | [Arquitectura semántica](architecture/SEMANTIC_ROLE_ARCHITECTURE.md), [roles](../app/tokens/semantic.css) y [extractor](../scripts/color-inventory.mjs) | Los 58 roles de HC.2 y los 43 de la guía actual tienen criterios de inclusión diferentes. Faltan actas individuales en 006A.3.7. |
| high-contrast | [Alternativas](research/HIGH_CONTRAST_RESEARCH_REPORT.md), [consolidación](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md), [adaptaciones](../app/tokens/adaptive-states.css) y [historial](../app/demo/chat/chat.module.css) | HC.2 ratificó 0,94. HC.3.2 adoptó 0,96. HC.3.3A mantiene 1 en el historial. |
| structured-clarity | LCL-AD01–05, [preferencias](../components/adaptive/preferences.ts), [lectura](../app/globals.css) y [chat](../app/demo/chat/chat-demo.tsx) | La comparación granular pertenece a LCL.2. La coherencia percibida en LCL.3 no demuestra menor carga. |
| portals | [Experimento 006A.4](experiments/PORTAL_CONTEXT_RESEARCH.md), [006A.8](architecture/ARCHITECTURE_READINESS_REPORT.md) y [Select](../components/ui/select.tsx) | Diferenciar el transporte inicial de seis valores del enlace actual mediante identificadores. |
| product-integration | [Integración](research/CONTEXTUAL_PRODUCT_INTEGRATION.md), [HC-CS01–06](research/CONTEXTUAL_ACCESSIBILITY_REPORT.md) y [datos locales](../app/demo/chat/conversation-data.ts) | El recorrido sugerido no acredita calidad de respuestas ni continuidad de anuncios bajo interrupciones. |
| accessibility-validation | [HC.3.3A/B](research/CONTEXTUAL_ACCESSIBILITY_REPORT.md), [NVDA LCL.4B](research/NVDA_VALIDATION_REPORT.md) y [regresión de chat](../tests/validation/chat-demo.spec.mjs) | Conservar el resultado inconcluyente de A, la confirmación de B y la ausencia de voz al repetir C. La prueba de axe espera una infracción. BR-C02 sigue inconcluso. |
| ai | [AI_LOG](AI_LOG.md) · Hero, PC.3.3a y LCL.4B, [portada](../app/sepia/landing.tsx) | Distinguir propuesta, sustitución, error de implementación, corrección y síntesis del registro humano. |
| questions | [Preparación de beta](research/BETA_READINESS_REPORT.md), HC.3.4 y seguimiento de LCL.4B | Prevalece PC.1 sobre el alcance anterior de la beta. Son propuestas sin fechas ni autorización de nuevos estudios. |

## Comprobaciones técnicas

Revisión de fuentes y código. Inspección en Chrome del artículo de alto contraste a 1280 px y de la tabla de validación a 320 px. Revisión visual de las dos capturas de 004D. Se mantuvo la escala original de las imágenes y se añadió texto alternativo localizado.

El [recorrido de Research](../tests/validation/research.spec.mjs) comprueba grupos, trece destinos por teclado, foco, ubicación, fuentes, enlaces internos únicos, ausencia de enlaces a laboratorios, imágenes, cambio de idioma y preferencias, conservación de controles y ancho del documento. [Foundations](../tests/validation/foundations.spec.mjs) actualiza el recuento del índice de Research. [Color](../tests/validation/explore-color.spec.mjs) y [experiencia pública](../tests/validation/public-experience.spec.mjs) cubren la continuidad de las referencias existentes. Las comprobaciones de esta fase evalúan la documentación. No se repitieron los ensayos históricos ni las sesiones con tecnología de asistencia.

## Pendiente de revisión humana

- Validar lenguaje ES/EN, claridad de las preguntas y distinción entre ilustración, demostración e historia. Revisar uso público de las capturas y los extractos de voz antes de publicar.
- Confirmar la atribución de decisiones sin actas individuales, las diferencias de inventario y si se requieren explicaciones adicionales sobre las alternativas aplazadas.
- Mantener F005B5-02 / F006A6-03 como limitación conocida en la combinación de Modelo observada y riesgo pendiente en otras. F006A33-02 sigue como posible bloqueo. No extrapolar a Canal. Conservar FHC32-02 y las preguntas sobre claridad, tacto y percepción.
- La revisión de integración general, otros entornos, zoom nativo y evaluación con participantes quedan fuera de esta entrega. Sin publicación ni apertura del repositorio.
