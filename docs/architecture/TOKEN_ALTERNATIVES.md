# Alternativas de arquitectura de tokens

> Propuestas de Task 003. Consultar el [contrato semántico posterior](SEMANTIC_ROLE_ARCHITECTURE.md) para implementar cambios.

Task 003 · Exploración para revisión humana. Los fragmentos son ejemplos independientes para discutir el contrato. La referencia instalada es radix-maia (preset bbVJxYW), con Tailwind 4 y Radix. El baseline define roles en `:root` y `.dark`, y `@theme inline` enlaza las utilidades con esos roles. La auditoría F02–F04 identifica el acoplamiento entre límites, foco y estados derivados mediante alfa. [Inventario](../audit/TOKEN_INVENTORY.md) · [Hallazgos](../audit/FINDINGS.md) · [Tema local](../../app/globals.css) · [Theming de shadcn/ui](https://ui.shadcn.com/docs/theming)

## Evidencia de Figma

| Fuente | Inventario y dependencias |
|---|---|
| [Primitive colors](../figma/primitive-colors.tokens.json) | 53 colores sRGB. Blanco, negro y transparente, más cinco rampas de diez pasos (50–900) para neutral, Sand, Sea, Terracota y Lime. Sin alias. Lime no tiene referencias en este export Standard. |
| [Standard](../figma/standard-theme.tokens.json) | 53 hojas. 50 de color, dos números (sidebar-width 256 y sidebar-width-icon 48, sin unidad explícita) y un string (mode = light). 40 colores guardan un valor resuelto y metadatos de alias. Otros nueve tienen referencia interna en `$value`. El color restante es transparente literal. |
| Dependencias resueltas | 38 referencias a Primitive colors se cruzaron por colección y ruta respetando mayúsculas. Componentes sRGB y alfa coinciden con la instantánea exportada. Las nueve referencias internas resuelven sin ciclos. Outline y Ghost heredan foreground de Secondary. Outline enlaza hover, active y disabled a Secondary, excepto el borde disabled que usa secondary-active. Ghost toma hover/active de Container accent/accent-active. Popover comparte foreground con Container. |
| Referencias externas | `sidebar-primary` y `sidebar-primary-foreground` dependen de la colección ⚙️ Primary Color light, ausente de las fuentes locales. Los valores exportados #0065B3/#F5FBFF coinciden con Sea/500 y Sea/50, sin evidencia de que sean el mismo alias. Los IDs remotos tienen un formato distinto de los IDs locales. |
| Duplicidades | neutral/700 = neutral/800 (#625241) y Sea/800 = Sea/900 (#002847). Standard y Primitive declaran transparente blanco con alfa 0 y ≈0,0001, respectivamente. Border e Input comparten Sand/400. Background/Card/Popover/Sidebar comparten neutral/50. Primary y Link comparten Sea/500 y sus pasos de interacción. Destructive Active y Disabled comparten Terracota/400. Estas igualdades preservan roles distintos aunque sus valores coincidan. |

El árbol mezcla niveles. Container y Borders and focus describen roles compartidos. Button agrupa pares públicos y valores de variante/estado. Sidebar combina dominio cromático y geometría. Las claves `primary-disable` y `Link` se conservan como evidencia. La sintaxis WEB incluye clases ilustrativas, además de referencias CSS. Los textos `dark:…` no contienen un mapa oscuro. [Captura Button](../figma/button-states.png) · [Auditoría de interacción](../audit/BUTTON_INTERACTION_DESIGN.md)

| Figma | Relación con el baseline y límite del mapeo |
|---|---|
| Button primary/secondary y sus foreground | Correspondencia nominal con los pares del preset. Primary/80 y la mezcla de Secondary son derivados del baseline. Figma asigna pasos propios a hover/active. Link usa `--primary` en baseline, con subrayado al hover. |
| Outline y Ghost | Baseline pinta Outline con border + input/30 y hover input/50, Ghost con muted en hover y muted/50 en oscuro. Los alias de Figma hacia Secondary y Container representan otra resolución. Las clases WEB del export difieren de las locales. |
| Destructive | Baseline usa destructive como texto y capa de fondo translúcida, además de foco/error. Figma define relleno coral y foreground específico para Button. Trasladar el coral a `--destructive` afectaría también a campos e indicadores de error. |
| Container | Background, foreground, card, popover, muted y sus pares disponibles coinciden por rol. Accent conecta con `--accent`, pero accent-active repite esa sintaxis. El export no declara accent-foreground global. |
| Límites y foco | Border y divider se anuncian como `--border` con valores distintos. Input conecta con `--input`, usado en código tanto para límites como para rellenos. Ring se anuncia como `--focus` y el preset consume `--ring`. |
| Sidebar y otros dominios | Sidebar background se anuncia como `--sidebar-background`; el baseline usa `--sidebar`. Los otros siete colores encajan por nombre. Los dos anchos no se corresponden con variables de globals.css. El export carece de chart-1…5, radio y roles propios de Checkbox, Radio Group o Switch. |

### Contraste calculado

Se resolvieron las referencias internas y se usaron los componentes sRGB exportados. Para capas transparentes se tomó `Container/background` (#FBFAF9) como fondo de referencia, aplicando alfa en sRGB antes de calcular luminancia relativa y (Lmáx + 0,05)/(Lmín + 0,05). Dos decimales para lectura. Las parejas de Button representan la asignación que sugieren los nombres y la captura. La diferencia entre Active y Hover de Outline, Secondary y Ghost en los tokens requiere verificar las capas que Figma aplica realmente. [WCAG 2.2, 1.4.3, 1.4.6 y 1.4.11](https://www.w3.org/TR/WCAG22/)

| Texto/símbolo sobre relleno | Default | Hover | Active |
|---|---:|---:|---:|
| Primary (Sea/50) | 5,73 | 7,82 | 10,83 |
| Secondary (Sand/900) | 15,35 | 11,21 | 7,96 |
| Outline (Sand/900; reposo sobre lienzo) | 18,87 | 11,21 | 7,96 |
| Ghost (Sand/900; reposo sobre lienzo) | 18,87 | 17,65 | 15,16 |
| Destructive (Terracota/900) | 9,43 | 6,03 | 3,84 |
| Link sobre lienzo | 5,74 | 7,83 | 10,84 |

| Otras parejas | Ratio y alcance |
|---|---|
| Disabled sobre lienzo, si el token se usa como tinta sin alfa adicional | Primary 5,74, Secondary y Outline 6,45, Ghost 7,19 y Destructive 5,00. Borde específico de Outline 2,37. Link Disabled carece de valor propio. Verificar los trazos y el alfa antes de atribuir estos resultados a la captura. |
| Border/Input sobre lienzo y junto a Primary Default/Hover | 3,60 / 1,59 / 2,17. Divider sobre lienzo 1,48. Su relevancia depende de si cada límite comunica información necesaria. |
| Ring sobre lienzo y junto a Primary Default/Hover | 2,38 / 2,41 / 3,28. Medición hipotética del color opaco. La captura no acredita ubicación, área ni contraste del foco renderizado. |
| Contenedores | Foreground/Background 18,96, Card 14,45, Popover 18,96, Muted 6,03. |
| Sidebar | Texto base 18,96, Primary 5,73 y Accent 17,73. Borde contra Sidebar 1,24 y ring contra Sidebar 2,38. Primary depende de la instantánea de la colección externa. |

Destructive Active queda por debajo de 4,5:1 para texto normal bajo la asignación ensayada. El ring sobre lienzo queda por debajo de 3:1. Hover y Active no tienen por defecto un umbral de 3:1 entre sí. Hay que medir la señal necesaria contra sus colores adyacentes y evaluar si se reconoce el cambio de estado. Los cálculos cubren el export claro y no incluyen sombras, antialiasing, superficies arbitrarias ni estilos del navegador. La prueba renderizada debe medir también las mezclas OKLCH y alfas del baseline sobre sus fondos efectivos. [Auditoría de accesibilidad](../audit/ACCESSIBILITY.md)

## A. Ampliar el contrato de shadcn/ui

Primitivas opcionales → roles originales y extensiones como `--primary-hover` → utilidades y estilos locales. Los roles del preset siguen siendo la autoridad. Resolver cada valor adicional por alcance de tema, con un derivado de respaldo donde resulte aceptable. Checkbox y Radio comparten la selección con Button default y Switch. Cambiar Primary sigue propagándose a los cuatro, lo que facilita un ajuste general y limita la afinación por intención. Se conserva la compatibilidad con clases y ejemplos de shadcn. El coste inicial es bajo y aumenta si se añaden sufijos a muchos roles con significados sobrecargados. Los modos pueden ajustar las extensiones sin cambiar API, pero deben revisar dependencias y reglas dark locales. AI Elements heredaría el tema estándar y necesitaría adoptar explícitamente las extensiones que le afecten.

```css
/* Roles del preset existentes en cada tema */
[data-slot="button"][data-variant="default"]:enabled:hover {
  background: var(--primary-hover, color-mix(in oklch, var(--primary) 80%, transparent));
}
:is([data-slot="checkbox"], [data-slot="radio-group-item"])[data-state="checked"] {
  background: var(--primary);
  border-color: var(--primary);
  color: var(--primary-foreground);
}
[data-slot="radio-group-indicator"] > span { background: currentColor; }
[data-slot="switch"] { background: var(--input); }
[data-slot="switch"][data-state="checked"] { background: var(--primary); }
[data-slot="switch-thumb"] { background: var(--background); }
[data-slot="switch-thumb"][data-state="checked"] { background: var(--primary-foreground); }
```

## B. Sustituir el contrato

Primitivas → roles propios por intención y propiedad → variables locales de componente cuando se necesiten. Nombres como `--action-emphasis-bg`, `--selection-mark` y `--control-border` separan decisiones que hoy convergen en Primary e Input. Cada modo resuelve el conjunto canónico y puede reutilizar primitivas sin duplicar decisiones. Se mantienen HTML/Radix y las firmas públicas si se migran las clases sin cambios de comportamiento. Los consumidores de `bg-primary` y demás roles antiguos necesitan reescritura. Coste inicial y de actualización altos, a cambio de control directo y escala semántica. AI Elements requeriría inventariar clases, copiar y migrar cada consumidor o introducir un adaptador, que acercaría esta opción a C.

```css
:root {
  --action-emphasis-bg: #164b87;
  --action-emphasis-fg: white;
  --action-emphasis-bg-hover: #123b68;
  --selection-fill: #164b87;
  --selection-mark: white;
  --control-border: #62676e;
  --switch-track-off: #62676e;
  --switch-thumb-off: white;
}
[data-slot="button"][data-variant="default"] {
  background: var(--action-emphasis-bg);
  color: var(--action-emphasis-fg);
}
[data-slot="button"][data-variant="default"]:enabled:hover {
  background: var(--action-emphasis-bg-hover);
}
:is([data-slot="checkbox"], [data-slot="radio-group-item"]) {
  border-color: var(--control-border);
}
:is([data-slot="checkbox"], [data-slot="radio-group-item"])[data-state="checked"] {
  background: var(--selection-fill);
  border-color: var(--selection-fill);
  color: var(--selection-mark);
}
[data-slot="radio-group-indicator"] > span { background: currentColor; }
[data-slot="switch"] { background: var(--switch-track-off); }
[data-slot="switch"][data-state="checked"] { background: var(--selection-fill); }
[data-slot="switch-thumb"] { background: var(--switch-thumb-off); }
[data-slot="switch-thumb"][data-state="checked"] { background: var(--selection-mark); }
```

## C. Mantener el contrato y separar roles justificados

Primitivas opcionales → roles canónicos del preset y un conjunto de roles adicionales acotados → variables de componente solo si hacen falta. Ejemplos iniciales de candidatos: `--control-border` para F02, `--focus-indicator` para F03, y fondo hover de acción cuando F04 se reproduzca. Los valores de respaldo se resuelven al consumirlos, en el alcance que pinta. Si luego se introduce un puente con alias declarados en raíz, hay que redeclararlos en cada límite temático pertinente para que no hereden valores ya computados. Una dirección por alias evita ciclos y cambios dobles. La compatibilidad es alta para consumidores existentes. Aumenta el coste de gobernar dos vocabularios si se crean equivalencias sin necesidad. Los modos pueden intervenir solo los roles que necesitan independencia. AI Elements tendría acceso al tema existente. Se podrían adaptar después las acciones del compositor, el botón de detener, los controles de fuentes y el feedback de error donde se verifique una necesidad común. [AI Elements](https://ui.shadcn.com/docs/ai-elements)

```css
[data-slot="button"][data-variant="default"] {
  background: var(--primary);
  color: var(--primary-foreground);
}
[data-slot="button"][data-variant="default"]:enabled:hover {
  background: var(--action-emphasis-bg-hover,
    color-mix(in oklch, var(--primary) 80%, transparent));
}
:is([data-slot="checkbox"], [data-slot="radio-group-item"]) {
  border-color: var(--control-border, var(--input));
}
:is([data-slot="checkbox"], [data-slot="radio-group-item"])[data-state="checked"] {
  background: var(--selection-fill, var(--primary));
  border-color: var(--selection-fill, var(--primary));
  color: var(--selection-mark, var(--primary-foreground));
}
[data-slot="radio-group-indicator"] > span { background: currentColor; }
[data-slot="switch"] { background: var(--input); }
[data-slot="switch"][data-state="checked"] { background: var(--selection-fill, var(--primary)); }
[data-slot="switch-thumb"] { background: var(--background); }
[data-slot="switch-thumb"][data-state="checked"] {
  background: var(--selection-mark, var(--primary-foreground));
}
:is([data-slot="button"], [data-slot="checkbox"],
    [data-slot="radio-group-item"], [data-slot="switch"]):focus-visible {
  outline: 2px solid var(--focus-indicator, var(--ring));
  outline-offset: 2px;
}
```

Los ejemplos muestran la sustitución de declaraciones de pintura equivalentes en un prototipo, con selectores de slot y estado ya observados. Su aplicación requiere revisar las utilidades que hoy gobiernan esas propiedades, incluidas las variantes dark y la pintura de foco agrupada. La posición del thumb, los indicadores, mezclas por variante, semántica y estados concurrentes se evalúan según el [modelo de estados](STATE_MODEL.md). Los valores de B son ilustrativos y no proceden de Figma.

C es la hipótesis inicial para el experimento por el coste de conservar consumidores y aislar F02–F04. A sería suficiente si los roles originales permiten superar la matriz de pruebas con pocas extensiones. B gana interés si se observa una necesidad repetida de controlar familias enteras independientemente y el coste de migración se justifica. La elección queda [pendiente de aprobación](OPEN_DECISIONS.md).
