# 006A.4 — Portal Context Research · Ready for Human Review

F005B5-05 sigue abierto hasta la revisión humana y la validación de la estrategia seleccionada. El fixture vive en `/lab/integration` bajo «006A.4 · Contexto de portales». Compara la misma composición con los wrappers Select y Dialog del proyecto. [Contrato semántico consolidado](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md) · [Decisiones D01–D07](../DECISIONS.md#task-006a4--surface-context-architecture)

## Alternativas implementadas

- **Baseline · `document.body`.** Radix usa su destino por defecto. Los roles del Trigger y de la muestra se resuelven en su rama DOM, mientras Dialog y SelectContent heredan de la raíz.
- **A · Scoped portal container.** Cada ámbito tiene un host DOM estable fuera del panel con scroll y dentro del propietario semántico. Los wrappers reenvían la prop opcional `portalContainer` al `Portal` de Radix. Overlay, DialogContent y el Select abierto desde Dialog se montan en el host del ámbito anidado.
- **B · Explicit context propagation.** El fixture combina las asignaciones del padre y las locales, con precedencia local, y las pasa como `style` a SelectContent y DialogContent. React actualiza las propiedades cuando cambia el propietario y Radix conserva el destino bajo `body`. El scrim usa el estilo fijo del wrapper compartido.

El fixture limita los overrides a seis roles existentes. Ámbar y Azul tienen asignaciones distintas. Anidado cambia Popover y Highlighted y hereda los otros roles. F8 alterna Popover, Overlay Border y Highlighted en el ámbito con foco, incluso desde los portales. La casilla de recorte añade `contain: paint` al propietario para ensayar un límite más estricto. Los colores pertenecen exclusivamente a las muestras de diagnóstico. [Fixture](../../app/lab/integration/portal-context-fixture.tsx) · [CSS del fixture](../../app/lab/integration/portal-context-fixture.module.css)

## Matriz de resultados

| Comprobación | Baseline | A · Contenedor por ámbito | B · Propagación explícita |
| --- | --- | --- | --- |
| Tokens efectivos y ownership | Pierde los overrides locales. El portal usa los valores efectivos de `body`. | Hereda los seis roles del propietario, con precedencia anidada por cascada. | Recibe los seis roles efectivos mediante props, con precedencia anidada por composición. |
| Aislamiento y cambio en vivo | Cambia la muestra local y el menú conserva los colores raíz. | Cambian relleno, borde y resaltado con el menú abierto. El nodo, el foco, el hermano Azul y `body` se conservan. | Mismo resultado para las asignaciones explícitas del fixture. |
| Posición y scroll | Popper sigue el desplazamiento interior de 8 CSS px y conserva la alineación con el Trigger. | Mismo resultado con el host fuera de la región de scroll. | Mismo resultado bajo `body`. |
| Clipping y stacking | El contenido sobrepasa el panel estrecho y el recorte del propietario. Scrim de ancho completo. | El contenido sobrepasa el panel estrecho. Con `contain: paint` en el propietario, el menú pierde área operable y el scrim queda limitado al ancho local. | El contenido sobrepasa ambos límites y el scrim conserva el ancho completo. |
| Teclado, foco y Select en Dialog | Espacio, flechas, salto de Disabled, Enter, Escape, ciclo de Tab del modal y devolución a ambos triggers pasan en la composición sin recorte del propietario. | Mismo recorrido. El menú queda por encima del diálogo en el punto probado. | Mismo recorrido, incluido el punto probado por encima del diálogo. |
| Compatibilidad y coste | Directo con Radix y los wrappers existentes. Coste bajo para un ámbito único. | Usa la API pública de Radix. Coste medio por host, ciclo de vida y restricciones sobre sus ancestros. | Usa `style` en Content. Coste medio en el fixture y mayor al introducir cascada de producto, más consumidores y preferencias no expresables como variables. |

## Evidencia técnica y límites

- Playwright lee colores de fondo, tinta y borde de Content, relleno y outline del ítem enfocado y pintura del check. Comprueba el padre DOM del wrapper de Popper, que F8 preserve el nodo y el foco, y que un override del padre llegue al ámbito anidado cuando este no declara ese rol. Tras editar Ámbar, Azul y `body` conservan sus lecturas. [Aserciones](../../tests/validation/portal-context.spec.mjs)
- La geometría usa rectángulos DOM y seguimiento del scroll. `elementFromPoint` comprueba si el tramo inferior del menú recibe el puntero por encima del diálogo y más allá del panel estrecho. Bajo recorte, el rectángulo de A sigue extendiéndose, pero su tramo inferior pierde el hit test. El ancho del scrim detecta el efecto del nuevo bloque contenedor de posición fija.
- En las muestras diagnósticas Ámbar, Azul y Anidado, respectivamente, los ratios nominales sRGB son **12,92 / 12,23 / 11,73:1** para texto sobre Popover, **10,11 / 9,17 / 8,34:1** sobre Highlighted y **5,91 / 5,38 / 4,88:1** para Ring sobre Highlighted. Tras F8 en Ámbar son **13,29 / 9,98 / 5,84:1** para esas tres adyacencias. Las cifras usan los pares opacos del fixture. La validación contextual de superficies de referencia requiere examinar también el fondo exterior del borde, el scrim compuesto y los estados de producto en sus adyacencias efectivas. [Contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- Se ensayó `position="popper"` con alineación inicial y una región de scroll de 10 × 5 rem. Quedan por validar el modo `item-aligned`, colisiones en bordes del viewport, tacto, otros motores, tecnologías de asistencia reales y combinaciones de preferencias. F005B5-02 permanece abierto. El caso de recorte es una condición deliberada de fallo para A. B cubre asignaciones React controladas. Selectores de ancestro, cambios externos de CSS, tipografía heredada, dirección y preferencias de comportamiento requieren su propio mecanismo y verificación antes de extenderla.

## Aplicabilidad y recomendación

Avanzar **B para la próxima validación de Select dentro de Dialog**. Conservó el contexto local y el comportamiento observado de Popper y del modal incluso con el propietario recortado. Revisar la composición de asignaciones y su precedencia en un caso real antes de adoptar B. A sigue siendo candidato cuando puede garantizarse un host estable dentro del ámbito y fuera de todos los ancestros que recortan o restringen el apilamiento. El baseline sirve como referencia para composiciones con un único contexto de raíz.

| Patrón | Pregunta para la siguiente validación |
| --- | --- |
| Tooltip | El wrapper local consume `foreground` y `background` para burbuja y flecha. Verificar hover, foco, Escape y clipping, con asignaciones adecuadas a ese par. [Radix Tooltip](https://www.radix-ui.com/primitives/docs/components/tooltip) |
| Popover y Dropdown Menu | Ambos exponen un destino de portal. Popover admite interacción modal y no modal. Dropdown Menu añade navegación y submenús, que pueden tener sus propios destinos y capas. Verificar arrastre de foco, colisiones y cierre por interacción externa en cada composición. [Radix Popover](https://www.radix-ui.com/primitives/docs/components/popover) · [Radix Dropdown Menu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu) |
| Dialog, Sheet y Alert Dialog | Evaluar el scrim y Content como piezas distintas. Los paneles laterales y las acciones bloqueantes requieren comprobar cobertura del viewport, foco inicial, bloqueo de scroll y vuelta al activador con su propio patrón. |

## Versiones, archivos y reproducción

El lockfile y los artefactos instalados fijan React/React DOM **19.3.1**, `radix-ui` **1.8.1**, Select **2.4.1**, Dialog **1.3.1**, Portal **1.2.0**, Popper **1.4.0** y CLI shadcn **4.23.1**. Las páginas oficiales documentan la API pública, que se contrastó con los tipos y módulos instalados. En estos módulos Select reenvía `container` al portal y Dialog lo aplica a cada hijo portado. React conserva la jerarquía lógica de contexto y eventos al cambiar de rama DOM y recrea el contenido si cambia el destino. Los wrappers shadcn de referencia para esta prueba son las copias personalizadas del repositorio. [React 19.3](https://react.dev/reference/react-dom/createPortal) · [Radix Select](https://www.radix-ui.com/primitives/docs/components/select#portal) · [Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog#portal) · [shadcn Select](https://ui.shadcn.com/docs/components/radix/select) · [shadcn Dialog](https://ui.shadcn.com/docs/components/radix/dialog) · [CLI shadcn 4.23.1](https://github.com/shadcn-ui/ui/releases/tag/shadcn%404.23.1)

- Implementación en `app/lab/integration/{integration-lab.tsx,portal-context-fixture.tsx,portal-context-fixture.module.css}` y `components/ui/{select,dialog}.tsx`.
- Evidencia reproducible en `tests/validation/portal-context.spec.mjs`. Registro en este informe, `docs/DECISIONS.md`, `docs/audit/FINDINGS.md` y `docs/AI_LOG.md`.
- Ejecutar `pnpm exec playwright test portal-context.spec.mjs`. Para Edge en Windows, usar `BUTTON_BROWSER_CHANNEL=msedge`. Si ya hay servidor, indicar su URL mediante `BUTTON_BASE_URL`.
- En Edge sobre Windows pasaron las **9 pruebas** de `portal-context.spec.mjs` y las **13 pruebas** de `integration.spec.mjs`, incluida la comprobación axe-core de integración. El fixture usó un viewport de 1280 × 900 y movimiento reducido emulado. También pasaron ESLint, TypeScript, el build de producción y `git diff --check`.

## Continuación en 006A.8

El fixture de identificadores efectivos amplía B en una composición independiente del mismo laboratorio. El ensayo de valores explícitos permanece disponible para reproducir los seis roles de investigación originales. [Comparación y alcance de adopción](../architecture/ARCHITECTURE_READINESS_REPORT.md#propagación-y-alternativas)
