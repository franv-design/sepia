# PC.3.6b.2 · Foundations Documentation

> Archivo de Explorar · 17 de diciembre. Las propuestas, revisiones y pendientes corresponden a esa fecha. La [separación de Sistema e Investigación](PUBLIC_EXPERIENCE.md#recorridos-y-enlaces) sustituye la estructura de página única.

17 de diciembre de 2026 · Candidata local para revisión humana. La [muestra](EXPLORE_EDITORIAL_SAMPLE.md) fue revisada visualmente y aceptada como base. Se mantiene la [matriz](EXPLORE_EDITORIAL_INVENTORY.md). PC.3.6c no ha comenzado.

## Decisiones editoriales

Un documento con cuatro áreas. El [índice contextual](../app/explore.tsx) reutiliza los destinos y títulos de cada área. Mantiene ocho fundamentos, doce fichas con formulario y los dos destinos ya desarrollados de Research. El resto de Research conserva su contenido. El índice lateral fijo sigue el desplazamiento sin escribir el historial. En móvil el índice está antes del contenido y sigue el fragmento para evitar que un cambio de altura mueva la lectura. Los controles permanecen montados. Las explicaciones se traducen, los identificadores CSS y nombres técnicos se conservan.

Los [ocho apartados](../app/explore-foundations.tsx) distinguen la referencia fija, la prueba interactiva y los resultados históricos enlazados. Las comparaciones de lectura y contraste mantienen sus condiciones indicadas. El movimiento efectivo sigue aplicándose a los botones de comparación. Las ilustraciones de geometría y capas aíslan propiedades, por lo que la prueba de interacción y de adyacencia debe hacerse en el consumidor.

| Fragmento | Tarea y referencia |
|---|---|
| #foundation-principles | Conservar la nota y reconocer los grupos. [Principios](PROJECT_BRIEF.md) y [formulario](../app/design-system.tsx). |
| #foundation-color | Elegir por finalidad, comparar ambos Light y comprobar el par. [Consulta](../app/explore-color.tsx), [primitivas](../app/tokens/primitives.css), [roles](../app/tokens/semantic.css). |
| #foundation-typography | Comparar lectura y campo. [Fuentes](../app/layout.tsx), [lectura](../app/globals.css), [Label](../components/ui/label.tsx), [Input](../components/ui/input.tsx) y [chat](../app/demo/chat/chat.module.css). |
| #foundation-spacing | Separar caja, indicador, activación y foco. [Switch](../components/ui/switch.tsx), [Checkbox](../components/ui/checkbox.tsx), [acciones](../components/ui/action-styles.ts), [Card](../components/ui/card.tsx). |
| #foundation-surfaces | Distinguir borde estructural, operativo y de capa. [Select](../components/ui/select.tsx), [Dialog](../components/ui/dialog.tsx) y [Tooltip](../components/ui/tooltip.tsx). |
| #foundation-interaction | Comparar pulsación y persistencia. [Estados](../app/tokens/component-states.css), [tacto](../components/adaptive/button-touch-feedback.ts) y [adaptaciones](../app/tokens/adaptive-states.css). |
| #foundation-preferences | Leer la [sesión](../app/preference-session.tsx), la excepción de Explore y el [resultado](../components/adaptive/preferences.ts). El valor de sesión sin solicitud explícita muestra el predeterminado. |
| #foundation-tokens | Seguir Button hasta su fondo y tinta. Contrastar el literal de Card y el radio local de Checkbox. [Arquitectura](architecture/SEMANTIC_ROLE_ARCHITECTURE.md). |

## Inventario y mantenimiento

El [extractor](../scripts/color-inventory.mjs) conserva el nombre y la salida de la muestra. Ejecutar `node scripts/color-inventory.mjs` y después `node scripts/color-inventory.mjs --check`. El [JSON](../app/color-inventory.json) contiene 50 primitivas, 43 roles con [usos ES/EN](../scripts/role-usage.mjs) y tres medidas semánticas. También registra el radio base de globals, las dos variables de fuentes de interfaz y los siete radios y tres alias tipográficos derivados. Las variables de fuente enlazan archivos locales, sin prometer una escala tipográfica. Las utilidades de espaciado y las medidas propias de cada consumidor se describen en contexto.

Conservar las exclusiones de PC.3.6b. Revisar a mano nuevas declaraciones, cambios de sintaxis o ámbito, consumidores, textos y ejemplos. El extractor reconoce bloques concretos y las asignaciones Light. No evalúa portales, pseudoelementos ni la cascada general. La comprobación de deriva solo cubre las fuentes extraídas. El arranque del servidor no regenera datos.

Para Figma se proponen colecciones de primitivas y roles con dos modos Light, estilos tipográficos y anotaciones de composición y comportamiento. Mantener unidades originales, fórmulas, alias, estado, superficie y referencia de versión. Las capas privadas, valores heredados y diagnósticos quedan fuera de la propuesta de variables públicas. No se creó ninguna biblioteca ni sincronización.

## Comprobaciones ejecutadas

- Comparar fuentes CSS, tipográficas y consumidores con la matriz. Regenerar el inventario y verificar su igualdad. Revisar TypeScript y ESLint.
- [Foundations](../tests/validation/foundations.spec.mjs) recorre las dos lenguas y las ocho combinaciones locales de contraste, claridad y movimiento a 320 y 1280 px. Comprueba títulos, usos de roles, medidas compartidas, índices, foco, persistencia de nota, campo y Switch, ancho del documento y reducción impuesta con colores forzados. En escritorio comprueba el cambio de apartado al desplazar sin alterar la URL.
- [Color](../tests/validation/explore-color.spec.mjs) y [pares](../tests/validation/explore-pairs.spec.mjs) cubren fragmentos, enlaces, copia, teclado, ambos ámbitos Light y Checkbox. [Experiencia pública](../tests/validation/public-experience.spec.mjs) comprueba además la sesión, el teclado y el almacenamiento. [BR](../tests/validation/br.spec.mjs) conserva la regresión de contraste.
- Inspección visual local de geometría a 1280 px y preferencias a 320 px en Chrome. Se aclaró el orden de lectura y presentación en el resultado del preset.

## Resultados del 17 de diciembre

TypeScript sin emisión, ESLint dirigido, regeneración y comprobación de deriva correctos. Los enlaces relativos del registro resuelven a archivos locales. Next 16.4.6 completó la compilación local de producción y la generación de 12 páginas estáticas. No se publicó la salida.

Chrome en Windows, Next en desarrollo en localhost:3000, un worker. La ejecución conjunta final pasó los 20 casos en 3,2 minutos. Incluye 2 Foundations, 3 explore-color, 2 explore-pairs, 4 br y 9 public-experience. En una ejecución previa, tras volver a Resumen para cambiar el contraste, la prueba de pares buscaba Checkbox en el índice sin entrar en Componentes. Se corrigió ese recorrido sin alterar la medición. No se ejecutó toda la suite del repositorio.

En ambos idiomas y anchos se recorrieron los ocho destinos del índice con Enter y se verificaron el foco y el enlace activo. Los fondos calculados de los dos Button de Interacción fueron distintos entre sí y permanecieron estables en todas las combinaciones locales.

Las 16 combinaciones pasaron a ambos anchos con el texto, la nota y el Switch conservados. Coincidieron los 43 roles en ambos contrastes, las descripciones en ambos idiomas y la geometría compartida. La comprobación lingüística automática cubre estructura y correspondencia con los textos del inventario. La calidad editorial requiere lectura humana.

## Pendiente de revisión humana

Revisar títulos y descripciones ES/EN con lectores, el descubrimiento de los índices, la separación entre las comparaciones fijas y los controles adaptativos y la clasificación para Figma. Quedan pendientes zoom nativo, otros motores, tacto físico, lectura asistida y evaluación con participantes. La emulación de colores forzados solo acompaña la prueba de movimiento. No permite afirmar legibilidad, conformidad ni reducción de carga cognitiva. Mantener PC.3.6 abierta y el repositorio privado.
