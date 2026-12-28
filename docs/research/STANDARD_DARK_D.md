# BR.2B · Standard Dark D

Exploración de D · Alternative (archivo de diseño, nodo 33:2) en /lab/dark. Sin cambios en la preferencia global. El mapping compartido de app/tokens/semantic.css se aplica a .dark y a los ámbitos data-adaptive-scheme="dark". data-dark-d solo identifica las muestras del laboratorio. Se conservan el contrato de roles y los componentes existentes.

- Primary Sea/300, Secondary Sand/700, Destructive Terracota/500 y Link Sea/200.
- Outline usa Sand/400 (5,26∶1 sobre Neutral/900). Se conserva Sand/500 (2,94∶1) como muestra comparativa. Los ratios son cálculos sRGB de pares sólidos.
- Card #1e1a17 y Popover #302a25 ensayan la elevación de Layered. Son valores de laboratorio pendientes de decisión.
- Active conserva la sombra interior superior y el desplazamiento del sistema. Se retiran el contorno experimental y las excepciones de Disabled. Link conserva el subrayado compartido. Revisar la diferencia entre Hover y Active con teclado, ratón y tacto.

## Revisión

Ejecutar pnpm dev y abrir /lab/dark. Recorrer la primera columna con Tab y mantener Espacio para contrastar la pulsación con las muestras fijas. Probar envío vacío, recuperación del error, borrador con Low Cognitive Load, Escape y confirmación del modelo. Repetir con zoom, Forced Colors y lector de pantalla. El formulario simula el envío localmente.

Pruebas dirigidas en tests/validation/dark-d.spec.mjs. Pendientes de ejecución en el proyecto junto con lint, typecheck, build y regresión Light. Las vistas fijas no acreditan el comportamiento real ni la conformidad. La propuesta generada con asistencia de IA requiere revisión humana antes de publicar.

## Refinamiento de la escala

Se invierte el salto ordinal del estado de interacción respecto a Standard Light a partir de las bases de D. La escala no es perceptivamente uniforme. Se mantienen los selectores y la geometría existentes.

| Rol | Light | Dark |
| --- | --- | --- |
| Primary | Sea 600 → 500 | Sea 300 → 400 |
| Secondary | Sand 100 → 200 | Sand 700 → 600 |
| Destructive | Terracota 100 → 400 | Terracota 500 → 200 |
| Link | Sea 600 → 500 | Sea 200 → 300 |
| Selection Hover → Active | Sand 100 → 200 | Sand 800 → 700 |
| List Highlighted → Active | Neutral 100 → 200 | Neutral 800 → 700 |

Ghost usa Neutral/700 y Outline usa Sand/800 al interactuar. Parten de transparencia. La referencia de inversión es el fondo y no existe un salto fijo sobre todas las superficies.

- Link en Sea/400 daría 3,96∶1 sobre Popover. Se desplaza el par un paso para conservar el salto.
- Destructive cambia la tinta a Terracota/900 en interacción. Mantener Terracota/50 daría 1,86∶1. La nueva combinación da 9,43∶1.
- El trazo interior de Primary se aclara a Sea/50 para alcanzar 3,43∶1 sobre Sea/400. La marca de selección pasa a Sea/200 para conservar margen sobre Neutral/700.
- Ejecutar `node tests/validation/dark-color-pairs.mjs` desde la raíz. En esta revisión pasaron 42 pares de texto y 46 de señales con umbrales de 4,5 y 3. El control de Disabled es voluntario. Las cifras se refieren a los pares enumerados, no al contraste entre estados ni a toda la pintura final. Los bordes decorativos, sombras, capas de selección y superficies experimentales requieren revisión en contexto.

## Refinamiento para revisión visual · 17 de diciembre de 2026

Candidata para revisión en `/lab/dark`, no ratificación final ni publicación:

| Rol Dark | Anterior | Candidata |
| --- | --- | --- |
| background | Neutral/900 | Neutral/800 (#372E25) |
| secondary | Sand/700 | Sand/500 (#7C5327) |
| secondary-interaction | Sand/600 | Sand/400 (#B27738) |
| Tinta de interacción Secondary | Neutral/50 | Sand/900 (#100A05) |
| validation-border | Terracota/200 | Terracota/300 (#D6705C) |

Terracota/500 y /400 se descartaron para el perímetro porque alcanzan 1,54:1 y 2,55:1 frente a Background; /300 alcanza 4,01:1 y 4,27:1 frente a Popover. Se conserva validation-message en Terracota/100. Secondary mantiene la pintura común Hover/Active e invierte la tinta en el mismo cambio de estilo: 6,45:1 en Default y 5,23:1 en interacción. La tinta privada es Sand/900 también en Light, sin cambio visual. No se altera la geometría, los gestos ni High Contrast Light.

La prueba de pares sólidos, ampliada para incluir nueve adyacencias de controles y State Layers, pasa 42 pares de texto (mínimo 5,23:1) y 55 de señales (mínimo 3,43:1) en Node. Las pruebas Playwright reflejan el nuevo Background y verifican relleno y tinta Secondary en Hover y Active; pendientes de ejecución. Card, Popover, Muted y State Layers conservan sus valores: la jerarquía tonal y la coincidencia perceptiva de Selection Active con Background siguen abiertas. La prueba de color no equivale a conformidad WCAG ni a una prueba de pintura.

### Inset de Active · revisión visual

Por indicación del diseñador, Primary usa Sea/600 (#00518F), Secondary Sand/800 (#2B1C0D) y Ghost Neutral/900 (#0C0A08) en el inset superior de Active de Standard Dark. Se mantienen los rellenos, las tintas, el desplazamiento y la geometría. Secondary y Ghost disponen ahora de roles de inset independientes; Standard Light conserva la sombra negra al 28 % y Destructive no cambia.

Contraste sólido inset/relleno de Active: Primary 2,28:1, Secondary 4,38:1, Ghost 2,64:1. Primary y Ghost quedan por debajo de la meta de 3:1 de la matriz anterior. Se registran como excepciones explícitas de la candidata, no como aprobación de accesibilidad: el inset aporta feedback de profundidad complementario, cuya identificación efectiva junto con el desplazamiento y el resto de señales exige revisión de pintura y percepción, también con movimiento reducido. El script informa 97 de 99 pares dentro del objetivo y comprueba que las únicas excepciones son las dos previstas. Playwright añade comprobaciones de box-shadow real y muestra fija; pendiente de ejecución.

#### Ajuste de Secondary inset

Por indicación del diseñador se sustituye Sand/800 por Sand/600 (#61411F) en el inset Active de Secondary Dark, sin cambiar el relleno Sand/400. El contraste inset/relleno pasa de 4,38:1 a 2,45:1. La candidata conserva los tres objetivos de 3:1 como excepciones explícitas pendientes de revisión perceptiva. Node: 96 de 99 pares alcanzan su objetivo; las únicas excepciones son los inset de Primary, Secondary y Ghost. Playwright actualizado, pendiente de ejecutar. Light permanece intacto.
