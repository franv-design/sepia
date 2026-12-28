# Modelo de estados

> Hipótesis histórica. Para el modelo adoptado consultar 006A.5 y 006A.6 en la [arquitectura semántica](SEMANTIC_ROLE_ARCHITECTURE.md).

Hipótesis para Task 003. El estado deriva de HTML, Radix o el flujo de aplicación. CSS asigna una apariencia a las señales existentes. La [matriz de auditoría](../audit/COMPONENT_MATRIX.md) registra el baseline y los conflictos pendientes de comprobar.

| Estado | Duración y origen | Composición propuesta |
|---|---|---|
| Default | Reposo, base de la variante | Define superficie, tinta y límite aplicables. Puede ser reposo de un control marcado o expandido. |
| Hover | Transitorio, `:hover` donde el dispositivo principal admite hover | Capa sobre reposo, también con foco o selección. Restringir a acciones disponibles. |
| Active | Transitorio, `:active` durante activación | Prioridad sobre Hover para la pintura de interacción. Verificar secuencias reales con ratón, táctil y teclado. |
| Focus-visible | Transitorio, heurística del navegador | Indicador independiente de superficie, borde de error y marcas. Respeta las composiciones donde el foco se pinta en la etiqueta. |
| Disabled | Persistente mientras dure la indisponibilidad | `disabled` nativo o estado de Radix. Suspende Hover y Active. Conserva valor marcado y, donde proceda, información de error. `aria-disabled` enfocable requiere bloqueo explícito de activación y foco visible. |
| Checked | Persistente, `checked`, `aria-checked` o `data-state` | Check, punto o posición de thumb. Checkbox mixed necesita señal distinta y semántica indeterminada. Radio y Switch tienen sus dominios propios. |
| Selected | Persistente en el patrón, p. ej. `aria-selected` cuando el rol lo admite | Distinguir valor confirmado de opción enfocada. En toggle Button, usar `aria-pressed` con etiqueta estable. |
| Expanded | Persistente hasta cierre, `aria-expanded` en el disparador del patrón | Conservar estado con foco y Hover. Chevron, etiqueta o relación con el contenido visible ayudan a comunicarlo. Recomprobar trigger con popup y retorno de foco. |
| Invalid | Persistente hasta corregir o reevaluar, `aria-invalid` en el control pertinente | Borde dedicado y mensaje asociado. Conservar indicador de selección y foco. En Button simple normalmente no aplica. |
| Loading | Temporal de proceso, pertenece a la aplicación | Identificar progreso o espera con texto y anuncio pertinente. Prevenir duplicados en el handler si la acción queda temporalmente indisponible. Permitir cancelar cuando el flujo lo ofrezca. |

## Resolver por propiedad

1. Pintar base, variante y estado de valor. Aplicar hover y luego active si hay disponibilidad; conservar check, punto o posición del thumb.
2. Dar a invalid un canal de error que pueda coexistir con la marca y el foco. Si el mismo borde identificaba la selección, usar forma para selección y mensaje para el error. Resolver conflictos por propiedad y por estado, con especificidad y capas previsibles.
3. Si disabled, aplicar apariencia de disponibilidad sin hover/active. Si loading, la política del flujo decide disponibilidad y retención del foco. Mantener el nombre y la posición del control o definir un retorno de foco cuando cambie la estructura.
4. Dibujar foco en un canal independiente, incluso con error o loading si el nodo sigue siendo enfocable. Comprobar recorte por contenedores, etiquetas de campo, portales y colores forzados.

| Combinación de control | Resultado que se debe comprobar |
|---|---|
| Checkbox marcado/mixto + invalid + foco | Marca diferenciada, borde y mensaje de error, foco exterior distinguible. Confirmar anuncio de mixed. |
| Radio marcado + disabled | Punto persistente y anuncio de indisponibilidad; flechas según la semántica del grupo y sus ítems disponibles. |
| Switch marcado + foco o disabled | Posición del thumb legible y distinguible de la pista en ambos estados, también sin transición. |
| Button expanded/pressed + hover + foco | Señal persistente reconocible tras acabar hover. El indicador de foco queda visible. |
| Button loading + foco | Estado textual y anuncio según el flujo, operación repetida bloqueada cuando corresponda. Si existe acción de detener, conserva nombre y operación propios. |

## Qué convertir en token

- **Background.** Justificar un valor de estado independiente cuando la mezcla cambie con el fondo anfitrión o cuando la diferenciación entre reposo y hover deba ajustarse por modo. Conservar un derivado en otros casos tras medirlo.
- **Foreground.** Compartirlo si supera las pruebas sobre todas las superficies pertinentes. Separarlo cuando el relleno cambie lo suficiente para romper el par, como sugiere destructive Active, o cuando el color del indicador requiera independencia de la tinta general.
- **Border.** Separar límite operativo, separador decorativo, error y foco cuando tengan funciones y adyacencias distintas. Añadir un borde de variante/estado solo si el límite o el estado requiere un ajuste propio. Para Switch, medir thumb contra track y track contra fondo cuando esas señales identifiquen el control.
- **Estilo local.** Selectores, relación label/control, forma de check/punto, posición del thumb, composición de iconos, precedencia, elección de outline o sombra interior, estilo discontinuo y gestión de eventos. Un valor compartido de ancho, radio, duración, separación o color tiene sentido si varios consumidores necesitan la misma política verificable. Evitar la matriz completa de variante × estado × propiedad como contrato público.

## Dos señales a experimentar

**Disabled discontinuo.** La [captura](../figma/button-states.png) muestra contorno discontinuo y relleno visualmente ausente en las cinco variantes con cuerpo, con atenuación tonal en Link. Probar borde de ancho reservado, fondo transparente y tinta explícita frente a la opacidad del elemento completo. Medir legibilidad en xs e icon-xs, luz y oscuridad y superficies coloreadas. Evaluar reconocimiento frente al reposo outline y frente al foco, también en escala de grises y forced colors. El trazo requiere una pauta visual y semántica consistente. Las excepciones de contraste para controles inactivos permiten investigar la legibilidad como objetivo de diseño. Un enlace en Slot requiere un patrón específico para impedir navegación y activación cuando corresponda. [Contrastes exportados](TOKEN_ALTERNATIVES.md#contraste-calculado) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

**Profundidad Active.** La captura sugiere una línea superior sombreada. Probar una sombra inset o una capa de pintura interior con la misma caja y región operable; comparar con el desplazamiento de 1 px de Maia, condicionado por aria-haspopup. Reservar grosor de borde en todos los estados. Aislar el efecto de profundidad del cambio de fondo para saber cuál comunica presión. Medir si persiste una señal estática cuando se desactiva movimiento o el navegador elimina sombras. Confirmar la técnica de Figma en capas antes de atribuirle parámetros de implementación. [Auditoría de Button](../audit/BUTTON_INTERACTION_DESIGN.md)
