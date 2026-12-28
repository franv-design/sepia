# Task 006A.2 · Primitive Foundations

## 1. Propósito y alcance

Consolidar la procedencia, el uso y las decisiones de Primitive Foundations para Button, Selection y Form Controls. El alcance de las evidencias corresponde a las composiciones de Component Research. [Project Brief](../PROJECT_BRIEF.md) · [Síntesis](COMPONENT_RESEARCH_SUMMARY.md) · [Requisitos de Foundations](FOUNDATIONS_REQUIREMENTS.md) · [Mapa de responsabilidades](TOKEN_REQUIREMENTS.md)

## 2. Estado y aprobación humana

**Human approved** para la definición conceptual. **Implemented** para esta especificación y la paleta CSS aislada. **Technically validated** para la etapa 1 según los resultados de la sección 13. La integración, adaptación y evaluación con personas quedan pendientes. El estado de entrega es **006A.2 — Ready for Human Review**. [52 decisiones y justificaciones](../DECISIONS.md#task-006a2--primitive-token-definition)

## 3. Propiedad y procedencia

El sistema toma propiedad de los recursos que aportan identidad, mantenimiento o adaptación. Las categorías de la sección 9 clasifican la procedencia y el alcance. Una responsabilidad podrá resolverse mediante una asignación semántica, CSS local, composición, HTML o comportamiento. Un primitivo propio mantiene su valor entre preferencias y admite consumo directo si el caso lo justifica. La adaptación se resuelve principalmente en asignaciones y políticas.

## 4. Paleta cromática y metadatos

La definición canónica prevista es [primitives.css](../../app/tokens/primitives.css), con Neutral, Sand, Sea, Terracota y Lime en diez niveles cada una. Los niveles son ordinales dentro de la familia. En el paso 500, por ejemplo, la luminancia de Lime y Sea es distinta. Lime queda disponible para usos que se justifiquen por evidencia. White y Black se reutilizan desde CSS o Tailwind. Los fondos transparentes efectivos usan CSS nativo. La fuente de datos histórica se conserva íntegra. [Exportación Figma](../figma/primitive-colors.tokens.json)

| Identidad exportada | Corrección aprobada | Evidencia y consumidores |
|---|---|---|
| neutral/800 · `VariableID:2001:1169` | `#625241 → #372E25` | El antiguo HEX sigue siendo Neutral/700. El módulo Disabled lo usa para tinta y borde en Button, Selection y Form Controls. El selector auxiliar de Button Lab también usa el literal para su borde. El alias histórico `theme.Button.ghost-disable` apunta a `neutral/700`. La búsqueda por identidad y literal en app, components, lib, pruebas y exportaciones carece de consumidor efectivo de Neutral/800. [Disabled](../../app/lab/disabled.module.css#L3) · [Button](../../app/lab/button/button-lab.module.css#L50) · [Standard](../figma/standard-theme.tokens.json#L427) |
| Sea/900 · `VariableID:2001:1302` | `#002847 → #001424` | Sea/800 conserva el antiguo HEX. Standard exporta `card-foreground` con alias a Sea/900 y valor resuelto antiguo. Card usa `text-card-foreground` de Maia, cuyo valor activo procede de los roles OKLCH claro y oscuro. La búsqueda carece de consumidores efectivos de Sea/900 o del HEX antiguo en app, components, lib y pruebas. [Alias de Figma](../figma/standard-theme.tokens.json#L955) · [Card](../../components/ui/card.tsx) · [CSS global](../../app/globals.css#L50) |
| transparent · `VariableID:2001:1372` | Constante CSS nativa para usos futuros | Primitivos exporta RGB blanco con alfa `0.00009999999747378752`. Standard exporta otro identificador con alfa 0. Button y los campos usan `transparent` o utilidades nativas. [Primitivos](../figma/primitive-colors.tokens.json#L42) · [Standard](../figma/standard-theme.tokens.json#L13) |

### Método y límites

Cálculo en Node.js sobre los HEX del bloque aprobado, contrastados con el archivo escrito y con el JSON original. Cada canal sRGB de 8 bits se divide por 255. Para valores hasta 0.04045 se aplica `v / 12.92`. Por encima se aplica `((v + 0.055) / 1.055) ** 2.4`. La luminancia Y es el producto con `[0.2126, 0.7152, 0.0722]`. El contraste es `(Y mayor + 0.05) / (Y menor + 0.05)`. [WCAG 2.2](https://www.w3.org/TR/WCAG22/#dfn-relative-luminance)

La claridad OKLCH es la L de Oklab. Se convierte sRGB lineal a LMS con la matriz directa de Oklab, se aplica raíz cúbica a cada canal y se proyecta con `[0.2104542553, 0.7936177850, -0.0040720468]`. Se verificaron Y y L de blanco, el contraste blanco/negro de 21:1, las cinco progresiones estrictamente decrecientes de Y y la ausencia de HEX duplicados. [Conversión Oklab](https://bottosson.github.io/posts/oklab/) · [CSS Color 4](https://www.w3.org/TR/css-color-4/#ok-lab)

Los ratios son nominales para pares opacos de la paleta. La tabla redondea para lectura. Cualquier evaluación de umbrales usa valores sin redondear. Cuando hay alfa, mezcla, antialiasing o superficies dinámicas, se requieren las adyacencias y colores efectivos del render. La matriz tampoco mide reconocimiento perceptivo ni conformidad integral. Son metadatos derivados del CSS.

### Pares de Component Research

| Evidencia | Cálculo nominal con el CSS aprobado |
|---|---|
| Button · tinta sobre relleno Default / Hover-Active | Primary 7.82 / 5.73, Secondary 15.35 / 11.21, Destructive 9.43 / 6.03 a 1. Los pares nominales reproducen la matriz histórica 004C a dos decimales. [Button Report](../validation/BUTTON_REPORT.md) |
| Button · Outline y Focus | Sand/400 sobre Sand/50 da 3.39:1 y sobre Sand/100 da 2.93:1. Sea/500 sobre Sand/50 da 5.39:1. La diferencia entre tinta Sea/600 en reposo y Neutral/700 Disabled es 1.09:1. [Button Lab](../experiments/BUTTON_LAB.md) |
| Selection · track y marcas | Blanco frente a Sand/500 da 6.72:1 y frente a Sea/500, 5.98:1. Sand/500 sobre Sand/100 y /200 da 5.25:1 y 3.83:1. Sea/500 da 4.67:1 y 3.41:1 con las mismas capas, y 2.42:1 sobre Sand/300. Sand/100 frente a /200 da 1.37:1. Cada capa frente a su propio color da 1:1, con reconocimiento pendiente. [Selection Lab](../experiments/SELECTION_LAB.md) |
| Disabled · tinta y superficie | Neutral/700 sobre Sand/200 da 4.27:1. La referencia de 4.5:1 sigue siendo un objetivo voluntario de texto. [Hallazgos](../audit/FINDINGS.md#task-005b6--estado-de-los-hallazgos-de-form-controls) |
| Form Controls · Invalid | Terracota/400 y /500 dan 2.97:1 y 4.93:1 para perímetro hacia Sand/200. Terracota/600 da 8.82:1 sobre Sand/100 y 6.45:1 sobre Sand/200 para tinta del mensaje. [Form Controls Lab](../experiments/FORM_CONTROLS_LAB.md) |
| SelectItem · feedback y foco | Neutral/100 frente a Neutral/50 da 1.07:1 y frente a Neutral/200, 1.16:1. Sea/500 sobre Neutral/200 da 4.61:1 y Neutral/900 da 15.23:1. [Validación técnica](../experiments/FORM_CONTROLS_VALIDATION_REPORT.md) |

Selection 005B.4/005B.4.1 trunca a dos decimales. Así, Sea/500 sobre Sand/200 figura como 3.40:1 y sobre Neutral/200 como 4.60:1. El texto sobre Active aparece como 15.22:1 usando truncado. Neutral/100 sobre Neutral/50 es 1.06:1 truncado. En Sand/200, Terracota/600 da aproximadamente 6.45:1 redondeado y 6.44:1 truncado. El borde Maia, el placeholder con fondo alfa y las otras composiciones de navegador conservan su evidencia histórica.

### Matriz de los 50 primitivos

Y y L se expresan entre 0 y 1. Las seis últimas columnas muestran ratios a 1.

| Primitivo | Y sRGB | L OKLCH | White | Neutral/50 | Neutral/100 | Sand/50 | Sand/100 | Sand/200 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Neutral/50 | 0.95720 | 0.98559 | 1.04 | 1.00 | 1.07 | 1.06 | 1.23 | 1.68 |
| Neutral/100 | 0.89208 | 0.96290 | 1.11 | 1.07 | 1.00 | 1.01 | 1.15 | 1.57 |
| Neutral/200 | 0.75901 | 0.91252 | 1.30 | 1.24 | 1.16 | 1.17 | 1.01 | 1.35 |
| Neutral/300 | 0.63256 | 0.85897 | 1.54 | 1.48 | 1.38 | 1.39 | 1.20 | 1.14 |
| Neutral/400 | 0.52047 | 0.80525 | 1.84 | 1.77 | 1.65 | 1.66 | 1.44 | 1.05 |
| Neutral/500 | 0.33689 | 0.69720 | 2.71 | 2.60 | 2.44 | 2.45 | 2.12 | 1.55 |
| Neutral/600 | 0.19428 | 0.58115 | 4.30 | 4.12 | 3.86 | 3.88 | 3.35 | 2.45 |
| Neutral/700 | 0.09013 | 0.44980 | 7.49 | 7.19 | 6.72 | 6.76 | 5.85 | 4.27 |
| Neutral/800 | 0.02900 | 0.30813 | 13.29 | 12.75 | 11.93 | 11.99 | 10.37 | 7.58 |
| Neutral/900 | 0.00313 | 0.14646 | 19.76 | 18.96 | 17.73 | 17.82 | 15.42 | 11.26 |
| Sand/50 | 0.89700 | 0.96493 | 1.11 | 1.06 | 1.01 | 1.00 | 1.16 | 1.58 |
| Sand/100 | 0.76930 | 0.91721 | 1.28 | 1.23 | 1.15 | 1.16 | 1.00 | 1.37 |
| Sand/200 | 0.54848 | 0.82106 | 1.75 | 1.68 | 1.57 | 1.58 | 1.37 | 1.00 |
| Sand/300 | 0.37485 | 0.72570 | 2.47 | 2.37 | 2.22 | 2.23 | 1.93 | 1.41 |
| Sand/400 | 0.22944 | 0.61852 | 3.76 | 3.60 | 3.37 | 3.39 | 2.93 | 2.14 |
| Sand/500 | 0.10618 | 0.47814 | 6.72 | 6.45 | 6.03 | 6.06 | 5.25 | 3.83 |
| Sand/600 | 0.06421 | 0.40415 | 9.19 | 8.82 | 8.25 | 8.29 | 7.17 | 5.24 |
| Sand/700 | 0.03393 | 0.32648 | 12.51 | 12.00 | 11.22 | 11.28 | 9.76 | 7.13 |
| Sand/800 | 0.01373 | 0.24141 | 16.48 | 15.80 | 14.78 | 14.86 | 12.86 | 9.39 |
| Sand/900 | 0.00338 | 0.15090 | 19.67 | 18.87 | 17.65 | 17.74 | 15.35 | 11.21 |
| Sea/50 | 0.95627 | 0.98472 | 1.04 | 1.00 | 1.07 | 1.06 | 1.23 | 1.68 |
| Sea/100 | 0.80274 | 0.92762 | 1.23 | 1.18 | 1.10 | 1.11 | 1.04 | 1.42 |
| Sea/200 | 0.55481 | 0.81847 | 1.74 | 1.67 | 1.56 | 1.57 | 1.35 | 1.01 |
| Sea/300 | 0.37259 | 0.71663 | 2.48 | 2.38 | 2.23 | 2.24 | 1.94 | 1.42 |
| Sea/400 | 0.24373 | 0.62437 | 3.57 | 3.43 | 3.21 | 3.22 | 2.79 | 2.04 |
| Sea/500 | 0.12562 | 0.50168 | 5.98 | 5.74 | 5.36 | 5.39 | 4.67 | 3.41 |
| Sea/600 | 0.07868 | 0.42886 | 8.16 | 7.83 | 7.32 | 7.36 | 6.37 | 4.65 |
| Sea/700 | 0.04293 | 0.35023 | 11.30 | 10.84 | 10.14 | 10.19 | 8.82 | 6.44 |
| Sea/800 | 0.01973 | 0.26969 | 15.06 | 14.45 | 13.51 | 13.58 | 11.75 | 8.58 |
| Sea/900 | 0.00628 | 0.18348 | 18.66 | 17.90 | 16.74 | 16.83 | 14.56 | 10.63 |
| Terracota/50 | 0.86891 | 0.95578 | 1.14 | 1.10 | 1.03 | 1.03 | 1.12 | 1.54 |
| Terracota/100 | 0.70598 | 0.89416 | 1.39 | 1.33 | 1.25 | 1.25 | 1.08 | 1.26 |
| Terracota/200 | 0.44505 | 0.77213 | 2.12 | 2.03 | 1.90 | 1.91 | 1.65 | 1.21 |
| Terracota/300 | 0.26657 | 0.65806 | 3.32 | 3.18 | 2.98 | 2.99 | 2.59 | 1.89 |
| Terracota/400 | 0.15150 | 0.55060 | 5.21 | 5.00 | 4.68 | 4.70 | 4.07 | 2.97 |
| Terracota/500 | 0.07132 | 0.42777 | 8.65 | 8.30 | 7.77 | 7.81 | 6.75 | 4.93 |
| Terracota/600 | 0.04286 | 0.36061 | 11.31 | 10.85 | 10.15 | 10.20 | 8.82 | 6.45 |
| Terracota/700 | 0.02244 | 0.29014 | 14.49 | 13.90 | 13.00 | 13.07 | 11.31 | 8.26 |
| Terracota/800 | 0.00983 | 0.21944 | 17.55 | 16.83 | 15.75 | 15.83 | 13.69 | 10.00 |
| Terracota/900 | 0.00249 | 0.13769 | 20.00 | 19.19 | 17.95 | 18.04 | 15.61 | 11.40 |
| Lime/50 | 0.94897 | 0.97998 | 1.05 | 1.01 | 1.06 | 1.05 | 1.22 | 1.67 |
| Lime/100 | 0.88296 | 0.95311 | 1.13 | 1.08 | 1.01 | 1.02 | 1.14 | 1.56 |
| Lime/200 | 0.76101 | 0.90103 | 1.29 | 1.24 | 1.16 | 1.17 | 1.01 | 1.36 |
| Lime/300 | 0.66644 | 0.85663 | 1.47 | 1.41 | 1.31 | 1.32 | 1.14 | 1.20 |
| Lime/400 | 0.50432 | 0.77785 | 1.89 | 1.82 | 1.70 | 1.71 | 1.48 | 1.08 |
| Lime/500 | 0.24277 | 0.60954 | 3.59 | 3.44 | 3.22 | 3.23 | 2.80 | 2.04 |
| Lime/600 | 0.14069 | 0.50841 | 5.51 | 5.28 | 4.94 | 4.97 | 4.30 | 3.14 |
| Lime/700 | 0.07093 | 0.40487 | 8.68 | 8.33 | 7.79 | 7.83 | 6.77 | 4.95 |
| Lime/800 | 0.02712 | 0.29417 | 13.62 | 13.06 | 12.22 | 12.28 | 10.62 | 7.76 |
| Lime/900 | 0.00535 | 0.17186 | 18.97 | 18.20 | 17.02 | 17.11 | 14.80 | 10.81 |

## 5. Foundation tipográfica

| Rol | Efectivo | Objetivo aprobado |
|---|---|---|
| `font-sans` | Inter en `html` | Atkinson Hyperlegible Next |
| `font-heading` | Alias de sans en `@theme inline`, usado por CardTitle y DialogTitle | Atkinson Hyperlegible Next, vía el rol sans |
| `font-mono` | Geist Mono, consumido por las lecturas de Button Lab con respaldo `monospace` | Atkinson Hyperlegible Mono |

`next/font/local` carga los TTF base bajo `app/fonts`, con peso declarado 100–900 y `display: swap`. Los laboratorios usan el TTF Atkinson Next existente, con eje 200–800 y variables por ámbito. El candidato de Form Controls adjunta clase y variable tipográfica al menú portado. Las llamadas carecen de `fallback` y `adjustFontFallback` explícitos. El CSS de producción confirma un fallback generado basado en Arial para Inter, Geist Mono y Atkinson Next, coherente con el ajuste por defecto de Next. Los candidatos tienen respaldo genérico sans-serif en su CSS. La inspección de la fuente y el código deja pendiente verificar el fallback efectivo por glifo en cada navegador. [Layout](../../app/layout.tsx#L8) · [Laboratorio Button](../../app/lab/button/page.tsx#L5) · [Select candidato](../../app/lab/form-controls/controls.tsx#L78) · [API de fuentes de Next](https://nextjs.org/docs/app/api-reference/components/font)

La inspección de los TTF con el lector fontkit incluido en Next contó 2849 entradas Unicode para Inter, 890 para Geist Mono y 363 para Atkinson Next. Los tres archivos cubren la muestra española `áéíóúüñÁÉÍÓÚÜÑ¿¡€`. La revisión de `←→✓漢🙂` detectó que Atkinson Next carece de los cinco glifos, Geist Mono carece de `✓漢🙂` e Inter carece de `漢🙂`. El repositorio carece del binario Atkinson Mono para verificarlo. La muestra comprueba cobertura nominal y deja pendientes idiomas de destino, caracteres combinados, fallback visible y métricas de composición.

En la integración se reutilizará el mecanismo vigente de familias locales y los tres roles, con pesos declarados según los ejes reales y respaldo evaluado para sans y mono. Se preservarán las escalas, interlineado, tracking y comportamiento responsive. La adopción de Atkinson fija la familia objetivo. Su efecto en legibilidad requiere evaluación en el producto. Low Cognitive Load, densidad y ajustes específicos se investigarán después.

## 6. Spacing y sizing

Tailwind aporta la base `0.25rem`. Maia selecciona medidas nominales por patrón. Button conserva sus tamaños de referencia, Input usa `h-9`, Textarea `min-h-16` y Checkbox/Radio `size-4`. Los candidatos demuestran mínimos, wrapping y ajuste por contenido mediante ejemplos locales. Textarea calcula su mínimo con `lh`, padding y borde. La altura nominal, el área operable y el espacio usado por la pintura exterior se comprueban por separado. [Wrappers](../../components/ui/) · [Form Controls](../../app/lab/form-controls/form-controls.module.css) · [Button](../../app/lab/button/button-lab.module.css)

## 7. Forma y borde

Maia conserva `--radius: 0.625rem` y los factores sm a 4xl de 0.6, 0.8, 1, 1.4, 1.8, 2.2 y 2.6. Se conservan las formas propias de Checkbox (6 px), Radio y Switch (formas redondeadas completas) y flecha de Tooltip (2 px). Los grosores usan CSS y Tailwind. Disabled conserva el trazo discontinuo donde aporta una señal aprobada y existe borde en la anatomía. El foco exterior de referencia usa 2 px de grosor y 2 px de separación. SelectItem pinta hacia dentro. La arquitectura definitiva de doble perímetro y coexistencia Active, Invalid y Focus sigue abierta. [Radios](../../app/globals.css#L41) · [Disabled](../../app/lab/disabled.module.css) · [SelectItem](../../app/lab/form-controls/form-controls.module.css)

## 8. Opacidad, elevación y movimiento

La transparencia depende de la composición. Se prefieren asignaciones explícitas para tinta, borde o indicador cuando un estado crítico requiere control independiente. La elevación de Select usa `shadow-2xl` y algunos overlays usan contorno y scrim. Active experimenta con inset y desplazamiento, cuyas funciones son distintas de la elevación estructural. Tailwind aporta transición por defecto de 150 ms y easing `cubic-bezier(0.4, 0, 0.2, 1)`. Select y Dialog usan `duration-100` y estilos de animación de `tw-animate-css`. Con movimiento reducido, los labs ilustran conservar posición de valor, apertura y otras señales funcionales al suprimir movimiento. La política transversal debe comprobar también forced colors y preferencias combinadas. [CSS global](../../app/globals.css#L1) · [Select](../../components/ui/select.tsx#L59) · [Dialog](../../components/ui/dialog.tsx#L36)

## 9. Inventario consolidado

| Categoría | Recurso y procedencia | Consumidores o alcance efectivo |
|---|---|---|
| Propio | 50 colores HEX sRGB en CSS | Archivo aislado, sin referencias en el producto. [Paleta](../../app/tokens/primitives.css) |
| Configurado | Roles tipográficos Next/Tailwind según la sección 5 | Inter y Geist Mono en raíz. Atkinson Next en ámbitos de laboratorio y adjunta al menú candidato. |
| Heredado | Tamaños y line height asociados a `text-xs/sm/base`, pesos, `leading-none` y escala de tracking de Tailwind | Button, Badge, Select, Card y muestras de página. Input y Textarea cambian de base a sm en md, Label y DialogTitle usan leading-none. La escala de tracking queda disponible. |
| Heredado | Spacing de Tailwind y breakpoints sm/md/lg/xl/2xl de 40/48/64/80/96 rem | Padding, gaps y dimensionado de wrappers y galerías. Dialog usa sm y los campos usan md. |
| Heredado | Sizing Maia compuesto con Tailwind y tamaños explícitos | Button y campos nominales. Switch fija track 32 × 18.4 y 24 × 14 px. Los pseudo-elementos de Selection y etiquetas HTML pueden ampliar áreas operativas. |
| Heredado | Base de radios de Maia y clases de ancho de borde de Tailwind sobre CSS nativo | Button, Select, campos, Card y Dialog. `border`, `ring-1` y anillo de foco de 3 px en sus contextos. |
| Heredado | Colores semánticos Maia y paleta y modificadores alfa de Tailwind | Fondo, tinta, estados y límites de wrappers. `opacity-50` atenúa Disabled Maia. `input/30`, `ring/50` y `black/80` afectan el color compuesto de campos, foco y scrim. White, Black y Transparent están disponibles por CSS o Tailwind. |
| Heredado | Sombra y transiciones Tailwind, variantes de estado shadcn, animaciones `tw-animate-css` | Select usa sombra y menú animado. Dialog y Tooltip usan fade/zoom o desplazamientos según estado. Button y Switch usan transición, Active desplaza Button o mueve el thumb de Switch según valor. |
| Derivado | Radios de Maia, geometría por contenido, color compuesto y métricas tonales | Alias de radio en CSS global, mínimos y wrapping de Field/Button, color percibido de overlays y controles con alfa, y matriz de la sección 4. |
| Local | Forma de Checkbox, Radio, Switch y Tooltip Arrow; `--card-spacing`; paletas y geometría de laboratorio | Los wrappers aplican anatomía y Card ajusta espacios según tamaño. Los labs aplican literales, roles locales, outlines, desplazamiento, capas y alturas mínimas en sus propios ámbitos. |
| Runtime | Dimensiones y origen Radix, tamaños de contenido y orden de apilamiento | Select lee `--radix-select-content-available-height/width`, `--radix-select-content-transform-origin` y medidas del trigger según modo. Tooltip lee su origen Radix. `z-50` se usa en Dialog, Select y Tooltip. Portal, ancestros, orden de montaje y stacking contexts determinan el resultado. |
| Runtime | Tema, preferencias y semántica HTML/Radix | `next-themes` aplica clase raíz y preferencia del sistema. CSS local lee `prefers-reduced-motion` y `forced-colors`. Radix y HTML mantienen estados, teclado, valor, envío y disponibilidad según patrón. |

[Inventario histórico Maia](../audit/TOKEN_INVENTORY.md) · [Proveedor](../../components/theme-provider.tsx) · [Mapa de consumidores](TOKEN_REQUIREMENTS.md)

## 10. Políticas transversales

| Política | Aplicación y estado |
|---|---|
| Semantic-first consumption | Política de arquitectura. Resolver por responsabilidad y justificar excepciones o consumo directo. |
| Contextual Contrast Preservation | Verificar texto según WCAG 1.4.3 y señales visuales necesarias según 1.4.11, con excepciones aplicables. Medir fondo efectivo, interior/exterior, alfa y adyacencias. |
| Persistent State Preservation | Conservar valor y estado con Hover, Active, Focus-visible, Highlighted y combinaciones. Nombre, rol y valor deben seguir disponibles según 4.1.2. La implementación depende del patrón. |
| Perceptual Consistency | Objetivo del sistema. La capa estrecha Sand y el fondo Neutral de SelectItem son decisiones experimentales. La eficacia equivalente requiere observación con personas. |
| Disabled State Preservation | Preservar información, anatomía, nombre y valor, con restricciones de activación y envío por semántica. Para controles inactivos, 4.5:1 texto y 3:1 indicadores/borde son metas voluntarias del proyecto. |
| Adaptive sizing | Permitir crecimiento, wrapping y alturas mínimas donde aporte resiliencia. Verificar los criterios aplicables 1.4.4, 1.4.10 y 1.4.12. |
| Accessible target size | WCAG 2.5.8 exige 24 × 24 CSS px o una excepción aplicable por separación, equivalente, inline, control del agente de usuario o presentación esencial. Medir el área operable real. |
| Interaction Space Preservation | Reservar espacio de pintura por composición. Evaluar foco visible y no obstruido según 2.4.7 y 2.4.11, junto a clipping y vecinos. |
| Anatomical shape preservation | Mantener el reconocimiento del patrón. Una capa que siga la forma es una hipótesis de geometría pendiente de render. |
| Intentional transparency | Verificar alfa efectivo, superficie y contraste de la información. Mantener el significado de estados críticos. |
| Motion preservation | Conservar significado con reduced motion y al combinarlo con forced colors. La retirada de desplazamiento de Button y transición del thumb son precedentes experimentales. |
| Independent adaptation | Investigar contraste, legibilidad, densidad, movimiento, contenido e interacción como dimensiones combinables. High Contrast tiene objetivos de contraste reforzado. La conformidad integral AAA requiere una evaluación propia. |

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [W3C COGA](https://www.w3.org/TR/coga-usable/) · [Síntesis de Component Research](COMPONENT_RESEARCH_SUMMARY.md)

## 11. Semantic Candidate Register

Las filas trasladan responsabilidades para investigación. Las referencias son ejemplos del estado actual o del laboratorio. Los destinos de la segunda tabla orientan el traspaso técnico y quedan sujetos a revisión de arquitectura.

| Responsabilidad | Referencia experimental | Destino |
|---|---|---|
| Selection foreground/background | Sea/500 y tintas asociadas | 006A.6 |
| Focus color | Sea/500 | 006A.6 |
| Control boundary | Sand/500 | 006A.3 |
| Switch track Off | Sand/500 | 006A.6 |
| Disabled foreground | Neutral/700 | 006A.6 |
| Disabled border | Neutral/700 | 006A.6 |
| Validation perimeter | Terracota contextual | 006A.6 |
| Validation message | Terracota contextual | 006A.6 |
| Selection feedback | Sand/100 y Sand/200 | 006A.5 |
| List Item feedback | Neutral/100 y Neutral/200 | 006A.5 |
| Button interaction roles | Pares por variante | 006A.5 / 006A.7 |
| Link ink | Roles Sea | 006A.3 / 006A.7 |
| Overlay boundary | Independencia pendiente de investigación | 006A.4 |
| Scrim | Black al 80% como referencia Maia | 006A.4 |
| Focus width | 2 CSS px | 006A.6 |
| External focus offset | 2 CSS px | 006A.6 |
| State Layer extent | 4 CSS px | 006A.5 |
| Interaction depth | Inset de 2 CSS px | 006A.5 / 006A.7 |
| Interaction displacement | 1 CSS px | 006A.5 / 006A.7 |

| Responsabilidad adicional | Evidencia y pregunta | Destino tentativo |
|---|---|---|
| Fondo anfitrión, superficie de control y foreground | Background, Muted, Card y Popover. Evaluar adyacencias claras/oscuras y superficies coincidentes. | 006A.3 / 006A.4 |
| Contenido auxiliar, iconos, descripción y placeholder | Muted foreground en wrapper y laboratorio. Verificar contraste, cobertura y distinción del valor. | 006A.3 / 006A.6 |
| Límite estructural | Panel/Field con Border. Evaluar independencia del borde operativo y del overlay. | 006A.3 / 006A.4 |
| Jerarquía de acción y estado Loading | Seis variantes Button, acción de envío y referencia Loading en el Brief. Comprobar semántica de acción/enlace y feedback de espera. | 006A.7 |
| Read-only y señales de campo | Muted y HTML nativo. Investigar Hover separado de Ring, reconocimiento, operación, foco y envío. | 006A.5 / 006A.6 |
| Valor persistente y Expanded | Check de opción y valor de Trigger. Probar apertura, exploración, confirmación, cancelación, cierre y devolución de foco con AT. | 006A.4 / 006A.6 |
| Señales de obligatoriedad, ayuda, error y recuperación | Field enlaza descripciones y errores. Evaluar icono, instrucciones, momento de recuperación, aviso de envío y anuncios. | 006A.6 |
| Geometría efectiva y precedencia de estados | Validar mínimos, wrapping, hit targets, Focus con Invalid, interacción sin hover y supresión de movimiento. | 006A.5 / 006A.6 / 006A.7 |
| Alcance y precedencia de preferencias, stacking y portal | Overrides de panel y clases adjuntas al menú. Evaluar ámbitos hermanos/anidados, clipping y actualización en vivo. | 006A.4 / integración |
| Legibilidad, densidad y contenido adaptado | Fuentes locales, simulación de espaciado y composiciones. Evaluar fallbacks reales, lectura, tamaño, comprensión y combinaciones de preferencias. | Integración / validación con personas |

Las relaciones `Internal focus offset = −Focus width` y `State Layer radius = Control radius + State Layer extent` se conservan como hipótesis por comprobar en render real, incluidas las excepciones anatómicas, los recortes y la composición con Invalid. [Requisitos de Foundations](FOUNDATIONS_REQUIREMENTS.md) · [Dependencias semánticas](TOKEN_REQUIREMENTS.md#6-semantic-dependencies)

## 12. Arquitectura y auditoría del repositorio

`app/tokens/primitives.css` declara 50 custom properties en `:root` bajo `--primitive-{family}-{step}`. El layout importa `globals.css`, que integra Tailwind, tw-animate-css y shadcn y define los roles Maia efectivos. El módulo nuevo queda fuera de las entradas CSS, de JS/TS y de los bundles CSS de producción verificados. Las asignaciones semánticas futuras se investigarán sobre la integración Tailwind existente.

El árbol Git inicial estaba limpio. La auditoría cubrió guías locales, inventario, decisiones y hallazgos, assets de Figma, CSS global, layout, proveedor, wrappers, laboratorios, dependencias instaladas y pruebas. El proyecto declara `radix-maia` y CSS variables. Versiones instaladas verificadas en los paquetes locales: Next 16.4.6, React y React DOM 19.3.1, shadcn 4.23.1, Radix UI 1.8.1 con Select 2.4.1, Tailwind y su plugin PostCSS 4.3.5, tw-animate-css 1.4.0, next-themes 0.4.6, TypeScript 5.9.3, ESLint 9.39.5, Playwright 1.65.2 y axe-core/playwright 4.14.1. Se usó Node 24.19.0 con los binarios del proyecto. [Configuración Maia](../../components.json) · [Dependencias](../../package.json)

## 13. Validación

| Etapa | Alcance y estado |
|---|---|
| 1 · Consolidación | Verificados 50 nombres y valores, 48 coincidencias y 2 correcciones, progresiones decrecientes, ausencia de duplicados, métricas y auditoría de consumidores. Decisiones trazables por subtarea con recuento 7/8/7/8/8/8/6. Comprobados aislamiento en fuente y bundle CSS, diff de alcance, ESLint, TypeScript y build de producción. Playwright en Edge confirmó 40/40 en 2,1 minutos. La primera ejecución quedó abierta durante el cierre del servidor. La segunda reutilizó ese servidor con cuatro workers y finalizó con código 0. |
| 2 · Integración de foundations | Pendientes integración global de paleta, sustitución de fuentes, carga, fallback, cobertura e internacionalización, resize al 200%, reflow a 320 CSS px, Text Spacing personalizado, wrapping, crecimiento y alineación. |
| 3 · Integración semántica y de componentes | Pendientes contraste contextual, estados persistentes y transitorios combinados, geometría de Focus y State Layers, hit targets y vecinos, Disabled, profundidad/desplazamiento Active, forced colors, reduced motion y preferencias combinadas, overlays anidados, clipping y alcance del portal. |
| 4 · Validación con personas | Pendientes reconocimiento de estados, consistencia perceptiva, legibilidad y comprensión, adaptación con usuarios e investigación específica de Low Cognitive Load. |

## 14. Hallazgos y bloqueos pendientes

- **F005B5-02** bloquea la adopción de Select. El valor y el check persisten visualmente, mientras la exposición accesible de la selección cambia con el foco. La interoperabilidad necesita AT real.
- **F005B5-05** bloquea el contrato de tematización. Verificar el alcance, precedencia, cambios en vivo y destino de portales.
- **F005B5-03/04/06/08/09/10** conservan pendientes la percepción de Focus con Invalid, el objetivo Disabled en Sand/200, la pintura Expanded, la recuperación durante edición, el feedback coincidente y la validación en otros motores, AT y condiciones de uso. **F005B5-07** conserva el contraste histórico de Maia y **F005B5-01** su cierre limitado a la composición comparativa.
- **Button y Selection** mantienen sus hallazgos por patrón, incluidos clipping, identificación de límites, hit targets y tacto, feedback icon-only, reconocimiento de Disabled, legibilidad, agrupación Radio y preferencias reales. Form Controls mantiene también zoom, autofill e IME pendientes según su evidencia.
- Las discrepancias de exportación, consumidores de color y cobertura tipográfica se detallan en las secciones 4 y 5. [Registro completo](../audit/FINDINGS.md)

## 15. Límites de integración y siguientes pasos

Tras la revisión humana, los destinos 006A.3–006A.7 pueden usar este inventario y los resultados de Component Research para evaluar responsabilidades independientes. La adopción del contrato de tema requiere resolver F005B5-05. La de Select requiere resolver F005B5-02. La activación de la paleta y la sustitución tipográfica quedan sujetas a la etapa de integración y sus regresiones. Esta entrega termina en la revisión humana de 006A.2.
