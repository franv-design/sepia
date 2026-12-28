# Foundations · Requisitos de investigación para Task 006

Task 006 parte de las decisiones humanas de los laboratorios y de las limitaciones técnicas registradas en 005B.6. Evaluará alternativas con el mismo inventario de componentes y superficies. La ratificación de una arquitectura queda sujeta a revisión humana y a evidencia de las composiciones de destino. [Síntesis de componentes](COMPONENT_RESEARCH_SUMMARY.md)

HC.1.4 ratificó los objetivos internos de contraste, el tratamiento Disabled, la geometría de foco y la responsabilidad por superficie para la investigación de High Contrast. La comprobación de geometría de Selection requiere medir sus dimensiones visibles y su área interactiva efectiva por separado. [Decisiones HC.1.4](../DECISIONS.md#hc14--ratificación-de-high-contrast) · [FHC14-01](../audit/FINDINGS.md#hc14--human-review)

| Responsabilidad | Requisito y comprobación |
|---|---|
| Primitive tokens | Inventariar valores y alias de color, dimensiones, tipografía, radio, opacidad y movimiento. Trazar su procedencia y sus consumidores antes de decidir cuáles pertenecen al contrato. |
| Roles semánticos de color | Examinar roles independientes para selección, foco, superficie, borde, track Off, contenido Disabled, borde Disabled, error en perímetro y mensaje, y feedback transitorio. Sea/500 y Neutral/700 ilustran por qué compartir valor permite conservar responsabilidades distintas. |
| Contexto de superficie | Resolver adyacencias interior y exterior, opacidad efectiva y composición. Repetir sobre blanco, Background, Muted y Sand/50–200, incluidos rellenos coincidentes y la superficie propia del menú. |
| Tipografía | Verificar herencia de familia, escala, peso e interlínea en componente, Field y portal. Ensayar etiquetas, ayudas, errores, texto largo y espaciado de usuario con fuentes reales. |
| Geometría | Medir radios, borde, outline, separación, capa adaptada a la forma y recorte. Diferenciar caja operativa, pintura fuera del flujo y espacio entre vecinos. |
| Tamaño adaptable | Verificar mínimos, crecimiento, envoltura y orden de reflow antes y después de hidratar. Revisar grupos, icon-only, campos multilínea y Select con valor largo. |
| Políticas de interacción | Especificar responsabilidades para Hover, Active, Focus-visible, Expanded, Highlighted y valor persistente. Confirmar precedencia y combinaciones mediante teclado, ratón, tacto y ausencia de hover. |
| Política de foco | Evaluar pintura independiente, espacio reservado, foco con Invalid, apertura y devolución de foco, y visibilidad en overlays. Usar outlines exteriores de Button y Selection e interior de SelectItem como fixtures. |
| Política Disabled | Conservar nombre, valor y anatomía donde corresponda, omitir acciones y envío según la semántica y medir límites de superficie. Documentar la meta voluntaria de texto y el 4,27:1 de Neutral/700 sobre Sand/200. |
| Validación y error | Separar rol de perímetro, tinta, icono, texto, asociación y aviso de envío. Medir contexto Terracota, distinguir foco con error y evaluar recuperación tras editar con tecnologías de asistencia y usuarios. |
| Alcance de portal | Resolver F005B5-05 antes de adoptar el contrato de tematización. Verificar coincidencia de preferencias efectivas entre trigger y contenido, incluso en ámbitos anidados y durante cambios con el menú abierto. |
| Preferencias independientes | Modelar contraste, legibilidad, densidad, movimiento y decisiones de contenido o interacción como dimensiones combinables. Probar cambios locales y valores heredados con componentes compartidos. |
| Composición de presets | Explorar Standard, High Contrast y Low Cognitive Load como agrupaciones de preferencias. Definir precedencia y resolución de combinaciones. Evaluar High Contrast sobre las superficies efectivas y Low Cognitive Load con tareas y personas. |
| Forced colors | Verificar contornos, selección, error y Disabled con colores de sistema. Comparar Edge en emulación con paletas reales de Windows y comprobar que la selección semántica y los objetivos siguen disponibles. |
| Reduced motion | Suprimir animaciones no esenciales conservando posición informativa, foco, selección y respuesta de apertura. Verificar cambios de preferencia y combinaciones con forced colors. |

## F005B5-05 · Alcance de tema y portal

Radix monta el wrapper Popper del candidato bajo `document.body`, fuera del panel de origen. `SelectContent` recibe explícitamente las clases de fuente y del módulo de tokens. Eso recompone `--input`, `--popover`, `--ring`, `--interaction-hover` y `--interaction-active` en la lista, además de los roles Disabled y la familia local. Un override que solo se hereda de un panel, o un selector ancestro que expresa preferencias, pierde alcance. Un diálogo anidado puede introducir un segundo ámbito y un nuevo orden de capas. High Contrast requiere coherencia de texto, superficie, selección, límites y foco, junto con la respuesta independiente a forced colors. Low Cognitive Load puede afectar densidad, movimiento, etiquetas y orden de interacción, propiedades que requieren evaluar tanto estilos como comportamiento y contenido. [Evidencia del portal](../experiments/FORM_CONTROLS_VALIDATION_REPORT.md#12-portal-y-herencia)

| Alternativa para investigar | Ventaja y condición que debe comprobarse |
|---|---|
| Tema en raíz | Trigger y menú comparten herencia si toda la experiencia usa los mismos valores. Probar overrides locales y simultaneidad de temas. |
| Contenedor de portal por ámbito | El menú puede heredar del ámbito local mediante `Select.Portal container`. Probar clipping, contexto de apilamiento, posicionamiento, scroll, modalización y devolución de foco. |
| Propagación explícita de preferencias | El portal puede permanecer en el destino de overlays y recibir las preferencias efectivas. Medir duplicación, precedencia, actualización, sincronización y consistencia entre CSS y comportamiento. |
| Combinación | Evaluar una raíz común con destino o propagación local cuando exista un override. Registrar para cada preferencia quién la resuelve y quién la consume. |

La comprobación de adopción requiere fixtures con ámbitos hermanos y anidados, cambios de preferencia con el menú abierto, Trigger en diálogo o drawer desplazable, varias capas, clipping, posicionamiento estrecho, teclado y devolución de foco. Medir valores computados y pintura en ambas ramas y validar con AT los efectos de modalización. F005B5-02 permanece como bloqueo separado de Select y requiere sus propias pruebas de anuncios. Ambos hallazgos permiten comenzar la investigación de Foundations. [API de Select Portal](https://www.radix-ui.com/primitives/docs/components/select#portal)


## HC.2 · Geometría compartida adoptada

Balanced fija 20 px para las cajas de Checkbox y Radio y para el contenedor de marca de SelectItem. Switch usa 40 × 24 px y Small 32 × 20 px. El área interactiva se verifica mediante hit testing y el resultado depende de etiquetas, proximidad y recorte. [Dimensiones, evidencia y criterios](HIGH_CONTRAST_CONSOLIDATION_REPORT.md#balanced-y-objetivos-interactivos)
