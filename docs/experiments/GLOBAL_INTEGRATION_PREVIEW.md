# Global Integration Preview · 006A.X

Este informe conserva la referencia histórica de la preview. El contrato activo a partir de 006A.3.7 se documenta en [Semantic Role Architecture](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md).

## Alcance

La aplicación activa usa Adaptive Candidate y el laboratorio /lab/integration consume directamente los componentes compartidos. Standard Light es la referencia de diseño. Se conserva ThemeProvider con la preferencia del sistema y su alternancia con D. Dark conserva superficies y texto de Maia y añade los valores de compatibilidad que requieren los componentes integrados. La aprobación disponible cubre el modelo de trabajo y las decisiones de Component Research citadas. Naming & Aliasing, Architecture Consolidation y el acta original de las 17 decisiones de 006A.3.1 y 006A.3.2 quedan pendientes de contraste humano. [Decisiones](../DECISIONS.md)

## Foundations y arquitectura aplicada

- El punto de entrada importa los 50 primitivos HEX sRGB, con diez niveles por familia. Frente a la exportación histórica, solo difieren las dos correcciones canónicas aprobadas: Neutral/800 #372E25 y Sea/900 #001424. Las utilidades de Tailwind conservan el puente semántico shadcn mediante @theme inline. [Primitivos](../../app/tokens/primitives.css) · [Entrada global](../../app/globals.css)
- Atkinson Hyperlegible Next y Mono se sirven localmente. La inspección de la tabla fvar en los dos TTF encontró un único eje wght de 200–800, con valores predeterminados del archivo de 400 y 200, respectivamente. CSS solicita los pesos que ya usa el proyecto. Las cadenas de respaldo incluyen fuentes del sistema para las dos familias y una familia genérica del tipo correspondiente. Inter y Geist Mono se conservan para las comparaciones. [Configuración tipográfica](../../app/layout.tsx) · [Fuente oficial Mono](https://github.com/google/fonts/tree/main/ofl/atkinsonhyperlegiblemono) · [Licencia OFL 1.1](../../app/fonts/OFL-AtkinsonHyperlegibleMono.txt)
- Spacing, tamaños nominales, escalas tipográficas, breakpoints, radio base de 0,625 rem y multiplicadores conservan sus referencias. Checkbox mantiene 6 px, Radio su forma circular y Switch las dimensiones Maia del track. El diámetro del thumb deja visible el perímetro del track en ambos tamaños.
- Los componentes aplican Constrained Hybrid Role-based Architecture con roles semánticos directos. El CSS de Button usa variables privadas para pintura y padding de pulsación. El inset oscuro semitransparente se conserva en Secondary, Destructive y Ghost por la finalidad de profundidad, y el de Primary y Outline se resuelve con color opaco. La elevación de Select sigue en la sombra estructural Maia. El movimiento se reduce localmente en Button, Switch y Select.

## Contrato semántico experimental

La tabla agrupa los nombres por responsabilidad. Los nombres adicionales son provisionales. Varias responsabilidades coinciden en valor inicial y resuelven desde su fuente de color. [Mappings efectivos Light y Dark](../../app/tokens/semantic.css)

| Roles CSS | Standard Light | Consumidores y criterio |
| --- | --- | --- |
| background, foreground | Neutral/50, Neutral/900 | Anfitrión, copy y superficie de control, según el candidato de Form Controls |
| card, card-foreground | Blanco Maia, Neutral/900 | Card y selección desmarcada. Se conserva el blanco de Maia |
| popover, popover-foreground | Neutral/50, Neutral/900 | Select y Dialog. Referencia del menú candidato |
| muted, muted-foreground | Neutral/100, Neutral/700 | Solo lectura, placeholder, descripción y contenido auxiliar |
| accent, accent-foreground | Sea/100, Neutral/900 | Roles shadcn de acento según el ámbito Form Controls. SelectItem usa feedback propio |
| border, input, ring | Maia OKLCH 0.922, Sand/500, Sea/500 | Límite estructural, límite operativo y foco independientes |
| destructive | Maia OKLCH 0.577 0.245 27.325 | Conserva la tinta de los consumidores existentes como Badge |
| primary, primary-foreground | Sea/600, Sea/50 | Button Primary y consumidores existentes de shadcn |
| primary-hover, primary-active-inset | Sea/500, Sea/700 | Fondo común en Hover y Active e inset de Active |
| secondary, secondary-foreground, secondary-hover | Sand/100, Sand/900, Sand/200 | Button Secondary. Hover y Active comparten fondo |
| destructive-surface, destructive-foreground, destructive-hover | Terracota/200, Terracota/900, Terracota/300 | Acción destructiva rellena. Hover y Active comparten fondo |
| outline-action-foreground, outline-action-border, outline-action-hover | Sand/900, Sand/400, Sand/100 | Outline comparte borde e inset aprobado de Active. Ghost comparte el texto de acción neutra |
| ghost-hover | Neutral/100 | Fondo de Ghost en Hover y Active, como en la configuración activa del laboratorio |
| link-foreground, link-interaction | Sea/600, Sea/500 | Link en reposo y durante Hover y Active |
| selection, selection-foreground | Sea/500, blanco | Checkbox y Radio marcados, Switch activado, marca de SelectItem y contraste del indicador sobre relleno |
| switch-track-off, switch-thumb | Sand/500, blanco | Track apagado y contraste de su thumb. El thumb activado consume selection-foreground |
| selection-hover, selection-active | Sand/100, Sand/200 | Capa exterior de Checkbox, Radio y Switch |
| list-highlighted, list-active | Neutral/100, Neutral/200 | Relleno transitorio de SelectItem |
| control-hover-border | Sea/500 | Borde Hover de Input, Textarea y SelectTrigger, independiente de ring |
| validation-border, validation-message | Terracota/400, Terracota/400 | Perímetro y mensaje con asignaciones contextuales distintas |
| disabled-foreground, disabled-border | Neutral/700, Neutral/700 | Tinta de contenido o marcas y trazo discontinuo |

Chart y Sidebar mantienen sus declaraciones originales. Se usan fallbacks Dark de contraste funcional para límite de control, foco, selección, thumb, Disabled y validación. La matriz del laboratorio puede mostrar superficies claras auxiliares en una aplicación Dark. Estas superficies reutilizan los valores de Standard Light en la composición en línea. El menú portado sigue el tema global activo.

### Contextos de validación

El fixture Sand/100 cambia el mensaje a Terracota/600. Sand/200 aplica además Terracota/500 al perímetro. Terracota/400 ofrece aproximadamente 4,99:1 para texto en Neutral/50, 4,06:1 en Sand/100 y 2,97:1 en Sand/200. El rol del perímetro y el de mensaje son configurables por composición. Neutral/700 sobre Sand/200 conserva 4,27:1, por debajo del objetivo voluntario de 4,5:1 para texto Disabled. El laboratorio muestra ratios nominales desde los colores CSS efectivos. [Evidencia previa por superficie](FORM_CONTROLS_LAB.md#contraste-por-superficie)

## Componentes y diferencias respecto a Maia

| Área | Integración activa |
| --- | --- |
| Button | Seis variantes y ocho tamaños. Mínimo vertical adaptable y etiquetas multilínea. Active mantiene la caja, reserva 1 px de desplazamiento interno y aplica 2 px de inset donde corresponde. Link con texto cambia grosor de subrayado. Link icon-only conserva desplazamiento sujeto a preferencias. El grupo de tamaños pequeños amplía el target en un contexto con separación reservada. |
| Checkbox, Radio Group, Switch | Capa exterior opaca de 4 px con la forma de cada control. Marca, guion, punto y posición del thumb conservan el valor. Switch conserva el tamaño exterior Maia y centra el círculo con 2 px de separación en cada extremo de su recorrido. Disabled usa trazo discontinuo y contenido legible. Field vincula etiquetas y reserva espacio para operación y foco. |
| Input, Textarea, Field | Límites explícitos, crecimiento de Textarea, Min-height de Input, Read-only sobre Muted, Disabled con valor preservado, validación vinculada mediante aria-describedby. El formato de doble contorno sigue el candidato. |
| Select | Trigger adaptable con espacio para el chevrón. El menú porta los roles globales y el ítem pinta Highlighted, foco interior y check persistente de forma independiente. La integración es experimental y conserva Radix y sus mecanismos de teclado, foco, posicionamiento y portales. |
| Card, Badge, Label, Dialog, Tooltip | Disponibles como muestras Maia en el catálogo, con el tema que reciben de la raíz. El diálogo alberga Form Controls y Select para revisar portales anidados. |

Los wrappers de los tres laboratorios históricos importan sus snapshots de Maia bajo app/lab/historical. Su entorno mantiene Inter, Geist Mono y los mappings originales, incluido el Select portado de referencia. Los candidatos históricos siguen usando sus módulos, controles y valores locales. La aplicación y la nueva ruta usan la biblioteca compartida. Los informes, archivos de evidencia previa y expectativas históricas permanecen en sus rutas.

## Revisión y reproducción

Desde la raíz del proyecto, ejecutar pnpm dev y abrir http://localhost:3000/lab/integration. La portada incluye un enlace a la misma ruta. En un checkout sin dependencias, usar el lockfile con pnpm install --frozen-lockfile.

En la composición de datos personales, mover el foco con Tab, enviar un correo vacío para mostrar la validación y corregirlo. El formulario es un fixture local. En el Select, abrir con Espacio, mover el resaltado con flechas, confirmar con Enter y cerrar con Escape. El diálogo permite repetir el flujo sobre un segundo portal. Los controles de revisión permiten ajustar el ancho, superficie, disponibilidad, longitud, Read-only, error, tamaño y espaciado de texto, movimiento simulado y medición del campo. Usar las preferencias reales del navegador para probar también el contenido portado.

Para repetir la suite usar pnpm exec playwright test, o establecer BUTTON_BASE_URL con la URL de un servidor existente. En Windows, BUTTON_BROWSER_CHANNEL=msedge permite utilizar Edge instalado. El proyecto también expone pnpm lint, pnpm typecheck y pnpm build.

## Límites abiertos

- **F005B5-02** sigue bloqueando la adopción de Select. El valor y el check visual persisten y la selección expuesta por Radix puede depender del foco durante la exploración. Sigue pendiente verificar los anuncios con tecnología de asistencia real.
- **F005B5-05** sigue bloqueando la adopción del contrato de tema en ámbitos anidados. La configuración global alcanza los portales. Las preferencias de una composición local requieren investigación adicional.
- Siguen abiertos la persistencia y percepción del doble contorno, la combinación Invalid y Focus-visible, la pintura Expanded y la detección perceptiva de las capas en superficies que coinciden con su relleno.
- Las pruebas de emulación y los ratios de contraste cubren condiciones concretas. Quedan pendientes resize real al 200 %, preferencias reales de Windows, Safari y Firefox, tacto físico, lectura por tecnología de asistencia y evaluación perceptiva con personas. Las composiciones ajenas al laboratorio requieren comprobar el espacio de pintura en sus propios ancestros con recorte.

## Resultados de validación

| Comprobación | Resultado |
| --- | --- |
| ESLint, TypeScript y build de producción | Correctos. Next generó la portada y los cuatro laboratorios. |
| Playwright y axe-core en Microsoft Edge | 45 pruebas correctas en el recorrido completo, 40 históricas y 5 nuevas. El análisis axe de la configuración inicial del laboratorio no registró infracciones. |
| Alcance global | Edge resolvió los 50 primitivos en /lab/integration y pintó el fondo Neutral/50 en la portada. Se resolvieron 93 variables de primitivos y roles por tema sin dependencias cíclicas. Las declaraciones de Chart, Sidebar y radio base, y los siete wrappers históricos, coinciden con la revisión de partida. |
| Fuentes y fallback | El navegador usó los archivos locales de Atkinson Next y Mono. DevTools Protocol observó Microsoft YaHei para ideogramas, Times New Roman para la muestra árabe y Cambria Math para el carácter matemático suplementario en el equipo de prueba. |
| Contraste nominal Standard Light | Texto/Background 18,96:1, texto/Card 19,76:1, texto/Popover 18,96:1, texto auxiliar/Muted 6,72:1, Primary 7,82:1, Primary Hover 5,73:1, Secondary 15,35:1, Destructive Hover 6,03:1, borde/Background 6,45:1, marca/Selection 5,98:1 y foco/Sand 200 3,41:1. El Canvas de diagnóstico convierte a sRGB y redondea a dos decimales. |
| Interacción y geometría | Se comprobó el foco exterior 2 + 2, el foco interior de SelectItem, un target extendido de Checkbox, el desplazamiento interior de Button con caja estable y la conservación del thumb con movimiento reducido y colores forzados. El límite discontinuo, el valor de correo y el check persistente se comprobaron en estados reales. |
| Composición y portales | Reflow de 320 CSS px con texto al 200 % y espaciado simulados. Select dentro de Dialog confirmó valor, reapertura, resaltado por teclado y restauración de foco con Escape. El fixture claro sobre anfitrión Dark recibe sus roles en línea y el menú portado recibe el tema global Dark. |

Las regresiones detectadas durante la integración fueron un borde Disabled anulado por las utilidades de borde y una tinta Destructive insuficiente para consumidores Maia si el rol original se reutilizaba como relleno claro. Los bordes de los controles integrados se resuelven desde su CSS de estados y la acción rellena consume destructive-surface. Las comprobaciones históricas pasaron con los wrappers de referencia separados.

Capturas de Edge. [Vista completa](../validation/evidence/006AX/integration-desktop.png) · [Formulario estrecho con validación](../validation/evidence/006AX/integration-narrow-form.png) · [Select dentro de Dialog](../validation/evidence/006AX/integration-select-dialog.png)

## Revisión del diff

- Foundations y contrato en app/globals.css, app/layout.tsx, app/fonts y app/tokens.
- Wrappers estudiados y Field en components/ui. La portada usa Field y enlaza al laboratorio.
- Nuevo catálogo, composiciones y controles de revisión en app/lab/integration. Fixtures de referencia en app/lab/historical y redirección de imports en los tres laboratorios existentes.
- Suite en tests/validation/integration.spec.mjs, capturas nuevas en docs/validation/evidence/006AX y registro en DECISIONS, FINDINGS y AI_LOG. La paleta canónica y los cambios de documentación presentes al inicio se conservaron.

## Corrección geométrica de Active en Button

**Causa.** Button Lab 004D.1 pintaba el relleno y el inset en el mismo `::before` sin borde visible. La integración trasladó el relleno al botón y dejó el inset en un pseudo-elemento con `inset: -1px`. En Chrome con zoom CSS de 125 %, el borde nominal de 1 CSS px computó como 0,8 CSS px y el pseudo-elemento se extendió 0,2 CSS px más allá de la caja del fondo por lado. Esto desalineó los contornos antialias de las esquinas. Las dos capas compartían el radio nominal, pero lo aplicaban a rectángulos distintos. El fondo usaba el recorte de borde por defecto y el pseudo-elemento no tenía recorte adicional. Active desplaza el contenido con padding vertical compensado y carece de transform. Las mediciones aislaron el defecto en la pintura.

**Corrección.** [component-states.css](../../app/tokens/component-states.css) pinta fondo e inset de 2 CSS px en el botón. En colores normales, Primary, Secondary, Destructive y Ghost habilitados y sin borde de validación reservan el borde transparente de 1 CSS px con padding. [button.tsx](../../components/ui/button.tsx) aplica la misma compensación al padding horizontal de cada tamaño. El radio exterior se aplica a una única caja. Outline ya pintaba la sombra en el botón y conserva su borde Sand/400 y su inset del mismo color. También se conserva el borde visible de validación, el borde discontinuo de Disabled y los bordes de sistema en forced colors. El foco usa su contorno exterior independiente. Primary conserva Sea/500 para el relleno Active y Sea/700 para el inset. Secondary, Destructive y Ghost conservan la sombra negra al 28 %.

| Comprobación | Cobertura |
| --- | --- |
| Tamaños y escalas | Los ocho tamaños de Primary, con texto e icon-only, a 100 %, 125 % y 200 % mediante zoom CSS en Chrome. Caja y radio estables durante la pulsación y desplazamiento interno de 1 CSS px. |
| Composición | Botón de formulario con texto e icono. Grupo real del catálogo con sus ocho muestras configuradas como Primary para la prueba. Activación por puntero en la extensión exterior de icon-xs. |
| Variantes y foco | Primary, Secondary, Destructive, Ghost y Outline durante Espacio con Focus-visible. Profundidad, color de inset, grosor del borde y contorno de foco de 2 CSS px con separación de 2 CSS px. |
| Preferencias | Primary con movimiento reducido y con movimiento reducido más colores forzados. La caja y el contenido quedan fijos. El inset persiste en colores normales y el navegador lo suprime en colores forzados, donde se mantienen el borde de sistema y el foco. |

Chrome completó 19 pruebas de integración, Button Lab y resiliencia. TypeScript y ESLint también pasaron. El zoom se aplicó vía CSS y las preferencias mediante emulación del navegador. La revisión de colores forzados del sistema operativo y la comprobación en Firefox y Safari quedan pendientes. [Pruebas de integración](../../tests/validation/integration.spec.mjs)

| Escala | Antes | Después |
| --- | --- | --- |
| 100 %, botón y esquinas 8× | [Botón](../validation/evidence/006AX/button-active/before.png) · [Esquinas](../validation/evidence/006AX/button-active/before-corners-8x.png) | [Botón](../validation/evidence/006AX/button-active/after.png) · [Esquinas](../validation/evidence/006AX/button-active/after-corners-8x.png) |
| 125 %, botón y esquinas 8× | [Botón](../validation/evidence/006AX/button-active/before-125.png) · [Esquinas](../validation/evidence/006AX/button-active/before-125-corners-8x.png) | [Botón](../validation/evidence/006AX/button-active/after-125.png) · [Esquinas](../validation/evidence/006AX/button-active/after-125-corners-8x.png) |

Capturas con el puntero presionado sobre Primary en el catálogo, en Chrome. Las tomas al 100 % son idénticas. La discrepancia aparece al 125 %, donde se restauraron temporalmente las declaraciones originales de pintura y borde para la toma anterior. Las ampliaciones de las dos esquinas superiores conservan los píxeles de la captura sin interpolación.

## Validación de la consolidación 006A.4–006A.7

En Edge sobre Windows pasaron las 64 pruebas de la ronda consolidada, incluidas las comprobaciones axe-core y las pruebas históricas de Button, Selection y Form Controls. Se repitieron con éxito dos pruebas de integración tras ajustar la comprobación de Invalid con Focus-visible y dar precedencia al foco del Button Link icon-only en Forced Colors. También pasaron ESLint, TypeScript y el build de producción.

El laboratorio añade tres medidas semánticas y permite variar una a la vez. CSS calculado confirma que las medidas predeterminadas reproducen la geometría de referencia. Los overrides quedan en el fixture y su menú portado. Las pruebas verifican cajas, hit targets, contención del foco interior en la composición ensayada, valores persistentes, teclado, contraste de adyacencias concretas y el comportamiento provisional de Dark. El contraste histórico de Sand se conserva en sus fixtures.

Forced Colors, Reduced Motion, tacto y algunos ajustes tipográficos se emulan. Las comprobaciones geométricas cubren las composiciones, tamaños y puntos ensayados. Quedan pendientes paletas reales del sistema, otros motores, tecnologías de asistencia y evaluación perceptiva con personas. El resultado de axe-core se limita a las reglas y vistas ensayadas. [Auditoría y contrato](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md#supported-surface-contexts--006a4) · [Pruebas](../../tests/validation/integration.spec.mjs)
