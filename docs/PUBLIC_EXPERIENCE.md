# Experiencia pública de Sepia

La portada / presenta el proyecto. El logotipo conduce a ella. Sistema (/doc), Investigación (/research) y Demo (/demo) comparten navegación, idioma y Preferencias. El botón global está fuera de la lista de destinos. La beta sigue en revisión.

La [guía editorial](EDITORIAL_LAYOUT.md) recoge la composición de las páginas. Las notas fechadas conservan las comprobaciones y ejemplos de cada revisión.

## RR.4

Candidata privada 0.1.0-beta. El texto y los destinos están preparados para la beta pública. No se ha registrado un lanzamiento. Los apartados fechados y el archivo posterior documentan sus propias revisiones.

1. Comprobación manual cerrada. El 28 de diciembre de 2026 el autor confirmó un resultado favorable en la [repetición con NVDA en producción](research/NVDA_VALIDATION_REPORT.md#rr4--repetición-en-producción) en la Demo.
2. Exportar el commit privado revisado con `git archive` sin historial. Inicializar un repositorio independiente con identidad noreply verificada. Destino previsto [franv-design/sepia](https://github.com/franv-design/sepia). El archivo privado queda intacto.
3. Solo en la copia pública, confirmar `site.url` en [app/site.ts](../app/site.ts) con el dominio asignado por Vercel (previsto https://sepia-design-system.vercel.app, sin barra final). Si cambia, sincronizar README y homepage de package.json. Cambiar únicamente `site.indexing` a `true` y reconstruir. El layout raíz permite entonces indexar, sitemap.ts incluye /, /doc, /research y /demo y robots.ts anuncia el sitemap. Mientras está desactivado se sirve un sitemap vacío y no se anuncia.
4. Mantener `robots.index: false` en [app/lab/layout.tsx](../app/lab/layout.tsx) y las exclusiones propias de Visual Lab y Motion Studio. Se permite el rastreo para que los robots lean noindex. No protege el acceso. Comprobar HTML, canonical, imágenes y sitemap en producción.
5. Crear el primer commit de la beta, conectar el repositorio vacío, activar Issues y Discussions (Ideas) y desplegar en Vercel. Verificar los enlaces, las dos redirecciones, las preferencias y las cuatro rutas antes de crear la release v0.1.0-beta.

## Home · 21 de diciembre

El Hero conserva los patrones y los destinos. En #sample la agenda ficticia empieza en Standard Light y combina esquema, contraste y claridad locales. Respeta el movimiento efectivo. El título, la sesión, el aviso y el resultado permanecen al ajustar la muestra. Añadir el evento solo produce una confirmación local. En Interacción las tres casillas ilustrativas son inertes. #saved admite teclado y puntero. #availability compara el Input histórico de Maia y el vigente con el mismo valor y tema anfitrión.

La muestra de Demo toma un extracto del segundo hilo inicial. Sigue esquema y contraste globales. La presentación sigue la sesión hasta elegir Standard o Structured Clarity localmente. Las acciones ilustradas son inertes. Para operar el chat se accede a /demo.

En #research los estudios se leen sin enlaces de retorno. Los originales de Figma (archivo de diseño, nodo 5:10) corresponden a Focus + invalid (6:659, 6:687 y 6:715). El esquema Sand/500 corresponde a Standard Light en semantic.css. Select resume la exploración A de [NVDA](research/NVDA_VALIDATION_REPORT.md), con la locución traducida en inglés.

En #about se conserva #docs en el enlace de #accessibility a /research#research-accessibility-validation. En #feedback y #github se anuncian los canales aprobados en RR.2: Issues para incidencias reproducibles, Discussions (Ideas) para propuestas e investigación y LinkedIn personal para contacto profesional. Las plantillas admiten español e inglés. La Home enlaza al código y recuerda que las aportaciones pueden ser públicas y deben omitir información personal o sensible.

## Recorridos y enlaces

- Descubrimiento. La portada explica qué se conserva al adaptar la interfaz y ofrece un formulario local y una conversación simulada.
- Consulta. /doc#playground-start introduce el sistema y las excepciones locales. /doc#foundations reúne ocho fundamentos. /doc#tokens reúne /doc#color-primitives y /doc#color-roles. /doc#components contiene los doce componentes y /doc#formulario. Los fragmentos anteriores de componentes, campos y fundamentos mantienen sus identificadores.
- Investigación. /research organiza trece estudios en seis grupos conceptuales. El índice es único y sigue la lectura. Los registros de voz se despliegan bajo demanda. Los resultados históricos conservan su revisión y sus límites.
- Compatibilidad. Next.js redirige /sepia y /demo/chat mediante 308. El navegador no envía fragmentos al servidor. Con JavaScript, location.replace en la entrada y router.replace al cambiar de ancla conservan consulta y fragmento para las anclas conocidas del antiguo Sistema y /#research-*. En la raíz, #research identifica la sección de Home. Para enlazar al índice de Investigación se usa /research#research. Las anclas comunes #main y #top pertenecen a la página actual.
- Sesión. [BR.4](#br4--integración-local--18-de-diciembre-de-2026) define el esquema. El layout conserva los cuatro ejes al navegar con Link. Las anclas de Sistema conservan el formulario y los ajustes locales. Salir de la ruta desmonta los ejemplos. No se guarda el borrador en almacenamiento persistente. El selector Light/Dark del inventario solo filtra columnas.
- Idioma. [LanguageProvider](../app/language.tsx) usa el idioma guardado en `sepia.language`. Sin elección previa, la primera entrada en / inicia en inglés y las demás en español. La elección de idioma es independiente de la sesión adaptativa.

## Mantenimiento y lectura de la evidencia

El inventario generado conserva las cinco escalas y resuelve White y Black por separado. Tras editar CSS se ejecuta `node scripts/color-inventory.mjs` y se comprueba con `node scripts/color-inventory.mjs --check`. El generador interpreta los bloques actuales de semantic.css. Si cambia la estructura de los selectores hay que revisar el extractor. public-routes.spec.mjs contrasta los 43 roles con estilos calculados. La tabla describe valores de base, no el resultado de composición en Active, transparencias o forced-colors.

Recuento en Chrome local, document.links del mismo origen con la vista inicial sin desplegar. La antigua raíz mostró 144 enlaces internos de 147 totales. El recuento del encargo (149 internos) corresponde a otra captura. La navegación varía con la sección activa. En las nuevas vistas iniciales se midieron 15 internos en Sistema y 24 en Investigación, incluidos cabecera y pie en ambas. La cobertura de los destinos se comprueba también con navegación de teclado.

Antes de los cambios, dark-d y high-dark ya esperaban fondos anteriores en el portal de Select. El CSS actual asigna --popover a Neutral/900 en Standard Dark y Black en High Contrast Dark. El diseñador debe revisar la separación del panel respecto a la tarjeta y el fondo antes de actualizar la referencia visual. No se deduce un fallo de contraste de una diferencia de RGB.

## Comprobaciones locales · 20 de diciembre

Chrome sin interfaz, Next en desarrollo, localhost:3000. La tanda de 47 casos dejó 44 correctos, las dos discrepancias Dark anteriores y una infracción de región en la cabecera del chat. Tras etiquetar esa región, se repitieron los seis casos de public-routes junto a los once de chat-demo. Pasaron los 17. El escenario Modelo abierto conserva el hallazgo esperado aria-hidden-focus. La ausencia de infracciones en las vistas iniciales no acredita conformidad.

Se comprobaron los 14 fragmentos históricos de investigación con consulta y foco, navegación atrás y adelante, 320, 390, 768, 1024 y 1440 px, ampliación CSS al 200 % a 1440 px, ambas columnas de cada esquema y los estilos calculados de los 43 roles con las 16 combinaciones de esquema, contraste, claridad y movimiento. Quedan fuera el zoom nativo manual, otros motores, las pruebas perceptivas y una nueva evaluación asistida. Revisar la lectura de las comparativas y la recuperación del contexto con teclado y NVDA en producción antes de decidir sobre publicación.

**Seguimiento documental.** [AI_LOG, Catálogo y composición del 21 de diciembre](AI_LOG.md#21-de-diciembre-de-2026--catálogo-y-composición-de-sepia) registra cambios de expectativas en high-dark y low-cognitive-load. En RR.1.1 el autor confirmó visualmente Neutral/900 para el portal de Select Standard Dark; se actualizó la expectativa obsoleta en [dark-d](../tests/validation/dark-d.spec.mjs) sin cambiar [el mapping](../app/tokens/semantic.css). El fondo de Form Controls conserva Neutral/800. Véanse los resultados y límites en [Beta Readiness](research/BETA_READINESS_REPORT.md).

## Archivo de la arquitectura anterior

> Desde PC.3.3a hasta «Revisión y dependencias» se conserva la experiencia de tres destinos. Las menciones a Explorar, la sesión solo clara y los pendientes corresponden a esa etapa. La descripción vigente se reanuda en [BR.4](#br4--integración-local--18-de-diciembre-de-2026).

### PC.3.3a · Sepia Public Experience

17 de diciembre de 2026. Arquitectura Home, Explorar y Demo aprobada. Composición, textos y muestra editorial pendientes de revisión humana. Sin publicación ni migración de raíz. /sepia sigue excluida de indexación.

## Explorar

La [muestra PC.3.6b](EXPLORE_EDITORIAL_SAMPLE.md), revisada visualmente y aceptada como base, amplía el recorrido en la misma página. Desde /#foundation-color se puede consultar la paleta y comparar los roles Light, probar /#checkbox y pasar a /#research-contextual-contrast y /#research-accessibility-validation. La referencia cromática mantiene ambas asignaciones visibles al cambiar preferencias. Las muestras funcionales siguen la configuración efectiva.

La raíz histórica del Playground reúne experimentación, investigación y documentación. El índice lateral se coloca antes del contenido en pantallas estrechas. El índice muestra los apartados del área consultada, con Resumen por defecto. En escritorio sigue también el desplazamiento sin escribir en el historial. En móvil conserva el fragmento elegido.

- /#playground-start reúne la introducción, los ajustes locales y accesos a Checkbox y al formulario.
- /#foundations reúne principios, color, tipografía, espaciado y geometría, superficies y límites, interacción, preferencias adaptativas y arquitectura de tokens. Véase [PC.3.6b.2](EXPLORE_FOUNDATIONS_DOCUMENTATION.md), pendiente de revisión humana. El contraste contextual se trata junto a las superficies y el foco.
- /#components conserva Button, Input, Textarea, Label, Checkbox, Radio Group, Switch, Select, Dialog, Tooltip, Card y Badge. /#formulario combina controles, validación y envío local.
- /#checkbox muestra cómo experimentar, comprender e implementar dentro de la misma ficha. El inventario aporta propósito, opciones y estados. Las muestras conservan su estado en la página y ComponentNotes añade evidencia opcional, decisiones y referencias al código. Véase [Selection](research/COMPONENT_RESEARCH_SUMMARY.md). Button e Input contextualizan Disabled, Radio y Switch el valor persistente y Select la [incertidumbre de los anuncios](research/NVDA_VALIDATION_REPORT.md).
- /#research sigue la pregunta inicial desde shadcn/ui hasta la validación en tareas y enlaza al caso de Select. Las hipótesis sobre autonomía siguen abiertas.

## Criterio editorial

Cada ficha añade una observación que se puede comprobar en la muestra o una limitación atribuida a su fuente. Los nombres de los controles coinciden con la interfaz de cada idioma. Los estados forzados para ilustrar un caso se distinguen de la validación real del formulario. Si la lista de variantes ya explica una diferencia, se evita repetirla en prosa.

Para revisar las fichas, contrastar las muestras de app/design-system.tsx con components/ui y los estados de app/tokens/adaptive-states.css. Comprobar con teclado la diferencia entre link y asChild, la omisión de opciones deshabilitadas, el cierre sin guardar y la conservación del texto al cambiar preferencias. Las observaciones con NVDA corresponden a la sesión documentada y no se generalizan a otros lectores.

## Home y Demo

Sepia investiga en abierto cómo adaptar una misma interfaz a necesidades visuales y cognitivas distintas sin perder su identidad. Creatividad y accesibilidad pueden convivir. La autonomía es un beneficio por investigar. [Identidad y decisiones](DECISIONS.md) · [Estrategia](PUBLIC_LAUNCH_STRATEGY.md).

1. Home presenta el descriptor, el tagline y dos salidas directas a Explorar (/) y a Demo (/demo/chat). Una muestra de lectura permite probar tres tama?os de texto sin cambiar las preferencias globales.
2. Make it work for you adapta el formulario de Explorar. Field, Input, Checkbox y Button permiten editar un nombre, activar avisos y obtener una vista previa local. El enlace de vuelta muestra su texto con presentación explícita. El cambio no remonta controles.
3. Interaction matters permite comprobar valor, hover y foco en Checkbox y conserva un valor en Input disabled. La legibilidad del valor inactivo es una meta voluntaria. [Evidencia de componentes](research/COMPONENT_RESEARCH_SUMMARY.md).
4. La demo muestra parte del primer turno de initialConversations con los estilos del chat. Las respuestas son simuladas. La interfaz y las respuestas de ejemplo están disponibles en español e inglés. El texto introducido por el visitante se conserva en su idioma original.
5. La introducción histórica (#research) enlaza a la casilla (#saved), el campo deshabilitado (#availability) y el formulario (#sample) de la propia Home. La landing no incluye enlaces a laboratorios. [Validación contextual](research/CONTEXTUAL_ACCESSIBILITY_REPORT.md).
6. Cómo funciona (#docs) explica el funcionamiento y dirige a los ejemplos. About (#about), Accessibility (#accessibility), Feedback (#feedback) y el estado del código (#github) residen en el cierre. La autoría enlaza a Fran Valero.

## Public App Shell

El layout raíz monta PreferenceSession y PublicShell. La misma cabecera, el mismo pie y un único diálogo sirven a Home (/sepia), Explorar (/) y Demo (/demo/chat) como únicas rutas públicas. El wordmark enlaza a Home. La navegación identifica la página con aria-current="page" y la ubicación interna con aria-current="location". Usa enlaces de Next entre rutas y anclas nativas dentro de Home y Explorar. La cabecera se distribuye en varias líneas cuando falta espacio. El primer enlace salta al contenido principal.

El chat conserva una barra contextual para el historial. En escritorio reparte la altura disponible con la cabecera y el pie. En pantallas estrechas o bajas la página puede crecer verticalmente. No hay un panel de preferencias adicional en el chat. Los laboratorios y Visual Lab quedan fuera.

## Preferencias globales y exploración

El botón Preferencias abre el mismo Dialog en todas las rutas. En orden de teclado se ofrecen contraste, Structured Clarity, movimiento y cierre. Escape y el cierre explícito devuelven el foco al botón. La sesión mantiene en memoria las solicitudes del visitante mientras navega por enlaces internos. Una recarga, otra pestaña o una navegación de documento inicia una sesión adaptativa nueva.

resolvePreferences combina las solicitudes, el preset y la señal del sistema. Structured Clarity corresponde a lowCognitiveLoadPreset (legibility enhanced y presentation explicit). El panel muestra el movimiento solicitado y avisa cuando el sistema impone la reducción. PreferenceContext comunica el resultado global. LocalCompositionContext fija el esquema claro también en accesos directos. El proveedor de temas se monta únicamente en los laboratorios internos. Los atributos de los portales se obtienen del contexto de su disparador.

Explorar ofrece High Contrast, Structured Clarity y movimiento reducido. Cada opción sigue la sesión hasta que se modifica localmente. Usar preferencias globales elimina las excepciones. El dispositivo puede imponer movimiento reducido. Structured Clarity combina el espaciado de lectura, los títulos visibles de los grupos del formulario, su separación y el texto de retorno. La cabecera, las preferencias y el pie quedan fuera. Las muestras de Home conservan su propio contraste y presentación y respetan el movimiento efectivo.

## Idioma

El pie usa Label y Select del sistema de diseño para elegir Español o English. El menú hereda la configuración global mediante el portal compartido. Sin elección previa se conserva el idioma de la primera entrada durante la visita, inglés para Home y español para Explorar o Demo. Al elegir un idioma se guarda exclusivamente es o en en localStorage bajo sepia.language. Si el navegador bloquea el almacenamiento, el cambio sigue funcionando durante la visita. No se guardan formularios, conversaciones ni ajustes adaptativos.

LanguageProvider actualiza los textos sin cambiar la ruta ni remontar los controles. El cliente sincroniza lang, título y descripción al hidratar, navegar o cambiar el idioma. El HTML inicial no se personaliza con localStorage. No hay rutas distintas para buscadores por idioma.

## Revisión y dependencias

El origen GitHub es privado. La cabecera omite GitHub. Al abrir el repositorio, añadir el enlace y enlazar los informes cuando se abran. Acordar un canal de feedback antes de habilitar envíos. No hay recogida de datos. Quedan pendientes la comprobación jurídica del nombre, PC.2.4b y el cierre gráfico. El Visual Lab permanece interno.

Las pruebas de public-experience.spec.mjs, chat-demo.spec.mjs y low-cognitive-load.spec.mjs en Chrome cubren separación y continuidad, teclado, diálogo, reflow a 320 px, espaciado y regresiones de Explorar y chat. Axe analiza la landing inicial y con preferencias combinadas. Revisar en otros motores, con zoom nativo, tecnologías de asistencia y dispositivos táctiles reales. Contrastar con participantes si entienden los ámbitos y la acción Preview. [Hallazgos abiertos](audit/FINDINGS.md). La evidencia no acredita conformidad completa ni reducción de carga cognitiva.

## BR.4 · Integración local · 18 de diciembre de 2026

En Preferencias globales, Claro y Oscuro se combinan con Standard o High Contrast y con Structured Clarity (Low Cognitive Load). Cada visita empieza en Claro, independientemente del sistema y del tema almacenado. La navegación interna conserva el esquema en memoria. Al recargar se restablece Claro. Los ajustes locales de Sistema conservan su independencia. Las comparativas rotuladas Light permanecen en Light.

## Research · 21 de diciembre de 2026

[Research](../app/explore-research.tsx) mantiene un índice de seis grupos y trece fragmentos estables. El título breve sitúa al lector y el titular expone la decisión. Los ejemplos responden al teclado, los esquemas explican relaciones, los registros conservan sus condiciones y las propuestas quedan abiertas. La transcripción de A está visible en español, con traducción identificada en inglés. El detalle conserva los límites de A, B y C y distingue la revisión manual posterior de RR.1.3. Los pies de fuentes emplean títulos legibles en ES/EN; la tabla siguiente conserva las rutas y los registros originales. Los enlaces públicos se habilitarán cuando se confirme el destino público.

| Estudio | Fuentes (localizadores originales) y alcance |
| --- | --- |
| 01 · Overview | [Alcance](PROJECT_BRIEF.md), §5; [Component Research](research/COMPONENT_RESEARCH_SUMMARY.md); [decisiones](DECISIONS.md), HC.3.2. |
| 02 · State composition | [Selection Lab](experiments/SELECTION_LAB.md), 005A.3, Persistent State Preservation; [decisiones](DECISIONS.md), 006A.5–6; [estados](../app/tokens/component-states.css). |
| 03 · Disabled | [Decisiones](DECISIONS.md), 006A.6-D05 y HC-D03; [consolidación](research/BETA_FOUNDATION_CONSOLIDATION.md), F005B2-04. La atenuación de Maia es ilustrativa. El ajuste a Neutral/800 fue local al SelectItem simulado. |
| 04 · Contextual contrast | [Form Controls](experiments/FORM_CONTROLS_LAB.md); [HC.2](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md); [consolidación](research/BETA_FOUNDATION_CONSOLIDATION.md), BR-C01; [decisiones](DECISIONS.md), HC-D01; [muestra editorial PC.3.6b](EXPLORE_EDITORIAL_SAMPLE.md). Neutral/100 y Sand/100 tienen ratios próximos pero distintos. |
| 05 · Geometry | [Hallazgos](audit/FINDINGS.md), B004C-05; [Button Report](validation/BUTTON_REPORT.md), [resiliencia](validation/BUTTON_RESILIENCE_REPORT.md), [resumen](research/BUTTON_RESEARCH_SUMMARY.md); [estados](../app/tokens/component-states.css), [roles](../app/tokens/semantic.css), [action styles](../components/ui/action-styles.ts). Cero expresa ausencia de exceso horizontal en ese grupo. |
| 06 · Token architecture | [Alternativas](architecture/TOKEN_ALTERNATIVES.md), [roles CSS](../app/tokens/semantic.css), [decisiones](DECISIONS.md), 006A.3.7; [arquitectura](architecture/SEMANTIC_ROLE_ARCHITECTURE.md), 006A.7; [HC.2](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md); [fundamentos PC.3.6b.2](EXPLORE_FOUNDATIONS_DOCUMENTATION.md). Los 58 roles históricos y los 43 públicos tienen alcances distintos. |
| 07 · High Contrast | [Investigación HC.1](research/HIGH_CONTRAST_RESEARCH_REPORT.md), [consolidación HC.2.5](research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md), [decisiones](DECISIONS.md), HC.3.2–4. Las tres imágenes de Figma se reutilizan desde app/sepia. |
| 08 · Structured Clarity | [Decisiones](DECISIONS.md), LCL-AD01–05; [hallazgos](audit/FINDINGS.md), LCL.2–3; [chat](../app/demo/chat/chat-demo.tsx). |
| 09 · Portals | [Investigación](experiments/PORTAL_CONTEXT_RESEARCH.md), 006A.4; [validación de arquitectura](architecture/ARCHITECTURE_READINESS_REPORT.md), 006A.8; [resolver](../components/adaptive/preferences.ts). |
| 10 · Contextual integration | [Escenarios](research/CONTEXTUAL_PRODUCT_INTEGRATION.md), [revisión contextual](research/CONTEXTUAL_ACCESSIBILITY_REPORT.md), HC-CS01–06; [chat](../app/demo/chat/chat-demo.tsx); [NVDA](research/NVDA_VALIDATION_REPORT.md), RR.1.3C. Las capturas del chat en app/research-media proceden de Chrome local en Light, 1280 y 390 × 820 CSS px, ES y EN. Son vistas actuales, independientes del ensayo histórico. |
| 11 · Accessibility validation | [NVDA](research/NVDA_VALIDATION_REPORT.md), LCL.4B y RR.1.3; [hallazgos](audit/FINDINGS.md); [revisión contextual](research/CONTEXTUAL_ACCESSIBILITY_REPORT.md); [BR.1](research/BETA_FOUNDATION_CONSOLIDATION.md) y [preparación de beta](research/BETA_READINESS_REPORT.md). |
| 12 · AI collaboration | [Registro de IA](AI_LOG.md), Hero, PC.3.3a, LCL.4B; [decisiones](DECISIONS.md), PC.3.2b. |
| 13 · Open questions | [Hallazgos](audit/FINDINGS.md), HC.3.4 y LCL.4A/B; [preparación de beta](research/BETA_READINESS_REPORT.md). Se mantienen pendientes el contacto público, el acceso al código y la investigación estructurada con participantes. |

[Ejemplos locales](../app/research-examples.tsx). Probar el cambio de --input y comprobar que --border y --overlay-border permanecen estables. Las asignaciones iniciales proceden del inventario generado. Alternar lectura y presentación solo en la respuesta de ejemplo. En High Contrast comparar las escalas históricas con la actual, que procede del CSS compartido. El enlace a la demo conserva la sesión en la misma pestaña. [Regresión](../tests/validation/research.spec.mjs).

## RR.2 · Infraestructura pública · 23 de diciembre de 2026

- GitHub Issues: [formulario de incidencias](../.github/ISSUE_TEMPLATE/issue.yml). Discussions: [formulario Ideas](../.github/DISCUSSION_TEMPLATE/ideas.yml), asociado al slug `ideas`; verificar la categoría al habilitar Discussions. Se aceptan ES/EN, sin datos personales ni sensibles; LinkedIn es la alternativa de contacto profesional.
- Metadatos de preparación: noindex en el layout raíz (cuatro rutas públicas y ocho lab); las dos rutas de Sepia Lab conservan nofollow. Noindex no es control de acceso. Títulos y descripciones bilingües existentes se conservan; Open Graph y Twitter usan la descripción del proyecto y la imagen de preview derivada del SVG Disruptive. Favicon usa la inicial del wordmark, no el icono genérico anterior.
- RR.4: el autor creará de forma autónoma el repositorio independiente con historial nuevo y configurará Vercel; los cambios de RR.2 se integran primero en main del repositorio privado actual. Confirmar identidad de commit noreply, habilitar Issues/Discussions y categoría Ideas, confirmar subdominio y configurar `metadataBase` y canonical por ruta pública, comprobar preview protegida/noindex, verificar enlaces de GitHub, referencias de investigación y LinkedIn sin autenticación donde sea posible. Revisar imagen/favicons y avisos de artefactos desplegados. Solo con autorización expresa, retirar noindex de rutas públicas manteniendo labs fuera del índice, publicar y comprobar producción. No se modifica la visibilidad ni se despliega durante RR.2.
