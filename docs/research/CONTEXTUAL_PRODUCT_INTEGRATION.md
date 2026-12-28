# HC.3.2 · Integración contextual de producto

## Auditoría previa a la adopción

Las notas de junio de 2026 introducen las primitivas conversacionales. Las de octubre presentan AI Elements como patrones de composición con ejemplos para Base UI, React Aria y Radix, y anuncian la sustitución progresiva de AI SDK Elements. La documentación de Chat distingue las primitivas del registry y el adaptador opcional para AI SDK. Se contrastaron los ejemplos Base solicitados y Chat Radix con el código del registry Radix `new-york-v4` de la rama `main`, consultado el 14 de diciembre de 2026. La versión instalada de shadcn en el proyecto se declara como ^4.23.1.

[AI Elements](https://ui.shadcn.com/docs/ai-elements) · [Junio](https://ui.shadcn.com/docs/changelog/2026-06-chat-components) · [Octubre](https://ui.shadcn.com/docs/changelog/2026-10-ai-elements) · [Chat Base](https://ui.shadcn.com/docs/ai-elements/base/chat) · [Chat Radix](https://ui.shadcn.com/docs/ai-elements/radix/chat) · [Message](https://ui.shadcn.com/docs/ai-elements/base/message) · [Prompt Input](https://ui.shadcn.com/docs/ai-elements/base/prompt-input) · [Suggestion](https://ui.shadcn.com/docs/ai-elements/base/suggestion)

| Patrón | Dependencias y conflicto evaluado | Composición, roles y comportamiento |
| --- | --- | --- |
| [Message](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/message.tsx) | React y cn. El wrapper del registry organiza la presentación con divs y alineación. | Adaptación del patrón con artículos, encabezados de autor y contenido HTML. Usa foreground, muted-foreground y link-foreground. Los enlaces reciben foco nativo. |
| [Bubble](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/bubble.tsx) | React, cva, cn y Slot de Radix. Variantes con mezclas de color y un ancho máximo que condiciona reflow. | Adaptación de la alineación con párrafo visible en muted y foreground. El autor se identifica por texto. |
| [Message Scroller](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/message-scroller.tsx) | @shadcn/react/message-scroller, cn, lucide y Button. El ejemplo ancla el turno del usuario y añade seguimiento. | Composición propia con región de scroll enfocable, seguimiento instantáneo en el extremo y Button de regreso. Conserva la lectura y usa ring para foco. |
| Prompt Input | Ejemplo con Input Group, Attachment y Dropdown Menu. Adjuntos y su estado quedan fuera del alcance. | Formulario, Label, Textarea, Button y Select compartidos. Usa sus roles de límites y estados operativos. Enter envía, Mayús + Enter inserta salto e IME conserva su composición. |
| [Input Group](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/input-group.tsx) | cn, cva y sus propias versiones de Button, Input y Textarea. Sus reglas trasladan borde y foco al grupo. | Composición propia con el límite, foco y feedback en cada control compartido. El formulario agrupa los controles semánticamente. |
| Message Actions | Patrón de acciones junto a la respuesta. | Button y Tooltip existentes, nombres accesibles y aria-pressed para feedback. Foco en la acción durante su actualización. |
| Suggestion | Acción de texto del ejemplo de AI Elements que compone Button. | Button Outline existente. Rellena el borrador y mueve el foco al Textarea para poder editarlo. |

Adopción por composición, con cero dependencias nuevas. Se conserva la arquitectura 006A, incluidos los portales Radix y sus identificadores adaptativos.


## Arquitectura

[/demo/chat](../../app/demo/page.tsx) se abre desde el Playground. Los dos modos comparten el historial, transcripción, compositor y acciones. La interfaz hereda Atkinson Hyperlegible Next y usa background, control-background y muted para las superficies de referencia. Los límites, radios y estados operativos los resuelven los componentes compartidos. Button, Label, Textarea, Select, Dialog, RadioGroup y Tooltip componen la ruta. El ámbito usa el feedback táctil optativo compartido de Button y conserva el click nativo.

El resolver compartido aplica contraste y movimiento al mismo árbol y a los portales. La reducción del sistema prevalece sobre la petición de la demo. Color Scheme usa next-themes en el documento, también para los portales bajo body. La opción Oscuro usa el esquema provisional. Contrast y Motion se conservan mientras está montada la ruta. El modelo elegido se aplica a los siguientes envíos. Cada turno conserva el modelo que usó.

Los dos historiales iniciales, los borradores, las respuestas simuladas y el feedback se guardan en memoria. Una nueva consulta elige un guion local a partir de las palabras del escenario y del modelo seleccionado. Se revela un bloque completo cada vez para mantener la estructura HTML. Detener o cambiar de conversación cancela el trabajo y conserva los bloques visibles. Reintentar recupera el error con una respuesta breve. El efecto limpia su temporizador al salir o desmontar. Los cambios de generación y las confirmaciones de las acciones usan regiones de estado separadas. La transcripción queda disponible para lectura sin anunciar cada bloque.

El historial utiliza una lista en nav con check persistente y aria-current. En pantallas estrechas queda encima de la conversación. El compositor ocupa su propia fila y el scroll de transcripción se puede manejar por teclado. El seguimiento del final es instantáneo cuando se permanece en ese extremo. Cada conversación conserva una posición en memoria y ofrece «Ir al final». El envío de un turno lleva al contenido reciente.

## Refinamiento de interacción

En un historial estrecho, la etiqueta «Actual» podía envolverse y competía con el título por el ancho disponible. La composición reserva un espacio fijo para el check, evita la compresión de los dos iconos y deja que el título flexible ocupe varias líneas. El check reutiliza `selection` en reposo y toma la tinta del botón en Active. El fondo y el peso del elemento actual acompañan el check y `aria-current` identifica la conversación en la navegación. Hover y Active conservan la pintura compartida del botón y Focus mantiene su contorno. Forced Colors usa SelectedItem y SelectedItemText y distingue Hover mediante el borde punteado. El elemento seleccionado fuera de Active mantiene el par de colores del sistema con ajuste explícito para evitar que Chromium inserte una placa de fondo sobre la que se pierda el título. La solución es local a la composición del chat.

La evaluación contextual motiva la revisión de HC-AD06 a **0,96**. El CSS compartido usa el mismo valor para escalar la cara y calcular su compensación. La transición sigue siendo de 120 ms y la tinta mantiene su tamaño. Se conservan las parejas cromáticas, Focus, el área interactiva, Standard, Button Link, Reduced Motion y Forced Colors. El Playground usa el valor compartido y el laboratorio parte de ese valor. Las opciones 0,94 y 0,98 siguen disponibles para comparación histórica. [Decisión HC-AD06](../DECISIONS.md#hc32--integración-contextual)

Lint, Typecheck y el build finalizaron correctamente. La regresión de producción aprobó 94 de 94 pruebas en Chrome. Edge aprobó las 26 pruebas dirigidas de la demo, el Playground y High Contrast Lab. La prueba del historial a 320 CSS px comprueba título multilínea, ancho de iconos, selección persistente, Hover, Active y Focus en Standard, High Contrast y Forced Colors emulado. La inspección de la captura confirmó la legibilidad del título sobre SelectedItem. [Pruebas del chat](../../tests/validation/chat-demo.spec.mjs)

## Escenarios reproducibles

| Escenario | Pasos y resultado esperado |
| --- | --- |
| HC-CS01 · Composición | Escribir en Mensaje, usar Mayús + Enter y editar dos líneas. Enviar con Enter y repetir con el botón. Probar confirmación de texto mediante IME y soltar el puntero fuera de Enviar. Comparar placeholder, límites, foco y el estado del botón con el borrador vacío. |
| HC-CS02 · Lectura | Enviar «Prepara un plan detallado» y desplazarse arriba durante la generación. Comprobar que la posición se conserva y que «Ir al final» muestra el contenido reciente. Leer encabezados, listas y enlace, copiar y votar. «Prepara un plan» activa el guion estructurado breve con el modelo Guía. |
| HC-CS03 · Recuperación | Enviar «Simula un error recuperable» y usar Reintentar. Luego enviar una consulta detallada y detenerla tras el primer bloque. Verificar el aviso, el foco, las acciones temporalmente no disponibles y el contenido parcial. |
| HC-CS04 · Historial | Crear una conversación, elegir una sugerencia, enviar y dejar otro borrador. Cambiar a Taller en la biblioteca con la respuesta en curso y volver. Comprobar la conversación actual, el borrador, la posición y el estado detenido. |
| HC-CS05 · Overlays | Abrir Modelo con teclado y explorar otra opción. Confirmar con Enter y reabrir para ver la selección persistente. Cerrar con Escape. Abrir Preferencias y recorrer sus radios, cerrar y comprobar retorno de foco. Enfocar una acción de respuesta para abrir Tooltip. Repetir en 320 CSS px y cerca del borde inferior. |
| HC-CS06 · Adaptación | En Programa de la sesión, dejar un borrador y desplazar la región. Cambiar Contraste a High Contrast, alternar Esquema entre Oscuro y Claro, y ajustar Movimiento. Comprobar la conservación de borrador, scroll y valor de modelo y repetir con reducción de movimiento del sistema. |

## Accesibilidad y alcance de la evidencia

Se revisaron los criterios de teclado y orden de foco (2.1.1, 2.4.3), foco visible y sin obstrucciones (2.4.7, 2.4.11), nombres, semántica y estados (2.5.3, 4.1.2, 4.1.3), uso de color, contraste, reflow y espaciado (1.4.1, 1.4.3, 1.4.10–12) y cancelación y tamaño de objetivos (2.5.2, 2.5.8). Las pruebas automatizadas de contraste, foco y semántica aportan evidencia en los estados ensayados. La conformidad requiere comprobaciones adicionales. [WCAG 2.2, recomendación W3C de 12 de diciembre de 2024](https://www.w3.org/TR/2024/REC-WCAG22-20241212/)

En el sondeo de producción con Chrome, el enlace de IFLA midió 7,83:1 en Standard Light y 10,84:1 en High Contrast Light. El outline del compositor con foco sobre la superficie de la ruta midió 5,74:1 y 10,84:1, respectivamente. A 320 CSS px el campo en High Contrast mostró el borde operativo de 2 px. El Select de esa composición conservó el outline de 1 px en Forced Colors emulado y la animación calculada fue none al emular reducción de movimiento. Son medidas sobre muestras puntuales.

El análisis de axe de la vista en Standard y High Contrast y de Preferencias abiertas en High Contrast no encontró infracciones de las etiquetas WCAG examinadas. El análisis separado con el menú de Modelo abierto sí reprodujo aria-hidden-focus, registrado previamente como F006A33-02. El teclado completó la selección y recuperó el foco. La comprobación de anuncios con AT conserva prioridad antes de concluir la validación contextual.

## Resultados técnicos

- Lint, Typecheck y build de producción correctos en Windows con Node 24.19.0 y Next.js 16.4.6.
- Chrome 158.0.8127.109 aprobó la suite completa de producción, 93 de 93 en 2,9 minutos. Edge 159.0.4402.55 aprobó las siete pruebas de la ruta. Se usaron Playwright 1.65.2 y axe-core 4.14.1.
- Las pruebas incluyen 1280, 768, 390 y 320 CSS px, una consulta larga sin espacios con salto de línea, espaciado aumentado, foco visible, cancelación por puntero, autoría, selección y overlays. Un sondeo adicional en Edge aplicó zoom CSS del 125 % a 400 CSS px. El ancho del documento se mantuvo en 400 CSS px. Tab conservó el foco en el menú abierto y Escape lo devolvió al activador.

Para repetir, servir el build con `npm.cmd run start -- --hostname 127.0.0.1 --port 3129`. En otra terminal, definir `BUTTON_BASE_URL` con `http://127.0.0.1:3129` y `BUTTON_BROWSER_CHANNEL` con `chrome` o `msedge`. Ejecutar `node node_modules/@playwright/test/cli.js test` para la regresión o añadir `chat-demo` para la ruta. [Pruebas de HC.3.2](../../tests/validation/chat-demo.spec.mjs)

## Hallazgos y limitaciones

- **Componente compartido.** F005B5-02 y F006A6-03 se reproducen. Al explorar otro modelo, la opción confirmada mantiene data-state=checked y expone aria-selected=false fuera del foco. El sondeo de axe con la lista abierta marcó el ámbito oculto por Radix en el documento completo (F006A33-02). F005B5-05 y F006A8-01–03 conservan la revisión de portales y overrides contextuales.
- **Necesidad del producto.** FHC32-01 registra el historial local, con lista acotada y scroll interno cuando crece. Su adecuación en historiales extensos y pantallas estrechas requiere evaluación.
- **Limitación de investigación.** FHC32-02 registra estados de generación y recuperación, y acciones icon-only en producción. La verificación con lector de pantalla debe comprobar los anuncios durante el streaming, el tooltip al recorrer acciones y la recuperación de foco al reintentar.
- **Seguimiento previo.** FHC14-01 permanece abierto para percepción, densidad y proximidad de objetivos. Focus + Invalid y Badge Focus conservan sus fixtures. El error simulado ocurre después del envío y no marca inválido el Textarea. Tooltip usa el par invertido compartido y mantiene el seguimiento de responsabilidad de superficie F006A33-01. [Registro](../audit/FINDINGS.md)
- **Recomendación pendiente de revisión.** Usar la evidencia de HC.3.3 para decidir si el historial o el feedback de generación justifican patrones compartidos. Los guiones, datos y valoraciones actuales son locales a la ruta.

## Guía histórica para HC.3.3

HC.3.3A documenta la evaluación técnica de estos escenarios. Las filas del historial fijan su escala Active en 1, con relleno y tinta de High Contrast y sin compensación residual. Las acciones convencionales usan 0,96. [Informe técnico y guía de revisión experta](CONTEXTUAL_ACCESSIBILITY_REPORT.md)

1. Repetir HC-CS01–06 en Standard Light y High Contrast Light con las mismas tareas. Registrar éxito, foco, contraste perceptivo, límites y retornos de foco.
2. Probar un historial largo a 320 CSS px, con zoom nativo y espaciado de usuario. Leer un mensaje anterior durante la generación, regresar al final y probar el compositor con tacto físico e IME real.
3. Con AT real, comprobar prioridad y frecuencia de avisos, lectura de bloques, valor confirmado del modelo al explorar y al cerrar, y el aviso de modalización de axe. Revisar menú y Tooltip con paletas nativas de Forced Colors.
4. Revisar las acciones icon-only, la geometría Balanced y FHC14-01 con participantes. Llevar a la revisión las observaciones de los fixtures de Badge Focus y Focus + Invalid. HC.3.3B aprobó la integración contextual en revisión experta. La evaluación con participantes pasa a post-beta. [Registro de revisión](CONTEXTUAL_ACCESSIBILITY_REPORT.md#hc33b--revisión-experta)
