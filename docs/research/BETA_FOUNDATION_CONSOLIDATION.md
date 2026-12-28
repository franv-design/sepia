# BR.1 · Consolidación técnica previa a Dark

15 de diciembre de 2026 · **Publicación pendiente de aprobación humana.** Base limpia `fc3f02a1242d01a385b96b038f7d0877057b5967` tras LCL.4B. Resultados finales sobre esa base con cambios locales BR.1. Git requirió indicar safe.directory solo por comando por la diferencia de propietario del sandbox. Sin cambios de dependencias, APIs, Select, portales ni mappings Dark.

[Decisiones](../DECISIONS.md) · [Registro de incidencias](../audit/FINDINGS.md) · [Evaluación anterior](BETA_READINESS_REPORT.md) · [Protocolo NVDA](NVDA_VALIDATION_REPORT.md)

## Ajuste posterior · Badge

Badge comparte los estilos de las seis variantes de Button y conserva su altura compacta de 20 px para una línea con la escala base. Puede crecer al envolver texto. Destructive usa #66261a sobre #f3d4ce (8,14:1 en Light), Outline deja de mezclar input al 30 % y su enlace usa Sand/100 en Hover. Las etiquetas estáticas conservan su semántica. La regresión de Playground comprueba las alturas diferenciadas de Badge y Button y compara tipografía, bordes y colores en las cuatro configuraciones Light.

## Teclado e idioma

F01. Se eliminó ThemeHotkey, su filtro de edición y el listener del proveedor raíz que alcanzaba las siete rutas. El carácter único carecía de desconexión, reasignación y restricción al foco según [WCAG 2.2, 2.1.4](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html). Se descartó otro atajo por decisión humana. Se mantienen next-themes, System, Claro y Oscuro provisional. La prueba del Playground cambia la preferencia del sistema emulada con High Contrast activo. En chat se comprueban d y D sobre Preferencias y Mensaje con valor inicial y elección explícita tras recarga, clase, almacenamiento y texto dD.

F05. Dialog usa una etiqueta interna compartida para el icono y el botón del pie. «Cerrar preferencias» mantiene su contexto. Se revisaron nombres de iconos, textos ocultos, descripciones y Tooltip. Se conservan nombres técnicos de componentes, variantes, tamaños y presets en laboratorios y catálogo. Sin dependencia i18n ni ARIA añadido. Enter, Space y Escape devuelven el foco al disparador. La pronunciación requiere AT.

## Contraste y composición

S y H representan Standard Light y High Contrast Light. Cada par de Playground y chat se revisó con y sin Low Cognitive Load, que cambia legibilidad y presentación. Los laboratorios con paleta propia no representan cuatro temas. Las cifras de CSS se calculan con luminancia relativa sRGB, sin redondear para decidir. Axe y la matriz de SelectItem truncan a dos decimales. Salvo indicación, alfa 1. Los cocientes idénticos antes y después son controles de referencia con tokens sin cambios, no dos mediciones independientes.

[HC-D01](../DECISIONS.md#hc-d01--contrast-targets) fija texto normal 4,5/7, grande 3/7, señales funcionales 3/4,5 y Disabled voluntario 4,5 para texto y 3 para señales. [1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) exige 4,5 para texto normal y 3 para grande. [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) exige 3 para señales necesarias frente a adyacencias pertinentes. Controles inactivos exentos. Foco visible y obstrucción requieren asimismo 2.4.7 y 2.4.11. Un borde decorativo o una sombra auxiliar aislada no acreditan un fallo.

| ID, ruta, elemento y estado | Foreground / fondo efectivo | Antes → después (:1) | Criterio, causa y disposición |
| --- | --- | --- | --- |
| BR-C01 · / · Badge destructive estático S/H | #e7000b / #fde6e7 → #66261a / #f0e9e8. Misma tinta al 10 % sobre Card blanca | 4 → 9,43 | Fallo 1.4.3 a 12 px en 4/4. El rojo heredado se usaba para texto y mezcla. Mapping Light de destructive a Terracota/600, supera ambas metas. También cambia el borde Invalid que consume ese rol. |
| BR-C02 · /demo/chat · tras cerrar Preferencias H | Nodo y par originales desconocidos. No se conserva composición del fallo. Control de referencia, texto muted #372e25 sobre Background #fbfaf9 | Sin dato → sin reproducción. Referencia 12,75 | 1.4.3, meta 7. Inconclusive. El episodio LCL.4A precedió dos pases. No atribuir a Badge ni a animación. Capturar target, estilos, capas y tiempo desde cierre si reaparece. |
| F005B2-04 · /lab/form-controls · Selected + Disabled en SelectItem simulado | #625241 → #372e25 sobre Sand/200 #dfbe9a | 4,27 → 7,57 | Exento. Neutral/700 no llegaba a 4,5. Texto y check pasan con Neutral/800. Focus + Selected habilitado mantiene #0065b3, 3,40 exterior e interior sobre Sand. |
| F005B5-04 y F006AX-02 · /lab/selection y /lab/integration · Disabled | Mismo par, borde y foreground locales. Switch incluye thumb | 4,27 → 7,58 redondeado | Indicadores ya superaban 3. Se mantiene la distinción estructural. Prueba de Switch y cálculo por token en integración. La comparación nominal de rol raíz contra Sand sigue dando 4,27. |
| BR-C03 · / · Badge Outline enlace Focus-visible S/H | #0065b3 o #003c6b al 50 % sobre #fff → opaco sobre #fff | Halo ≈2,26/2,82 → outline 5,98/11,30 | Debilidad perceptiva del halo. Existía también borde sólido de 1 px, por lo que no se declara infracción del conjunto. Se adopta foco compartido 2 px con offset 2 y Highlight en Forced Colors. Se elimina transición de geometría. |
| F006A33-01 · / · mismo enlace Hover + Focus | Base input al 30 % sobre blanco. Hover sustituye la mezcla por #f5f2f0 con #625241 o #372e25 | 6,72/11,93 estables | 1.4.3 pasa. Mantener revisión perceptiva y del uso de input como relleno. |
| BR-C04 · / · Button destructive Hover y Active S/H | #faedeb / #bb462f o #833121 | 4,56/7,57 estables | 1.4.3 pasa. Roles de interacción independientes. Margen estrecho en S. No heredar alfa del Badge. |
| F02/F03 · / y /demo/chat · borde de campo y SelectContent en portal | #7c5327 o #61411f / control y Popover #fbfaf9 | 6,45/8,82 estables | 1.4.11 pasa. Borde estructural #e7e1da reservado a separación decorativa. El portal recibe preferencias efectivas, no cualquier override local. |
| F005B2-01 · /lab/integration · Invalid + Focus sobre Sand/200 | Borde #833121, mensaje #66261a, foco #0065b3 o #003c6b / #dfbe9a | 4,93, 6,45 y 3,41/6,44 | Borde corregido previamente frente a #bb462f (2,97). Mensaje pasa AA, quedaría bajo 7 si se usa en H sobre Sand. Reservar la composición experimental para revisión de diseño. |
| FHC32-01 · /demo/chat · icono de historial seleccionado | selection #0065b3 o #003c6b / #fbfaf9 de referencia, seleccionado / #f5f2f0 | 5,74/10,84 y 5,36/10,14 | 1.4.11 pasa por par. Confirmar reconocimiento humano. Foco de Copiar H + LCL 10,84 y texto/icono 18,87 en LCL.3. |

Se eligió corregir el mapping Light compartido antes que duplicar estilos de Badge. Para Disabled, oscurecer el rol raíz habría cambiado controles en todas las superficies claras. El cambio local sigue la composición de Invalid en los tres hosts Sand. En [Selection](../experiments/SELECTION_LAB.md) y [Form Controls](../experiments/FORM_CONTROLS_LAB.md) se mantienen comparadores históricos. Los límites de overrides arbitrarios de portales se conservan. No se introducen roles ni se alteran primitives.

## Regresión reproducible

Node 24.19.0, Next 16.4.6. Sin pnpm en PATH, se usaron los scripts existentes con npm y los paquetes ya instalados. Ejecutar `npm run build`, `npm run start -- -H 127.0.0.1 -p 3167` y en otra terminal PowerShell se puede repetir la suite con estos comandos.

```powershell
$env:BUTTON_BASE_URL = "http://127.0.0.1:3167"
$env:BUTTON_BROWSER_CHANNEL = "chrome"
node node_modules/@playwright/test/cli.js test --workers=3 --reporter=list
$env:BUTTON_BROWSER_CHANNEL = "msedge"
node node_modules/@playwright/test/cli.js test br.spec br-keyboard chat-demo --reporter=list
```

| Comprobación | Resultado |
| --- | --- |
| npm run lint, npm run typecheck, npm run build | Exit 0 en los tres. Build local antes y después, siete rutas de aplicación. |
| Baseline Chrome | 4/4 fallos esperados al medir Badge antes de corregir. Tres pruebas de laboratorio pasaron con las expectativas históricas de Disabled. |
| Chrome durante la intervención | 105/106. adaptive-readiness aún buscaba Close. Tras actualizarla, 6/6 dirigidas y 108/108 completas antes del refuerzo de foco. |
| Chrome final | 108/108 en 2,8 min, tres workers, sin retries, incluidos los seis casos BR y axe. |
| Edge dirigido | 17/17 antes del refuerzo de foco y 17/17 en la build final, un worker, 2,4 min en la última. |
| Git diff --check | Exit 0. Advertencias locales de conversión LF/CRLF y acceso al ignore global. |

[BR teclado](../../tests/validation/br-keyboard.spec.mjs) y [BR contraste](../../tests/validation/br.spec.mjs) cubren cuatro configuraciones × cinco estados por navegador, incluidos Escape y botón de cierre. Se ejecuta axe completo, se adjuntan infracciones e incompletos y se comprueba específicamente color-contrast. En sondeo adicional Chrome sobre Playground y chat tras Escape no hubo infracciones ni incompletos en las cuatro combinaciones. No se generaliza al listbox abierto. [Chat](../../tests/validation/chat-demo.spec.mjs) reproduce deliberadamente aria-hidden-focus. Los incompletos históricos de guards, bypass y transcripción requieren comprobación contextual. No se desactivaron reglas. Firefox y WebKit carecen de ejecutables Playwright en la instalación. Edge y Chrome comparten motor.

F10. El enlace Badge mide 20 px de alto. A 1280 y 320 CSS px, en las cuatro configuraciones, la distancia mínima observada desde su centro al rectángulo de otro control habilitado de la muestra superó 288 px. Compatible con la excepción por separación. Revisar composiciones nuevas y tacto físico. El foco compartido también alcanza Badge en Dark provisional, sin modificar la paleta. Revisar el resultado visual de ese cambio y la distinción Disabled sobre Sand con diseño.

## Matriz de validación

Última revisión por defecto BR.1 local, Windows, producción, Chrome 158.0.8127.109 (C). E indica también Edge 159.0.4402.55. Las excepciones indican su última evidencia. Verified se limita al comportamiento observable citado. P0 condiciona la publicación, P1 requiere revisión de alcance o resolución antes de beta, P2 es seguimiento. La última columna indica intervención humana adicional.

| Área | Evidencia y cobertura | Estado | Método pendiente o repetible, dependencias y aceptación | Prioridad · humana |
| --- | --- | --- | --- | --- |
| Teclado | C/E br-keyboard y chat, C integration | Verified | Repetir Tab, Escape, D/d, escritura y envío sin cambio involuntario, pérdida de valor ni foco | P0 · no |
| Radios, pulsaciones breves | LCL.4, Edge, flecha sostenida en automatización | Pending manual validation | Teclado físico, confirmar cambio único con flecha breve y foco coherente | P1 · sí |
| Lectores de pantalla | LCL.4B, Chrome + NVDA en desarrollo, revisión desconocida, selección y cancelación parciales | Pending manual validation | Repetir protocolo en producción en Canal y Modelo con versiones registradas, nombre, valor, estado, retorno y cancelación correctos | P0 · sí |
| Navegación virtual | Misma ronda, retorno A inconcluyente | Inconclusive | Cursor virtual y modo foco, distinguir fondo y menú, explorar y salir sin fuga ni pérdida de contexto | P0 · sí |
| Texto | C/E br, cuatro configuraciones Light, Badge y chat | Verified | Repetir axe y contrastar pares según HC-D01 en las superficies medidas | P0 · no |
| Chat al cerrar | LCL.4A Chrome y BR-C02 C/E | Inconclusive | Guardar nodo y composición ante recurrencia, repetir cierres en candidata y revisar transiciones | P0 · sí |
| No textual | C selection, form-controls, high-contrast, integration | Verified | Recalcular pares operativos, check, thumb y bordes por superficie según tabla | P1 · no |
| Focus visible | C/E Badge, C matrices con Invalid y Selected | Verified | Repetir outline, offset y geometría sin pérdida al combinar estados | P1 · no |
| Focus obscured | C scroll, clipping, compositor y portales en fixtures | Pending manual validation | Tab en ambos sentidos con zoom, overlays y teclado virtual, ningún control totalmente oculto por contenido de autor | P0 · sí |
| Zoom | C escalado CSS y texto | Pending manual validation | Zoom nativo 200 y 400 %, conservar contenido, orden y operación | P1 · sí |
| Reflow | C/E chat a 320 CSS px y espaciado, C laboratorios | Verified | Repetir anchos y texto largo sin pérdida ni scroll horizontal de página | P1 · no |
| Forced Colors | C emulación, controles y portales | Pending manual validation | Windows Contrast Themes claro y oscuro, distinguir foco, selección, Disabled y error | P1 · sí |
| Reduced Motion | C emulación dinámica y menú abierto | Pending manual validation | Preferencia nativa mientras se opera, sin escala o movimiento prescindible | P1 · sí |
| Tacto | C emulación, retención y cancelación | Pending manual validation | Dispositivo físico y teclado virtual, cancelar y activar una vez sin tocar vecino | P1 · sí |
| Target size | C geometría de Button, Selection, chat y F10 | Pending manual validation | Revisar hit testing, mínimo 24 × 24 CSS px o excepción documentada, proximidad y precisión real | P1 · sí |
| Estados combinados | C high-contrast-shared, form-controls, selection | Verified | Repetir Focus + Invalid, Selected + Active y Disabled, mantener identificación y valores | P1 · no |
| Select abierto | C/E chat-demo espera aria-hidden-focus | Failed | Axe reproduce la regla. Contrastar fondo, guards, teclado y AT en producción antes de decidir impacto funcional | P0 · sí |
| Portales | C portal-context y adaptive-readiness | Known limitation | Verificar identificadores de Select, Dialog y Tooltip con scroll y anidación. Variables arbitrarias no viajan por defecto | P1 · sí |
| Preferencias anidadas | C integración y Playground | Verified | Cambiar ámbito local, comprobar aislamiento de hermanos y límites Light/Dark | P1 · no |
| Persistencia | C/E recarga del esquema, C LCL durante sesión | Verified | Preservar elección explícita, responder al sistema sin override y mantener borrador al cambiar preset. No se presupone persistencia de toda preferencia entre sesiones | P1 · no |
| Interoperabilidad | C completo y E dirigido, ambos Chromium | Pending automated validation | Con binarios compatibles repetir suite en Firefox y WebKit sin channel Chromium, comparar foco, CSS y portales | P1 · no |
| Simulación de respuestas | C/E chat-demo | Verified | Enviar, cancelar, regenerar y cambiar de hilo sin mezclar respuestas | P0 · no |
| Servicio remoto de IA | Chat local simulado | Not applicable | Fuera de alcance | — · no |
| Anuncios dinámicos | C/E estados DOM, FHC32-02 | Pending manual validation | NVDA, escuchar generación, copia repetida, error y cambios rápidos de hilo sin omisiones ni duplicados | P0 · sí |
| Localización | C/E nombres y cierres, revisión de JSX | Verified | Ambos controles Cerrar y cierre contextual en español con foco recuperado | P1 · no |
| Recuperación de errores | C formularios y C/E chat | Verified | Forzar error, localizar mensaje y corregir o reintentar sin perder datos | P0 · no |

**Post-beta con participantes.** Evaluar Balanced Selection Geometry (FHC14-01), precisión y proximidad, historiales largos (FHC32-01), comprensión y carga percibida de LCL. La revisión experta de barreras esenciales sigue siendo previa a publicar.

## Preparación para Dark

**Standard Dark · complejidad media-alta.** Reutilizar next-themes, los límites de esquema, identificadores efectivos, geometría, estados y pruebas de aislamiento. [semantic.css](../../app/tokens/semantic.css) ya cubre superficies, tinta, selección, validación, overlays y Disabled con OKLCH provisional. Card y Popover comparten 0,205 sobre Background 0,145. Primary e interacción coinciden, igual que Secondary y su interacción. El borde blanco al 10 % depende del fondo. Investigar elevación, separación de estados, foco, iconos, sombras negras, Badge con mezclas y Tooltip invertido. Comparar Neutral, Sea, Sand y Terracota existentes con las necesidades de contraste antes de ampliar primitives. Separar blancos absolutos y paletas de comparación de los laboratorios del contrato compartido.

**High Contrast Dark · complejidad alta y viabilidad condicionada.** El scope de contraste actual termina en Dark. La preferencia puede conservarse sin efecto cromático. Evaluar mappings independientes bajo los mismos roles frente a compartir los pares Dark que ya alcancen HC-D01. La primera alternativa aumenta mantenimiento, la segunda limita diferenciación entre estados. Decidir con diseño elevación, escala tonal, prominencia de Disabled, límites y reconocimiento de selección. Validar 7 para texto y 4,5 para indicadores activos en todas las adyacencias, incluidos portales y superficies anidadas.

**BR.2 propuesto, pendiente de revisión humana.** Aprobar primero el inventario de pares y estados Standard Dark, la jerarquía visual y el protocolo de validación. Comprobar cambios del sistema con preferencia explícita, alternancia de ámbitos, portal abierto y ambos ajustes LCL. Revisar la composición experimental Invalid sobre Sand antes de admitirla en H. Resolver el riesgo de navegación virtual, valorar el alcance de navegadores y decidir por separado High Contrast Dark. La guía pública y publicación quedan aplazadas.
