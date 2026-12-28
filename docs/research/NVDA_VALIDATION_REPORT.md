# Validación de Modelo con NVDA

## RR.4 · Repetición en producción

El 28 de diciembre de 2026, tras actualizar `main`, el autor repitió el protocolo C de Modelo en la Demo (`/demo`) sobre una build local de producción. Utilizó Chrome y NVDA con la interfaz en español. El resultado fue favorable y coincidió con el de la prueba anterior en desarrollo.

Con Modelo cerrado, NVDA leyó los encabezados del historial, la conversación y los mensajes. Al abrir el selector, el autor pudo recorrer las dos opciones sin acceder a los encabezados del fondo. La transcripción recoge la apertura de la Lista de Elementos y, durante esa exploración, no aparecen anuncios de encabezados del chat.

Al cerrar el selector, NVDA volvió a anunciar Modelo contraído con «Guía» como valor. El autor regresó al campo Mensaje, escribió «HOLA» y envió la consulta. NVDA anunció el inicio y el fin de la respuesta simulada.

**Extractos del Visualizador de voz de NVDA, en orden de lectura**

```text
Modelo  cuadro combinado  Guía  contraído  abre lista
lista
Guía  1 de 2
Guía detallada  sin seleccionar  2 de 2
Guía  1 de 2
Guía detallada  sin seleccionar  2 de 2
Lista de Elementos  diálogo
árbol
Filtrar por:  edición  Alt+  f  en blanco
Cancelar  botón
```

```text
Modelo  cuadro combinado  Guía  contraído  abre lista
Enviar  botón  no disponible
Modelo  cuadro combinado  Guía  contraído  abre lista
Mensaje  edición  multilínea  Enter para enviar · Mayús + Enter para un salto de línea  Escribe tu consulta…  en blanco
HOLA
Modelo  cuadro combinado  Guía  contraído  abre lista
Enviar  botón
Generando respuesta…
Respuesta lista.
```

Queda cerrada la comprobación dirigida de RR.4 para este recorrido con Chrome y NVDA. Los apartados siguientes conservan la evidencia y las recomendaciones de las rondas anteriores.

## LCL.4B · Primera ronda

Consolidación documental del 15 de diciembre de 2026. Fuente primaria de esta ronda: registro del responsable del proyecto, con transcripciones del Visualizador de voz de NVDA y observaciones de interacción. Windows, Google Chrome y NVDA, interfaz y anuncios en español, Next.js en desarrollo local, [Select de Modelo](../../app/demo/chat/chat-demo.tsx#L587) en `/demo/chat`. A y B usaron teclado asistido mediante navegador. C combina un control de teclado asistido y exploración manual con NVDA. La repetición dirigida fue manual.

No constan fecha de ejecución, revisión, versiones, ajustes de NVDA, zoom, esquema, preset ni otras preferencias. Los valores propuestos en el [protocolo LCL.4A](../audit/FINDINGS.md#lcl4a--accessibility-release-gate) y las versiones de la inspección automatizada corresponden a otra evidencia. Esta ronda empieza con «Guía detallada» confirmada. El protocolo anterior parte de «Guía».

## Evidencia observada

### A · Exploración

```text
Modelo cuadro combinado Guía detallada contraído abre lista
lista
Guía detallada 2 de 2
Guía sin seleccionar 1 de 2
```

El DOM conservó el valor confirmado. Con el foco en la alternativa ambas opciones expusieron temporalmente `aria-selected=false`. Al regresar, la confirmada recuperó `aria-selected=true`. El anuncio de regreso fue inconcluyente. Escape conservó el valor y devolvió el foco al trigger.

### B · Confirmación y reapertura

```text
lista
Guía detallada 2 de 2
Guía sin seleccionar 1 de 2
seleccionado
Modelo cuadro combinado Guía contraído abre lista
lista
Guía 1 de 2
Guía detallada sin seleccionar 2 de 2
Guía 1 de 2
Modelo cuadro combinado Guía contraído abre lista
```

La confirmación produjo «seleccionado». El trigger recuperó el foco y conservó «Guía». La alternativa se anunció explícitamente sin seleccionar. Al regresar se oyó «Guía 1 de 2», sin un nuevo «seleccionado». Se completó la tarea.

### C · Navegación virtual y fondo

- En la comprobación asistida, Tab y Mayús+Tab permanecieron dentro del Select abierto.
- En la prueba manual NVDA identificó el elemento de lista enfocado. La persona confirmó que la lista de encabezados estaba vacía y pudo recuperar el control y seguir navegando sin dificultades. Cuando se anunció Next.js Dev Tools, confirmó que el Select ya estaba cerrado. Se desconoce qué lo cerró. El anuncio no demuestra acceso al fondo con el menú abierto.
- En la repetición manual dirigida el menú siguió visualmente abierto al activar el modo exploración, pulsar H y pulsar Mayús+H. El cierre inesperado no se reprodujo. Faltan los anuncios de esta repetición. La observación visual deja sin resolver dónde estaba el cursor virtual y qué contenido podía leer.

### Continuidad

Tras cambiar el modelo se pudo seguir usando el compositor. Se registraron estos anuncios.

```text
Generando respuesta…
Respuesta lista.
```

Quedan por evaluar repeticiones idénticas, interrupciones y cambios rápidos de hilo de FHC32-02.

## Interpretación y decisiones de seguimiento

**F005B5-02 / F006A6-03 · Known beta limitation en esta combinación.** En B la selección al regresar se infiere de la secuencia y del valor recuperado en el trigger. La posición por sí sola no acredita selección. La discrepancia semántica observada en A coincide con el [diagnóstico técnico previo](../audit/FINDINGS.md#diagnóstico-técnico). La recuperación y la confirmación permiten completar la tarea según el criterio de LCL.4A. Queda abierta la identificación del valor durante la exploración en otros contextos.

**Hipótesis.** Deducir el valor confirmado podría exigir recordar el anuncio anterior. Con participantes, pedir que identifiquen el valor antes de confirmar o cancelar, observar errores, relecturas y estrategias de recuperación y preguntar por el esfuerzo percibido. Separar recuerdo, comprensión y éxito de tarea.

**F006A33-02 · Potential beta blocker abierto.** No se demostró bloqueo funcional. La contención de Tab y la lista vacía aportan evidencia parcial. Falta correlacionar el estado abierto con la locución y el cursor virtual. Se mantiene [aria-hidden-focus en la regresión](../../tests/validation/chat-demo.spec.mjs#L447). Aplicar el [criterio de impacto](../audit/FINDINGS.md#impacto-provisional) si se reproduce una pérdida de contexto o de salida. Estos resultados no acreditan aislamiento completo ni conformidad WCAG.

## Métodos y límites

| Método | Qué permite registrar | Qué queda fuera |
| --- | --- | --- |
| Playwright y axe | Repetir recorridos y detectar reglas en estados concretos. | Un test puede esperar un hallazgo. El resultado no certifica el flujo. |
| DOM y árbol de accesibilidad | Comparar foco, valor, nombre, relaciones y selección expuesta por el navegador. | El cursor virtual y el anuncio efectivo pueden diferir. |
| NVDA asistido mediante navegador | Contrastar anuncios reales del Visualizador con cambios de DOM controlados. | El navegador puede recibir teclas por otra vía. La IA desconoce si NVDA habría interceptado la pulsación física y puede asociar una locución tardía al paso equivocado. |
| Tecnología de asistencia manual | Observar cambio de modo, comandos propios, interrupciones, salida y recuperación con teclado físico. | Una ejecución depende del entorno y de la estrategia individual. Hace falta registrar voz y foco por separado. |
| Usabilidad con participantes | Evaluar reconocimiento, comprensión, esfuerzo y autonomía en tareas contextualizadas. | La muestra y las tareas limitan la generalización. Sigue pendiente. |

La IA puede alinear registros y señalar discrepancias. Una transcripción aislada no permite sincronizar foco DOM y cursor virtual, determinar cómo se percibe un cambio ni medir carga cognitiva. La interpretación humana y la experiencia de las personas usuarias son insustituibles.

## Repetición recomendada en producción · pendiente

1. Registrar revisión y condiciones del protocolo LCL.4A. Desde la raíz del proyecto ejecutar `pnpm build` y, si termina correctamente, `pnpm start --hostname 127.0.0.1 --port 3104` con el puerto libre. Verificar el origen servido. Esto permite separar el entorno de desarrollo del comportamiento de la candidata sin atribuir el cierre a Dev Tools. Para comparar con Playwright, apuntar `BUTTON_BASE_URL` a ese servidor. La [configuración predeterminada](../../playwright.config.mjs) inicia desarrollo.
2. Priorizar C manual en Modelo. Comprobar primero que se pueden localizar encabezados con el menú cerrado. Reabrir desde el valor registrado. Anotar por pulsación modo, estado visual, `aria-expanded`, foco DOM, destino virtual identificable, texto literal y recuperación. Marcar lo indeterminado. Probar flechas, H, Mayús+H y NVDA+F7, cerrar la lista de elementos por separado y verificar Escape, foco, encabezados y continuidad en el compositor.
3. Repetir A y B manualmente en ambos sentidos, preparando el valor inicial antes de cada recorrido. Comparar con Canal en `/` y completar progresivamente la matriz Chrome/Edge y cuatro configuraciones Light de LCL.4A. Mantener separadas las pruebas con JAWS y VoiceOver propuestas en el [informe contextual](CONTEXTUAL_ACCESSIBILITY_REPORT.md). Registrar toda barrera desde un estado reproducible y comprobar una alternativa accesible si existe.

[Recomendación de arquitectura](../DECISIONS.md#lcl4b--recomendación-provisional-sobre-select) · [Preparación para beta](BETA_READINESS_REPORT.md)

## RR.1.3A · Navegación virtual en Modelo

El autor comunica el resultado del protocolo C de RR.1.3A: no pudo acceder a los encabezados del fondo con Modelo abierto y recuperó el foco y la continuidad sin dificultad. Se solicitó la comprobación sobre la candidata `2f3db4c`, Chrome/NVDA, Standard Light y zoom 100 %. El autor aporta posteriormente la transcripción del Visualizador de voz de NVDA. No se registraron versiones, pulsaciones individuales, estado visual/DOM por paso ni revisión efectiva del entorno manual. Se oye Next.js Dev Tools, lo que apunta a desarrollo, no a una build de producción confirmada.

F006A33-02: no se acredita una barrera esencial en el recorrido comunicado. Se propone reclasificar como limitación conocida de beta en ese contexto, conservando el hallazgo de axe `aria-hidden-focus`, la incertidumbre sobre otros contextos y la necesidad de ampliar cobertura. No implica conformidad WCAG ni aislamiento virtual general. Pendiente RR.1.3B: identificar, explorar, cancelar, confirmar y recuperar el valor de Canal y Modelo con NVDA.

### Extracto de la transcripción aportada

```text
Modelo  cuadro combinado  Guía  contraído  abre lista
lista
Guía  1 de 2
Guía detallada  sin seleccionar  2 de 2
Guía  1 de 2
Guía detallada  sin seleccionar  2 de 2
sin encabezado siguiente
sin encabezado siguiente
sin encabezado siguiente
sin encabezado siguiente
sin encabezado siguiente
Lista de Elementos  diálogo
árbol
Filtrar por:  edición  Alt+  f  en blanco
Cancelar  botón
```

En una secuencia posterior se anuncian Modelo contraído, encabezados de Mensajes e Historial, y, tras una reapertura, «sin encabezado siguiente», «sin encabezado anterior» y «Open Next.js Dev Tools». Los encabezados parecen recuperarse después del cierre, pero la transcripción no sincroniza el estado visual de Select con cada anuncio; el acceso a Dev Tools podría corresponder a una salida del menú. También hay cambios de foco a Speech Viewer y a una extensión del navegador. Se solicita confirmación humana de apertura/cierre en ambos momentos y del tipo de servidor. No se atribuye al Select un acceso al fondo sin esa correlación. La falta de un anuncio explícito de selección de Guía se examinará en RR.1.3B.

**Aclaración del autor:** Select estaba visualmente cerrado cuando NVDA anunció los encabezados del fondo y Next.js Dev Tools. La recuperación de contenido tras cerrar es coherente con el aislamiento observado durante la apertura. RR.1.3A: recorrido humano satisfactorio, F006A33-02 se propone como limitación conocida no bloqueante en este contexto; se conserva `aria-hidden-focus` y la cobertura pendiente. La presencia de Dev Tools impide acreditar que la ronda fuese sobre una build de producción; registrar esa limitación y priorizar producción para RR.1.3B.

## RR.1.3B · Identificación, exploración y confirmación de valores

El autor informa las cinco comprobaciones satisfactorias en ambos contextos (Canal en Sistema y Modelo en Demo): identificación del valor inicial, exploración de alternativas, cancelación y conservación, confirmación del nuevo valor, retorno del foco y continuidad. Resultado declarado: 10/10 comprobaciones de tarea. No aporta locuciones literales, versiones ni confirmación de build de producción; no presupone que los anuncios de selección sean siempre explícitos o que la discrepancia `aria-selected` haya desaparecido.

F005B5-02 / F006A6-03 y RR-03: no se acredita impedimento funcional en los recorridos comunicados. La discrepancia semántica y la intermitencia histórica se conservan como limitaciones conocidas no bloqueantes en este contexto. Queda pendiente ampliar cobertura AT/navegador y confirmar build de producción. No modificar la primitiva o sus tests para resolver únicamente estas discrepancias. Pendiente RR.1.3C: anuncios y recuperación del chat.

## RR.1.3C · Anuncios y recuperación del chat

El autor informa cinco recorridos satisfactorios: generación, interrupción, recuperación de errores, acciones de respuesta y cambio de conversación. Aporta transcripción de Chrome/NVDA que permite corroborar parcialmente los anuncios:

```text
Generando respuesta…
Respuesta lista.
Generación detenida.
Valoración guardada.
Respuesta copiada.
```

Además se registra «Guía detallada», «seleccionado» y el trigger contraído con el nuevo valor, evidencia complementaria de RR.1.3B en Modelo. Se anuncia «Programa de la sesión» como conversación actual. No figura literalmente el mensaje de error recuperable en el extracto ni hay correlación temporal completa del cambio de hilo y de todas las acciones; esos resultados quedan como observación declarada por el autor. No se registraron versiones ni se acredita la revisión/build del servidor de esta prueba manual.

FHC32-02: no se acredita una barrera esencial en los cinco recorridos comunicados. Las locuciones y la semántica observadas aportan evidencia favorable; frecuencia y comprensión de anuncios en otros contextos requieren investigación con participantes. La clasificación propuesta es limitación conocida no bloqueante. No se afirma conformidad WCAG ni cobertura integral de tecnologías de asistencia.
