# Button · Resiliencia adaptativa 004D

La configuración seleccionada y su verificación están en [Regresión 004E](#regresión-004e). El ensayo 004D se conserva a continuación como referencia histórica.

**Standard Light · 6 de diciembre de 2026.** Comparación en `/lab/button` sobre Chrome 158.0.8127.108 headless en Windows, con Playwright y la infraestructura de 004C. Las alternativas usan el mismo Button que las referencias y están acotadas al laboratorio. Conservan las seis variantes, la paleta aprobada, los ocho tamaños, la escala de Maia y Atkinson Hyperlegible Next en el candidato. El indicador de foco y las alternativas de esta tarea siguen pendientes de revisión humana. [Especificación](../specifications/BUTTON.md) · [Validación 004C](BUTTON_REPORT.md)

## B004C-04 y B004C-05 · Altura y composición

Las tres filas de «Resiliencia adaptativa» usan las mismas seis acciones, el mismo ancho y el mismo patrón de grupo. Comparan Baseline Maia, el candidato actual y el candidato con crecimiento. Los grupos flex permiten saltar de fila, el grid y los elementos admiten encogimiento y, hasta 32 rem de viewport, las acciones se apilan en orden de lectura. Las dos referencias tienen scroll local para inspeccionar sus limitaciones. El grupo con crecimiento permanece en flujo normal y permite leer las etiquetas completas sin desplazamiento horizontal.

- **Componente.** En botones con texto, la altura nominal pasa a ser mínima. La caja crece con las líneas. El padding vertical por lado reutiliza el espacio de Maia disponible tras descontar una línea nominal y los dos bordes. Se redistribuye durante Active para bajar el contenido 1 CSS px con la misma caja. La etiqueta puede envolver y romper palabras sin espacio cuando se agota el ancho. Los cuatro icon-only conservan su caja cuadrada.
- **Foundations.** Se comprobaron 48 pares de muestras al 100%, con dos iconos en las variantes de texto y con un icono en icon-only. Coincidieron ancho, altura (24, 32, 36 o 40 CSS px), tipografía, gap, padding horizontal y posiciones relativas. Las alturas evaluadas con texto ampliado resultan del contenido.
- **Composición.** El grid con mínimo cero y el apilamiento por sí solos dejan desbordar a las dos referencias de altura fija y etiqueta indivisible. El control «Aplicar la composición resiliente» combina el grupo con la alternativa de crecimiento en «Jerarquía». El ancho de página medido pasa de 339 a 320 CSS px bajo estrés. «Interacción real» y «Matriz visual» conservan sus áreas de inspección con scroll.

Exceso horizontal de cada grupo a 320 CSS px con la etiqueta larga, el texto al 200% y el espaciado personalizado. La altura corresponde al botón Primary de etiqueta larga.

| Tamaño | Maia | Candidato actual | Candidato con crecimiento | Altura de Primary con crecimiento |
|---|---:|---:|---:|---:|
| xs | 703 px | 694 px | 0 px | 188 px |
| sm | 844 px | 849 px | 0 px | 264 px |
| default | 844 px | 849 px | 0 px | 268 px |
| lg | 852 px | 857 px | 0 px | 314 px |

Se ensayaron 32 combinaciones de ancho, tamaño y ajustes tipográficos. En cada una, las seis cajas y los rectángulos de texto del grupo con crecimiento caben en sus límites. Bajo estrés, Primary conserva su rect durante Espacio y después se activan las otras cinco acciones con Tab y Enter. La altura de una acción con etiqueta larga puede ocupar gran parte de la pantalla. Las etiquetas se deben evaluar en contexto antes de promover la alternativa. [Reflow, W3C](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [Comparación a 320](evidence/004D/320-reflow-comparison.png) · [Grupo con crecimiento](evidence/004D/320-fluid-actions.png)

## B004C-03 · Foco y recorte

El candidato mantiene el outline sólido Sea/500 de 2 CSS px a 2 CSS px del control. En la prueba de estrés, el borde del contenedor recorta la pintura exterior. «Reservar espacio para el outline» aplica un padding igual a la suma de grosor y separación y un gap un píxel mayor. Con los valores iniciales se miden 4 px libres hasta el borde de recorte y 5 px entre vecinos. Tab y Shift+Tab conservan el orden. Para usar esta composición, cada ancestro que recorte debe dejar el perímetro libre y los vecinos no deben invadirlo. Si el recorte sirve a otro contenido, se puede trasladar a un contenedor separado. El ensayo cubre una pista y dos controles, con el indicador experimental y sin overlays. El recorte parcial del outline y la ocultación total del control se evalúan por separado. [W3C · 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) · [Sin reserva](evidence/004D/focus-without-clearance.png) · [Con reserva](evidence/004D/focus-with-clearance.png)

## B004C-06 · Link icon-only

La comparación enfrenta el Link icon-only actual con un ensayo que baja solo el icono 1 CSS px durante Active. Ambos mantienen caja, pintura y outline durante Espacio. La alternativa suprime el desplazamiento con movimiento reducido y, en la prueba combinada con colores forzados emulados, conserva el outline. Link con etiqueta mantiene su subrayado de 2 px durante Active. La elección de señal y la admisión del patrón icon-only quedan pendientes de revisión humana y evaluación de percepción. [Pulsación comparada](evidence/004D/link-icon-active.png)

## B004C-08 · Área interactiva y densidad

Outline en reposo, con botones contiguos y nombres «Anterior» y «Siguiente». El sondeo asigna puntos de una malla de paso 1 CSS px a partir de `elementFromPoint`. El conteo aproxima el área efectiva y varía con la cuantización de hit testing. Las nueve sondas del cuadrado centrado de 23,8 px ayudan a localizar esquinas perdidas. Para el análisis de separación se usa un círculo de diámetro 24 px por target potencialmente insuficiente y se comprueba la distancia entre centros y a las zonas operables muestreadas del vecino. [W3C · 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

| Tamaño | Cajas visuales | Puntos nativos con gap de 8 px | Puntos ampliados con gap de 8 px | Distancia entre centros con gap de 1 / 8 px |
|---|---|---:|---:|---:|
| xs | 65,81 × 24 y 72,88 × 24 px | 1.552 / 1.700 | 2.059 / 2.262 | 70,34 / 77,34 px |
| icon-xs | 24 × 24 px | 503 / 503 | 841 / 841 | 25 / 32 px |
| icon-sm | 32 × 32 px | 871 / 871 | 1.369 / 1.369 | 33 / 40 px |

- En las zonas nativas faltan esquinas del cuadrado centrado. En los pares probados, los círculos quedan separados incluso con gap de 1 px y el hit vecino muestreado más próximo a un centro está a 12,5 px para `icon-xs`. Con gap de 8 px hay más margen. La excepción debe verificarse frente a todos los controles, también en otras filas y columnas.
- El pseudo-elemento transparente amplía el área nativa nominalmente 2 px por lado y mantiene la caja visual y el foco. En los tres tamaños, las nueve sondas alcanzan el botón y los clics 1 px fuera de las caras exteriores activan el vecino correcto. Con gap de 8 px quedan 4 px entre extensiones. Con gap de 1 px se solaparían 3 px. El laboratorio aplica la ampliación solo en la fila que reserva espacio.
- La caja redondeada y las alturas nominales proceden de Maia. La separación y las colisiones pertenecen a la composición. La extensión del área es un ensayo local del componente. Queda por comprobar precisión táctil, recorte por ancestros y convivencia con controles de otras filas o capas. [Comparación de icon-xs](evidence/004D/icon-xs-targets.png)

## Repetición y estado

**Resultado automatizado de 004D.** Pasaron las cuatro pruebas 004D. La suite completa registró 9 pruebas aprobadas y 1 fallida, con las ocho aserciones de reflow de la composición original.

En la ejecución 004D el archivo `button-resilience.spec.mjs` agrupó las cuatro pruebas nuevas. Los adjuntos JSON y PNG quedaron en `test-results/`. La ejecución conservó las aserciones fallidas de «Jerarquía» 004C con la composición original y el registro de contraste de Maia Destructive (B004C-01) en axe. Para la repetición con el código actual, usar los filtros de 004E al pie del informe.

| Evidencia | Estado |
|---|---|
| Automatizada | Geometría nominal, texto simulado al 200%, espaciado aislado y combinado, reflow, etiquetas largas, Active, operación por teclado, recorte geométrico del foco, hit testing, colores forzados y movimiento reducido emulados. |
| Manual | Pendiente repetir con zoom real de navegador, hoja externa de espaciado, teclado y lector de pantalla, Windows High Contrast y dispositivos táctiles. Revisar clipping con ancestros y controles superpuestos. |
| Con usuarios | Pendiente evaluar comprensión de presión y foco, escaneabilidad de etiquetas multilínea y errores de pulsación en grupos densos. |

El alcance de la evidencia es Standard Light y las composiciones de prueba. [Hallazgos](../audit/FINDINGS.md) · [Decisiones](../DECISIONS.md)

## Regresión 004E

Las secciones anteriores preservan la ejecución y las capturas del ensayo 004D. En 004E se adopta el candidato con crecimiento y la composición resiliente de «Jerarquía». El candidato sin altura flexible permanece como comparación y la casilla de reproducción activa la jerarquía original.

**Resultado 004E.** 11 pruebas aprobadas en Chrome 158.0.8127.108 headless sobre Windows. Este total incluye 10 pruebas de regresión y 1 de caracterización histórica. ESLint y TypeScript también pasaron. [Candidato a 320 CSS px bajo estrés](evidence/004E/320-default-actions.png)

- **Candidato predeterminado.** En 32 combinaciones de ancho, tamaño y ajustes simulados, la página conserva el ancho del viewport y las etiquetas caben en las tres composiciones funcionales medidas. En el caso combinado de 320 CSS px se activan las seis acciones de «Jerarquía» con teclado. Se verifican también las 48 combinaciones de variante y tamaño en reposo, el render de 004D.1, la caja y los puntos sondeados en Active, el foco con reserva, la señal de Link icon-only, la geometría del área ampliada y su espacio sin activación entre vecinos.
- **Caracterización histórica.** Con el control de reproducción activo y los dos ajustes tipográficos aplicados a 320 CSS px, ocho combinaciones conservan 339 CSS px de ancho de página. La prueba registra la condición observada y adjunta las mediciones. En axe se conserva el hallazgo de contraste de Maia Destructive.
- **Validación pendiente.** Zoom de navegador, hoja externa de espaciado, lectores de pantalla, tacto físico, colores forzados del sistema, overlays y evaluación perceptiva con usuarios.

Ejecutar `pnpm exec playwright test --reporter=list --grep-invert "historical characterization"` para la regresión del candidato, y `pnpm exec playwright test --reporter=list -g "historical characterization"` para la reproducción. Sin filtro se ejecutan ambas. `BUTTON_BASE_URL` permite reutilizar un servidor del checkout y `BUTTON_BROWSER_CHANNEL=chrome` usar Chrome instalado. [Decisión](../DECISIONS.md#task-004e--adopción-de-mejoras-de-accesibilidad-de-button) · [Síntesis](../research/BUTTON_RESEARCH_SUMMARY.md)
