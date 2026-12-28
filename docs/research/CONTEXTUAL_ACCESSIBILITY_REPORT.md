# HC.3.3A · Accesibilidad técnica de la interfaz conversacional

## Resumen ejecutivo

El historial de `/demo/chat` conserva su relleno y tinta Active de High Contrast Light con una cara inmóvil. El retorno de foco desde Reintentar y Regenerar permite al navegador desplazar el compositor hasta el campo de mensaje. La revisión de Select confirma una discrepancia entre la selección persistente y el árbol de accesibilidad durante la exploración, y reproduce la alerta de axe sobre el fondo modalizado. Ambos hallazgos requieren evaluación con lectores de pantalla antes de decidir una intervención en la primitiva.

## Interacción y teclado

La clase local del botón de historial fija `--_button-active-scale: 1`. Con ese valor, la compensación de ambos ejes queda en el inset base de Ghost, 0 px. La regresión mide caja, iconos, puntos de activación, contorno, escala, inset, tinta, check y relleno durante la pulsación. Un sondeo de 12 fotogramas al pasar de Hover a Active con puntero mantuvo escala 1 e inset 0 px desde el primer fotograma, con relleno y tinta Active. Nueva conversación conserva 0,96. Las comprobaciones de Standard, Button Link, Forced Colors emulado y movimiento reducido se apoyan en la ruta y los fixtures compartidos.

| Escenario | Evidencia de teclado en Standard Light y High Contrast Light a 320 CSS px |
| --- | --- |
| HC-CS01 · Composición | Tab inicial, nueva conversación, salto con Mayús + Enter y envío con Enter. La prueba histórica añade composición IME sintética y cancelación por puntero. |
| HC-CS02 · Lectura | Home y End en la región de mensajes, acciones con nombre propio, Tab entre votos y actualización de `aria-pressed`. La prueba histórica añade copia y lectura del portapapeles. |
| HC-CS03 · Recuperación | Error recuperable, Reintentar con Enter, foco y visibilidad del campo, Detener con Espacio y conservación del foco del control de envío. |
| HC-CS04 · Historial | Nueva conversación, cambio con Enter, foco y `aria-current` en la fila, recuperación de borrador. |
| HC-CS05 · Overlays | Modelo con flechas, Espacio y retorno de foco. La prueba de Select añade Enter, Tab y Escape, reapertura, cambio programático y Tooltip por teclado. |
| HC-CS06 · Adaptación | Preferencias, radios de contraste y movimiento, Escape, borrador y modelo conservados. Las pruebas adicionales cubren scroll, esquema provisional, portales y precedencia de la preferencia del sistema. |

Un sondeo adicional cambió a High Contrast durante la generación en una ventana de 320 CSS px y comprobó el estado en curso, el borrador y el modelo confirmado después de cerrar Preferencias. También activó Copiar con Espacio y verificó la confirmación visible.

La regresión de preferencias comprueba ámbitos hermanos y anidados, contraste y legibilidad diagnóstica independientes, Select dentro de Dialog y actualizaciones de movimiento que llegan al portal abierto. El chat aplica el esquema claro u oscuro provisional desde el documento y conserva la preferencia de contraste al cambiar de esquema. [Architecture Readiness Report](../architecture/ARCHITECTURE_READINESS_REPORT.md) · [Inventario semántico](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md)

Focus + Active y Focus + Persistent Selection se verifican directamente en el historial. El error aparece después del envío y su campo sigue operativo. Focus + Invalid y Badge Focus se revisan en los fixtures compartidos. El chat no contiene Badge. La prueba de teclado usa una pulsación de flecha sostenida hasta que cambia el radio. En el primer pase de Edge, un keydown/keyup sintético inmediato movió el foco sin confirmar el cambio. Radix difiere el movimiento de foco y su listener de radio limpia el indicador de flecha en keyup. Conviene verificar pulsaciones rápidas físicas antes de atribuir impacto a usuarios. [WCAG 2.2, criterios 2.1.1, 2.1.2, 2.4.3, 2.4.7 y 2.4.11](https://www.w3.org/TR/WCAG22/)

## Select y modalización

Radix Select 2.4.1 combina un activador `combobox` no editable con un `listbox` portaleado que recibe el foco DOM en sus opciones. El ejemplo select-only del APG conserva el foco DOM en el activador y representa la opción activa con `aria-activedescendant`. En el modelo instalado, `data-state=checked` y el check siguen el valor confirmado, `data-highlighted` señala el foco y `aria-selected` se calcula con `isSelected && isFocused`. Foco, exploración provisional y confirmación son eventos distintos. [Radix Select](https://www.radix-ui.com/primitives/docs/components/select) · [APG Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) · [APG Listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) · [Ejemplo select-only](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) · [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)

| Paso | Estado y evidencia |
| --- | --- |
| Cerrado | Chromium expone Modelo como combobox contraído con valor Guía. |
| Apertura | Guía recibe foco DOM y aparece seleccionada en el árbol AX de Chromium. Su DOM conserva checked y highlighted. |
| Flecha abajo | Guía detallada recibe foco y highlighted. Guía mantiene check y checked. El árbol AX expone ambas opciones con selected=false y omite el activador oculto. |
| Escape | Cierra, devuelve foco a Modelo y recupera el valor Guía en el árbol AX. |
| Confirmación | Enter desde la opción enfocada confirma Guía detallada y devuelve foco. La prueba a 320 px verifica también Espacio. |
| Reapertura y cambio programático | Se enfoca Guía detallada y mantiene su check. Cambiar el select nativo de enlace del formulario con `selectOption` actualiza el activador controlado a Guía. Al reabrir, Guía tiene el foco y `aria-selected=true`. |

`hideOthers(content)` aplica `aria-hidden` al fondo, incluido el ámbito del chat con el activador, Textarea, historial, enlaces y región de scroll. Un sondeo con 20 conversaciones encontró 33 descendientes candidatos a foco secuencial en ese ámbito. Los dos guards tienen `tabindex=0` y quedan ocultos al árbol AX. El portal queda fuera de ese fondo y recibe Contrast, Motion y el esquema efectivo. La primitiva bloquea puntero externo, intercepta Tab, atrapa foco mientras está abierta y lo devuelve al activador al cerrar. Axe detecta los controles de fondo en el DOM. Las pruebas encuentran el foco dentro del menú hasta Escape o confirmación. La diferencia entre el alcance del escáner y el comportamiento de teclado explica la señal y deja abierta la experiencia en navegación virtual.

La exposición del valor previo durante la exploración merece prioridad frente a la alerta aislada de axe. Primero se debe comprobar interoperabilidad con AT. Si hay una barrera, evaluar una corrección upstream de Radix o una composición piloto con Select nativo o patrón select-only, comparando foco, navegación virtual, táctil y contrato de portales. Cambiar `aria-selected`, retirar la modalización, sustituir Select o mantener un fork necesita revisión humana y evidencia de interoperabilidad.

## Estados conversacionales

Una región persistente `role=status` expone el inicio y mantiene el mismo texto durante la generación. Cambia al finalizar, detener o detectar el error recuperable. Reintentar vuelve a anunciar inicio por esa región, mientras la acción que desaparece entrega el foco al compositor. El error también está visible junto a Reintentar como texto ordinario. La prioridad cortés corresponde a una tarea recuperable. Los bloques se insertan como contenido navegable en una región sin live, con autor, encabezados, listas y enlaces. Aplicar `aria-busy` a toda la transcripción podría aplazar la lectura de contenido ya disponible. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

La segunda región `status` comunica copia, error del portapapeles y valoración guardada o retirada. Las acciones conservan nombres propios cuando el tooltip está cerrado. Los dos votos exponen `aria-pressed` y conservan el foco al cambiar. Dos copias consecutivas o cambiar de voto positivo a negativo pueden producir el mismo texto de confirmación, por lo que la segunda operación puede no generar una nueva mutación de la región. El cambio entre votos sigue expuesto en `aria-pressed`. Revisar con AT frecuencia, mensajes repetidos, resultados de portapapeles demorados al cambiar de hilo y anuncios de tooltip. La inspección técnica mide estructura y cambios de estado. La locución y su orden requieren escucha real.

## Contraste efectivo, reflow y objetivos

Sondeo Chrome en producción con muestras de estilos computados y composición de capas CSS sobre las superficies adyacentes. Valores redondeados a dos decimales. Los objetivos internos son 4,5 y 7 para texto normal, 3 y 7 para texto grande, 3 y 4,5 para indicadores y límites operativos, respectivamente. Disabled conserva 4,5 para texto y 3 para indicadores como metas voluntarias. WCAG AA usa 4,5 y 3 para texto normal y grande en 1.4.3, y 3 para información visual no textual necesaria en 1.4.11. Se conserva la política de superficies de referencia y estrés del sistema. [Foundations Requirements](FOUNDATIONS_REQUIREMENTS.md) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

| Muestra | Standard Light | High Contrast Light |
| --- | ---: | ---: |
| Párrafo de usuario sobre muted | 17,73 | 17,73 |
| Párrafo de asistente sobre background | 18,96 | 18,96 |
| Texto auxiliar y estado sobre background | 7,19 | 12,75 |
| Enlace IFLA | 7,83 | 10,84 |
| Placeholder del compositor | 7,19 | 12,75 |
| Borde del compositor en reposo | 6,45 | 8,82 |
| Título del historial seleccionado en reposo / Hover / Active | 17,65 / 15,16 / 15,16 | 17,65 / 12,79 / 11,99 |
| Check del historial en reposo / Hover | 5,36 / 4,61 | 10,14 / 7,34 |
| Icono de acción Ghost en reposo | 18,87 | 18,87 |
| Texto Enviar deshabilitado | 7,19 | 12,75 |
| Modelo con foco, outline externo | 5,74 | 10,84 |
| SelectContent, borde u outline externo | 6,45 | 8,82 |
| Opción destacada, texto / check | 17,73 / 5,36 | 17,73 / 10,14 |
| Tooltip, texto sobre fondo invertido | 18,96 | 18,96 |
| Error local | 5,00 | 8,30 |
| Borde Reintentar | 3,60 | 8,82 |

En High Contrast se observaron 18,96 para el título del diálogo y 12,75 para su descripción. El Tooltip usa el par invertido del componente compartido. Badge y Focus + Invalid se cubren en laboratorio. El test compara el ink de check Active con la misma tinta del título y verifica que el relleno Active es el del Button compartido. Los cambios cromáticos entre Hover y Active se valoran por su función y por el contraste de la información contra la superficie efectiva.

La regresión cubre 1280, 768, 390 y 320 CSS px, espaciado de WCAG 1.4.12 y palabras largas con saltos. En Chrome, 20 entradas ocuparon 804 px dentro de una lista de 128 px a 320 CSS px. La última entrada llegó a recibir foco con scroll interno de 676 px. El ancho del documento siguió en 320 px con ese historial y raíz tipográfica a 200 %. Esta última medida comprueba ancho con redimensionamiento CSS. El zoom nativo y la inspección de recortes a 200 % quedan pendientes.

En la muestra a 320 CSS px, las cuatro acciones de icono midieron 36 × 36 px y sus cajas quedaron separadas 8 px. Modelo midió 76 × 36 px, el historial 280 × 36 px y el campo 288 × 56 px. El test comprueba 24 × 24 efectivos con hit testing centrado en Modelo y la acción de voto y compara la geometría del historial durante Active. Varios controles quedan por debajo de 44 × 44, el objetivo contextual preferente. En Preferencias, la etiqueta de High Contrast midió 126,81 × 32 px y los nueve puntos de la muestra centrada de 24 × 24 px alcanzaron la etiqueta asociada al radio de 20 × 20 px. [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [Balanced y objetivos interactivos](HIGH_CONTRAST_CONSOLIDATION_REPORT.md#balanced-y-objetivos-interactivos)

## Axe y regresión

Playwright guarda por estado reglas evaluadas e inaplicables, infracciones e incompletos con nodos y motivo. Se usan las etiquetas `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa` sobre el documento completo. La ejecución dirigida de Edge registró los resultados siguientes.

| Estado | Reglas aplicables | Infracciones | Incompletos |
| --- | ---: | --- | --- |
| Standard Light | 26 | 0 | 0 |
| High Contrast Light | 26 | 0 | 0 |
| Vacía a 320 CSS px | 26 | 0 | 0 |
| Generación activa | 26 | 0 | 0 |
| Respuesta extensa | 28 | 0 | color-contrast en 18 nodos de autoría, encabezados, párrafos y listas |
| Error recuperable | 28 | 0 | color-contrast en 21 nodos de la transcripción |
| Preferencias abiertas | 22 | 0 | aria-hidden-focus en fondo y guards |
| Modelo abierto | 26 | aria-hidden-focus en el ámbito de fondo del chat | aria-hidden-focus en guards y bypass en html |

La unión de reglas aplicables incluye `aria-allowed-attr`, `aria-conditional-attr`, `aria-deprecated-role`, `aria-hidden-body`, `aria-hidden-focus`, `aria-prohibited-attr`, `aria-required-attr`, `aria-required-children`, `aria-required-parent`, `aria-roles`, `aria-toggle-field-name`, `aria-valid-attr`, `aria-valid-attr-value`, `avoid-inline-spacing`, `button-name`, `bypass`, `color-contrast`, `document-title`, `duplicate-id-aria`, `form-field-multiple-labels`, `html-has-lang`, `html-lang-valid`, `label`, `label-content-name-mismatch`, `link-name`, `list`, `listitem`, `meta-viewport`, `nested-interactive`, `scrollable-region-focusable` y `target-size`. Las verificaciones de contraste incompletas requieren inspección del contexto de pintura del nodo. La calidad de anuncios, el foco en todas las trayectorias y la percepción de estados requieren comprobaciones adicionales.

La ejecución usa Node 24.19.0, Next.js 16.4.6, Playwright 1.65.2 y axe-core 4.14.1. Lint, Typecheck y build de producción correctos. Para repetir, servir con `npm.cmd run start -- --hostname 127.0.0.1 --port 3133`, configurar `BUTTON_BASE_URL=http://127.0.0.1:3133` y `BUTTON_BROWSER_CHANNEL=chrome` o `msedge`, y ejecutar `node node_modules/@playwright/test/cli.js test`. Para la ejecución dirigida añadir `chat-demo high-contrast adaptive-readiness`. El reporter JSON conserva los adjuntos de axe. [Suite del chat](../../tests/validation/chat-demo.spec.mjs)

Chrome 158.0.8127.109 aprobó la regresión completa sobre producción, **97 de 97** en 6,5 minutos. Edge 159.0.4402.55 aprobó las **33 de 33** pruebas dirigidas. Firefox de escritorio lanzó el proceso pero Playwright agotó el tiempo de conexión. El binario WebKit de Playwright no estaba instalado. La cobertura de esos motores queda pendiente.

## Matriz de hallazgos

| Finding | Evidencia | Impacto | Criterio WCAG u objetivo interno | Intervención | Estado | Validación restante |
| --- | --- | --- | --- | --- | --- | --- |
| HC.3.3A · Active del historial | Escala 1, inset 0 y caja estable. Acción convencional 0,96 | Movimiento de una fila larga al elegir conversación | Estabilidad perceptiva | Configuración privada en la fila | Aplicada | Percepción con participantes |
| F005B5-02 / F006A6-03 | Check y valor confirmado persisten. AX deja ambas opciones sin selección al explorar | Posible pérdida de referencia del valor confirmado con AT | 4.1.2 | Evidencia DOM, AX y prueba del valor controlado | Limitación de la primitiva, abierta, prioridad alta de validación | NVDA, JAWS y VoiceOver |
| F006A33-02 | Axe señala el fondo con Select abierto. Opciones accesibles y retorno comprobado con teclado | Posible salto al fondo con navegación virtual | 2.1.2, 4.1.2 | Caracterización del portal y modalización | Limitación de la primitiva y del análisis automatizado, abierta | Navegación virtual, foco al abrir y cerrar |
| FHC32-02 | Estados corteses, nombres independientes y mutación potencialmente idéntica en acciones repetidas | Seguimiento de generación y confirmación de acciones | 4.1.2, 4.1.3 | Foco visible al recuperar o regenerar, cobertura de estados | Validación con AT pendiente | Escuchar secuencia completa, repetición y cambios rápidos de hilo |
| FHC32-01 | Lista de 20 elementos, 128 px de altura y scroll interno a 320 CSS px | Más pasos para moverse entre historial y compositor | 1.4.10, 2.4.3, 2.4.11 | Sondeo y regresión de títulos largos | Evaluación de producto abierta | Historiales reales, zoom nativo y tacto |
| FHC14-01 | Modelo y voto pasan el hit test de 24 px. Varias cajas de 36 px quedan por debajo de la preferencia de 44 | Mayor exigencia de precisión | 2.5.8 y objetivo contextual 44 × 44 | Medición sin ampliar capas de activación | Objetivo interno y percepción pendientes | Etiquetas y separación, paletas del sistema, comparación con participantes |
| Preferencias con pulsación breve | Un keyup sintético inmediato se adelantó a la selección diferida de Radix | El usuario podría necesitar Espacio para confirmar tras enfocar con flecha | 2.1.1 | Caracterización del tiempo de foco y confirmación de Espacio | Limitación de la automatización con posible impacto por validar | Pulsación física breve en ambos modos |

## Guía histórica para revisión experta

1. Repetir HC-CS01–06 con NVDA en Edge, JAWS en Chrome y VoiceOver en Safari. Registrar lo que se oye, especialmente el valor confirmado durante las flechas, el retorno de foco y la navegación virtual en torno al menú.
2. Escuchar inicio, progreso, parada, final, error, reintento, copias repetidas y votos. Verificar los anuncios con foco en el campo, en la transcripción y en los botones. Probar teclado físico, IME y portapapeles demorado.
3. Comparar ambos modos con zoom nativo, espaciado aumentado y Forced Colors nativo. Revisar el scroll del historial y del compositor, pulsaciones breves de flechas en Preferencias, foco en los portales y proximidad de acciones.
4. Llevar a la revisión con participantes la lectura de títulos largos, la pulsación inmóvil del historial, los iconos sin etiqueta visible y la geometría Balanced. Las observaciones técnicas de esta fase se limitan a los entornos y estados probados.

## HC.3.3B · Revisión experta

| Área | Resultado |
| --- | --- |
| Interaction feedback | Approved |
| Contrast & hierarchy | Approved |
| Selection Geometry | Approved |
| Keyboard & Focus | Approved |
| Responsive & Zoom | Approved |
| Screen reader: Select | Approved |
| Screen reader: Chat | Approved |
| Native preferences | Approved |

**Observaciones:** ninguna. El resultado comunicado cubre las ocho áreas. Las combinaciones concretas de AT, navegador, dispositivo y configuración carecen de registro. La guía anterior recoge escenarios propuestos. Los resultados técnicos y los pendientes de interoperabilidad conservan el alcance de HC.3.3A. [Clasificación para beta](../audit/FINDINGS.md#hc34--clasificación-para-beta)
