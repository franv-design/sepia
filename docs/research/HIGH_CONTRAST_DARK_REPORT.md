# BR.3 · High Contrast Dark

> BR.4 · En Preferencias globales, Claro y Oscuro se combinan con Standard o High Contrast y con Structured Clarity (Low Cognitive Load). Cada visita empieza en Claro, independientemente del sistema y del tema almacenado. La navegación interna conserva el esquema en memoria. Al recargar se restablece Claro. Las instrucciones sobre cambio automático por sistema corresponden al ensayo histórico. BR.2 y BR.3A fijan los fondos Neutral/800 y Neutral/900, el inset inferior de Standard Dark y las progresiones de Secondary, Destructive y Outline en High Contrast Dark. Los scripts verifican 110/110 y 116/116 objetivos respectivamente. Siguen pendientes la percepción de pulsaciones breves, las pruebas con participantes, tecnología de asistencia y otros motores.

18 de diciembre de 2026 · Candidata experimental para revisión local

BR.3A ratifica las progresiones de Secondary, Destructive y Outline además de Background Neutral/900. El resto de HC Dark sigue en revisión. Se mantienen los valores efectivos de los tres esquemas previos. La evaluación cubre combinaciones concretas y deja abierta la validación perceptiva.

## Cómo revisarla

En /lab/dark activar High Contrast y comparar cada pulsación con su muestra. Alternar Low Cognitive Load, enviar el formulario vacío y abrir Modelo. En / elegir Oscuro en Preferencias y la casilla High Contrast. En /demo/chat abrir Preferencias, elegir Oscuro y High Contrast, alternar lectura y movimiento con un borrador en curso y volver a Claro.

## Arquitectura

Se conserva la resolución petición → preset → valor por defecto, con reducción del sistema prioritaria. El esquema global lo proporciona next-themes. El contexto local y los bindings de portal transportan las dimensiones explícitas. Dark Lab marca también el Select portado. En Playground el contenedor tiene ancho limitado y el fondo de body se pinta por separado cuando el selector de la página detecta HC Dark. Chat pinta su propio lienzo.

El ámbito Dark termina en data-standard-light. La base Dark se reaplica en standard y diagnostic anidados. High y hc-b superponen solo sus diferencias dentro del esquema. La capa de interacción termina en el siguiente contraste o límite de esquema. Un nuevo límite de esquema usa su base salvo que declare contraste. Los portales deben recibir ambas dimensiones cuando el esquema es local. Forced Colors excluye las paletas HC y deja el refuerzo geométrico y los colores de sistema. Legibilidad, presentación y movimiento no añaden paletas.

## Inventario

Se omiten los prefijos -- y primitive-. Cada celda identifica el origen y el valor CSS. Las diferencias entre columnas del mismo esquema son los overrides de contraste. Los inset y desplazamientos Standard quedan declarados pero inactivos en HC. El movimiento reducido anula el desplazamiento y la cara animada. Las filas legacy corresponden a .dark global y a utilidades de compatibilidad sin consumidores TSX de producto identificados. El atributo de esquema local por sí solo no activa el bloque legacy .dark.

| Rol | Standard Light | HC Light | Standard Dark | HC Dark | Responsabilidad y consumidores |
|---|---|---|---|---|---|
| focus-width | 2px | 2px | 2px | 2px | Grosor del foco |
| focus-offset | 2px | 2px | 2px | 2px | Separación del foco |
| selection-layer-extent | 4px | 4px | 4px | 4px | Extensión de la capa de selección |
| background | neutral-50 #FBFAF9 | neutral-50 #FBFAF9 | neutral-800 #372E25 | neutral-900 #0C0A08 | Lienzo de página y tinta inversa de Tooltip |
| control-background | neutral-50 #FBFAF9 | neutral-50 #FBFAF9 | neutral-900 #0C0A08 | black #000000 | Input, Textarea y SelectTrigger |
| foreground | neutral-900 #0C0A08 | neutral-900 #0C0A08 | neutral-50 #FBFAF9 | neutral-50 #FBFAF9 | Texto general, campos y fondo de Tooltip |
| card | white #FFFFFF | white #FFFFFF | experimental-1e1a17 #1e1a17 | neutral-800 #372E25 | Card y control de selección vacío |
| card-foreground | neutral-900 #0C0A08 | neutral-900 #0C0A08 | neutral-50 #FBFAF9 | neutral-50 #FBFAF9 | Contenido de Card |
| popover | neutral-50 #FBFAF9 | neutral-50 #FBFAF9 | experimental-302a25 #302a25 | neutral-800 #372E25 | Superficie de Dialog y SelectContent |
| popover-foreground | neutral-900 #0C0A08 | neutral-900 #0C0A08 | neutral-50 #FBFAF9 | neutral-50 #FBFAF9 | Texto de Dialog y opciones |
| primary-foreground | sea-50 #F5FBFF | sea-50 #F5FBFF | neutral-900 #0C0A08 | neutral-900 #0C0A08 | primary · tinta base de Button y Badge |
| secondary | sand-100 #F0E1D0 | sand-100 #F0E1D0 | sand-500 #7C5327 | sand-700 #462F16 | secondary · relleno base de Button y Badge |
| secondary-foreground | sand-900 #100A05 | sand-900 #100A05 | neutral-50 #FBFAF9 | neutral-50 #FBFAF9 | secondary · tinta base de Button y Badge |
| muted | neutral-100 #F5F2F0 | neutral-100 #F5F2F0 | neutral-800 #372E25 | neutral-800 #372E25 | Fondo secundario y campos de solo lectura |
| accent | sea-100 #D2EBFE | sea-100 #D2EBFE | sea-700 #003C6B | sea-700 #003C6B | Fondo de acento shadcn |
| accent-foreground | neutral-900 #0C0A08 | neutral-900 #0C0A08 | neutral-50 #FBFAF9 | neutral-50 #FBFAF9 | Tinta de acento shadcn |
| destructive | terracota-600 #66261A | terracota-600 #66261A | terracota-200 #E4A295 | terracota-200 #E4A295 | Borde Invalid de Badge y compatibilidad shadcn, distinta de la cara de Button |
| border | neutral-200 #E7E1DA | neutral-200 #E7E1DA | neutral-700 #625241 | neutral-500 #AD9A85 | Separadores y estructura de Card |
| button-active-inset-offset | 2px | 2px | -2px | -2px | Dirección y tamaño del inset Standard |
| button-active-content-shift | 1px | 1px | -1px | -1px | Desplazamiento Standard con movimiento |
| primary-active-inset | sea-700 #003C6B | sea-700 #003C6B | sea-200 #90CBF9 | sea-200 #90CBF9 | primary · inset de Button Standard |
| secondary-active-inset | black #000000 × 28% | black #000000 × 28% | sand-300 #CE9B64 | sand-300 #CE9B64 | secondary · inset de Button Standard |
| destructive-active-inset | black #000000 × 28% | black #000000 × 28% | terracota-300 #D6705C | terracota-300 #D6705C | destructive · inset de Button Standard |
| ghost-active-inset | black #000000 × 28% | black #000000 × 28% | neutral-300 #D8CFC5 | neutral-300 #D8CFC5 | ghost · inset de Button Standard |
| secondary-interaction | sand-200 #DFBE9A | sand-200 #DFBE9A | sand-600 #61411F | sand-600 #61411F | secondary · fondo Hover de Button y Badge enlazado |
| primary-interaction-ink | sea-50 #F5FBFF | sea-50 #F5FBFF | sea-50 #F5FBFF | neutral-900 #0C0A08 | primary · tinta Hover de Button y Badge enlazado |
| secondary-interaction-ink | sand-900 #100A05 | sand-900 #100A05 | sand-50 #F9F2EC | sand-50 #F9F2EC | secondary · tinta Hover de Button y Badge enlazado |
| destructive-surface | terracota-100 #F3D4CE | terracota-100 #F3D4CE | terracota-500 #833121 | terracota-600 #66261A | destructive · relleno base de Button y Badge |
| destructive-foreground | terracota-600 #66261A | terracota-600 #66261A | terracota-50 #FAEDEB | terracota-50 #FAEDEB | destructive · tinta base de Button y Badge |
| destructive-interaction-ink | terracota-50 #FAEDEB | terracota-50 #FAEDEB | terracota-50 #FAEDEB | terracota-50 #FAEDEB | destructive · tinta Hover de Button y Badge enlazado |
| neutral-action-foreground | sand-900 #100A05 | sand-900 #100A05 | neutral-50 #FBFAF9 | neutral-50 #FBFAF9 | Texto e icono Outline y Ghost |
| outline-action-interaction | sand-100 #F0E1D0 | sand-100 #F0E1D0 | sand-800 #2B1C0D | sand-600 #61411F | Outline Hover y Expanded |
| selection-foreground | white #FFFFFF | white #FFFFFF | neutral-700 #625241 | neutral-900 #0C0A08 | Check, mixta, radio y thumb On |
| switch-thumb | white #FFFFFF | white #FFFFFF | neutral-900 #0C0A08 | neutral-900 #0C0A08 | Thumb Off |
| selection-hover | sand-100 #F0E1D0 | sand-100 #F0E1D0 | sand-800 #2B1C0D | sand-800 #2B1C0D | Capa Hover de Checkbox, Radio y Switch |
| selection-active | sand-200 #DFBE9A | sand-200 #DFBE9A | sand-700 #462F16 | sand-700 #462F16 | Capa Active de Checkbox, Radio y Switch |
| list-highlighted | neutral-100 #F5F2F0 | neutral-100 #F5F2F0 | neutral-800 #372E25 | neutral-900 #0C0A08 | Opción destacada de Select |
| list-active | neutral-200 #E7E1DA | neutral-200 #E7E1DA | neutral-700 #625241 | neutral-700 #625241 | Opción pulsada de Select |
| validation-border | terracota-400 #BB462F | terracota-400 #BB462F | terracota-300 #D6705C | terracota-200 #E4A295 | Perímetro Invalid de controles |
| primary | sea-600 #00518F | sea-700 #003C6B | sea-400 #138BE7 | sea-200 #90CBF9 | primary · relleno base de Button y Badge |
| muted-foreground | neutral-700 #625241 | neutral-800 #372E25 | neutral-300 #D8CFC5 | neutral-200 #E7E1DA | Ayuda, placeholders, chevrón y rótulos |
| input | sand-500 #7C5327 | sand-600 #61411F | sand-300 #CE9B64 | sand-200 #DFBE9A | Borde de campos, Checkbox y Radio |
| overlay-border | sand-500 #7C5327 | sand-600 #61411F | sand-300 #CE9B64 | sand-200 #DFBE9A | Contorno de SelectContent y Dialog HC Dark |
| ring | sea-500 #0065B3 | sea-700 #003C6B | sea-300 #4FABF3 | sea-100 #D2EBFE | Foco de controles, opciones e historial |
| primary-interaction | sea-500 #0065B3 | sea-600 #00518F | sea-500 #0065B3 | sea-300 #4FABF3 | primary · fondo Hover de Button y Badge enlazado |
| destructive-interaction | terracota-400 #BB462F | terracota-500 #833121 | terracota-600 #66261A | terracota-500 #833121 | destructive · fondo Hover de Button y Badge enlazado |
| outline-action-border | sand-400 #B27738 | sand-600 #61411F | sand-300 #CE9B64 | sand-200 #DFBE9A | Perímetro Outline e inset Standard |
| ghost-interaction | neutral-200 #E7E1DA | neutral-300 #D8CFC5 | neutral-700 #625241 | neutral-700 #625241 | Ghost Hover y Expanded |
| link-foreground | sea-600 #00518F | sea-700 #003C6B | sea-200 #90CBF9 | sea-100 #D2EBFE | link · tinta base de Button y Badge |
| link-interaction | sea-500 #0065B3 | sea-600 #00518F | sea-300 #4FABF3 | sea-200 #90CBF9 | link · tinta Link Hover y Active |
| selection | sea-500 #0065B3 | sea-700 #003C6B | sea-200 #90CBF9 | sea-100 #D2EBFE | Relleno seleccionado y check de SelectItem |
| switch-track-off | sand-500 #7C5327 | sand-600 #61411F | neutral-400 #CABDAF | neutral-400 #CABDAF | Track Off |
| control-hover-border | sea-500 #0065B3 | sea-700 #003C6B | sea-200 #90CBF9 | sea-200 #90CBF9 | Borde Hover de campos |
| validation-message | terracota-400 #BB462F | terracota-500 #833121 | terracota-100 #F3D4CE | terracota-100 #F3D4CE | Mensaje de Field y errores |
| disabled-foreground | neutral-700 #625241 | neutral-800 #372E25 | neutral-400 #CABDAF | neutral-400 #CABDAF | Texto, marcas y thumb inactivos |
| disabled-border | neutral-700 #625241 | neutral-800 #372E25 | neutral-500 #AD9A85 | neutral-500 #AD9A85 | Perímetro inactivo de controles |
| chart-1 | legacy-gray-870 oklch(0.87 0 0) | legacy-gray-870 oklch(0.87 0 0) | legacy-gray-870 oklch(0.87 0 0) | legacy-gray-870 oklch(0.87 0 0) | Serie 1 de Chart, reserva shadcn |
| chart-2 | legacy-gray-556 oklch(0.556 0 0) | legacy-gray-556 oklch(0.556 0 0) | legacy-gray-556 oklch(0.556 0 0) | legacy-gray-556 oklch(0.556 0 0) | Serie 2 de Chart, reserva shadcn |
| chart-3 | legacy-gray-439 oklch(0.439 0 0) | legacy-gray-439 oklch(0.439 0 0) | legacy-gray-439 oklch(0.439 0 0) | legacy-gray-439 oklch(0.439 0 0) | Serie 3 de Chart, reserva shadcn |
| chart-4 | legacy-gray-371 oklch(0.371 0 0) | legacy-gray-371 oklch(0.371 0 0) | legacy-gray-371 oklch(0.371 0 0) | legacy-gray-371 oklch(0.371 0 0) | Serie 4 de Chart, reserva shadcn |
| chart-5 | legacy-gray-269 oklch(0.269 0 0) | legacy-gray-269 oklch(0.269 0 0) | legacy-gray-269 oklch(0.269 0 0) | legacy-gray-269 oklch(0.269 0 0) | Serie 5 de Chart, reserva shadcn |
| sidebar | legacy-gray-985 oklch(0.985 0 0) | legacy-gray-985 oklch(0.985 0 0) | legacy-gray-205 oklch(0.205 0 0) | legacy-gray-205 oklch(0.205 0 0) | Sidebar shadcn, reserva de superficie |
| sidebar-foreground | legacy-gray-145 oklch(0.145 0 0) | legacy-gray-145 oklch(0.145 0 0) | legacy-gray-985 oklch(0.985 0 0) | legacy-gray-985 oklch(0.985 0 0) | Sidebar shadcn, reserva de foreground |
| sidebar-primary | legacy-gray-205 oklch(0.205 0 0) | legacy-gray-205 oklch(0.205 0 0) | legacy-blue oklch(0.488 0.243 264.376) | legacy-blue oklch(0.488 0.243 264.376) | Sidebar shadcn, reserva de primary |
| sidebar-primary-foreground | legacy-gray-985 oklch(0.985 0 0) | legacy-gray-985 oklch(0.985 0 0) | legacy-gray-985 oklch(0.985 0 0) | legacy-gray-985 oklch(0.985 0 0) | Sidebar shadcn, reserva de primary-foreground |
| sidebar-accent | legacy-gray-970 oklch(0.97 0 0) | legacy-gray-970 oklch(0.97 0 0) | legacy-gray-269 oklch(0.269 0 0) | legacy-gray-269 oklch(0.269 0 0) | Sidebar shadcn, reserva de accent |
| sidebar-accent-foreground | legacy-gray-205 oklch(0.205 0 0) | legacy-gray-205 oklch(0.205 0 0) | legacy-gray-985 oklch(0.985 0 0) | legacy-gray-985 oklch(0.985 0 0) | Sidebar shadcn, reserva de accent-foreground |
| sidebar-border | legacy-gray-922 oklch(0.922 0 0) | legacy-gray-922 oklch(0.922 0 0) | white #FFFFFF × 10% | white #FFFFFF × 10% | Sidebar shadcn, reserva de border |
| sidebar-ring | legacy-gray-708 oklch(0.708 0 0) | legacy-gray-708 oklch(0.708 0 0) | legacy-gray-556 oklch(0.556 0 0) | legacy-gray-556 oklch(0.556 0 0) | Sidebar shadcn, reserva de ring |
| _hc-primary-fill | — | sea-900 #001424 | — | sea-600 #00518F | Button Active privado, primary-relleno |
| _hc-secondary-fill | — | sand-600 #61411F | — | sand-300 #CE9B64 | Button Active privado, secondary-relleno |
| _hc-secondary-ink | — | sand-50 #F9F2EC | — | sand-900 #100A05 | Button Active privado, secondary-tinta |
| _hc-destructive-fill | — | terracota-700 #491B12 | — | terracota-200 #E4A295 | Button Active privado, relleno |
| _hc-destructive-ink | — | terracota-50 #FAEDEB | — | terracota-900 #100604 | Button Active privado, tinta |
| _hc-outline-ink | — | sand-50 #F9F2EC | — | sand-900 #100A05 | Button Active privado, tinta |
| _hc-ghost-fill | — | neutral-800 #372E25 | — | neutral-200 #E7E1DA | Button Active privado, ghost-relleno |
| _hc-ghost-ink | — | sand-50 #F9F2EC | — | neutral-900 #0C0A08 | Button Active privado, ghost-tinta |

## Decisiones de color y alternativas

- **Superficies.** Neutral/800 separa el contenido agrupado del lienzo Neutral/900 a 1,487. Card, Popover y Muted comparten tono. Select conserva borde de 1 px y trazo exterior de 1 px. El contorno de Dialog HC Dark usa overlay-border a 2 px. El campo editable es Black y el de solo lectura recupera Muted. Sobre Card, la indicación de solo lectura requiere contexto adicional. Neutral/700 como superficie general deja apenas 7,188 con Neutral/50 y reduce el margen del texto auxiliar y de Link. Se reserva para estados. No se propone interpolar nuevos niveles.
- **Consolidación.** White sustituye al blanco OKLCH de Card Light y al hexadecimal de las marcas. Black alimenta los inset al 28 % mediante color-mix en sRGB. El borde Sidebar Dark mantiene White al 10 %. Chart y Sidebar quedan aislados como compatibilidad, fuera de las metas HC de producto. Las muestras existentes #1E1A17 y #302A25 no equivalen a ningún Neutral. Llevar Card Standard Dark a 900 la igualaría a los campos y llevar Popover a 800 lo igualaría al fondo. Se conservan ambas pendientes de decisión. No se crean familias de transparencia ni aliases de las antiguas tintas privadas.
- **Acciones.** Sea/400 con tinta Neutral/900 daba 5,529. Sea/200 permite 11,384 y Sea/300 conserva la tinta oscura en Hover. En BR.3A Secondary recorre Sand 700 → 600 → 300 con tintas Neutral 50 → Sand 50 → Sand 900. Destructive recorre Terracota 600 → 500 → 200 con tintas 50 → 50 → 900. Outline pasa de transparente a Sand 600 y después al Sand 200 del borde. Conserva Neutral 50 hasta invertir a Sand 900. Expanded mantiene el fondo Hover de Outline. Badge comparte los roles públicos de base y Hover.
- **Selección.** Sea/200 sobre la opción Active daba 4,316. Sea/100 da 6,085 tanto para foco como para marca. Se mantienen formas distintas para ambas señales. La marca interna Neutral/900 alcanza 16,051. Las capas de 4 px Sand/800 y 700 dan 1,240 y 1,062 frente a Card. Confirmar si se percibe una pulsación corta sin movimiento. El límite Invalid da 5,898 contra la capa Active, pero 1,723 frente al relleno seleccionado. El par foco/error también da 1,723. Revisar la separación, el mensaje y el glifo de error en combinación. El perímetro exterior se mide contra la superficie adyacente.
- **Geometría.** Se conserva el foco de 2 px separado 2 px e interior en las opciones. El refuerzo de 1 px se absorbe en las cajas de Checkbox y Radio y se compensa en campos y Outline. Switch conserva su track. Active HC mantiene el target, texto e iconos al 100 %, cara al 96 % durante 120 ms y límites de retracción para tamaños extremos. Sin movimiento usa relleno directo. Link conserva el subrayado de 2 px. Confirmar Link de solo icono y las pulsaciones breves en dispositivo físico.

### Pintura Active efectiva

| Button | HC Light · fondo / tinta | HC Dark · fondo / tinta | Ratio Dark |
|---|---|---|---:|
| Primary | Sea 900 / Sea 50 | Sea 600 / Sea 50 | 7,820 |
| Secondary | Sand 600 / Sand 50 | Sand 300 / Sand 900 | 7,959 |
| Destructive | Terracota 700 / 50 | Terracota 200 / 900 | 9,431 |
| Outline | Sand 600 / 50 | Sand 200 / 900 | 11,211 |
| Ghost | Neutral 800 / Sand 50 | Neutral 200 / Neutral 900 | 15,228 |
| Link | Transparente / Sea 600 | Transparente / Sea 200 | ≥ 7,656 |

## Contraste contextual

[Foundations](FOUNDATIONS_REQUIREMENTS.md) y [cierre HC Light](HIGH_CONTRAST_CONSOLIDATION_REPORT.md). WCAG 2.2 distingue [texto normal AA](https://www.w3.org/TR/WCAG22/#contrast-minimum) 4,5 y [señales no textuales necesarias](https://www.w3.org/TR/WCAG22/#non-text-contrast) 3 frente a adyacencias pertinentes. El objetivo interno de texto 7 toma como referencia [contraste mejorado](https://www.w3.org/TR/WCAG22/#contrast-enhanced). El proyecto exige 4,5 para señales funcionales, selección, validación y foco. Disabled conserva metas voluntarias 4,5 y 3. Los cambios sucesivos, los rellenos complementarios y las diferencias tonales sin función identificadora se observan sin mínimo automático. Estos datos no acreditan conformidad WCAG completa ni AAA.

Se cumplen 116 de 116 objetivos HC Dark y 110 de 110 Standard Dark. Hay 56 observaciones HC adicionales. Ratios sRGB frente a 1, redondeados solo para lectura. El scrim modela negro al 80 % sobre fondo uniforme. El halo corresponde a una simulación histórica. Los pares de borde interior con poco contraste requieren inspección del contexto real, particularmente Invalid sobre Secondary Active.

<details><summary>Todos los pares HC Dark</summary>

| Tipo | Mínimo | Rol | Contexto | Fondos y ratios |
|---|---:|---|---|---|
| texto | 7 | foreground |  | background 18,958 · card 12,750 · popover 12,750 · muted 12,750 · control-background 20,144 |
| texto | 7 | muted-foreground |  | background 15,228 · card 10,241 · popover 10,241 · muted 10,241 · control-background 16,180 |
| texto | 7 | validation-message |  | background 14,229 · card 9,570 · popover 9,570 · muted 9,570 |
| voluntario | 4.5 | disabled-foreground |  | background 10,738 · card 7,221 · popover 7,221 · muted 7,221 |
| texto | 7 | link-foreground |  | background 16,051 · card 10,794 · popover 10,794 · muted 10,794 |
| texto | 7 | link-interaction |  | background 11,384 · card 7,656 · popover 7,656 · muted 7,656 |
| texto | 7 | neutral-action-foreground |  | background 18,958 · card 12,750 · popover 12,750 · muted 12,750 · outline-action-interaction 8,819 · ghost-interaction 7,188 |
| texto | 7 | card-foreground |  | card 12,750 |
| texto | 7 | popover-foreground |  | popover 12,750 · list-highlighted 18,958 · list-active 7,188 |
| texto | 7 | accent-foreground |  | accent 10,838 |
| texto | 7 | primary-foreground |  | primary 11,384 |
| texto | 7 | primary-interaction-ink |  | primary-interaction 7,954 |
| texto | 7 | secondary-foreground |  | secondary 12,000 |
| texto | 7 | secondary-interaction-ink |  | secondary-interaction 8,292 |
| texto | 7 | destructive-foreground |  | destructive-surface 9,896 |
| texto | 7 | destructive-interaction-ink |  | destructive-interaction 7,574 |
| señal | 4.5 | ring |  | background 16,051 · card 10,794 · popover 10,794 · muted 10,794 · list-highlighted 16,051 · list-active 6,085 · selection-hover 13,380 · selection-active 10,160 · control-background 17,055 |
| señal | 4.5 | selection |  | background 16,051 · card 10,794 · popover 10,794 · muted 10,794 · list-highlighted 16,051 · list-active 6,085 · selection-hover 13,380 · selection-active 10,160 |
| señal | 4.5 | input |  | background 11,265 · card 7,576 · popover 7,576 · muted 7,576 · selection-hover 9,391 · selection-active 7,131 · control-background 11,970 |
| señal | 4.5 | overlay-border |  | background 11,265 · card 7,576 · popover 7,576 · muted 7,576 · scrim 11,826 |
| señal | 4.5 | control-hover-border |  | background 11,384 · card 7,656 · popover 7,656 · muted 7,656 · control-background 12,096 |
| señal | 4.5 | validation-border |  | background 9,318 · card 6,267 · popover 6,267 · muted 6,267 · control-background 9,901 · selection-hover 7,768 · selection-active 5,898 |
| señal | 4.5 | outline-action-border |  | background 11,265 · card 7,576 · popover 7,576 · muted 7,576 |
| voluntario | 3 | disabled-border |  | background 7,282 · card 4,897 · popover 4,897 · muted 4,897 |
| señal | 4.5 | switch-track-off |  | background 10,738 · card 7,221 · popover 7,221 · muted 7,221 · selection-hover 8,951 · selection-active 6,797 |
| señal | 4.5 | selection-foreground |  | selection 16,051 |
| señal | 4.5 | switch-thumb |  | switch-track-off 10,738 |
| interno | 4.5 | outline-action-border |  | outline-action-interaction 5,240 |
| observación | — | validation-border | Invalid + Expanded | outline-action-interaction 4,335 · ghost-interaction 3,533 |
| observación | — | validation-border | Invalid + Hover | secondary-interaction 4,335 · destructive-interaction 4,081 |
| observación | — | selection-hover |  | muted 1,240 · background 1,200 · card 1,240 · popover 1,240 |
| observación | — | selection-active |  | muted 1,062 · background 1,580 · selection-hover 1,317 · card 1,062 · popover 1,062 |
| observación | — | primary | Relleno, no texto pequeño | card 7,656 · popover 7,656 · muted 7,656 |
| señal | 4.5 | muted-foreground | Icono auxiliar | muted 10,241 |
| señal | 4.5 | neutral-action-foreground | Icon-only Expanded | outline-action-interaction 8,819 · ghost-interaction 7,188 |
| voluntario | 3 | disabled-foreground | Marca Select deshabilitada | popover 7,221 |
| texto | 7 | muted-foreground | Rótulo /lab/dark | background 15,228 |
| señal | 4.5 | muted-foreground | Chevron Select | control-background 16,180 |
| observación | — | lab-halo | Simulación histórica | background 4,552 |
| observación | — | card |  | background 1,487 |
| observación | — | popover |  | background 1,487 · scrim 1,561 · card 1,000 |
| observación | — | control-background |  | background 1,063 |
| observación | — | muted |  | background 1,487 |
| observación | — | primary |  | background 11,384 · primary-interaction 1,431 |
| observación | — | secondary |  | background 1,580 · secondary-interaction 1,361 |
| observación | — | destructive-surface |  | background 1,748 · destructive-interaction 1,307 |
| observación | — | border |  | background 7,282 · card 4,897 · popover 4,897 |
| observación | — | link-foreground |  | link-interaction 1,410 |
| observación | — | validation-border |  | selection 1,723 · switch-track-off 1,152 · primary 1,222 · primary-interaction 1,171 |
| observación | — | list-highlighted |  | popover 1,487 · list-active 2,638 |
| observación | — | ghost-interaction |  | background 2,638 |
| observación | — | outline-action-interaction |  | background 2,150 |
| observación | — | ring |  | validation-border 1,723 |
| texto | 7 | primitive-sea-50 | Primary Active | _hc-primary-fill 7,820 |
| texto | 7 | _hc-secondary-ink | Secondary Active | _hc-secondary-fill 7,959 |
| texto | 7 | _hc-destructive-ink | Destructive Active | _hc-destructive-fill 9,431 |
| texto | 7 | _hc-outline-ink | Outline Active | outline-action-border 11,211 |
| texto | 7 | _hc-ghost-ink | Ghost Active | _hc-ghost-fill 15,228 |
| observación | — | validation-border | Invalid + HC Active | _hc-primary-fill 3,847 · _hc-secondary-fill 1,165 · _hc-destructive-fill 1,000 · outline-action-border 1,209 · _hc-ghost-fill 1,634 |
| señal | 4.5 | destructive | Badge Invalid | background 9,318 · card 6,267 · popover 6,267 · muted 6,267 |
| observación | — | _hc-secondary-fill | Secondary Active / Hover | secondary-interaction 3,720 |
| observación | — | _hc-destructive-fill | Destructive Active / Hover | destructive-interaction 4,081 |
| observación | — | _hc-secondary-fill | Active edge | background 7,997 · card 5,378 |
| observación | — | _hc-destructive-fill | Active edge | background 9,318 · card 6,267 |
| observación | — | outline-action-border | Active edge | background 11,265 · card 7,576 |
| observación | — | primitive-neutral-200 | Ghost Active / Hover | ghost-interaction 5,773 |

</details>

## BR.3A · Adyacencias y revisión visual

El borde funcional de Outline alcanza 11,26:1 sobre el lienzo y 5,24:1 sobre Hover. Active toma el relleno directamente de outline-action-border, incluso cuando Invalid pinta el perímetro con validation-border. Durante la retracción queda visible el soporte bajo la cara. Frente a Background y Card, la cara da respectivamente 8,00 y 5,38 en Secondary, 9,32 y 6,27 en Destructive, 11,26 y 7,58 en Outline. El anillo de foco se separa 2 px y contrasta 16,05 y 10,79 con esas superficies.

El borde Invalid conserva 9,32 y 6,27 hacia fuera. Hacia dentro alcanza solo 4,33 en Secondary Hover y Outline Expanded, y 4,08 en Destructive Hover. En Active, antes de la separación o con movimiento reducido, cae a 1,17 en Secondary, 1,00 en Destructive y 1,21 en Outline. En Destructive se funde con la cara. La franja que aparece al retraerse depende del tamaño y no garantiza separación perceptible. Revisar especialmente pulsaciones breves e iconos. Si el error necesita distinguirse de la cara, valorar una señal adicional con texto o icono, o ensayar un separador interior en Invalid. Ninguna alternativa se ha aplicado.

## Validación BR.3A · 18 de diciembre de 2026

Lint, typecheck y build correctos. En Chrome local con build de producción, puerto 3138 y tres workers, pasaron 122/122 pruebas, incluidas las siete de high-dark, Button, High Contrast y Dark. Playground recorrió las cuatro configuraciones. Chat conservó borrador y preferencias. Dark Lab verificó los valores calculados de Default, Hover y Active, las muestras Hover y Active, la caja del botón y la cara al 96 % o el fondo directo con reducción de movimiento. Se ejercitaron ratón, teclado, tacto emulado, Forced Colors y Low Cognitive Load. Para combinar estados se añadieron en prueba atributos Invalid y, en Outline, Expanded, también a controles Disabled. Con Espacio se comprobó la tinta, la cara y el mantenimiento del foco y del borde de error.

En un sondeo adicional del panel hc-b de High Contrast Lab se sustituyó temporalmente el límite Light por Dark en el DOM. Los tres iconos icon-xs mantuvieron 24 × 24 px e invirtieron la tinta SVG sobre la cara prevista. El enlace asChild conservó fondo transparente y subrayado de 2 px. Se verificaron estilos calculados y geometría, sin medir cada píxel o fotograma. La candidata está preparada para revisión visual local, con prioridad para Invalid y la diferenciación de Secondary y Destructive en reposo sobre Card. Las tres progresiones cumplen 7:1 en los pares de texto evaluados. La revisión perceptiva y con participantes sigue abierta.

## Evidencia histórica de BR.3 y límites

Build de producción, typecheck y lint correctos. Chrome local en Windows, servidor en 127.0.0.1:3124. La primera iteración expuso seis fallos entre 115 pruebas. Dos expectativas asumían que Dark anulaba HC o que el campo coincidía con el lienzo. Dos comprobaban la serialización rgba del negro al 28 %, ahora color(srgb 0 0 0 / 0.28). Las otras dos detectaron tinta Secondary incorrecta en HC Light. Un sondeo adicional detectó la misma precedencia de Hover en Primary HC Dark. Se corrigió el consumo de la tinta durante la pulsación conservando los colores previos de Light.

Con la candidata corregida pasaron las cinco pruebas específicas y 119 de 120 en la suite completa con tres workers. La única discrepancia fue esperar rgba en el scrim de Chat que Chrome expresa en OKLab. Se cambió solo esa comprobación por lectura de dos píxeles en canvas. Se obtuvo negro con alfa 204/255 y RGB 2, 2, 2 al componer sobre Neutral/900. Pasó en ejecución aislada y con --last-failed. No se repitió la suite completa después de modificar esa aserción.

- En Dark Lab se compararon tinta y fondo de las seis variantes reales y muestras durante mouse.down, cara ::before, escala final, sombra y rectángulo. Se cubrieron también error con foco, lectura, retorno de Select, borrador y borde de sistema en Forced Colors.
- Playground recorrió las cuatro configuraciones, restauración, foco de la preferencia y ámbitos Standard → High → Light High → Dark High. Checkbox Invalid, Radio y Switch mantuvieron selección al cambiar contraste y se inspeccionaron capas Hover/Active y thumb. Chat combinó el cambio de esquema con HC, lectura, reducción de movimiento, diálogo portado, radio seleccionado y scrim.
- La matriz resuelve declaraciones y parejas explícitas. Depende de la estructura del CSS y no sustituye la cascada. El canvas recrea una zona uniforme y no captura el desenfoque. Las pruebas de geometría, tacto emulado, tamaños y axe de la suite histórica tienen alcance propio. No se ha cruzado cada tamaño, superficie, control y preferencia ni se han certificado fotogramas intermedios, motores distintos de Chrome, hardware táctil, lectores de pantalla o paletas reales de sistema. Quedan pendientes revisión visual y estudios con personas.

### Reproducción en PowerShell

Con el servidor de producción iniciado mediante npm.cmd run start -- -H 127.0.0.1 -p 3124 tras el build, ejecutar en otra consola del proyecto

~~~powershell
node tests/validation/dark-color-pairs.mjs
node tests/validation/dark-color-pairs.mjs --high
npm.cmd run lint
npm.cmd run typecheck
$env:BUTTON_BASE_URL = 'http://127.0.0.1:3124'
$env:BUTTON_BROWSER_CHANNEL = 'chrome'
node node_modules/@playwright/test/cli.js test --workers=3
~~~

El argumento --json conserva la precisión de cada par. [Inventario de arquitectura](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md) · [Referencia Standard Dark](STANDARD_DARK_VALIDATION_REPORT.md)
