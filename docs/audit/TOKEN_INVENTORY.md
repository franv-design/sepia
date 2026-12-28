# Inventario de tokens

La sección HC.2.3 recoge el inventario vigente. Las tablas iniciales conservan la referencia histórica del primer Playground.

En [globals.css](../../app/globals.css#L7-L48), `@theme inline` mapea los roles a `--color-<nombre>`. Las utilidades como `bg-primary` y `text-primary-foreground` leen así las variables semánticas. Cada tema asigna OKLCH directamente por rol, con números repetidos para roles independientes. Los pares superficie/`-foreground` expresan intención de uso. Border, input, ring y destructive son transversales. Chart y sidebar conservan roles de dominio del preset. [Theming de shadcn/ui](https://ui.shadcn.com/docs/theming) · [Tema de Tailwind](https://tailwindcss.com/docs/theme)

## Variables declaradas localmente

Las líneas corresponden a claro/oscuro en [globals.css](../../app/globals.css#L50-L117). Los consumidores indican referencias directas. Los triggers compuestos pueden reutilizar Button.

| Variable | Claro | Oscuro | Líneas | Consumidores |
|---|---|---|---|---|
| `--background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` | 51/86 | base/Switch/Tooltip |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | 52/87 | base/Button/Input/Switch/Card/Select/Dialog/Tooltip/Badge |
| `--card` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | 53/88 | Card |
| `--card-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | 54/89 | Card |
| `--popover` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | 55/90 | Select/Dialog |
| `--popover-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | 56/91 | Select/Dialog |
| `--primary` | `oklch(0.205 0 0)` | `oklch(0.922 0 0)` | 57/92 | Button/Checkbox/Radio/Switch/Badge |
| `--primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | 58/93 | Button/Checkbox/Radio/Switch/Badge |
| `--secondary` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | 59/94 | Button/Badge |
| `--secondary-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | 60/95 | Button/Badge |
| `--muted` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | 61/96 | Button/Badge |
| `--muted-foreground` | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` | 62/97 | Input/Textarea/Select/Card/Dialog/Badge/playground |
| `--accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | 63/98 | SelectItem |
| `--accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | 64/99 | SelectItem |
| `--destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | 65/100 | Button/Input/Textarea/Checkbox/Radio/Switch/Select/Badge |
| `--border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` | 66/101 | base/Button/Select/Badge/playground |
| `--input` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 15%)` | 67/102 | Button/Input/Textarea/Checkbox/Radio/Switch/Select/Badge |
| `--ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` | 68/103 | base/Button/Input/Textarea/Checkbox/Radio/Switch/Select/Badge |
| `--chart-1` | `oklch(0.87 0 0)` | `oklch(0.87 0 0)` | 69/104 | Sin consumo local |
| `--chart-2` | `oklch(0.556 0 0)` | `oklch(0.556 0 0)` | 70/105 | Sin consumo local |
| `--chart-3` | `oklch(0.439 0 0)` | `oklch(0.439 0 0)` | 71/106 | Sin consumo local |
| `--chart-4` | `oklch(0.371 0 0)` | `oklch(0.371 0 0)` | 72/107 | Sin consumo local |
| `--chart-5` | `oklch(0.269 0 0)` | `oklch(0.269 0 0)` | 73/108 | Sin consumo local |
| `--radius` | `0.625rem` | Heredado | 74 | Alias de radio |
| `--sidebar` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | 75/109 | Sin consumo local |
| `--sidebar-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | 76/110 | Sin consumo local |
| `--sidebar-primary` | `oklch(0.205 0 0)` | `oklch(0.488 0.243 264.376)` | 77/111 | Sin consumo local |
| `--sidebar-primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.985 0 0)` | 78/112 | Sin consumo local |
| `--sidebar-accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | 79/113 | Sin consumo local |
| `--sidebar-accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | 80/114 | Sin consumo local |
| `--sidebar-border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` | 81/115 | Sin consumo local |
| `--sidebar-ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` | 82/116 | Sin consumo local |

## Alias y dependencias

| Familia | Definición y consumidores |
|---|---|
| Radios | `--radius-sm/md/lg/xl/2xl/3xl/4xl` resultan de multiplicar `--radius` por 0.6/0.8/1/1.4/1.8/2.2/2.6 (líneas 41–47). Con 16 px/rem resultan 6/8/10/14/18/22/26 px. 4xl en Button, Input, Select trigger, Dialog, Badge y descendiente kbd de Tooltip. 2xl en Card, Select Content y Tooltip. xl en Textarea, SelectItem y subpartes de Card. md en recintos de ejemplos. Sin consumo directo local de sm/lg/3xl. Checkbox fija 6 px, Radio y Switch usan rounded-full, Tooltip Arrow fija 2 px. |
| Tipografía | next/font genera `--font-sans` (Inter) y `--font-mono` (Geist Mono), ambas 100–900 y montadas en html. `--font-heading` enlaza a sans y se usa en CardTitle y DialogTitle. La base aplica font-sans y mono queda disponible. [Layout](../../app/layout.tsx#L8-L42) |
| Espaciado de Card | `--card-spacing` local e heredable, `--spacing(6)` o `--spacing(4)` con data-size=sm. Modula gap y padding de Root, Header, Content y Footer. [Card](../../components/ui/card.tsx#L14) |
| Geometría Radix | Select Content lee `--radix-select-content-available-height` y `--radix-select-content-transform-origin`. Viewport referencia `--radix-select-trigger-height/width` bajo data-position=popper. Tooltip lee `--radix-tooltip-content-transform-origin`. Son datos de posicionamiento de las primitivas, sujetos al modo y nodo. [Select](../../components/ui/select.tsx#L59-L85) · [Tooltip](../../components/ui/tooltip.tsx#L41-L50) |

## Foundations importadas y decisiones locales

| Dimensión | Dependencias y valores observados |
|---|---|
| Color y opacidad | El overlay usa black/80 de Tailwind. Button usa primary/80, input/30 y /50, muted/50 oscuro, destructive/10–30 y mezcla secondary con foreground al 5%. Badge usa primary/80, secondary/80, input/30, destructive/10–20 y muted/50 oscuro. Input, Textarea y Select usan input/30, Select añade hover oscuro /50 y separador border/50. Checkbox y Radio usan input/30 oscuro; Switch usa input/80 oscuro sin marcar. Card usa foreground/10, Select y Dialog foreground/5. El alfa del token oscuro se compone con los modificadores. Disabled opacity-50 atenúa el elemento y su contenido. |
| Tipografía | Tailwind aporta text-xs/sm/base, pesos, interlineado y breakpoints. Input/Textarea pasan de base a sm en md, Label y DialogTitle usan leading-none. |
| Espaciado y tamaño | Tailwind aporta spacing (0.25 rem) a h, size, px, py y gap. Input h-9, Textarea min-h-16, Checkbox/Radio size-4, Badge h-5. Switch fija 32 × 18.4 y 24 × 14 px y desplaza el thumb con calc(100%-2px). Checkbox, Radio y Switch amplían el área con pseudo-elementos. Dialog limita el ancho con calc(100%-2rem) y sm:max-w-md. |
| Borde y foco | border aporta grosor por defecto; border-input, border-border y border-ring aportan color. El foco usa ring de 3 px y ring/50. Invalid suele usar destructive/20 en claro y /40 en oscuro y borde destructive o /50 oscuro. Badge cambia color invalid sin fijar ahí el ancho del anillo. La base aplica color de outline a todos los elementos. |
| Elevación | Tailwind aporta shadow-2xl en Select y backdrop-blur-xs condicionado por soporte en Dialog. Card, Select y Dialog usan ring de 1 px para el contorno. Overlay, Dialog, Select y Tooltip usan z-50. |
| Movimiento | Tailwind aporta defaults a transition-all/colors/shadow/transform. tw-animate-css aporta fade, zoom 95 y desplazamientos según lado. Select y Dialog fijan duration-100, Tooltip usa la duración del generador. Select item-aligned solicita animate-none. Button desplaza 1 px al activar y Switch transiciona el thumb. Los imports de shadcn añaden utilidades y variantes de estado del preset. |

next-themes aplica la clase al documento, empieza con la preferencia del sistema y suprime transiciones durante el cambio. Los portales bajo body heredan las variables del documento. Las variantes dark añaden reglas locales además del intercambio de valores. Las escalas de tipografía, espaciado, tamaño, elevación y movimiento proceden de las dependencias y de decisiones inscritas en clases, con el espaciado de Card como excepción local. [Proveedor](../../components/theme-provider.tsx#L6-L20) · [Base](../../app/globals.css#L119-L129)

## Roles de interacción de Button en Standard Light

| Rol | Primitivo | Consumidor |
|---|---|---|
| `destructive-surface` | Terracota/100 | Button Destructive Default |
| `destructive-foreground` | Terracota/600 | Button Destructive Default |
| `destructive-interaction` | Terracota/400 | Button Destructive Hover y Active |
| `ghost-interaction` | Neutral/200 | Button Ghost Hover, Active y Expanded |

Button Destructive usa Terracota/50 durante Hover y Active mediante una propiedad privada. Los medidores de los laboratorios leen los roles aplicados.

HC-B mapea estos roles en el ámbito experimental y resuelve las parejas Active en su CSS local. El informe de HC.1 registra la verificación de Standard Light y el alcance de HC-B. [Código y verificación](../research/HIGH_CONTRAST_RESEARCH_REPORT.md#exploración-en-código)


## HC.2.3 · Inventario vigente

50 primitivos cromáticos en primitives.css. Los 58 roles públicos de color se declaran en semantic.css y globals.css, que conserva los enlaces de Tailwind. Los tres tokens geométricos son focus-width (2 px), focus-offset (2 px) y selection-layer-extent (4 px). Balanced usa dimensiones de las cajas compartidas. [Mapa de los 17 roles adaptados](../research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md#mapping-efectivo)

| Propiedad privada | Responsabilidad |
| --- | --- |
| --_button-destructive-interaction-ink | Tinta de interacción compartida. Terracota/50 en Light, tinta Destructive local en Dark. |
| --_button-interaction, --_button-inset | Relleno de interacción y sombra interior Standard por variante. |
| --_button-active-fill, --_button-active-ink | Parejas atómicas HC Light por variante. |
| --_button-active-background, --_button-active-border, --_button-face-content | Pintura y presencia de la cara escalable en función de Motion. |
| --_button-press-shift, --_button-shift | Distancia permitida y desplazamiento aplicado. |
| --_button-edge, --_button-padding, --_button-height, --_button-line-height, --_button-inline-padding, --_button-inline-icon-padding | Compensación de borde y dimensiones de Button. |
| --_control-border-reinforcement, --_control-padding-block | Píxel adicional selectivo y padding de referencia para conservar la caja. |

Los identificadores de los ámbitos y las propiedades de posicionamiento de Radix pertenecen a la composición y a las primitivas respectivamente. [CSS de estados](../../app/tokens/component-states.css) · [CSS adaptativa](../../app/tokens/adaptive-states.css)


### HC.2.5 · Propiedades privadas de Button

--_button-active-scale permite la comparación en el laboratorio. --_button-press-scale aplica el valor de referencia para calcular la compensación del plano de pintura. --_button-face-edge parte de la geometría del perímetro y permite conservar la reserva de Outline. Los roles semánticos públicos siguen siendo 58.
