# Decisiones técnicas

## Decisiones vigentes

Esta síntesis remite a los acuerdos originales por ID o fecha. Los resultados de ensayo y las recomendaciones provisionales conservan su propio estado.

| Ámbito | Acuerdo y alcance |
| --- | --- |
| Arquitectura | 006A.9 fija criterios y ratificación condicional. HC.2 ratifica la base compartida y la independencia de contraste, esquema, legibilidad y movimiento. La [adopción de portales](architecture/ARCHITECTURE_READINESS_REPORT.md#hc24--adopción-acotada) se limita a Select, Dialog y Tooltip. |
| Preferencias | LCL.1 y LCL.3 adoptan Structured Clarity como preset único. BR.4 incorpora Claro y Oscuro y sustituye los aplazamientos de PC.1 y PC.3.2b. La preferencia de movimiento reducido del sistema tiene prioridad. |
| Identidad y navegación | PC.3.2b aprueba Sepia. El acuerdo del 20 de diciembre separa Sistema e Investigación y sustituye la página única de PC.3.6. Las entradas del día 21 recogen las direcciones editoriales de Home y Research. |
| Publicación | HC.3.4 y PC.1 mantienen la revisión de barreras esenciales y la autorización humana. LCL.4B conserva una recomendación provisional sobre Select. |

## Cronología de decisiones y experimentos

Cada entrada describe su etapa. Para reconstruir una decisión, seguir también las revisiones posteriores del mismo tema.

## Task 001 · Referencia de shadcn/ui

- Usar una aplicación Next.js con App Router, React, TypeScript y Tailwind CSS. La raíz contiene una sola aplicación. El archivo `pnpm-workspace.yaml` de la plantilla declara cero paquetes y conserva los permisos de compilación de dependencias.
- Usar el preset `bbVJxYW` con Radix UI. La CLI lo identifica como Maia, con base, tema y gráficos Neutral, Inter como fuente, encabezados con fuente heredada, radio predeterminado, Lucide y menú con acento sutil y color por defecto.
- Mantener `components/ui/` y `app/globals.css` tal como los generó la CLI. El playground utiliza sus API públicas, los tokens existentes y controles HTML nativos para los formularios.
- Conservar Inter y Geist Mono y cargar los archivos variables con `next/font/local`. El entorno bloqueó la consulta a Google Fonts durante el diagnóstico previo a la compilación. Los binarios y licencias OFL provienen de la revisión `a3ce071dcb9e6fee84b92523b8064a9eee8742ad` del repositorio de Google Fonts. Se mantienen las variables `--font-sans` y `--font-mono`. [Google Fonts](https://github.com/google/fonts/tree/a3ce071dcb9e6fee84b92523b8064a9eee8742ad/ofl)

### Instalación de la referencia

Se ejecutó el comando del configurador oficial en un directorio temporal con `--name adaptive-design-system --yes`. El proxy del entorno devolvió HTTP 403 para `ui.shadcn.com`. Para completar la instalación se obtuvo la etiqueta oficial `shadcn@4.23.1` (commit `d24297f0208925d2a5efafbb29c3f293a9eb368f`), se generó `radix-maia` con el script oficial `build-registry.mts --registry radix-maia` y se sirvió el catálogo temporalmente en loopback. La respuesta de inicialización usó las funciones oficiales `parseDesignSystemConfig` y `buildRegistryBase`. La CLI se ejecutó con `REGISTRY_URL` y `SHADCN_TEMPLATE_DIR` apuntando a ese registro y plantilla. Estas variables solo fueron necesarias para generar los archivos, y la aplicación usa el lockfile para su instalación habitual. [Código fuente de shadcn/ui](https://github.com/shadcn-ui/ui/tree/d24297f0208925d2a5efafbb29c3f293a9eb368f)

```sh
pnpm dlx shadcn@latest init --preset bbVJxYW --base radix --template next --name adaptive-design-system --yes
pnpm dlx shadcn@latest add button input textarea label checkbox radio-group switch select dialog tooltip card badge --yes
```

### Versiones instaladas

| Herramienta o dependencia | Versión |
| --- | --- |
| Node.js | 24.22.3 |
| pnpm | 11.25.0 |
| Next.js y eslint-config-next | 16.4.6 |
| React y React DOM | 19.3.1 |
| TypeScript | 5.9.3 |
| Tailwind CSS y su plugin PostCSS | 4.3.5 |
| shadcn | 4.23.1 |
| Radix UI | 1.8.1 |
| lucide-react | 1.86.0 |
| ESLint | 9.39.5 |

Las versiones de las dependencias auxiliares y transitivas están en `pnpm-lock.yaml`.

### Validación ejecutada

- `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm typecheck` y `pnpm lint` finalizaron correctamente.
- `pnpm dev --hostname 127.0.0.1 --port 3101` y `pnpm start --hostname 0.0.0.0 --port 3100` sirvieron la ruta `/` con HTTP 200.
- `node /tmp/adaptive-browser/smoke.mjs` ejecutó una prueba temporal con Playwright Core y Chromium en la compilación de producción. Verificó la navegación por sección, el funcionamiento de los doce componentes, la validación y el envío local de los formularios, flechas en Radio Group, Escape y restauración del foco en Dialog, y Tooltip al recibir foco. También comprobó que la página no desbordaba a 320, 390 y 768 px y que la consola no registró errores.
- `diff -rq` y `cmp` confirmaron que los componentes y los tokens coinciden con la salida de la CLI. `git diff --exit-code HEAD -- AGENTS.md docs/PROJECT_BRIEF.md` confirmó que se conservó la documentación original.

Estas comprobaciones cubren el funcionamiento inicial. La evaluación de conformidad de accesibilidad y las pruebas con tecnologías de asistencia quedan para la auditoría.


## Task 004A · Revisión humana de Task 003

La revisión humana concede el estado **Experimentally approved** a las ocho decisiones siguientes para el laboratorio reversible. La migración global, la consolidación definitiva de los tokens y la implementación completa de modos requieren otra aprobación.

| ADR | Decisión | Estado | Justificación | Alcance y criterios de validación |
|---|---|---|---|---|
| ADR-001 | Arquitectura híbrida (C) | Experimentally approved | Conserva el contrato de shadcn/ui y permite separar valores de estado cuando una mezcla o un rol compartido limita el control. | Variables del laboratorio y Button Maia compartido. Comparar fondo, tinta y foco computados, y comprobar que el playground conserva los estilos originales. |
| ADR-002 | Identidad cromática de Figma | Experimentally approved | Las familias Sea, Sand y Terracota permiten contrastar la propuesta de diseño con la paleta neutral Maia. | Preservar exports, reproducir valores conocidos y distinguir los ajustes del candidato. Verificar los valores y los pares de contraste, en especial Destructive Active. |
| ADR-003 | Presets sobre preferencias independientes | Experimentally approved | Conserva las tres entradas del brief y permite combinar contraste y soporte cognitivo. | Dirección futura. Task 004A usa una apariencia clara común y controles independientes para los experimentos. Validar composición, comprensión, portales y arranque antes de implementar presets. |
| ADR-004 | Focus-visible independiente | Experimentally approved | El foco debe poder coexistir con la pintura de interacción y con señales de otros estados. | Outline como candidato y anillo alternativo para Figma. Verificar teclado, adyacencias, recorte, colores forzados y coexistencia con Hover/Active. |
| ADR-005 | Disabled discontinuo | Experimentally approved | El trazo puede comunicar indisponibilidad mediante una señal adicional a la atenuación. | Ensayar trazo, transparencia y opacidad por separado con disabled nativo. Verificar hit testing, no activación y reconocimiento frente a foco y reposo. |
| ADR-006 | Active inset depth | Experimentally approved | La profundidad interior puede comunicar presión con una caja estacionaria. | Comparar sombra interior, color y desplazamiento visual por separado. Medir caja y zona operable durante presión y comprobar la lectura con movimiento reducido y sin sombra. |
| ADR-007 | Tamaños Maia originales | Experimentally approved | Usar la misma geometría permite comparar cambios de pintura en condiciones equivalentes. | Conservar inicialmente size default de Maia. Comparar cajas en reposo y durante los estados. Ampliar tamaños en otra etapa. |
| ADR-008 | Primera implementación de tres variantes | Experimentally approved | Primary, Secondary y Destructive cubren acción principal, alternativa y de riesgo sin ampliar la matriz inicial. | Usar variant default para Primary. Verificar las tres variantes con los cinco estados y las tres muestras. Outline, Ghost y Link quedan fuera del ensayo inicial. |

[Evidencia y decisiones pendientes](architecture/OPEN_DECISIONS.md) · [Button Interaction Lab](experiments/BUTTON_LAB.md)


## Task 004A.5 · Feedback de interacción para Standard Mode

**Estado** — Design approved — Pending accessibility validation.

La configuración de interacción del Adaptive Candidate se mantiene junto con **Proposal D — Balanced Primary**, cuyo mapa de color se registra en la decisión siguiente.

| Ajustes aprobados | Justificación |
|---|---|
| Colores explícitos. Active comparte el fondo de Hover. Padding redistribuido para desplazar el contenido 1 CSS px. Sombra interior activada y traslación completa desactivada. | La presión se comunica con profundidad y un desplazamiento breve de texto e iconos. La caja y el objetivo interactivo siguen en el mismo sitio. |
| Disabled con borde discontinuo y fondo transparente. Opacidad global desactivada. | El trazo comunica indisponibilidad y la tinta conserva su intensidad para favorecer la legibilidad. |
| Foco independiente activado. Tinta clara en Destructive Active desactivada. | El foco acompaña la presión sin depender del fondo. La tinta oscura conserva 6,03:1 sobre el relleno compartido de Destructive, frente a 3,32:1 con tinta clara. |

Se conservan los controles de fondo independiente, mezclas derivadas, desplazamiento de 0 a 4 CSS px, sombra, traslación completa, pintura de Disabled, foco derivado y tinta clara. El alcance es Adaptive Candidate en el laboratorio para Primary, Secondary y Destructive. La validación pendiente incluye percepción de las señales, foco sobre las superficies reales, colores forzados en el sistema, tacto físico y tecnología de asistencia. [Configuración y contrastes del laboratorio](experiments/BUTTON_LAB.md)


## Task 004A.4 · Dirección cromática de Primary para Standard Mode

**Estado** — Design approved — Pending accessibility validation.

**Proposal D — Balanced Primary** es el valor predeterminado de Primary en Adaptive Candidate. La revisión de diseño lo seleccionó por el equilibrio entre jerarquía, legibilidad, identidad cromática y reconocimiento de los estados. Sea/600 da presencia al reposo y Sea/500 distingue Hover. Active comparte Sea/500 y añade una sombra interior Sea/700 y el desplazamiento del contenido por padding aprobado en Task 004A.5.

| Rol | Valor aprobado |
|---|---|
| primary | Sea/600 (#00518F) |
| primary-foreground | Sea/50 (#F5FBFF) |
| primary-hover | Sea/500 (#0065B3) |
| primary-active-background | Alias de primary-hover |
| primary-active-inset | Sea/700 (#003C6B) |
| primary-disabled | Sea/500 (#0065B3) |

El alcance es Primary en el candidato del laboratorio. El selector conserva la asignación inicial como comparación. Se mantienen los controles de colores derivados, fondo Active independiente, profundidad, desplazamiento y Disabled. Queda por validar si la sombra y el desplazamiento diferencian bien Hover de Active en superficies y condiciones de uso reales. [Mapa y contrastes del laboratorio](experiments/BUTTON_LAB.md)


## Task 004A.6 · Ratificación de Standard y exploración de variantes

**Estado** — Design approved — Pending accessibility validation.

La revisión humana ratifica la selección cromática de Primary (Proposal D — Balanced Primary), Secondary y Destructive, junto con la configuración de interacción de Task 004A.5. La aprobación corresponde al Adaptive Candidate del laboratorio. Sigue pendiente validar la percepción de estados, el foco, el contraste en contexto y la operación con tecnología de asistencia.

Outline, Ghost y Link se incorporan como **exploraciones**. Outline prueba la diferencia entre el borde continuo de reposo y el trazo discontinuo de indisponibilidad. Ghost prueba una superficie neutra al pasar el puntero o al pulsar y un contorno discontinuo en Disabled. Link Button prueba tinta, subrayado y estado deshabilitado nativo sobre una superficie transparente. El ejemplo de enlace real navega. Sus colores y señales requieren revisión humana antes de cualquier consolidación. [Variantes, evidencias y contrastes](experiments/BUTTON_LAB.md)


## Task 004A.7 · Colores de Outline y Link y exploración del foco

**Outline y Link** — Design approved — Pending accessibility validation.

- Outline usa Sand/100 (#F0E1D0) en Hover y como fondo compartido de Active. Su sombra interior de Active referencia el mismo token que el borde de reposo, Sand/400 (#B27738). Disabled conserva su tratamiento.
- Link del candidato mantiene roles de tinta propios. Al inicio sus valores referencian Primary de Proposal D. Default usa Sea/600 (#00518F) y Hover y Active usan Sea/500 (#0065B3). La pulsación conserva el cambio de grosor del subrayado. Disabled conserva la tinta Neutral/700 sin subrayado.

**Indicador de foco** — Propuesta experimental pendiente de aprobación y validación de accesibilidad.

El foco independiente del candidato inicia con Sea/500, ancho de 2 CSS px, separación de 2 CSS px, color opaco y trazo sólido. El laboratorio permite comparar cuatro tonos de Sea y ajustar el ancho y la separación. La pintura se mantiene fuera del flujo y se conserva la vía de respaldo con `--ring`. Los criterios pendientes incluyen contraste adyacente, visibilidad con colores forzados, recorte, proximidad entre objetivos y apariencia AAA. El alcance es el laboratorio. [Exploración y contrastes](experiments/BUTTON_LAB.md)

## Task 004B · Consolidación del diseño de Button

- **Foundations dimensionales.** Se conservan las seis variantes, los ocho tamaños, el espaciado, el padding horizontal, el gap y las dimensiones de los iconos de Maia. El candidato conserva la caja del control en Active mediante una redistribución del espacio vertical interior.
- **Foundations tipográficas.** Se conservan tamaño, peso, interlineado y espaciado de letras de Maia. El candidato sustituye Inter por Atkinson Hyperlegible Next con `next/font/local` y una variable CSS de alcance local. La comparación con Baseline Maia y Figma permite observar el efecto de la familia con la misma escala.
- **Diseño consolidado.** Se mantiene la configuración aprobada de 004A con Primary Proposal D, Secondary, Destructive y los roles de tinta de Link alineados con Primary. Outline conserva Sand/100 en Hover y Active. Task 004B establece Sand/300 para su sombra Active, que actualiza el Sand/400 de 004A.7. Ghost y la geometría y color concretos del indicador de foco siguen en exploración.
- **Limitaciones.** Con texto al 200%, la caja de línea puede superar la altura fija. Las etiquetas largas y el espaciado personalizado requieren más ancho en contenedores estrechos. Se conservan las foundations y se documentan alternativas para evaluación. Quedan pendientes la legibilidad con usuarios, zoom real, estilos de usuario fuera del laboratorio, tecnología de asistencia y la validación del foco y de la percepción de estados en contexto. [Especificación y resultados](specifications/BUTTON.md)

## Task 004D · Ensayos de resiliencia de Button

- **Implementación de laboratorio.** La comparación usa grupos equivalentes de Maia y del candidato fijo junto al candidato con altura mínima y etiquetas multilínea. «Jerarquía» permite aplicar el patrón como opción. El ajuste inicial conserva la reproducción de 004C.
- **Hipótesis pendientes.** Revisar crecimiento vertical en composiciones reales, reserva de espacio para el outline en contenedores que recortan, desplazamiento de Link icon-only y ampliación del target con separación explícita. La promoción requiere revisión humana. [Mediciones y límites](validation/BUTTON_RESILIENCE_REPORT.md)

## Task 004D.1 · Borde y profundidad de Button

La revisión visual humana detectó que la franja del color de fondo por encima del inset debilitaba la lectura de Active y decidió unificar el color de borde y sombra de Outline. Primary, Secondary, Destructive y Ghost conservan el borde nativo transparente de 1 px para la geometría. En colores normales, se elimina el ancho del borde de la capa pintada cuando están habilitados, de modo que el inset de 2 px empieza en el perímetro. Disabled conserva el trazo discontinuo y forced colors conserva el contorno del sistema.

Outline mantiene Sand/100 en Hover y Active. Su inset de Active toma Sand/400 del mismo rol local que el borde, en sustitución de Sand/300. Se conservan el desplazamiento interno de 1 px y el foco independiente. El cambio se limita a la pintura del Adaptive Candidate del laboratorio. [Comparación y mediciones](experiments/BUTTON_LAB.md#task-004d1--borde-y-profundidad)

## Task 004E · Adopción de mejoras de accesibilidad de Button

La revisión humana adopta el tamaño adaptable, el patrón de grupos resilientes, el outline independiente Sea/500 de 2 + 2 CSS px y la señal de Active para Link icon-only. Se conserva la pintura aprobada en 004D.1. La extensión de objetivo se aplica en el grupo compatible de tamaños pequeños y el área nativa queda disponible. El ajuste inicial del laboratorio muestra la configuración adoptada. Las referencias, los controles de comparación y sus evidencias conservan la trazabilidad.

El patrón de grupo y la reserva de espacio se resuelven en la composición. Los valores del foco son candidatos a foundation. Button es el primer componente de referencia en Standard Light dentro del laboratorio. Siguen abiertas las validaciones manuales y con usuarios. [Especificación actual](specifications/BUTTON.md) · [Síntesis y preguntas para Selection Lab](research/BUTTON_RESEARCH_SUMMARY.md)

## Task 005A.1 · Shape-conforming Sand State Layer

La revisión humana elige Sand y una capa exterior adaptada al contorno de Checkbox, Radio Group y Switch para Selection Lab. Los ajustes iniciales ensayan Sand/100 en Hover, Sand/200 en Active, opacidad completa y 8 CSS px de extensión. Sand/300 y los ajustes de geometría y opacidad quedan disponibles para comparar. Se conserva el foco adoptado en Button y se prueba su contraste frente a la capa.

**Persistent State Preservation** se registra como hipótesis de diseño. El valor persistente conserva su pintura durante la interacción transitoria. Los roles de color y opacidad se comparten dentro del laboratorio y la geometría se resuelve localmente. La selección final de valores y la promoción al contrato del sistema quedan pendientes. [Selection Lab](experiments/SELECTION_LAB.md)

## Task 005A.2 · Selection Visual Refinement

**Design approved · Implemented.** La revisión humana selecciona Sea/500 como Selection y Sand/400 como Input. Checkbox y Radio usan Input en el borde no seleccionado. Switch usa relleno Sand/400 en Off y Sea/500 en On, con thumb White en ambos valores. Se mantienen los indicadores persistentes y la señal posicional de Switch.

La revisión aprueba Hover Sand/100, Active Sand/200, opacidad completa y 4 CSS px de extensión en un contorno que sigue cada control. Se conserva el outline Sea/500 sólido de 2 px con 2 px de separación. El candidato 005A.1 y los ajustes alternativos quedan disponibles en el laboratorio.

Input y el track Off conservan responsabilidades independientes pese a compartir primitivo. Selection, Primary y el foco siguen siendo roles separados. La arquitectura global y el tratamiento de Disabled requieren revisión posterior. [Configuración y resultados](experiments/SELECTION_LAB.md#task-005a2--configuración-aprobada)

## Task 005A.3 · Selection Contrast Improvement

**Design approved · Implemented.** La revisión humana aprueba Sand/500 (#7C5327) para el borde no seleccionado de Checkbox y Radio y el relleno Off de Switch. En Active, el par con Sand/200 pasa de 2,14:1 a 3,83:1. Hover y Active conservan su pintura aprobada. El foco y las señales del valor persistente conservan su configuración.

**Contextual Contrast Preservation.** Los recursos de feedback interactivo deben preservar el contraste de la información visual necesaria para identificar un componente o su estado. Sand/500 queda registrado como candidato para el rol input en una futura consolidación de foundations. Dentro de Selection Lab, el relleno Off de Switch comparte el primitivo con input y conserva su propio rol. [Configuración y resultados](experiments/SELECTION_LAB.md#task-005a3--contraste-contextual)

## Task 005A.5 · Disabled State Consolidation

**Design approved · Implemented in Selection Lab.** La revisión humana aprueba un fondo transparente y un contorno discontinuo de 1 CSS px en Neutral/700 para Checkbox, Radio Group y Switch. El check, el guion, el punto y el relleno sólido del thumb usan el mismo primitivo al 100 % de opacidad. Las siluetas y la posición del thumb conservan el valor persistente. El contorno discontinuo y la neutralización cromática comunican indisponibilidad. Las capas Hover y Active quedan suprimidas durante Disabled.

El rol local `--disabled-control` referencia Neutral/700 en la exportación de primitivos. La transparencia y el trazo son propiedades CSS. El texto conserva su tinta habitual. La atenuación anterior y el thumb blanco durante Disabled quedan descartados para el candidato y disponibles en las comparaciones históricas. Se aplaza la evaluación de un rol compartido con Button. [Configuración y validación](experiments/SELECTION_LAB.md#task-005a5--disabled-state-consolidation)

## Task 005A.6 · Cross-component Disabled Harmonization

**Design approved · Implemented in Button and Selection Labs.** La revisión humana aprueba Neutral/700 (#625241) para el contenido y los contornos existentes de Disabled en los dos candidatos. La neutralización retira intencionadamente la jerarquía cromática entre variantes de Button durante la indisponibilidad. Las etiquetas y los iconos conservan la información sobre la acción. En Selection, la forma y la posición de los indicadores siguen expresando el valor persistente.

Los laboratorios comparten `--disabled-foreground` para texto de Button, iconos e indicadores, y `--disabled-border` para contornos. Ambos roles apuntan al mismo primitivo y conservan responsabilidades independientes. Sustituyen el rol experimental único de 005A.5 en Selection y quedan fuera del contrato global. Link conserva el fondo transparente, la supresión del subrayado y su anatomía sin borde. El reconocimiento de esa combinación sigue pendiente de validación perceptiva. [Button Lab](experiments/BUTTON_LAB.md#task-005a6--cross-component-disabled-harmonization) · [Selection Lab](experiments/SELECTION_LAB.md#task-005a6--roles-disabled-compartidos)


## Task 005B.1 · Form Controls Lab

Para el ensayo se reutilizan los wrappers Maia y la primitive Radix instalada. Field se incorpora como referencia local de composición. El candidato ensaya el foco de Button y Selection y los roles Disabled compartidos. Las alternativas de Hover, Read-only, error y dimensionado siguen pendientes de revisión humana. El portal recibe estilos locales en Content. [Form Controls Lab](experiments/FORM_CONTROLS_LAB.md)

## Task 005B.2 · Form Controls Interaction & Validation Refinement

**Decisiones humanas implementadas.** Read-only usa Muted. Hover cambia el borde a Sea/500. Active e Invalid usan doble contorno. Los mensajes de error usan Terracota/400 cuando alcanza 4,5:1 sobre el anfitrión efectivo. Sand/100 y Sand/200 conservan Terracota/600 para el mensaje.

**Propuestas pendientes de validación.** Persistencia del doble contorno durante Focus, geometría exacta de Invalid, coexistencia con borde interior de error y outline exterior Sea/500 durante Focus-visible, Terracota/400 como tono del perímetro y arquitectura de roles locales. El ensayo usa Terracota/500 para el perímetro sobre Sand/200, donde Terracota/400 queda en 2,97:1. Hover y foco comparten el valor de `ring` en la configuración inicial. El rol de perímetro y la tinta del mensaje se resuelven de forma independiente de `destructive`. [Configuración y resultados](experiments/FORM_CONTROLS_LAB.md#task-005b2--interacción-y-validación)

## Task 005B.4 · Armonización de interacción

**Decisión humana aprobada e implementada.** Adaptive Candidate comparte Neutral/100 (#F5F2F0) para Hover y Highlighted, y Neutral/200 (#E7E1DA) para Active, ambos opacos. SelectItem conserva `foreground` y el peso del texto cuando Radix marca la opción como seleccionada. El check Sea/500 comunica la selección persistente y el outline Sea/500 comunica Focus-visible de forma independiente. La opción deshabilitada conserva texto y check Neutral/700 sobre superficie transparente.

Ambas familias comparten el color con `--interaction-hover` y `--interaction-active` en un módulo CSS experimental. Selection conserva una capa exterior de 4 CSS px con la forma de cada control y un foco de 2 px con 2 px de separación. SelectItem usa el fondo del propio ítem y un outline interior de 2 px. La selección y el foco mantienen roles distintos aunque comparten el primitivo Sea/500. DropdownMenu, ContextMenu, Command y Combobox son candidatos a reutilizar los roles cromáticos después de comprobar qué semántica y geometría necesita cada patrón. Button, Input, Textarea y SelectTrigger quedan fuera de ese ensayo.

La regresión aporta evidencia para Foundations. Quedan pendientes la validación técnica conjunta en composiciones reales y la perceptiva con personas, en especial cuando Hover coincide con la superficie. [Neutral Subtle y alternativas](experiments/FORM_CONTROLS_LAB.md#task-005b4--selectitem-neutral-subtle) · [State Layers y reproducción](experiments/SELECTION_LAB.md#task-005b4--state-layers-neutrales)

## Task 005B.4.1 · Estrategias cromáticas independientes

**Decisión humana aprobada e implementada.** Selection Controls recupera Sand/100 para Hover y Sand/200 para Active en su State Layer exterior de 4 CSS px. List Items conserva Neutral/100 para Highlighted y Neutral/200 para Active en el fondo de SelectItem. Durante la revisión de diseño, Neutral Subtle funcionó para el ítem completo y Sand se prefirió para la capa exterior estrecha por su relación con la identidad cromática del sistema. Queda pendiente comprobar la detección de esos estados con personas en tareas reales.

**Perceptual Consistency.** La consistencia de la interacción busca una eficacia perceptiva equivalente. El área pintada, su geometría y la superficie adyacente determinan qué propiedades visuales sirven a cada patrón. Selection Lab resuelve sus roles de capa de forma independiente de los roles que pinta SelectItem. La unificación Neutral de 005B.4 queda como evidencia histórica para Foundations. [Configuración y contrastes](experiments/SELECTION_LAB.md#task-005b41--state-layers-sand) · [SelectItem](experiments/FORM_CONTROLS_LAB.md#task-005b41--estrategia-cromática-de-list-items)

## Task 005B.5 · Estado para Foundations Consolidation

La validación técnica deja Form Controls Lab en **Requires further refinement**. Los resultados permiten investigar roles y alcance del tema en Foundations. La promoción de Select requiere resolver la selección persistente en el árbol accesible y el alcance de preferencias en el portal. El cierre comparativo requiere resolver el desbordamiento de la composición Maia a 320 CSS px. Expanded y el foco sobre Invalid quedan abiertos para revisión humana. [Evidencia y estado por componente](experiments/FORM_CONTROLS_VALIDATION_REPORT.md#21-consolidation-readiness)

## Task 005B.6 · Resolución técnica y traspaso de investigación

- **F005B5-01, resuelto en la comparación.** Field Maia limita la pista de grid y permite que el trigger crezca con el valor envuelto. El ajuste vive en el CSS del laboratorio. Baseline conserva el wrapper original y sus estados. A 320 CSS px el `scrollWidth` se mantiene en 320 antes y después de hidratar.
- **F005B5-02, abierto para adopción de Select.** Se conserva Radix 2.4.1 por su condición de compatibilidad con VoiceOver y la evidencia disponible. El check y el valor persisten, pero el estado seleccionado desaparece del árbol durante parte de la exploración. Se evaluaron versiones compatibles, override local de props y otras primitives. Falta comparar anuncios con tecnología de asistencia real.
- **F005B5-05, requisito de Task 006.** Investigar la precedencia y el alcance de las preferencias del portal antes de adoptar el contrato de tematización. Se mantienen abiertas la diferenciación de foco e Invalid, la pintura Expanded, la recuperación tras editar y la detección del feedback contextual. Disabled mantiene el límite voluntario documentado de Sand/200.

**Component Research — Ready for Foundations Investigation with outstanding component blockers.** La investigación de Foundations puede empezar con el estado visual y las limitaciones actuales. La adopción de Select y del contrato de tematización requiere cerrar sus respectivos bloqueos. [Informe](experiments/FORM_CONTROLS_VALIDATION_REPORT.md#task-005b6--resolución-técnica-y-estado-de-adopción) · [Síntesis](research/COMPONENT_RESEARCH_SUMMARY.md) · [Requisitos de Task 006](research/FOUNDATIONS_REQUIREMENTS.md)

## Task 006A.1 · Token Requirements & Responsibility Mapping

**Decisiones humanas aprobadas en Human Review para orientar la investigación de Foundations.**

- **006A.1-D01 · Responsibility over implementation.** Una responsabilidad puede resolverse mediante tokens configurables, políticas visuales, comportamiento, composición, HTML semántico o CSS local. Un token nuevo requiere una justificación de configuración, independencia semántica, reutilización o adaptabilidad.
- **006A.1-D02 · Functional responsibility domains.** La investigación se organiza en Surfaces, Content, Boundaries, Actions, Interaction, Selection, Focus, Availability, Validation, Geometry, Motion y Adaptation. Los dominios tienen alcance conceptual. La taxonomía, los namespaces y la estructura de CSS quedan para una revisión posterior.
- **006A.1-D03 · Persistent state and transient feedback.** La selección, el valor, la disponibilidad, la validación y la apertura conservan su información funcional al coexistir con otros estados, según el componente. Focus-visible se investiga como señal independiente.
- **006A.1-D04 · Preserve existing foundations.** Conservar foundations, utilidades y convenciones de Radix Maia, shadcn/ui y Tailwind cuando cubran las necesidades. Las sustituciones o ampliaciones requieren justificación, también cuando el valor actual procede de una utilidad o un cálculo CSS.
- **006A.1-D05 · Adaptation as a cross-cutting responsibility.** Contraste, legibilidad, densidad, movimiento, contenido e interacción pueden afectar a varios dominios y resolverse mediante distintos mecanismos. Se investigarán preferencias combinables y su agrupación en presets.

La auditoría y sus hipótesis quedan disponibles para revisión. Las decisiones experimentales conservan el alcance de sus laboratorios. [Token Requirements](research/TOKEN_REQUIREMENTS.md)


## Task 006A.2 · Primitive Token Definition

**Human approved** para las 52 decisiones de las siete subtareas. **Implemented** para la especificación y el módulo cromático aislado. **Technically validated** para las comprobaciones de consolidación registradas en la especificación. La integración, las regresiones de adaptación y **User validated** quedan pendientes. [Primitive Foundations](research/PRIMITIVE_FOUNDATIONS.md)

### 006A.2.1 — Primitive Ownership & Value Provenance

La propiedad selectiva permite conservar las foundations de terceros que ya cubren el uso. Se descarta replicar todas las fuentes en capas propias.

- **006A.2.1-D01 · Selective ownership:.** Controlar únicamente los recursos fundamentales cuya propiedad aporte un beneficio demostrado de identidad, mantenimiento o adaptación.
- **006A.2.1-D02 · Value provenance:.** Distinguir owned primitives, inherited foundations, derived values y runtime/system values. Estas categorías son mecanismos de clasificación, no capas CSS obligatorias. Identificar también los recursos configurados y las excepciones locales.
- **006A.2.1-D03 · Preserve Tailwind foundations:.** Conservar las foundations de Tailwind cuando sean suficientes.
- **006A.2.1-D04 · Stable primitives:.** Mantener estables los Primitive tokens y resolver la adaptación principalmente mediante asignaciones semánticas y políticas.
- **006A.2.1-D05 · CSS-first source of truth:.** Establecer CSS como fuente de verdad objetivo de los tokens implementados. Preservar las exportaciones históricas.
- **006A.2.1-D06 · Semantic-first consumption:.** Priorizar responsabilidades semánticas en los componentes. Permitir el consumo directo de primitivos cuando esté justificado.
- **006A.2.1-D07 · Preserve before correcting:.** Conservar los valores originales y comprobar sus consumidores antes de introducir correcciones o migraciones.

### 006A.2.2 — Color Primitives

La identidad tonal y sus métricas permiten evaluar cada par sin imponer una escala normalizada común. HEX sRGB conserva comparabilidad con la evidencia y CSS nativo cubre las constantes.

- **006A.2.2-D01 · Complete primitive palette:.** Conservar las cinco familias cromáticas completas con diez niveles cada una.
- **006A.2.2-D02 · Identity-based scales with tonal metadata:.** Preservar la identidad cromática y los niveles ordinales de cada familia. Facilitar su análisis mediante propiedades cromáticas y métricas calculadas. No normalizar las escalas ni crear tokens independientes para estas métricas.
- **006A.2.2-D03 · Canonical HEX representation:.** Utilizar valores HEX sRGB como representación canónica de los Color Primitives propios. Reservar OKLCH para análisis y exploración cuando proceda.
- **006A.2.2-D04 · Corrected palette:.** Incorporar las correcciones humanas de Neutral/800 y Sea/900. Comprobar sus consumidores y preservar los demás colores.
- **006A.2.2-D05 · Native color constants:.** Reutilizar White, Black y Transparent mediante CSS o Tailwind cuando proceda. No introducir aliases redundantes sin justificación.
- **006A.2.2-D06 · Lime as available resource:.** Conservar Lime sin asignarle automáticamente responsabilidades como Success.
- **006A.2.2-D07 · Semantic-first exposure:.** Definir los primitivos propios mediante CSS Custom Properties convencionales. Exponer posteriormente los roles semánticos necesarios mediante la integración existente de Tailwind. Permitir excepciones justificadas al consumo semántico. No eliminar la paleta original de Tailwind ni introducir restricciones de linting en esta tarea.
- **006A.2.2-D08 · Evidence-driven palette extension:.** Incorporar nuevos colores únicamente cuando exista una necesidad cromática, perceptiva o funcional demostrada.

### 006A.2.3 — Typography Foundations

La familia objetivo conserva los roles y permite evaluar la sustitución en los mismos componentes. Se aplazan escalas adicionales y tratamientos tipográficos específicos de Low Cognitive Load.

- **006A.2.3-D01 · Preserve existing typography foundations:.** Conservar las escalas, pesos, interlineados, letter spacing y comportamiento responsive originales.
- **006A.2.3-D02 · Adopt Atkinson as the primary typeface:.** Establecer Atkinson Hyperlegible Next como familia tipográfica objetivo principal.
- **006A.2.3-D03 · Defer Low Cognitive Load research:.** Posponer la investigación de adaptaciones tipográficas específicas de Low Cognitive Load.
- **006A.2.3-D04 · Adopt Atkinson Hyperlegible Mono:.** Establecer Atkinson Hyperlegible Mono como familia objetivo para contenido monoespaciado.
- **006A.2.3-D05 · Preserve existing font roles:.** Conservar font-sans, font-heading y font-mono, junto con su integración en Tailwind.
- **006A.2.3-D06 · No additional typography tokens:.** No crear nuevas escalas ni roles tipográficos sin evidencia de necesidad.
- **006A.2.3-D07 · Typography regression testing:.** Validar posteriormente la sustitución tipográfica mediante pruebas de regresión, cobertura de caracteres, fallback y comportamiento adaptable.

### 006A.2.4 — Spacing & Sizing Foundations

Las medidas de Maia aportan referencia comparativa. Los mínimos, el crecimiento y las áreas ampliadas se evalúan por patrón. Se descartan 44 px y un gap obligatorios para todos los controles.

- **006A.2.4-D01 · Preserve inherited spacing scale:.** Conservar la escala de Tailwind y su base de 0.25rem.
- **006A.2.4-D02 · Preserve Maia sizing references:.** Conservar las dimensiones de referencia de Maia y los ajustes aprobados en Component Research.
- **006A.2.4-D03 · Adaptive sizing policy:.** Priorizar el crecimiento y las alturas mínimas cuando el contenido lo requiera, sin imponer una única técnica dimensional a todos los componentes.
- **006A.2.4-D04 · Visual and operative independence:.** Distinguir la geometría visual y el área operativa efectiva.
- **006A.2.4-D05 · Accessible target size policy:.** Comprobar Target Size (Minimum), considerando sus excepciones. No imponer 44 CSS px a todos los componentes.
- **006A.2.4-D06 · Interaction Space Preservation:.** Preservar el espacio necesario para representar los estados interactivos mediante soluciones de patrón y composición. No establecer un gap mínimo universal.
- **006A.2.4-D07 · Defer density research:.** Posponer las preferencias de densidad y sus adaptaciones específicas.
- **006A.2.4-D08 · No additional dimensional primitives:.** Evitar nuevas escalas primitivas de spacing o sizing mientras no exista una necesidad demostrada.

### 006A.2.5 — Shape & Border Foundations

La forma comunica la anatomía del control. El foco y la capa experimental necesitan comprobarse en render antes de compartir geometría. Se aplazan la escala de grosores y el contrato de doble perímetro.

- **006A.2.5-D01 · Preserve Maia radius scale:.** Conservar la foundation de 0.625rem y sus multiplicadores originales.
- **006A.2.5-D02 · Preserve anatomical shapes:.** Mantener las excepciones geométricas necesarias para reconocer los patrones y evitar vincularlas automáticamente al radio global.
- **006A.2.5-D03 · No primitive border-width scale:.** Reutilizar CSS y Tailwind para expresar grosores de borde.
- **006A.2.5-D04 · Configurable focus geometry:.** Registrar Focus width y External focus offset como candidatos semánticos independientes. Conservar la referencia experimental de 2 + 2 CSS px.
- **006A.2.5-D05 · Derived internal focus geometry:.** Investigar la derivación del offset interior a partir del grosor del foco. No considerar esta relación una implementación validada.
- **006A.2.5-D06 · Shape-conforming State Layer:.** Registrar la extensión de 4 CSS px como candidato semántico y favorecer que la geometría de la capa derive de la forma del control.
- **006A.2.5-D07 · Disabled border as visual policy:.** Conservar el trazo discontinuo donde esté aprobado y corresponda a la anatomía del componente. No crear inicialmente un token de border-style.
- **006A.2.5-D08 · Defer complex perimeter architecture:.** Posponer la arquitectura definitiva del doble contorno y la coexistencia de Active, Invalid y Focus.

### 006A.2.6 — Opacity, Elevation & Motion

Los recursos existentes cubren la elevación y el movimiento de referencia. Los estados críticos requieren control de color y las transparencias requieren evaluar adyacencias. Se aplaza la arquitectura de stacking.

- **006A.2.6-D01 · No additional opacity scale:.** Reutilizar los recursos de CSS y Tailwind sin crear una escala primitiva propia.
- **006A.2.6-D02 · Explicit color for critical states:.** Priorizar asignaciones explícitas cuando la información de un estado requiera control cromático independiente.
- **006A.2.6-D03 · Intentional transparency:.** Permitir transparencias justificadas, evaluando su composición cromática efectiva.
- **006A.2.6-D04 · Preserve inherited elevation foundations:.** Conservar las sombras y recursos originales de Maia y Tailwind.
- **006A.2.6-D05 · Separate interaction depth from elevation:.** Distinguir la profundidad y el desplazamiento de Active de la elevación estructural.
- **006A.2.6-D06 · Preserve inherited motion foundations:.** Conservar duraciones, easing y recursos de animación existentes.
- **006A.2.6-D07 · Motion preservation policy:.** Respetar reduced motion mediante una política compartida e implementaciones por patrón. Preservar el significado funcional y contemplar la combinación con forced colors.
- **006A.2.6-D08 · Defer overlay stacking architecture:.** Conservar las convenciones actuales y posponer la arquitectura definitiva de stacking hasta investigar overlays, composiciones anidadas y portal scope.

### 006A.2.7 — Primitive Inventory & Consolidation

El módulo aislado permite comprobar procedencia y paridad sin alterar la referencia. El inventario histórico, las pruebas técnicas de integración y la evidencia con personas conservan sus propios estados.

- **006A.2.7-D01 · Consolidated primitive specification:.** Crear PRIMITIVE_FOUNDATIONS.md como especificación unificada, diferenciándola del inventario histórico.
- **006A.2.7-D02 · Modular foundation architecture:.** Crear inicialmente app/tokens/primitives.css como archivo independiente, sin anticipar toda la estructura semántica.
- **006A.2.7-D03 · Primitive naming convention:.** Adoptar la nomenclatura --primitive-{family}-{step}.
- **006A.2.7-D04 · Isolated foundation implementation:.** Crear los 50 Color Primitives sin importarlos globalmente. Preservar los estilos efectivos y posponer la sustitución tipográfica global.
- **006A.2.7-D05 · Decision and evidence traceability:.** Registrar las decisiones aprobadas, preservar las evidencias históricas y trasladar los candidatos y bloqueos sin considerarlos resueltos.
- **006A.2.7-D06 · Staged validation:.** Separar las comprobaciones de consolidación de las futuras regresiones de integración, adaptación y validación humana.

## Task 006A.3.1 y 006A.3.2 · Modelo de trabajo aprobado

El encargo de 006A.X confirma la aprobación humana de **Constrained Hybrid Role-based Architecture** durante 006A.3.2. La integración usa el modelo para evaluar el futuro contrato semántico. El siguiente registro reúne 17 acuerdos o restricciones trazables al encargo y a las decisiones de investigación allí referenciadas. El acta original desglosada de 006A.3.1 y 006A.3.2 está pendiente de contraste documental.

1. Adoptar Constrained Hybrid Role-based Architecture como modelo de trabajo.
2. Consumir roles semánticos compartidos directamente cuando cubren la responsabilidad.
3. Reservar Component tokens para necesidades específicas demostradas.
4. Distinguir los tokens públicos de las variables privadas de implementación.
5. Conservar el contrato shadcn/ui donde cubra las responsabilidades.
6. Evitar aliases intermedios sin una función y conservar dependencias acíclicas.
7. Mantener compatibilidad con las utilidades de Tailwind.
8. Usar una implementación compartida para los componentes activos, con Standard Light como configuración de referencia.
9. Separar Primary Action de Selection.
10. Separar Focus de Hover boundary.
11. Separar Structural boundary de Control boundary.
12. Separar Control boundary de Switch track Off.
13. Separar Destructive Action de Validation.
14. Resolver Validation perimeter y Validation message independientemente y según el contexto.
15. Separar Disabled foreground de Disabled border.
16. Separar Selection State Layer de List Item feedback.
17. Aplazar High Contrast y Low Cognitive Load para tareas posteriores.

Los nombres, asignaciones nuevas y compatibilidad Dark de la integración siguen en revisión. Semantic Role Architecture permanece abierta. [Alcance e inventario de 006A.X](experiments/GLOBAL_INTEGRATION_PREVIEW.md)

### Trazabilidad de las 17 entradas

El inventario contiene 17 entradas numeradas. La entrada 1 remite a la aprobación del modelo recogida por el encargo de 006A.X. Las entradas 2–8 y 17 describen criterios de arquitectura y alcance, contrastables con el brief, los requisitos de tokens y la integración. Las entradas 9–12 tienen antecedentes en 005A.2, 005B.2 y 006A.1. Las entradas 13–14 se remontan a 005B.2 y 005B.6, la 15 a 005A.6 y la 16 a 005B.4.1.

La discrepancia documental es de procedencia. El inventario consolidado reúne una aprobación del modelo, criterios de implementación y decisiones anteriores de Component Research. Falta el acta original que permita asignar las 17 entradas a 006A.3.1 o 006A.3.2 y verificar su formulación y ratificación individual. [Brief](PROJECT_BRIEF.md) · [Requisitos de tokens](research/TOKEN_REQUIREMENTS.md) · [Síntesis de Component Research](research/COMPONENT_RESEARCH_SUMMARY.md)

## Cierre de Global Integration Preview · 006A.X

- **006A.X-D01 · Referencia experimental.** Global Integration Preview sirve de referencia para evaluar la integración activa.
- **006A.X-D02 · Geometría de Primary Button.** Se acepta la corrección de Active dentro de la cobertura verificada de variantes, escalas y preferencias. [Evidencia](experiments/GLOBAL_INTEGRATION_PREVIEW.md#corrección-geométrica-de-active-en-button)
- **006A.X-D03 · Mappings provisionales.** Las asignaciones semánticas de la integración conservan su carácter experimental.
- **006A.X-D04 · Laboratorio de evaluación.** `/lab/integration` reúne componentes compartidos y composiciones para revisar comportamiento, estados y contextos.
- **006A.X-D05 · Validaciones pendientes.** Se preservan F005B5-02, F005B5-05 y las comprobaciones humanas y de plataforma pendientes.

## Task 006A.3.3 · Surface & Content Roles

- **006A.3.3-D01 · Asignaciones de superficie.** Standard Light conserva Background en Neutral/50, Card en blanco y Popover en Neutral/50.
- **006A.3.3-D02 · Responsabilidades independientes.** Background, Card, Popover y Muted se resuelven por separado. La coincidencia de valores admite decisiones tonales independientes.
- **006A.3.3-D03 · Superficie de control.** El nombre provisional `--control-background` referencia directamente Neutral/50 en Standard Light. Dark conserva el color operativo anterior con una declaración independiente.
- **006A.3.3-D04 · Jerarquía de dos tintas.** Neutral/900 y Neutral/700 cubren el contenido principal y auxiliar de Standard Light.
- **006A.3.3-D05 · Contenido auxiliar compartido.** Placeholder, Description e iconografía auxiliar usan inicialmente `muted-foreground`. La función de cada icono y su adyacencia determinan la evaluación contextual.
- **006A.3.3-D06 · Read-only.** Muted conserva esta responsabilidad. La especialización se evalúa en 006A.6.
- **006A.3.3-D07 · Pares contextuales.** Se preservan los pares shadcn/ui. El contenido principal consume el foreground del contexto cuando corresponde. Los controles reutilizan el foreground existente.
- **006A.3.3-D08 · Extensiones aplazadas.** Quedan aplazados los roles de contenido inverso, tintas terciarias, foreground específico de control, superficie de selección desmarcada y otras extensiones pendientes de justificación.
- **006A.3.3-D09 · Neutral Surface Policy.** Los fondos generales y operativos admiten Neutral/50–900, blanco y negro nativos. Los rellenos funcionales y los fixtures conservan las asignaciones de Component Research. La política orienta futuras configuraciones adaptativas. [Contrato y auditoría](architecture/SEMANTIC_ROLE_ARCHITECTURE.md)

## Task 006A.3.7 · Consolidación del contrato semántico

| Bloque | Decisiones previstas | Procedencia |
| --- | ---: | --- |
| A3.1 · Existing Semantic Contract | 8 | Acta original no localizada. El registro conjunto anterior conserva los acuerdos trazables sin asignación individual. |
| A3.2 · Semantic Architecture Alternatives | 9 | Acta original no localizada. Los encargos de integración y consolidación confirman la aprobación del modelo de trabajo. |
| A3.3 · Surface & Content Roles | 9 | Se conservan las nueve entradas anteriores. El encargo 006A.3.7 confirma sus mappings y alcance. |
| A3.4 · Boundary Roles | 5 | Encargo humano 006A.3.7, sección 5. Acta original independiente no localizada. |
| A3.5 · Action Roles | 5 | Encargo humano 006A.3.7, sección 6. Acta original independiente no localizada. |
| A3.6 · Naming & Aliasing | 5 | Encargo humano 006A.3.7, secciones 7–8. Acta original independiente no localizada. |

Las siguientes entradas agrupan instrucciones explícitas del encargo de consolidación. Su numeración identifica el registro de implementación.

### A3.4 · Boundary Roles

1. Asignar Neutral/200 al borde estructural Standard Light.
2. Dar a SelectContent un límite independiente mediante `overlay-border`, con Sand/500 en Standard Light y el valor previo en Dark.
3. Reservar `input` para el límite operativo existente y conservar los límites específicos de acción y track apagado.
4. Conservar Hover, Focus, Disabled e Invalid como responsabilidades separadas, con validación contextual.
5. Auditar límites funcionales y decorativos según SC 1.4.11, preservando la geometría y los límites Maia de otros flotantes.

### A3.5 · Action Roles

1. Conservar las seis variantes, con Primary, Secondary y Link como responsabilidades independientes.
2. Mantener `destructive` para compatibilidad, `destructive-surface` para Button Destructive y los roles separados de validación.
3. Compartir la tinta neutral entre Outline y Ghost y el borde de Outline con su inset de Active.
4. Conservar los rellenos comunes de Hover y Active, el inset, el desplazamiento, el subrayado y la corrección geométrica.
5. Preservar la semántica HTML por intención y las variantes de Badge y demás consumidores Maia.

### A3.6 · Naming & Aliasing

1. Consolidar los seis renombrados sin aliases de migración, con las referencias históricas en su contexto original.
2. Usar `interaction` para valores compartidos de Hover y Active, manteniendo Link y las capas distintas de Selection.
3. Nombrar roles por responsabilidad y marcar las variables internas investigadas con el prefijo privado.
4. Resolver responsabilidades independientes directamente desde su recurso y conservar solo las dependencias funcionales documentadas.
5. Mantener el puente Tailwind, los valores efectivos de Dark y los límites de alcance y precedencia bajo investigación.

Las cinco decisiones de cierre de 006A.X ya figuran en su registro. [Inventario y auditoría](architecture/SEMANTIC_ROLE_ARCHITECTURE.md)

## Task 006A.4 · Surface Context Architecture

| ID | Decisión aprobada |
| --- | --- |
| 006A.4-D01 | Contextual contrast validation |
| 006A.4-D02 | Restricted reference surfaces |
| 006A.4-D03 | Extended context validation |
| 006A.4-D04 | Minimal contextual adaptation |
| 006A.4-D05 | No contextual token proliferation |
| 006A.4-D06 | Portal context preservation |
| 006A.4-D07 | Evidence-based portal architecture |

Registro de los siete enunciados confirmados por el usuario para 006A.4. La selección de la arquitectura requiere revisión humana y validación posterior. [Informe experimental](experiments/PORTAL_CONTEXT_RESEARCH.md)

## Task 006A.5 · Interaction Token Architecture

| ID | Decisión aprobada | Aplicación |
| --- | --- | --- |
| 006A.5-D01 | Pattern-specific interaction feedback | Action, Selection, List Item y Form Control mantienen sus estrategias y asignaciones. |
| 006A.5-D02 | Interaction modality independence | Hover responde al puntero capaz de hover. Highlighted responde a la navegación de la lista, incluido el teclado. La información necesaria está disponible sin Hover. |
| 006A.5-D03 | Accent compatibility | Accent conserva su contrato de compatibilidad con shadcn/ui. |
| 006A.5-D04 | Channel-based state composition | Active puede sustituir Hover en el mismo canal. El valor persistente y los demás canales conservan su responsabilidad. |

## Task 006A.6 · Functional State Architecture

| ID | Decisión aprobada | Aplicación |
| --- | --- | --- |
| 006A.6-D01 | Persistent State Preservation | Se conservan valor y marcas persistentes con interacción y con indisponibilidad. Selection conserva independencia de Action. |
| 006A.6-D02 | Contextual validation independence | El límite y el mensaje de validación son independientes y mantienen las adaptaciones Sand históricas. |
| 006A.6-D03 | Independent Focus representation | Focus conserva su señal con valor, Validación y en patrones deshabilitados que admiten foco. |
| 006A.6-D04 | Shared semantic geometry | Grosor y separación exterior de foco y extensión de la capa Selection son medidas semánticas independientes. |
| 006A.6-D05 | Preserve availability representation | Disabled conserva tintas y límites independientes. Read-only usa Muted y mantiene acceso al valor. |
| 006A.6-D06 | Defer unresolved state specializations | Expanded, Loading, Read-only, recuperación y superficies desmarcadas mantienen la política vigente mientras se completa la evidencia. |

## Task 006A.7 · Component Tokens & shadcn/ui Contract

Auditoría de configuraciones activas completada y pendiente de revisión humana. Se aplica el criterio Constrained Hybrid Role-based Architecture mediante consumo directo de roles y configuraciones locales justificadas. [Auditoría y decisiones de alcance](architecture/SEMANTIC_ROLE_ARCHITECTURE.md#component-token-audit--006a7)

## Task 006A.4 · Decisiones complementarias

| ID | Decisión aprobada | Aplicación |
| --- | --- | --- |
| 006A.4-D08 | Explicit Context Propagation | Transportar explícitamente el contexto efectivo del propietario al contenido portado. |
| 006A.4-D09 | Single source of truth | CSS conserva las asignaciones visuales. React resuelve y transporta identificadores. |
| 006A.4-D10 | Conditional portal adoption | Adoptar por patrón tras demostrar equivalencia funcional y obtener revisión humana. |

## Task 006A.8 · Adaptive Architecture Readiness

| ID | Decisión aprobada | Aplicación |
| --- | --- | --- |
| 006A.8-D01 | Independent preference model | Contraste, legibilidad, densidad, movimiento, contenido e interacción son dimensiones independientes. Color Scheme conserva su proveedor. |
| 006A.8-D02 | Composable presets | Los presets agrupan ajustes sobre los mismos componentes y permiten ajustes por dimensión. |
| 006A.8-D03 | Preference precedence | Resolver por dimensión. Los ajustes individuales modifican el preset y las restricciones del navegador conservan su autoridad. |
| 006A.8-D04 | Multi-mechanism adaptation | CSS mapea los roles visuales, React resuelve preferencias y el navegador y Radix gestionan sus comportamientos. Contenido e interacción requieren evidencia propia. |
| 006A.8-D05 | Shared context propagation | Ámbitos en línea y portales consumen el mismo estado efectivo con resolución local explícita de la composición. |
| 006A.8-D06 | Controlled combinatorial complexity | Validar ejes independientes, combinaciones críticas y restricciones probadas con el mismo conjunto de componentes. |

## Task 006A.9 · Architecture Ratification

| ID | Decisión aprobada | Aplicación |
| --- | --- | --- |
| 006A.9-D01 | Architecture readiness criteria | Evaluar procedencia, roles, superficies, contraste, nombres, estados, geometría, especialización, compatibilidad shadcn/ui, composición y propagación contextual. Distinguir resultados técnicos y humanos. |
| 006A.9-D02 | Conditional ratification | La preparación técnica permite solicitar revisión humana. La ratificación y la adopción de portales dependen de la evidencia y de los hallazgos abiertos. |

[Informe de cierre](architecture/ARCHITECTURE_READINESS_REPORT.md)

## HC.1.4 · Ratificación de High Contrast

| ID | Estado | Decisión |
| --- | --- | --- |
| HC-D01 | Aprobada | Objetivos internos de contraste de la tabla inferior. |
| HC-D02 | Aprobada | HC-B Structural Enhancement combina adaptación cromática, refuerzo selectivo de límites funcionales y estados más claros. Conserva identidad y jerarquía cromáticas y evita añadir ruido visual indiscriminadamente. HC-A y HC-C quedan como referencias históricas. |
| HC-D03 | Aprobada | Disabled mantiene la diferenciación estructural y los objetivos voluntarios de la tabla. Se descarta la opacidad global como solución general. Los hallazgos de Disabled conservan su estado. |
| HC-D04 | Aprobada | Foco de 2 px con separación exterior de 2 px y tratamiento interior en SelectItem. Se descartan 3 px generalizados por su peso visual. Sea/700 sigue siendo un candidato experimental. Continúa la validación de clipping, Focus + Invalid, Focus + Selection, contextos, overlays y portales. |
| HC-D05 | Dirección visual aprobada | Standard y HC-B conservan modelos de Active diferenciados. La creatividad visual y la diferenciación deben respetar los requisitos de accesibilidad. La adopción arquitectónica de las técnicas experimentales corresponde a HC.2. |
| HC-D06 | Aprobada | White, Neutral/50 y Neutral/100 son superficies de referencia para roles y estados aplicables. El soporte de una superficie contextual exige necesidad de producto y validación explícita de combinaciones y estados. Sand/50, /100 y /200 son superficies de estrés. Un resultado bajo la meta interna en Sand se investiga en su contexto. Si la superficie llega a producto, rigen los criterios WCAG aplicables. Se mantiene la Neutral Surface Policy (006A.3.3-D09). |

[Revisión humana y cierre de investigación](research/HIGH_CONTRAST_RESEARCH_REPORT.md) · [Código experimental y evidencia](experiments/HIGH_CONTRAST_LAB.md)

### HC-D01 · Contrast Targets

| Requisito | Standard | High Contrast |
| --- | ---: | ---: |
| Texto normal | 4,5:1 | 7:1 |
| Texto grande | 3:1 | 7:1 |
| Límites operativos | 3:1 | 4,5:1 |
| Indicadores funcionales | 3:1 | 4,5:1 |
| Texto Disabled | 4,5:1 | 4,5:1 |
| Indicadores Disabled | 3:1 | 3:1 |

WCAG 2.2 exige 4,5:1 y 3:1 para texto normal y grande en 1.4.3 (AA), y 7:1 y 4,5:1 en 1.4.6 (AAA), respectivamente, según aplicabilidad y excepciones. El criterio 1.4.11 (AA) exige 3:1 para información visual necesaria de controles y estados frente a colores adyacentes, cuando aplica. Disabled adopta metas voluntarias para componentes inactivos, que están exentos en esos criterios. High Contrast eleva las metas de texto grande y señales funcionales. El objetivo textual de 7:1 por sí solo resulta insuficiente para declarar conformidad AAA de la experiencia. La percepción de estados, el contraste entre estados y la composición contextual requieren comprobaciones específicas. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### HC-D05 · Interaction State Differentiation

| Característica | Standard | High Contrast |
| --- | --- | --- |
| Fondo Active | Fondo Hover | Fondo Active específico |
| Inset o pintura | Sombra interior existente | Relleno completo |
| Desplazamiento | 1 px | Ninguno |
| Escala | Ninguna | 0,98 visual |
| Área interactiva y geometría de foco | Preservadas | Preservadas |

Se descartan el desplazamiento de 2 px en HC-B por percibirse confuso y poco natural, la escala de la caja interactiva por su efecto sobre hit area y foco y White como respaldo genérico por la pérdida de continuidad cromática. Se conserva la tinta de origen si cumple la meta y se invierte dentro de su familia cromática cuando corresponde. [Técnicas de pintura, transiciones, tacto y preferencias](experiments/HIGH_CONTRAST_LAB.md#decisiones-y-alcance-histórico-de-hc13)

### HC.1.3 · Convergencia cromática selectiva

HC.1.4 ratifica el refinamiento de HC.1.3. Destructive comparte Terracota/100 con Terracota/600 en Default. Standard Light usa Terracota/400 con Terracota/50 en Hover y Active. HC-B usa Terracota/500 en Hover y Terracota/700 en Active, ambos con Terracota/50. Button aplica fondo e inversión de tinta en el mismo cambio de estilo mediante pintura privada en cada ámbito.

Ghost pasa de Neutral/100 a Neutral/200 en Hover, Active y Expanded de Standard Light. HC-B usa Neutral/300 para Hover, con una pareja específica para Active. La progresión mejora la diferenciación en superficies neutras, recupera Hover sobre `muted` y evita especializaciones contextuales innecesarias. Ambos modelos de Active se conservan. Las observaciones de Sand/100 y Sand/200 siguen abiertas. [Ratios y consumidores](experiments/HIGH_CONTRAST_LAB.md#hc13--refinamiento-cromático-de-standard-light)


## HC.2.1d y HC.2.2 · Ratificación de arquitectura y dimensiones

| ID | Dirección ratificada |
| --- | --- |
| HC-AD01 | Reutilizar el contrato semántico existente. |
| HC-AD02 | Resolver las parejas Active mediante configuración privada de Button. |
| HC-AD03 | Preservar el rol de Primary Active Inset como sombreado. |
| HC-AD04 | Reutilizar la tinta privada de interacción Destructive cuando sea viable. |
| HC-AD05 | Explorar un refuerzo privado compartido de límites operativos. |
| HC-AD06 | Evaluar la envoltura visual y la escala exclusiva del relleno, con preferencia por la envoltura si preserva la composición. |
| HC-AD07 | Mantener Motion independiente de Contrast. |
| HC-AD08 | Investigar las dimensiones de Selection antes de asignarles una responsabilidad adaptativa. |
| HC-GD01 | Adoptar las dimensiones Balanced. |
| HC-GD02 | Integrar Balanced como Shared Foundations. |
| HC-GD03 | Conservar y ampliar Switch Small. |

El encargo HC.2.3–4 ratifica estas direcciones. La técnica de escala del relleno queda como candidata funcional para la revisión visual de HC.2.5. [Implementación y evidencia](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md)


## HC.2.5 · Revisión humana y refinamientos

La revisión inicial aprobó componentes compartidos, preferencias adaptativas, composición contextual y Balanced Selection Geometry. La escala Active y los portales se aprobaron con observaciones. HC-AD06 adoptó Surface-only scale y se compararon 0,98 / 0,96 / 0,94. Se ensayó 0,94 en la implementación antes de la ratificación.

La observación de portales trasladó el segundo trazo de SelectContent al exterior para despejar la pintura de los ítems. Se ensayó un outline exterior de 1 px con desplazamiento 0, sobre el borde base de 1 px. [Comparativa y evidencia](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md#hc25--revisión-humana-y-refinamiento)

## HC.2 · Ratificación y cierre

La revisión humana del 14 de diciembre de 2026 ratificó HC.2. Button Active se cerró con Surface-only scale a 0,94, texto e iconos al 100 %, transición de 120 ms y compensación geométrica de la cara en botones anchos y altos. SelectContent conserva su borde base de 1 px y un outline exterior de 1 px. Balanced Selection Geometry pasa a Shared Foundations. Se ratifican 50 primitivos, 58 roles públicos cromáticos y tres tokens consolidados de geometría adaptativa, con independencia entre Contrast, Color Scheme, Legibility y Motion. FHC14-01 y los demás hallazgos en seguimiento conservan su estado. [Evidencia final de HC.2.5](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md#cierre-de-hc2--14-de-diciembre-de-2026)

## HC.3.2 · Integración contextual

La ruta /demo/chat compone el sistema compartido con un motor determinista en memoria. Los cambios de contraste y movimiento usan el resolver de 006A. El esquema lo gestiona el proveedor existente del documento. Los portales de Radix conservan el binding compartido. Los patrones locales de historial, scroll y estados del chat se registran para revisión contextual. [Auditoría y escenarios](research/CONTEXTUAL_PRODUCT_INTEGRATION.md)

La evaluación contextual de HC.3 revisa HC-AD06 y fija **0,96** como escala compartida de la cara de Button Active en High Contrast Light. Se conservan la transición de 120 ms, el texto y los iconos al 100 % y la compensación geométrica. El Playground y las acciones convencionales del chat consumen este valor compartido. High Contrast Lab ofrece 0,94 y 0,98 como alternativas históricas. La ratificación de HC.2 y el estado de los hallazgos históricos se mantienen. [Refinamientos contextuales](research/CONTEXTUAL_PRODUCT_INTEGRATION.md#refinamiento-de-interacción)

## HC.3.3A · Active en la navegación del historial

Las filas de historial representan navegación con selección persistente. En High Contrast Light fijan la escala privada de la cara en **1**. La fórmula compartida resuelve la compensación a 0 px en los dos ejes de Ghost. La fila presenta el relleno y la tinta de Active y conserva check, foco y click nativo. La decisión se aplica a la composición del historial con cualquier ancho. [Auditoría técnica](research/CONTEXTUAL_ACCESSIBILITY_REPORT.md)

## HC.3.4 · Cierre de High Contrast y estrategia de publicación

La revisión experta HC.3.3B ratifica el diseño y la integración contextual de High Contrast Light. Se cierra la ingeniería del alcance implementado con la evidencia de HC.3.3A. Las decisiones HC.1–HC.3 y las alternativas descartadas conservan su trazabilidad. [Resultado de revisión experta](research/CONTEXTUAL_ACCESSIBILITY_REPORT.md#hc33b--revisión-experta) · [Resumen de cierre](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md#hc34--cierre-y-preparación-para-beta)

Se prioriza completar el diseño y la implementación técnica de Standard, High Contrast y Low Cognitive Load para la primera beta pública. La validación con participantes se realizará después del lanzamiento, aprovechando la visibilidad del proyecto para facilitar la captación y el feedback. La aprobación experta mantiene los hallazgos abiertos en seguimiento. Una barrera confirmada que impida completar una tarea esencial bloquea la publicación hasta su resolución o hasta disponer de una alternativa accesible. [Plan del proyecto](PROJECT_BRIEF.md#estrategia-para-la-primera-beta) · [Registro de hallazgos](audit/FINDINGS.md#hc34--clasificación-para-beta)

## LCL.1 · Ratificación de la dirección

| Decisión ratificada | Alcance |
| --- | --- |
| **LCL-AD01** | Low Cognitive Load se configura como Experience Preset sobre el sistema compartido. |
| **LCL-AD02** | Structured Clarity orienta la exploración hacia la comprensión, la explicitud y la organización de la atención. |
| **LCL-AD03** | Se consolida la responsabilidad de Legibility y se autoriza explorar Presentation. El contrato de Presentation y los valores de Legibility requieren revisión posterior. |
| **LCL-AD04** | La exploración se acota a las tareas y composiciones necesarias para preparar la beta. |

## LCL.2 · Exploración funcional

El preset experimental asigna `enhanced` a Legibility y `explicit` a Presentation. Los ajustes individuales tienen precedencia sobre el preset y los defaults. Durante la exploración inicial, cada pantalla conservaba sus ajustes experimentales mientras estaba montada. Contrast, Color Scheme y Motion conservan sus propios mecanismos. La reducción de movimiento del sistema conserva precedencia. Legibility diagnóstica sigue disponible en Integration Lab.

`enhanced` aplica interlineado 1,65, medida máxima de 65ch y separación de párrafos de 1em en lectura identificada. Playground la aplica a las instrucciones y el resultado del formulario. El chat la aplica a los mensajes y a la lectura de las respuestas. Se mantiene la familia Atkinson Hyperlegible Next y el tamaño y tracking de partida. Los controles, metadatos, ayudas y errores conservan su tratamiento.

Presentation se ensaya en el resolver con `standard` y `explicit`. El chat muestra texto junto a los iconos de Copiar, Regenerar, Útil y No útil, y conserva Enviar y Detener generación en ambas configuraciones. Playground utiliza Volver al inicio como muestra. La exploración inicial ofrecía un control de composición estructurada propio en cada pantalla. El formulario agrupa datos de solicitud y preferencias de contacto, vincula el error con Nombre y mantiene la validación nativa. El chat modifica la separación entre turnos, la jerarquía de secciones y la separación de acciones. El historial plegable está disponible con todas las preferencias.

Para reproducir la comparación granular, abrir **Exploración Low Cognitive Load** en el Playground. Comparar Estándar/Estándar, Mejorada/Estándar, Estándar/Explícita y Mejorada/Explícita sobre el mismo formulario. Con ambos selectores en «Según preset», activar el preset reproduce la cuarta combinación. Mantener la composición fija durante esa comparación y activarla después. Validar Nombre vacío y recuperarlo y recorrer el formulario con teclado. Repetir con High Contrast Light y 320 CSS px. La revisión conjunta en el chat sigue el procedimiento de LCL-AD05.

Quedan pendientes la intensidad tipográfica, la idoneidad de 65ch por consumidor, la agrupación y los espacios de cada composición, y la conveniencia de consolidar Presentation y sus nombres. WCAG 2.2 fija las condiciones de compatibilidad para reflow y espaciado personalizado. COGA aporta orientaciones complementarias para etiquetado y estructura. Los valores y patrones ensayados son hipótesis de diseño. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [W3C Making Content Usable](https://www.w3.org/TR/coga-usable/) · [Hallazgos](audit/FINDINGS.md#lcl2--exploración-funcional)

La validación de producción en Windows completó lint, typecheck y build. Chrome 158 aprobó 102 pruebas, 97 de regresión y cinco de LCL.2. Edge 159 aprobó las ocho comprobaciones dirigidas en la ejecución final aislada. Las pruebas nuevas cubren el preset y sus overrides, 320 CSS px, espaciado personalizado, teclado, recuperación y estados conservados, High Contrast Light, Dark provisional y emulación de movimiento reducido y Forced Colors. [Pruebas de LCL.2](../tests/validation/low-cognitive-load.spec.mjs)

### LCL-AD05 · Unified Cognitive Experience Configuration

**Ratificada para la beta.** Low Cognitive Load se ofrece en el chat como un único Experience Preset, bajo el nombre provisional «Lectura y comprensión». Agrupar las adaptaciones candidatas facilita la configuración y evita mantener controles públicos y capas de configuración adicionales. Contraste, Movimiento y Esquema de color siguen siendo preferencias independientes. La personalización cognitiva granular queda como investigación post-beta y el Playground conserva la comparación experimental.

El resolver compartido conserva la precedencia de los ajustes solicitados sobre el preset y los valores predeterminados. La reducción de movimiento del sistema conserva prioridad. El preset asigna `enhanced` a Legibility, responsable de los ajustes de lectura, y `explicit` a Presentation. En el chat, Presentation activa las etiquetas visibles de las acciones y la composición estructurada de mensajes, secciones y acciones. Los portales conservan el binding compartido para contraste, legibilidad y movimiento. Al desactivar el preset, el resolver recupera los valores cognitivos estándar y mantiene los ajustes de las otras preferencias.

Para la revisión conjunta, abrir `/demo/chat` y usar **Preferencias → Lectura y comprensión** para alternar «Estándar» y «Activada» en «Taller en la biblioteca». Comparar interlineado, medida, separación de turnos, jerarquía y etiquetas. Con un borrador y una valoración activos, plegar el historial, alternar la opción con teclado y cerrar con Escape. Verificar que se conservan el hilo, el borrador, la valoración y el historial plegado. Repetir en esquema Claro con High Contrast, con movimiento reducido del sistema y a 320 CSS px. Valorar y regenerar una respuesta para comprobar las acciones.

El nombre visible y las adaptaciones agrupadas quedan sometidos a revisión humana de la candidata. El efecto sobre la carga cognitiva requiere investigación con participantes.

La candidata pasó lint, typecheck y build en Windows. Playwright aprobó 102 pruebas en Chrome sobre la compilación de producción. Las seis comprobaciones dirigidas, incluido el caso ampliado de conservación de scroll y propagación al menú de modelos, pasaron en Chrome y Edge. [Pruebas del preset](../tests/validation/low-cognitive-load.spec.mjs) · [Regresión del chat](../tests/validation/chat-demo.spec.mjs)

## LCL.3 · Consolidación y validación

Se mantienen LCL-AD01 a LCL-AD05. La revisión experta de la candidata agrupada fue favorable y describió una mayor coherencia percibida en el chat. La beta adopta la configuración revisada y conserva los valores vigentes en el código. Sigue pendiente evaluar con participantes el efecto sobre la comprensión y la carga cognitiva, y la necesidad de personalización granular.

El preset único conserva la decisión de descartar Presentation como preferencia independiente en la beta. El control de comparación granular se retira de los componentes adaptativos compartidos y se ubica junto a su único consumidor, el Playground. Los overrides conservan cobertura de precedencia y siguen disponibles para investigación, junto con los fixtures diagnósticos existentes. La tipografía y los patrones de composición conservan el alcance de sus consumidores actuales. [Arquitectura, valores y consumidores](architecture/SEMANTIC_ROLE_ARCHITECTURE.md#lcl3--responsabilidades-de-low-cognitive-load)

La validación usa WCAG 2.2 para comprobar contraste, teclado, foco, nombres accesibles, espaciado y reflow en los casos cubiertos. Making Content Usable orienta la revisión de etiquetas, estructura y recuperación. La evidencia se acota a la revisión experta descrita y las configuraciones evaluadas. Los riesgos de publicación vinculados a Select siguen abiertos. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Making Content Usable](https://www.w3.org/TR/coga-usable/) · [Hallazgos](audit/FINDINGS.md#lcl3--consolidación-y-validación)

El cierre del alcance de diseño e ingeniería de LCL.3 se evalúa por separado de la decisión de publicación. La interoperabilidad de Select con tecnología de asistencia conserva su criterio de escalado de HC.3.4.

Validación de producción en Windows. Lint, Typecheck y Build aprobados, 102 pruebas de regresión aprobadas en Chrome con un worker y 9 pruebas dirigidas aprobadas en Edge. La repetición de Chrome completó ambos recorridos de teclado a 320 CSS px tras ampliar la espera del estado final de la respuesta simulada. [Regresión del chat](../tests/validation/chat-demo.spec.mjs) · [Pruebas del preset](../tests/validation/low-cognitive-load.spec.mjs)

## LCL.4B · Recomendación provisional sobre Select

Se mantienen las decisiones vigentes de componentes compartidos, preferencias y [propagación en portales](architecture/ARCHITECTURE_READINESS_REPORT.md). La [ronda de NVDA](research/NVDA_VALIDATION_REPORT.md) permite completar la tarea observada y deja abierta la navegación virtual. Se recomienda conservar provisionalmente [Radix Select y su portal](../components/ui/select.tsx). Esta recomendación queda sujeta a revisión humana.

| Alternativa aplazada | Riesgo y condición para reconsiderarla |
| --- | --- |
| Sobrescribir `aria-selected` o añadir anuncios ARIA | Puede contradecir la gestión interna de Radix y duplicar mensajes. El diagnóstico de LCL.4A recoge la motivación de compatibilidad con VoiceOver. Si se reproduce una barrera común, comparar primero una corrección upstream y verificar anuncios en las AT afectadas. |
| Añadir captura o restauración de foco, ocultación adicional o mover el portal | Podría interferir con Escape, el retorno, la modalización y las preferencias heredadas. Si se reproduce una fuga, aislar primero el contexto comparando Canal y Modelo, destino y composición con Dialog. |
| Sustituir la primitiva por un select nativo u otro patrón | Exige revisar teclado, integración con formularios, estilos y estados en todos los consumidores. Evaluar una alternativa accesible si persiste una barrera esencial y someter cualquier cambio estructural a revisión humana. |

La clasificación de impacto se mantiene en [FINDINGS](audit/FINDINGS.md#lcl4b--seguimiento-con-nvda).

## BR.1 · Decisiones humanas del 15 de diciembre de 2026

> **Actualización PC.1.** Queda sustituido el requisito de incorporar Standard Dark antes de publicar. High Contrast Dark también queda fuera de la v1. Se conserva a continuación la decisión original.

Se retira definitivamente D sin sustitución. Hay que corregir las inconsistencias de contraste, completar las validaciones técnicas y manuales del alcance e incorporar Standard Dark antes de publicar. High Contrast Dark entra en la propuesta, condicionado a viabilidad técnica y revisión de diseño posteriores. Se mantienen provisionalmente Radix Select y la arquitectura de portales. La publicación requiere aprobación humana explícita. [Consolidación](research/BETA_FOUNDATION_CONSOLIDATION.md)

## PC.1 · Public Launch Strategy

Decisiones del autor del 15 de diciembre de 2026. Fase completada. La [estrategia de lanzamiento](PUBLIC_LAUNCH_STRATEGY.md) rige la comunicación pública y sustituye la secuencia de lanzamiento de BR.1 y los informes de preparación para beta.

- **Posicionamiento.** Presentar un sistema de diseño adaptable y una investigación abierta. Partir de necesidades humanas y mostrar las decisiones sistémicas que las abordan. La IA asiste al diseñador. La identidad propia mantendrá visible la autoría. La propuesta conceptual sigue abierta.
- **Prioridad profesional y divulgativa.** Dirigirse primero a diseño de producto, sistemas, liderazgo y contratación. Construir el caso de portfolio, compartir aprendizajes y valorar conversaciones, feedback, contactos y oportunidades durante 60 días.
- **Alcance.** Standard Light y High Contrast Light combinables con Low Cognitive Load, Component Playground, Research Labs, chat simulado, documentación pública y feedback. Se aplaza todo Dark Mode. Se conserva la decisión cromática de BR.2B para investigación futura.
- **Experiencia y canales.** Priorizar la exploración mediante Discovery, Exploration y Research. Usar inglés en la experiencia pública y español o inglés en la comunicación personal. Concentrar la difusión en website, portfolio, LinkedIn personal, GitHub y conversaciones directas.
- **Evidencia.** Separar hipótesis, resultados técnicos, limitaciones e investigación con participantes. Evitar garantías universales, certificaciones por modo, beneficios cognitivos sin demostrar e inferencias sobre visitantes a partir de sus ajustes.
- **Transición.** Continuar con PC.2 según el plan orientativo de seis semanas. Limitar cualquier reapertura técnica a barreras esenciales de accesibilidad, errores funcionales o impedimentos de comprensión y uso. Se mantienen los riesgos documentados, la revisión del alcance público y la aprobación humana explícita antes de publicar.

## PC.2.4a ? Sepia Visual Lab

El autor adopta Sepia ? An Adaptive Design System y la direcci?n ?Coherence without uniformity?. Los estudios gr?ficos quedan abiertos. Se a?sla el [laboratorio](SEPIA_VISUAL_SYSTEM.md) en /lab/sepia. Un motor determinista com?n y JSON v1 permiten comparar reglas. SVG mantiene vectores editables y Canvas solo rasteriza PNG. Para conservar la independencia de las preferencias se resuelven primitivos crom?ticos en el gr?fico y roles sem?nticos en la interfaz.

### Definici?n de bordes y pigmentaci?n

JSON v2 conserva la lectura de v1. El aspecto se calcula despu?s de la geometr?a para permitir comparaciones con semilla fija. El desenfoque se expresa respecto al lado corto para conservar su escala relativa. La reutilizaci?n de filtros SVG y la agrupaci?n de cambios limitan el coste de Individual. [Detalles y l?mites](SEPIA_VISUAL_SYSTEM.md).

### PC.2.4a · Contornos definidos

Por decisión del autor se retira el desenfoque. JSON v3 conserva la multipigmentación y admite los estudios v1 y v2 sin aplicar filtros.

## PC.3.2b · Sepia y experiencia pública · 16 de diciembre de 2026

El autor aprueba **Sepia** (Sepia Design System), el descriptor «An adaptive design system.» y el tagline «One interface. Different ways to interact.». Concepto creativo **Coherence without uniformity**. Filosofía **Human Diversity + Adaptability**. Human Agency es el beneficio investigado y Open Research la metodología. Falta la comprobación jurídica del nombre.

La dirección Humanism × Computation × Nature interpreta los patrones adaptativos de las sepias con un lenguaje generativo, orgánico y paramétrico. Se conservan color y tipografía del sistema, wordmark estable y autoría personal visible en el footer. PC.2.4b, selección de composiciones, aplicaciones gráficas, refinamiento del wordmark y cierre visual quedan pospuestos. Visual Lab permanece interno con JSON v3 y sin blur.

Se aprueba una [Home funcional](PUBLIC_EXPERIENCE.md) que demuestra antes de explicar. Primero Playground y Product Demo, después Research y Documentation. About, Accessibility, Feedback y GitHub completan los recorridos. La beta combina Standard Light o High Contrast Light con Structured Clarity (Low Cognitive Load) y movimiento reducido. Esto sustituye las previsiones de Dark de BR.1 y BR.2B. La candidata requiere revisión humana y autorización expresa antes de publicar.

## 16 de diciembre de 2026 · Public App Shell e idioma

La [experiencia pública](PUBLIC_EXPERIENCE.md) comparte cabecera, pie y acceso a Preferencias desde el layout. Investigación sigue como sección de Home. El chat conserva el control del historial en su barra contextual y cede espacio a la navegación común. Se aplica el alcance claro de la beta también al acceso directo, retirando el selector oscuro provisional del chat. Los laboratorios internos conservan su composición independiente.

Se reutilizan Dialog, PreferenceSession, PreferenceContext, LocalCompositionContext y resolvePreferences. El panel global refleja la solicitud del visitante y comunica la prioridad del movimiento reducido del sistema. La exploración del Playground puede sobrescribir localmente cada dimensión sin escribir en la sesión. Los portales siguen el ámbito que los abre.

El selector de idioma se traslada al pie compartido para mantener la cabecera compacta y el mismo orden de navegación en las tres rutas. Se reutiliza Select del sistema de diseño con nombres en su propio idioma y portal adaptativo. La necesidad de recordar la elección entre visitas justifica guardar únicamente el código es o en en sepia.language. El almacenamiento local evita enviar esta elección al servidor, a cambio de aplicar el idioma guardado tras la hidratación. Se mantiene una alternativa en memoria si el almacenamiento está bloqueado. Las preferencias adaptativas permanecen en memoria.

La landing mantiene la investigación dentro de Home y enlaza a sus ejemplos. El proveedor de temas queda limitado al layout de los laboratorios para que una elección anterior del navegador no altere las páginas públicas.

## 17 de diciembre de 2026 · PC.3.3a · Explorar

Aprobada la consolidación en Home, Explorar y Demo. El wordmark lleva a Home. El Playground aporta la base funcional de Explorar. Documentación e investigación acompañan a los ejemplos. Foundations explica decisiones compartidas, Components reúne los controles y Research conserva el relato transversal. Los laboratorios mantienen sus rutas internas y sus matrices quedan fuera de la navegación pública.

La [candidata](PUBLIC_EXPERIENCE.md) usa un documento con anclas para mantener montados controles, valores, portales y ajustes al consultar evidencia. Crear rutas por ficha exigiría decidir cómo transportar ese estado y actualizar isPublicPath y metadatos. Se aplaza hasta que el volumen de contenido lo justifique. El coste actual es una página larga. Se conserva el resolver compartido, la sesión global, el idioma en el pie y el alcance Light.

Pendientes de revisión humana el índice responsive, los textos bilingües y la profundidad de Checkbox antes de extender la plantilla. La beta no incluye referencia exhaustiva, buscador ni instalación. Quedan pendientes el cierre gráfico, la validación con participantes y tecnologías de asistencia, la apertura del repositorio y la decisión sobre la raíz.

### Simplificación de los controles de Explorar

La configuración pública se limita a contraste, Structured Clarity y movimiento. Los controles locales usan las mismas dimensiones y heredan cada valor de la sesión hasta que se modifica. La presentación explícita determina también la composición del formulario. Se retiran los selectores granulares de diagnóstico de la página pública. El resolver conserva sus capacidades internas.

Las fichas bilingües cubren los doce ejemplos existentes. La revisión editorial prioriza comportamientos observables y preguntas concretas. Las referencias a pruebas con tecnologías de asistencia se limitan al contexto estudiado.

## 17 de diciembre de 2026 · PC.3.6 · Aprobación editorial

El autor aprueba la arquitectura de [PC.3.6a](EXPLORE_EDITORIAL_INVENTORY.md) con cuatro áreas, ocho fundamentos y trece temas de investigación en una sola experiencia. Se adoptan profundidad progresiva, índices secundarios y fragmentos independientes del idioma. Distinguir especificación vigente, historia, evidencia, hipótesis y límites. Los laboratorios permanecen internos.

Se sustituye la recomendación de publicar una selección de tokens. La documentación permitirá consultar el inventario completo del contrato público vigente. Separar variables privadas, valores derivados, compatibilidad y experimentos. Priorizar extracción reproducible y registro de responsabilidades. Preparar la futura librería de Figma sin construir aún sincronización ni un analizador general de cascada.

La [muestra PC.3.6b](EXPLORE_EDITORIAL_SAMPLE.md) se limita a Color, Checkbox, contraste contextual y validación relacionada. La solución visual y su implementación quedan pendientes de revisión humana. PC.3.6 continúa abierta y sin autorización de publicación.

## 17 de diciembre de 2026 · PC.3.6b.2 · Foundations

El autor considera adecuada la muestra vertical como base para los ocho fundamentos y solicita navegación jerárquica contextual, descripciones funcionales y comparaciones simultáneas. La [candidata local](EXPLORE_FOUNDATIONS_DOCUMENTATION.md) conserva la página única y amplía la extracción existente. La revisión de la implementación sigue pendiente. Sin cambios en el contrato de diseño, publicación, apertura del repositorio ni inicio de PC.3.6c.


## BR.2B · Standard Dark D como esquema cromático

Decisión de diseño del 15 de diciembre de 2026. Standard Dark comparte la geometría, los gestos, el foco, el movimiento y los estados de Standard Light. Se descartan los overrides experimentales de Active y Disabled porque modificaban la interacción al cambiar de esquema. El [mapping D](research/STANDARD_DARK_D.md) sustituye los valores provisionales de Dark. La elevación tonal y Outline Sand/400 siguen sujetos a revisión visual. High Contrast Dark queda fuera de esta intervención.

### BR.2B · Refinamiento cromático para revisión visual

Candidata de diseño autorizada para comprobación web el 17 de diciembre de 2026. Background Neutral/800, Secondary Sand/500 con Hover y Active Sand/400 e inversión de tinta a Sand/900, y perimeter Invalid Terracota/300 por contraste contextual. Se conserva la tinta de mensaje y la arquitectura compartida. Los valores experimentales de Card y Popover y las State Layers siguen sujetos a revisión perceptiva. No implica aprobación para publicar ni cierre de Standard Dark. [Mapping y evidencia](research/STANDARD_DARK_D.md#refinamiento-para-revisión-visual--17-de-diciembre-de-2026)

### BR.2B · Inset de Active en Dark

Candidata de revisión visual: Primary Sea/600, Secondary Sand/800 y Ghost Neutral/900. Roles independientes para los dos últimos, con pintura de Light sin cambios. Primary y Ghost no alcanzan la meta previa de 3:1 frente al relleno de Active; permanecen explícitamente abiertos para revisar la eficacia perceptiva del feedback, sin declarar conformidad ni ratificación. [Evidencia](research/STANDARD_DARK_D.md#inset-de-active--revisión-visual)

**Ajuste posterior:** Secondary Active inset Sand/600, en sustitución de Sand/800. Contraste 2,45:1 frente a Sand/400, por debajo de la meta previa de 3:1. Candidata visual, no ratificación.

### BR.2D · Profundidad y contraste durante la pulsación

La candidata usa un inset inferior claro de 2 px y eleva 1 px el contenido en Standard Dark. Light mantiene la señal superior y el desplazamiento hacia abajo. Los tokens de dirección se comparten con Dark Lab. Se preservan el padding compensado, Link y la supresión de movimiento. El marcador táctil existente complementa la pseudoclase nativa en las cinco variantes. En High Contrast Light, Active resuelve el fondo y la tinta de Secondary incluso al coincidir con Hover y movimiento reducido. La consolidación queda pendiente de [revisión visual](research/STANDARD_DARK_VALIDATION_REPORT.md).


### BR.3 · High Contrast Dark experimental · 18 de diciembre de 2026

Background Neutral/900 es la decisión de diseño inicial. Se ensaya el resto del [mapping de cuatro configuraciones](research/HIGH_CONTRAST_DARK_REPORT.md) mediante ámbitos de esquema y contraste y el patrón HC compartido de cara al 96 %. Se conservan las asignaciones anteriores, se vinculan los literales existentes a primitivos y se unifican las tintas de interacción de Button y Badge. Card y Popover de Standard Dark quedan aislados como muestras experimentales exactas. Requieren decisión humana la jerarquía tonal, las inversiones de Active, las capas de selección y la lectura de señales simultáneas. Sin cierre de diseño ni autorización de publicación.

### BR.3A · Progresión de acciones HC Dark · 18 de diciembre de 2026

Se aprueban Secondary Sand 700 → 600 → 300, Destructive Terracota 600 → 500 → 200 y Outline transparente → Sand 600 → 200. Las tres invierten a tinta 900 de su familia en Active. En ambos esquemas HC el borde semántico de Outline alimenta la cara pulsada y la tinta es privada. Destructive separa ambos roles privados del borde de error. Se conserva la pintura HC Light y la geometría compartida. Queda abierta la [distinción de Invalid durante la pulsación](research/HIGH_CONTRAST_DARK_REPORT.md#br3a--adyacencias-y-revisión-visual).

## BR.4 · Integración local · 18 de diciembre de 2026

En Preferencias globales, Claro y Oscuro se combinan con Standard o High Contrast y con Structured Clarity (Low Cognitive Load). Cada visita empieza en Claro, independientemente del sistema y del tema almacenado. La navegación interna conserva el esquema en memoria. Al recargar se restablece Claro. La decisión del autor sustituye la exclusión pública de Dark. El esquema se propaga por LocalCompositionContext a los portales. Los laboratorios mantienen ThemeProvider.

BR.2 y BR.3A fijan los fondos Neutral/800 y Neutral/900, el inset inferior de Standard Dark y las progresiones de Secondary, Destructive y Outline en High Contrast Dark. Los scripts verifican 110/110 y 116/116 objetivos respectivamente. Siguen pendientes la percepción de pulsaciones breves, las pruebas con participantes, tecnología de asistencia y otros motores.

## 20 de diciembre de 2026 · Sistema e Investigación

Conservar / para el sistema mantiene los enlaces y el estado de trabajo durante la consulta de fundamentos, tokens y componentes. /research separa el relato y sus evidencias. La migración de fragmentos antiguos se resuelve en cliente. La consulta de esquema en Tokens es independiente del esquema global. Se conserva el contrato de sesión BR.4 y se documentan sus límites en [Experiencia pública](PUBLIC_EXPERIENCE.md). La revisión no implica aprobación de publicación.

## 21 de diciembre de 2026 · Home editorial

La portada conserva seis bloques en ES y EN. Presenta la adaptación desde la tarea, compara los estados antes de pasar al chat y ofrece tres entradas editoriales sin enlaces individuales. Cada bloque de Interacción e Investigación comparte un único destino /research entre sus ejemplos. El cierre identifica a Fran Valero, los límites de la validación y el estado de publicación. [Recorrido y fuentes](PUBLIC_EXPERIENCE.md#home--21-de-diciembre).

Las casillas inertes reproducen la pintura de component-states.css según SELECTION_LAB y SEMANTIC_ROLE_ARCHITECTURE. La comparación de Disabled ilustra HC-D03 mediante el Input histórico con opacidad y el actual. La observación de contexto remite a la revisión de Active en HC.2.5, HC.3.2 y HC.3.3A. Ninguna muestra acredita eficacia perceptiva. Se mantienen los contratos compartidos y la política de sesión.

## Research · Dirección editorial · 21 de diciembre de 2026

El autor aprueba un caso de estudio bilingüe continuo en seis grupos y trece estudios. El recorrido parte de la información que se debe preservar al interactuar y llega hasta la autonomía de las personas como pregunta abierta. La comparación de alternativas, los resultados técnicos, el criterio del diseñador y las observaciones humanas se distinguen de las hipótesis. Las limitaciones decisivas permanecen visibles.

Se conservan los fragmentos y el contrato adaptativo. Las variantes históricas de pulsación y la separación experimental de Legibility y Presentation se acotan a ejemplos locales. No se crean preferencias ni tokens públicos. La reconstrucción de Select conserva la clasificación de F005B5-02 / F006A6-03 y F006A33-02. El cierre no anticipa publicación ni destinos de contacto. [Recorrido y fuentes](PUBLIC_EXPERIENCE.md#research--21-de-diciembre-de-2026).

## 23 de diciembre de 2026 · RR.2.1 · Historial y publicación

El autor ratifica que la primera beta comenzará un historial Git independiente en el futuro repositorio `sepia`. El repositorio original permanece privado e intacto como archivo de investigación y desarrollo; no se reescriben commits ni se copian ramas, objetos Git, PR o historial. La candidata se exportará desde archivos versionados revisados, conservando documentación, evidencia histórica, atribuciones y límites. No se fabrican commits intermedios. El nuevo repositorio será la fuente de verdad tras el lanzamiento; no se mantendrán dos líneas de desarrollo. Usar identidad de commit noreply verificada y confirmar licencia, enlaces y revisión final antes de abrir o publicar. Se mantiene acceso directo a los laboratorios con noindex; noindex no restringe el acceso.

## 23 de diciembre de 2026 · RR.2.2 · Documentation & Reference Audit

El autor aprueba la revisión de referencias públicas y el renombrado selectivo en docs: PC.3.6a → EXPLORE_EDITORIAL_INVENTORY, PC.3.6b → EXPLORE_EDITORIAL_SAMPLE, PC.3.6b.2 → EXPLORE_FOUNDATIONS_DOCUMENTATION y PC.3.6c → EXPLORE_RESEARCH_DOCUMENTATION. Los identificadores y las condiciones históricas se conservan dentro del contenido. Se actualizan referencias y mapa documental; sin reestructuración de carpetas ni modificación de comportamiento. Los enlaces públicos a GitHub quedan pendientes del destino accesible en RR.4.

## 23 de diciembre de 2026 · RR.2.3 · Licencias y atribución

El autor ratifica MIT para el software original, CC BY 4.0 para investigación y documentación originales, reserva de los elementos de identidad de Sepia y conservación de las licencias de terceros. La separación explícita de alcance se recoge en [LICENSE-CONTENT](../LICENSE-CONTENT.md); [LICENSE](../LICENSE) contiene el texto MIT y [THIRD_PARTY_NOTICES](../THIRD_PARTY_NOTICES.md) conserva avisos originales y el inventario de dependencias directas. El motor Living Patterns queda bajo MIT, no así los tres SVG exportados de identidad. No se restringe la generación independiente de patrones ni se afirma registro de marca. El README público en inglés introduce el proyecto, la investigación, la ejecución, límites, contribución y licencias; enlaces externos de lanzamiento y feedback pendientes de confirmación. No se autoriza apertura o publicación.

## 23 de diciembre de 2026 · RR.2 · Feedback y destino público

El autor aprueba GitHub Issues para incidencias y accesibilidad, Discussions para propuestas e investigación, y LinkedIn personal para contacto profesional (perfil confirmado por el autor). Se elige subdominio gratuito de Vercel, pendiente de nombre exacto. Los formularios mínimos no solicitan información sensible y admiten ES/EN. Se prepara los metadatos de la candidata con noindex para todas las rutas hasta RR.4; se conserva noindex de laboratorios tras publicar. Se añade preview de marca derivada de Living Patterns y favicon con inicial del wordmark; se conserva el diseño visual de las páginas. La activación material de los canales, definición de canonical y publicación requieren revisión y autorización.

## RR.2 · Integración en el repositorio de desarrollo

El autor solicita incorporar toda la preparación de RR.2 al main del repositorio privado actual, sin reescribir el historial. El autor realizará de forma autónoma la creación del repositorio público independiente con historial inicial limpio y la configuración de Vercel. El repositorio de desarrollo seguirá siendo la fuente de verdad hasta esa transición. La integración no autoriza abrir el repositorio, activar la indexación ni publicar la beta.

## 27 de diciembre de 2026 · RR.4 · Preparación de la beta pública

El autor ratifica Home en `/`, Sistema (Design System) en `/doc`, Investigación en `/research` y la Demo simulada en `/demo`. Se mantienen los laboratorios y se redirigen las rutas anteriores de Home y Demo. Los fragmentos de Sistema y los artículos históricos se resuelven en el navegador. En caso de colisión, `/#research` conserva la sección de Home y el índice completo queda en `/research#research`.

Se prepara Sepia 0.1.0-beta para https://sepia-design-system.vercel.app y https://github.com/franv-design/sepia. La web y el README anticipan el estado Public Beta. No se acredita disponibilidad del dominio ni publicación. El proyecto sigue dirigido por el diseñador y asistido por IA. Se conservan las licencias y el alcance de RR.2.3.

El autor exportará el commit revisado sin historial, iniciará el repositorio independiente con identidad noreply y activará la indexación solo en la copia pública. [Procedimiento RR.4](PUBLIC_EXPERIENCE.md#rr4). La candidata mantiene `site.indexing: false` y los laboratorios mantienen noindex independiente. Antes del Go queda la comprobación C de Modelo en producción descrita en [RR.1](research/BETA_READINESS_REPORT.md#rr1--dictamen-de-cierre).

## 28 de diciembre de 2026 · RR.4 · Cierre de la condición manual

El autor confirmó una [repetición favorable con NVDA en producción](research/NVDA_VALIDATION_REPORT.md#rr4--repetición-en-producción). Queda cerrada la condición del 27 de diciembre para la preparación de la candidata. Se mantienen los límites de la evidencia y la publicación manual a cargo del autor.
