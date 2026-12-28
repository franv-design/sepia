# BR.2D · Standard Dark · Validación de interacción

> BR.4 · En Preferencias globales, Claro y Oscuro se combinan con Standard o High Contrast y con Structured Clarity (Low Cognitive Load). Cada visita empieza en Claro, independientemente del sistema y del tema almacenado. La navegación interna conserva el esquema en memoria. Al recargar se restablece Claro. Las instrucciones sobre cambio automático por sistema corresponden al ensayo histórico. BR.2 y BR.3A fijan los fondos Neutral/800 y Neutral/900, el inset inferior de Standard Dark y las progresiones de Secondary, Destructive y Outline en High Contrast Dark. Los scripts verifican 110/110 y 116/116 objetivos respectivamente. Siguen pendientes la percepción de pulsaciones breves, las pruebas con participantes, tecnología de asistencia y otros motores.

18 de diciembre de 2026 · `codex/br2a-dark-d` · árbol local sin consolidar

**Recomendación.** Pasar a revisión visual final. Los 110 objetivos medidos se cumplen, incluidos los cinco internos de profundidad y perímetro. Queda por decidir si se reconoce una pulsación breve sin movimiento y si se distinguen bien los estados simultáneos. La validación no acredita conformidad WCAG completa. El anexo BR.2C conserva la evidencia anterior y sus conclusiones históricas.

## Cambios y alcance

- **Trabajo local del diseñador.** El rótulo pequeño de Dark Lab ya consumía `muted-foreground` al iniciar BR.2D. Da 8,640 sobre Background. Se conserva Primary como relleno. Sin cambios de color, primitivos ni High Contrast Dark.
- **Profundidad.** `--button-active-inset-offset` y `--button-active-content-shift` valen +2/+1 px en Light y −2/−1 px en Dark. La luz inferior acompaña los inset claros. El padding suma por un lado y resta por el otro. La base Light se restablece también en `data-standard-light`. Primary, Secondary, Destructive, Outline y Ghost comparten la regla. Link mantiene subrayado de 2 px y su excepción icon-only. Las referencias de Dark Lab consumen ambos tokens.
- **Tacto.** Chrome mantuvo `data-touch-active` sin `:active` en Secondary Dark. Los cinco botones usan también esa señal donde existe el hook. Se conserva el clic nativo. No se añaden listeners ni se cambia el área objetivo.
- **High Contrast Light.** La regla anidada de tinta Secondary prevalecía sobre Active. Además, el tipo de elemento de `a.adaptive-badge` en `:is()` aumentaba la especificidad del fondo Hover incluso para Button. Sin la cara animada, Sand 50 quedaba sobre Sand 200. Durante la pulsación HC se enlazan los roles locales que ganan la cascada al fondo Active y a su tinta. Hover mantiene Sand 900/200. Active usa Sand 50/600 (8,292), con cara animada o relleno directo. El ámbito termina al entrar en Dark.
- **Regresión técnica.** Se actualizaron las expectativas obsoletas de Dark Lab, Destructive en el panel Dark y Background de Chat. Una ejecución paralela midió cuatro SelectValue antes de su montaje. La línea base espera los valores visibles de los triggers y conserva la comparación completa Light → Dark → Light.

## Auditoría frente a HEAD

| Rol Dark | HEAD → local | Impacto |
|---|---|---|
| primary, ring | Sea 300 → 400, Sea 200 → 300 | Button, Badge, foco, campos, listas, historial de Chat |
| primary-interaction, primary-interaction-ink | Sea 400 → 500, Neutral 900 heredado → Sea 50 | Hover y Active, Badge enlazado en Hover |
| secondary-interaction, _button-secondary-interaction-ink | Sand 400 → 600, Sand 900 → 50 | Tinta clara sobre Sand 600 |
| destructive-interaction, _button-destructive-interaction-ink | Terracota 200 → 600, 900 → 50 | Acción destructiva y muestras |
| primary-active-inset, secondary-active-inset | Sea 600 → 200, Sand 600 → 300 | Reflejo inferior |
| destructive-active-inset, ghost-active-inset | Negro 28 % → Terracota 300, Neutral 900 → 300 | Reflejo inferior |
| outline-action-border | Sand 400 → 300 | Perímetro e inset. Interacción Sand 800 como HEAD, distinta de Sand 600 en BR.2C |
| selection-foreground | Neutral 900 → 700 | Check, marca mixta, radio y thumb seleccionado |

El mapeo de utilidades en globals.css propaga estos roles a formularios, Field, tarjetas, acciones, compositor, preferencias, diálogos y portales. Las simulaciones de laboratorios históricos pueden pintar sus propios estados. Standard Light conserva Sea 50 para la tinta Primary y negro al 28 % para Destructive. Low Cognitive Load hereda el esquema y la preferencia de movimiento, sin otra paleta. Badge no recibe el inset de Button.

**Nomenclatura.** Primary expone un rol público y Secondary y Destructive usan prefijos privados de Button aunque también los consume Badge. Si se estabiliza ese contrato, considerar `secondary-interaction-ink` y `destructive-interaction-ink` en paralelo a Primary. Reservar `--_button-active-ink` para la resolución interna de Active HC. No se migran nombres en esta revisión.

## Contraste contextual

Cálculo sRGB sobre valores resueltos, umbrales sin redondear. [WCAG 2.2, 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) para texto normal y placeholders, 4,5:1. [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) para señales necesarias frente a su adyacencia, 3:1. Se comprueban también escenarios preventivos. Disabled tiene metas voluntarias. Los inset complementarios y el interior de Outline conservan la meta interna de 3:1. Las diferencias entre estados sucesivos no reciben un mínimo automático.

| Button | Texto en reposo | Texto Hover / Active | Inset / cara Active |
|---|---:|---:|---:|
| Primary | 5,529 | 5,730 | 3,444 |
| Secondary | 6,449 | 8,292 | 3,720 |
| Destructive | 7,574 | 9,896 | 3,409 |
| Outline | 12,750 | 15,804 | 6,666 |
| Ghost | 12,750 | 7,188 | 4,871 |
| Link | 7,656 | 5,349 | Subrayado |

Reposo transparente sobre Background. Outline y Ghost Expanded reutilizan Hover. El borde exterior de Outline da 5,378 / 6,991 / 5,727 / 5,378 sobre Background, Card, Popover y Muted. Input y Textarea read-only usan Muted. En Invalid + Focus el borde de error se conserva y el anillo queda separado por 2 px. En Select abierto se evalúan también Popover, marca, Highlighted y Active. Las capas de Selection se comparan con el borde, track, marca y foco que realmente pueden tocar.

**Resultado del script.** 40/40 texto, 56/56 señales, 9/9 voluntarios y 5/5 internos. Otras 45 comparaciones son observaciones. La tabla desplegable agrupa por rol y mantiene el orden de los fondos. Para consultar hexadecimales y precisión completa, ejecutar `node tests/validation/dark-color-pairs.mjs --json`.

<details><summary>Matriz completa de 155 comparaciones</summary>

| Grupo | Mínimo | Rol | Contexto | Fondos y ratios |
|---|---:|---|---|---|
| texto | 4.5 | foreground |  | background 12,750 · card 16,575 · popover 13,578 · muted 12,750 · control-background 18,958 |
| texto | 4.5 | muted-foreground |  | background 8,640 · card 11,232 · popover 9,202 · muted 8,640 · control-background 12,847 |
| texto | 4.5 | validation-message |  | background 9,570 · card 12,441 · popover 10,191 · muted 9,570 |
| voluntario | 4.5 | disabled-foreground |  | background 7,221 · card 9,388 · popover 7,690 · muted 7,221 |
| texto | 4.5 | link-foreground |  | background 7,656 · card 9,953 · popover 8,153 · muted 7,656 |
| texto | 4.5 | link-interaction |  | background 5,349 · card 6,954 · popover 5,697 · muted 5,349 |
| texto | 4.5 | neutral-action-foreground |  | background 12,750 · card 16,575 · popover 13,578 · muted 12,750 · outline-action-interaction 15,804 · ghost-interaction 7,188 |
| texto | 4.5 | card-foreground |  | card 16,575 |
| texto | 4.5 | popover-foreground |  | popover 13,578 · list-highlighted 12,750 · list-active 7,188 |
| texto | 4.5 | accent-foreground |  | accent 10,838 |
| texto | 4.5 | primary-foreground |  | primary 5,529 |
| texto | 4.5 | primary-interaction-ink |  | primary-interaction 5,730 |
| texto | 4.5 | secondary-foreground |  | secondary 6,449 |
| texto | 4.5 | _button-secondary-interaction-ink |  | secondary-interaction 8,292 |
| texto | 4.5 | destructive-foreground |  | destructive-surface 7,574 |
| texto | 4.5 | _button-destructive-interaction-ink |  | destructive-interaction 9,896 |
| señal | 3 | ring |  | background 5,349 · card 6,954 · popover 5,697 · muted 5,349 · list-highlighted 5,349 · list-active 3,016 · selection-hover 6,631 · selection-active 5,035 · control-background 7,954 |
| señal | 3 | selection |  | background 7,656 · card 9,953 · popover 8,153 · muted 7,656 · list-highlighted 7,656 · list-active 4,316 · selection-hover 9,490 · selection-active 7,206 |
| señal | 3 | input |  | background 5,378 · card 6,991 · popover 5,727 · muted 5,378 · selection-hover 6,666 · selection-active 5,062 · control-background 7,997 |
| señal | 3 | overlay-border |  | background 5,378 · card 6,991 · popover 5,727 · muted 5,378 |
| señal | 3 | control-hover-border |  | background 7,656 · card 9,953 · popover 8,153 · muted 7,656 · control-background 11,384 |
| señal | 3 | validation-border |  | background 4,007 · card 5,210 · popover 4,268 · muted 4,007 · control-background 5,959 · selection-hover 4,967 · selection-active 3,772 |
| señal | 3 | outline-action-border |  | background 5,378 · card 6,991 · popover 5,727 · muted 5,378 |
| voluntario | 3 | disabled-border |  | background 4,897 · card 6,367 · popover 5,216 · muted 4,897 |
| señal | 3 | switch-track-off |  | background 7,221 · card 9,388 · popover 7,690 · muted 7,221 · selection-hover 8,951 · selection-active 6,797 |
| señal | 3 | selection-foreground |  | selection 4,316 |
| señal | 3 | switch-thumb |  | switch-track-off 10,738 |
| interno | 3 | outline-action-border |  | outline-action-interaction 6,666 |
| interno | 3 | primary-active-inset |  | primary-interaction 3,444 |
| interno | 3 | secondary-active-inset |  | secondary-interaction 3,720 |
| interno | 3 | ghost-active-inset |  | ghost-interaction 4,871 |
| interno | 3 | destructive-active-inset |  | destructive-interaction 3,409 |
| observación | — | validation-border | Invalid + Expanded | outline-action-interaction 4,967 · ghost-interaction 2,259 |
| observación | — | validation-border | Invalid + Active | secondary-interaction 2,772 · destructive-interaction 3,409 |
| observación | — | validation-border | Invalid junto al inset Outline | outline-action-border 1,342 |
| observación | — | selection-hover |  | muted 1,240 · background 1,240 · card 1,049 · popover 1,164 |
| observación | — | selection-active |  | muted 1,062 · background 1,062 · selection-hover 1,317 · card 1,381 · popover 1,131 |
| observación | — | primary | Relleno, no texto pequeño | card 4,834 · popover 3,960 · muted 3,718 |
| señal | 3 | muted-foreground | Icono auxiliar | muted 8,640 |
| señal | 3 | neutral-action-foreground | Icon-only Expanded | outline-action-interaction 15,804 · ghost-interaction 7,188 |
| voluntario | 3 | disabled-foreground | Marca Select deshabilitada | popover 7,690 |
| texto | 4.5 | muted-foreground | Rótulo /lab/dark | background 8,640 |
| señal | 3 | muted-foreground | Chevron Select | control-background 12,847 |
| observación | — | lab-halo | Simulación histórica | background 2,408 |
| observación | — | card |  | background 1,300 |
| observación | — | popover |  | background 1,065 · scrim 1,404 · card 1,221 |
| observación | — | control-background |  | background 1,487 |
| observación | — | muted |  | background 1,000 |
| observación | — | primary |  | background 3,718 · primary-interaction 1,673 |
| observación | — | secondary |  | background 1,977 · secondary-interaction 1,367 |
| observación | — | destructive-surface |  | background 1,536 · destructive-interaction 1,307 |
| observación | — | border |  | background 1,774 |
| observación | — | link-foreground |  | link-interaction 1,431 |
| observación | — | validation-border |  | selection 1,910 · switch-track-off 1,802 · primary 1,078 · primary-interaction 1,803 |
| observación | — | list-highlighted |  | popover 1,065 · list-active 1,774 |
| observación | — | ghost-interaction |  | background 1,774 |
| observación | — | outline-action-interaction |  | background 1,240 |
| observación | — | ring |  | validation-border 1,335 |
| observación | — | primitive-sea-300 | Alternativa de inset | primary-interaction 2,406 |
| observación | — | primitive-sand-400 | Alternativa de inset | secondary-interaction 2,447 |
| observación | — | primitive-terracota-200 | Alternativa de inset | destructive-interaction 5,331 |
| observación | — | primitive-neutral-400 | Alternativa de inset | ghost-interaction 4,071 |

</details>

## Hallazgos y revisión humana

- **Bloqueantes de accesibilidad.** Ninguno identificado entre los pares necesarios medidos tras corregir HC. La prueba estática no ejecuta la cascada. El rótulo se valida leyendo la clase local.
- **Regresiones técnicas corregidas.** Tinta y fondo HC, respuesta táctil de Standard, expectativas RGB y sincronización de Select descritas arriba.
- **Objetivos internos pendientes.** Ninguno en esta matriz. Focus en SelectItem Active da 3,016, con margen estrecho. Si la inspección lo justifica, comparar Sea 200 (4,316) y revisar su coincidencia con la marca.
- **Inconsistencias perceptivas por evaluar.** Hover y Active comparten relleno. Comparar pulsaciones breves con y sin movimiento, Link icon-only, la inversión de Primary y la persistencia de Expanded. Las capas de selección sobre Background dan 1,240 y 1,062. Confirmar su reconocimiento sobre Card. La marca da 4,316. Neutral 900 es la alternativa previa si pierde presencia.
- **Observaciones.** El anillo frente al borde de error da 1,335 entre colores y el borde Invalid frente al inset Outline 1,342. Comprobar el hueco, el mensaje y el icono además del matiz. El borde de error frente a Background alcanza 4,007. No se aprueba ningún cambio cromático.

## Pruebas y límites

Build de producción local, typecheck y lint correctos. Playwright con Chrome local, dos workers y servidor en 127.0.0.1:3118. 78/78 pruebas superadas en 2,3 min. Playwright registra passed y cero fallos en .last-run.json. PowerShell devolvió 1 al redirigir la salida con el aviso de NO_COLOR y FORCE_COLOR. Filtros reproducibles con `BUTTON_BASE_URL` y `BUTTON_BROWSER_CHANNEL=chrome` configurados en el entorno.

```sh
node node_modules/@playwright/test/cli.js test dark- button.spec high-contrast chat-demo portal-context low-cognitive-load selection.spec form-controls.spec --workers=2
```

- En las cinco variantes se midieron texto e icono por separado, rectángulo y nueve puntos de hit testing en ambos esquemas. Desplazamiento vertical de +1 px en Light y −1 px en Dark, sin cambio de caja ni de puntos alcanzables. Link asChild conserva el subrayado sin inset. En Dark se compararon color, padding y decoración de muestras y botones. Con Espacio y Reduced Motion se conserva el foco, el inset inferior y el desplazamiento cero. Forced Colors emulado sustituye la sombra por el borde de sistema de estilo doble. Se comprobó el estilo computado, no la visibilidad de dos líneas a todos los tamaños.
- Sondeos de ratón en Dark sobre Primary del Playground y Outline de Chat dieron −2 px de inset y −1 px de contenido. En Dark Lab el clic sobre Primary Disabled no disparó el manejador. En la captura, de izquierda a derecha, aparecen Primary real pulsado, Hover, Active estático, Focus y Disabled.

![Primary en Dark Lab durante la pulsación](br2d-primary.png)

- Los sondeos y la captura preceden al último ajuste exclusivo de HC Light. Los paneles Standard de geometría usan el laboratorio de alto contraste con el esquema aplicado localmente. El tacto es emulado con CDP. La regresión incluye portales y Low Cognitive Load, sin recorrer cada combinación en cada ruta. No se probaron dispositivos táctiles físicos, otros motores, lectores de pantalla ni reconocimiento humano. Los modelos uniformes de scrim y halo no reproducen contenido y desenfoque reales.

---

<details><summary>Archivo de BR.2C · resultados anteriores, sustituidos por BR.2D</summary>

# BR.2C · Validación de Standard Dark

18 de diciembre de 2026 · `codex/br2a-dark-d` · base `1ea68c0` · árbol local sin consolidar

**Decisión recomendada.** Mantener la propuesta en revisión. Las seis variantes de Button conservan texto legible en los pares evaluados. Hay un fallo nuevo de texto pequeño en el laboratorio, cuatro objetivos internos pendientes y un defecto previo de High Contrast Light. No se ha modificado la paleta. Este informe no acredita conformidad WCAG.

## 1. Alcance y cambios

Se revisaron las instrucciones, el brief, [la propuesta anterior](STANDARD_DARK_D.md), el diff completo frente a HEAD y los consumidores CSS y TSX. Al inicio solo había tres archivos modificados, sin cambios en el índice. En la tabla se omite el prefijo `--` y se abrevia cada primitivo por familia y nivel.

| Rol | HEAD | Local |
|---|---|---|
| primary | Sea 300 | Sea 400 |
| ring | Sea 200 | Sea 300 |
| primary-interaction | Sea 400 | Sea 500 |
| primary-interaction-ink | heredaba primary-foreground, Neutral 900 | Sea 50 |
| primary-active-inset | Sea 600 | Sea 300 |
| secondary-interaction | Sand 400 | Sand 600 |
| _button-secondary-interaction-ink | Sand 900 | Sand 50 |
| secondary-active-inset | Sand 600 | Sand 400 |
| destructive-interaction | Terracota 200 | Terracota 600 |
| _button-destructive-interaction-ink | Terracota 900 | Terracota 50 |
| destructive-active-inset | negro al 28 % en el componente | Terracota 300 |
| outline-action-interaction | Sand 800 | Sand 600 |
| ghost-active-inset | Neutral 900 | Neutral 500 |
| selection-foreground | Neutral 900 | Neutral 700 |

- En `semantic.css` los dos roles añadidos por el diseñador también se declaran en Light. Allí repiten Sea 50 y negro al 28 %, los valores efectivos anteriores. `primitives.css` y `adaptive-states.css` permanecen intactos. El ámbito de refuerzo HC termina en Dark.
- En `component-states.css` se conecta el inset Destructive y se aplica la tinta Primary a Hover y Active. También desaparece el BOM. `app/lab/dark/dark.css` sincroniza las muestras estáticas Primary. Las referencias fijas no reproducen por sí solas el gesto.
- Consumidores directos e indirectos: Button con texto, icono o enlace, Badge y Badge enlazado (comparte variantes y hover, sin inset de Button), Checkbox y marca mixta, RadioGroupItem, Switch y thumb, Input, Textarea, SelectTrigger y SelectItem, foco del historial de mensajes y rótulo del laboratorio. También se revisaron las dependencias de los laboratorios Button, Selection, Form Controls, Integration y High Contrast, incluidas simulaciones históricas que consumen primary o ring.
- Los patrones afectados incluyen formularios y Field, tarjetas, listas, acciones y preferencias del Playground, compositor, historial, acciones de mensaje, diálogos y portales de Chat. Card, Popover, Tooltip, mensajes de error, Disabled y State Layers intervienen como contexto o adyacencia. Sus fondos o tintas propios no cambiaron en el diff.

## 2. Criterio y matriz

Se usa [WCAG 2.2, 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) para texto normal y placeholder. [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) exige 3:1 para la información gráfica necesaria para identificar un control o estado frente al color adyacente pertinente. El texto se mide con 4,5:1 incluso donde un icono equivalente solo necesitaría 3:1. Un botón reconocible por su etiqueta no exige automáticamente 3:1 en todo el relleno. Se debe revisar la identificación de acciones sin texto en contexto.

Los controles inactivos están exentos de esos mínimos. Read-only sigue siendo legible y enfocable. Las comparaciones entre estados sucesivos, elevación e inset complementario se distinguen de los requisitos de identificación. Revisar además [uso del color](https://www.w3.org/TR/WCAG22/#use-of-color), [foco visible](https://www.w3.org/TR/WCAG22/#focus-visible) y [foco no oculto](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum). El cambio de contraste de los mismos píxeles de [2.4.13](https://www.w3.org/TR/WCAG22/#focus-appearance) es AAA.

Ratios expresados respecto a 1, redondeados solo para lectura. B = Background #372E25, C = Card #1E1A17, P = Popover #302A25, M = Muted #372E25, F = Control Background #0C0A08. Los valores múltiples siguen el orden de las superficies. «Pasa» solo se refiere al objetivo de la fila. H/A = Hover y Active.

| Componente | Estado | Foreground / indicador | Superficie | Ratio | Objetivo | Resultado |
|---|---|---|---|---:|---|---|
| Lab Dark | Rótulo de 14 px | primary | B | 3,718 | Texto 4,5 | **Falla** |
| Texto principal | Normal | foreground | B / C / P / M / F | 12,75 / 16,58 / 13,58 / 12,75 / 18,96 | Texto 4,5 | Pasa |
| Auxiliar | Normal | muted-foreground | B / C / P / M | 8,64 / 11,23 / 9,20 / 8,64 | Texto 4,5 | Pasa |
| Field | Error | validation-message | B / M | 9,57 | Texto 4,5 | Pasa |
| Tooltip | Abierto | background | foreground | 12,75 | Texto 4,5 | Pasa |
| Primary | Default → H/A | Neutral 900 → Sea 50 | Sea 400 → 500 | 5,53 → 5,73 | Texto 4,5 | Pasa |
| Secondary | Default → H/A | Neutral 50 → Sand 50 | Sand 500 → 600 | 6,45 → 8,29 | Texto 4,5 | Pasa |
| Destructive | Default → H/A | Terracota 50 | Terracota 500 → 600 | 7,57 → 9,90 | Texto 4,5 | Pasa |
| Outline y Ghost | Default transparente | neutral-action-foreground | B / C / P / M | 12,75 / 16,58 / 13,58 / 12,75 | Texto 4,5 | Pasa |
| Outline | H/A y Expanded | Neutral 50 | Sand 600 | 8,82 | Texto 4,5 | Pasa |
| Ghost | H/A y Expanded | Neutral 50 | Neutral 700 | 7,19 | Texto 4,5 | Pasa |
| Link | Default | link-foreground | B / C / P / M | 7,66 / 9,95 / 8,15 / 7,66 | Texto 4,5 | Pasa |
| Link | H/A | link-interaction | B / C / P / M | 5,35 / 6,95 / 5,70 / 5,35 | Texto 4,5 | Pasa |
| Button | Iconos currentColor | tinta de cada variante | relleno correspondiente | ≥5,34 | Señal 3 | Pasa si hereda |
| Primary | Active | inset Sea 300 | Sea 500 | 2,41 | Interno 3 | Pendiente |
| Secondary | Active | inset Sand 400 | Sand 600 | 2,45 | Interno 3 | Pendiente |
| Destructive | Active | inset Terracota 300 | Terracota 600 | 3,41 | Interno 3 | Pasa |
| Outline | Borde exterior | outline-action-border | B / P | 3,54 / 3,77 | Señal 3 | Pasa |
| Outline | H/A y Expanded, inset al pulsar | borde e inset Sand 400 | Sand 600 | 2,45 | Interno 3 | Pendiente |
| Ghost | Active | inset Neutral 500 | Neutral 700 | 2,76 | Interno 3 | Pendiente |
| Button y controles | Focus-visible | ring | B / C / P / M | 5,35 / 6,95 / 5,70 / 5,35 | Señal 3 | Pasa |
| Checkbox, Radio | Sin marcar | input | C / B | 6,99 / 5,38 | Señal 3 | Pasa |
| Checkbox, Radio, Switch | Selección, mixta o thumb On | selection-foreground | selection | 4,32 | Señal 3 | Pasa |
| Switch | Off | switch-thumb | switch-track-off | 10,74 | Señal 3 | Pasa |
| Selection | Checked + H/A | selection | selection-hover / active | 9,49 / 7,21 | Señal 3 | Pasa |
| Selection | Unchecked + H/A | input o track Off | capa Active | 5,06 / 6,80 | Señal 3 | Pasa |
| Selection | Focus + H/A | ring | capa Hover / Active | 6,63 / 5,04 | Señal 3 | Pasa |
| Selection | Invalid + H/A | validation-border | capa Hover / Active | 4,97 / 3,77 | Señal 3 | Pasa |
| Input, Textarea, Select | Valor / placeholder | foreground / muted-foreground | F | 18,96 / 12,85 | Texto 4,5 | Pasa |
| Input, Textarea | Read-only, valor / placeholder | foreground / muted-foreground | M | 12,75 / 8,64 | Texto 4,5 | Pasa |
| Campos | Default / Hover / Focus | input / control-hover-border / ring | F | 8,00 / 11,38 / 7,95 | Señal 3 | Pasa |
| Campos | Invalid + Focus-visible | validation-border / ring | F / B | 5,96 / 5,35 | Señal 3 | Pasa |
| Select | Chevron / Expanded | muted-foreground / input | F | 12,85 / 8,00 | Señal 3 | Pasa |
| SelectContent | Abierto | overlay-border | B / P | 5,38 / 5,73 | Señal 3 | Pasa |
| SelectItem | Reposo / Highlighted / Active | popover-foreground | P / Neutral 800 / 700 | 13,58 / 12,75 / 7,19 | Texto 4,5 | Pasa |
| SelectItem | Checked + Highlighted / Active | selection | Neutral 800 / 700 | 7,66 / 4,32 | Señal 3 | Pasa |
| SelectItem | Focus-visible + Active | ring interior | list-active | 3,016 | Señal 3 | Pasa justo |
| Todos los controles | Disabled transparente | disabled-foreground / borde discontinuo si existe | peor B o M | 7,22 / 4,90 | Voluntario 4,5 / 3 | Pasa |
| HC Light Secondary | Active | Sand 900 | Sand 600 | 2,14 | Texto 4,5 e interno 8,29 esperado | **Falla previa** |

## 3. Hallazgos y alternativas

### Bloqueantes de accesibilidad

1. **Nuevo, limitado al laboratorio.** En `app/lab/dark/page.tsx:39`, el párrafo «BR.2A / STANDARD DARK» usa text-primary como texto sobre Background. Al pasar de Sea 300 a 400 baja de 5,35 a 3,72. Chrome confirma 14 px, #138BE7 sobre #372E25 y axe señala el mismo nodo. Cambiar solo el consumidor a muted-foreground (8,64) o foreground (12,75) conserva la decisión de Button. Si se necesita azul, ensayar Sea 300 en esa muestra. No reutilizar ring para tipografía. El fallo no se observó en las vistas muestreadas de Playground y Chat.
2. **Anterior, HC Light.** El texto de Secondary Active queda en Sand 900 sobre la cara Sand 600 de ::before. La regla de interacción anidada de Secondary tiene mayor especificidad que la asignación de color Active de `adaptive-states.css`. Gana `--_button-secondary-interaction-ink` aunque `--_button-active-ink` ya fija Sand 50. Hacer prevalecer esta última al pulsar en HC y conservar Sand 900 sobre Sand 200 al hacer Hover. Verificar de nuevo con teclado, ratón, tacto y movimiento reducido. No rebajar la expectativa de 8,29.

### Regresiones técnicas y expectativas

No se detectó una regresión nueva en las variantes Light comparadas. Se reprodujo el defecto HC en ambos árboles. Tres pruebas del repositorio siguen esperando colores anteriores. Mantener sus aserciones funcionales y actualizar las referencias cuando se apruebe la propuesta.

| Prueba | Evidencia y decisión |
|---|---|
| dark-d.spec.mjs:3 | Se detiene en el inset Primary Sea 600 frente a 300. También cambiaron los inset Secondary y Ghost y la pareja de interacción Secondary. Copia temporal con los RGB locales, pasada. |
| high-contrast.spec.mjs:345 | El escenario fuerza Dark y espera Destructive Terracota 900 sobre 200. Al esperar 50 sobre 600 pasa, incluida la comprobación de Ghost. |
| chat-demo.spec.mjs:558 | Espera Background #0C0A08 en lugar de #372E25. Esa expectativa ya era antigua en HEAD. La copia corregida pasa también borrador, scroll, preferencias, foco y portal. |
| high-contrast.spec.mjs:24 | Fallo real de Secondary HC descrito arriba. La prueba se interrumpe en esa variante. Se midieron las demás por separado. |

### Objetivos internos

La salida estática conserva 3:1 para los inset y la adyacencia interior de Outline. Primary, Secondary y Ghost siguen por debajo de la meta anterior. Outline añade un cuarto par porque Sand 600 sustituye a 800. El borde exterior aún supera 3:1 en los fondos examinados. El inset de Outline comparte color con el borde y se contabiliza una sola vez. No hay una exención automática en el script.

- Para `primary-active-inset` ensayar Sea 200 (3,44), para `secondary-active-inset` Sand 300 (3,72) y para `ghost-active-inset` Neutral 400 (4,07). Para Outline, comparar Sand 300 como `outline-action-border` (3,72 interior) con recuperar Sand 800 en `outline-action-interaction`. La primera opción también aclara el perímetro en reposo.
- Destructive ya alcanza 3,41. Terracota 200 daría 5,33 y podría sobreenfatizar el relieve. Conservar 300 como referencia en la revisión. Ninguna alternativa se ha aplicado.

### Inconsistencias perceptivas e hipótesis

- **Superficies.** Background y Muted son idénticos (1,00). Card/B da 1,30, Popover/B 1,065, Popover/Card 1,22 y F/B 1,49. Popover es algo más oscuro que el lienzo y más claro que Card. Read-only se distingue de F pero se funde con B. Contrastar una muestra con Card como fondo de lectura y una indicación textual explícita. Comparar el borde overlay-border de Select con el sutil ring de Dialog antes de retocar la escala. El borde decorativo general da 1,77 sobre B y no debe ser la única delimitación funcional.
- **Profundidad.** Primary, Secondary y Destructive oscurecen al entrar en Hover (1,67, 1,37 y 1,31 entre rellenos). Solo Primary invierte la polaridad del texto. No interpolar su tinta independientemente del fondo. Ghost y Outline aclaran desde B. Outline y Secondary comparten Sand 600 y el mismo inset al pulsar. El perímetro de Outline y la tinta ligeramente distinta son lo que queda de la jerarquía. Comparar recuperar Sand 800 en Outline. Los cinco inset superiores claros de 2 px pueden parecer luz en vez de hundimiento. Con Reduced Motion se pierde el desplazamiento de 1 px, persiste el inset y Hover y Active comparten relleno. Validar reconocimiento con pulsaciones breves. En Link se conserva el subrayado, que pasa a 2 px al pulsar. Revisar especialmente Link de solo icono sin desplazamiento ni texto subrayable.
- **Estado persistente.** Expanded de Ghost y Outline comparte relleno con Hover. Confirmar que el panel abierto, el icono o el texto comunican el estado cuando se retira el puntero. Select usa un portal visible y el trigger recupera el borde input tras abrir con ratón. En lista, Highlighted/P da 1,065 y Highlighted/Active 1,77. La marca y el anillo tienen funciones distintas. Para dar margen al foco interior (3,016), comparar Sea 200 (4,32) y revisar su coincidencia con selection.
- **Selection.** Las capas sólidas de 4 px Sand 800 y 700 dan 1,24 y 1,06 sobre B, pero 1,05 y 1,38 sobre C. La saliencia de Hover y Active depende del soporte. Las capas entre sí dan 1,32. La marca persistente baja de 11,38 a 4,32 al aclarar selection-foreground. Si resulta débil, recuperar Neutral 900. Probar Sand 600 en Active solo después de recalcular el borde de error, el track y el anillo contra esa capa. La sensación de respuesta requiere revisión humana.
- **Focus + Invalid.** En Textarea se comprobó con aria-invalid inyectado y foco de teclado un borde Terracota 300 y outline Sea 300 de 2 px. El offset de 2 px deja ver el fondo. El borde exterior de error da 4,01 contra B. Contra la cara seleccionada da 1,91 y contra Primary 1,08, lo que reduce la separación interior. Revisar también el mensaje y el icono de error. Al enfocar un campo inválido el outline sustituye a otro terracota de igual geometría. El cambio entre ambos colores es solo 1,34. Revisar el foco sin depender del matiz, en particular para AAA. No se computa como fallo automático AA. Comparar Sea 200 y mantener el mensaje de Field. Para selección, el anillo se pinta sobre la capa si está presente, no sobre la marca.
- **Transparencia.** Los fondos transparentes dejan ver su soporte. El scrim negro al 80 % sobre B uniforme produce aproximadamente #0B0907 y Popover/scrim 1,40. El halo histórico de ring al 50 % sobre B da 2,41. Son modelos sRGB de zonas uniformes. El blur, el ring decorativo de Dialog al 5 %, la sombra de Select, el antialiasing y fondos con contenido requieren inspección de píxeles. El halo histórico no representa el outline sólido actual.

## 4. Evidencias y límites

- `npm.cmd run lint`, `npm.cmd run build` y `npm.cmd run typecheck` pasaron. El primer typecheck encontró referencias generadas obsoletas de Sepia y layout en .next/types. El build regeneró los tipos y la repetición pasó.
- `node tests/validation/dark-color-pairs.mjs` devuelve **1**. Pasan 101/106 objetivos, con 39/40 de texto, 53/53 de señal, 8/8 voluntarios y 1/5 internos. Hay 35 observaciones adicionales sin umbral. `--json` devuelve los pares, hexadecimales y ratios sin redondear. El script resuelve las asignaciones del bloque Dark, modela adyacencias y lee la clase del rótulo. No ejecuta la cascada. El resultado anterior de 96/99 empleaba otra matriz y admitía tres excepciones.
- Playwright con Chrome local, un worker, servidor de producción en 127.0.0.1:3117 mediante BUTTON_BASE_URL y BUTTON_BROWSER_CHANNEL=chrome. Se evitó interferir con el dev server existente. Ejecutar `node node_modules/@playwright/test/cli.js test dark-d button.spec high-contrast chat-demo portal-context low-cognitive-load` (50/54) y `node node_modules/@playwright/test/cli.js test selection.spec form-controls.spec` (20/20). Total original **70/74**. Las tres repeticiones diagnósticas con RGB actualizados se hicieron en copias eliminadas, sin alterar los specs. Las suites Light y las matrices experimentales no equivalen a probar todas las combinaciones Dark.
- En Chrome se compararon los estilos Hover y Active estabilizados de las seis variantes de ambos paneles de /lab/high-contrast sobre el mismo marcado aislado con los cuatro CSS de HEAD y locales, retirando el BOM al concatenar. Coincidieron tinta, fondo, cara ::before y sombra en 12 combinaciones. Se corroboró el 2,14 en producción. No se compiló una segunda aplicación completa de HEAD. La prueba de cambio Light → Dark → Light del Playground conservó la geometría medida.
- Sondeos temporales con esquema oscuro y movimiento reducido confirmaron los seis Active reales de /lab/dark, shift 0, los cinco inset, el Select abierto con Popover y el retorno de foco en el spec. En /, con preset Low Cognitive Load, Checkbox checked durante mouse.down mantuvo #625241 sobre #90CBF9 y sombra exterior #462F16. En /demo/chat se comprobó Dialog #302A25 con overlay negro al 80 % y, en otra ejecución Dark con lectura activada, legibilidad enhanced en el portal.
- Axe, regla color-contrast, detectó el rótulo en /lab/dark. Sin infracciones detectadas en las capturas lógicas de /, el diálogo de preferencias de Chat con lectura activada y Chat tras cerrarlo. Los resultados son puntuales. No se hizo una auditoría completa de tecnologías de asistencia, navegadores, pantallas, daltonismo, animaciones intermedias, etiquetas externas con opacidad ni reconocimiento humano. Los estados de radio, marcas mixtas, read-only y otras combinaciones sin sondeo Dark individual se infieren del CSS compartido y los pares estáticos.

**Orden propuesto.** Resolver primero el rótulo y abrir una corrección independiente del Active HC. Después comparar los inset y la persistencia de estados con y sin movimiento. Actualizar los valores esperados en los tres specs solo al decidir la paleta.

</details>
