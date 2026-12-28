# PC.3.6b · Muestra de Explore

> Archivo de Explorar · 17 de diciembre. Las propuestas, revisiones y pendientes corresponden a esa fecha. La [separación de Sistema e Investigación](PUBLIC_EXPERIENCE.md#recorridos-y-enlaces) sustituye la estructura de página única.

17 de diciembre de 2026 · Candidata local para revisión humana. PC.3.6 sigue abierta. Base 1a785e0 más cambios locales. [Matriz de partida](EXPLORE_EDITORIAL_INVENTORY.md) y [decisión editorial](DECISIONS.md).

## Alcance aprobado y propuesta visual

La aprobación humana conserva cuatro áreas, ocho fundamentos y trece temas de investigación en un documento. La referencia pública final incluirá todos los tokens públicos vigentes. Esta muestra cubre el inventario cromático y exclusivamente F2, la ficha Checkbox, R4 y la evidencia vinculada de R11. El resto de los temas mantiene su tratamiento anterior. La clasificación de los roles y el diseño de la muestra están pendientes de revisión.

| Destino en / | Recurso reutilizado | Patrón propuesto |
|---|---|---|
| #foundations → #foundation-color | [Chapter, índice y traducción](../app/explore.tsx), [idioma](../app/language.tsx) | Índice local por fragmento. El índice principal mantiene el área activa. No se crean rutas ni se desmontan los ejemplos. |
| #color-primitives | [Primitivas](../app/tokens/primitives.css), Button y grupo de radios nativos para elegir un tono | Filas por familia, cinco o diez columnas según espacio. Una selección compartida permite recorrer todos los tonos con flechas. Nombre, identificador y valor seleccionables. Copia manual si el navegador rechaza la operación. |
| #color-roles | [Semánticos](../app/tokens/semantic.css), Badge y [guía](../app/explore-color.tsx) | Consulta por responsabilidad, selección abierta de inicio. Dos columnas fijas por modo y nombre de fila completo encima en móvil. Distinguir muestras de referencia fijas de componentes que responden a preferencias. |
| #checkbox | [Ejemplos](../app/design-system.tsx), [Checkbox](../components/ui/checkbox.tsx), Label, Card y ComponentNotes | Interacción original antes de explicación, tabla de señales, detalle técnico opcional y enlaces de ida y vuelta. Composición de estados se explica en la ficha. |
| #research-contextual-contrast | [Pintura real](../app/tokens/component-states.css), [adaptaciones](../app/tokens/adaptive-states.css), [BR-C01 y ajuste posterior](research/BETA_FOUNDATION_CONSOLIDATION.md) | Pregunta, esquema anotado, prueba real enlazada y comparación histórica. El esquema amplía proporciones para explicar relaciones. Las muestras reconstruyen solo pares registrados, sin simular versiones antiguas de componentes. |
| #research-accessibility-validation | [Medición de Checkbox](../tests/validation/explore-pairs.spec.mjs), [regresión de Badge](../tests/validation/br.spec.mjs) | Identificar revisión, método, condiciones, resultado acotado y preguntas abiertas. Mantener independientes los datos locales de Checkbox y el antecedente BR.1. |

La propuesta usa jerarquía tipográfica, espacio y divisores. Los colores pertenecen al objeto que se documenta. Las explicaciones permanecen legibles sin distinguir los tonos. No se añaden patrones gráficos, fichas de catálogo ni enlaces públicos a laboratorios.

## Mantenimiento y límites

- Ejecutar `node scripts/color-inventory.mjs` al cambiar fuentes y `node scripts/color-inventory.mjs --check` para detectar deriva. El [extractor](../scripts/color-inventory.mjs) contiene el registro editorial de responsabilidades. El [JSON](../app/color-inventory.json) es generado, sin edición manual. La prueba de inventario ejecuta la comprobación. El arranque de Next no regenera por sí solo.
- Se incluyen 50 primitivas y 43 roles cromáticos en seis grupos. La clasificación conserva destructive por su uso compartido, incluido aria-invalid en Badge. Se excluyen accent y accent-foreground de compatibilidad, la tinta privada _button-destructive-interaction-ink, las variables privadas de estados, los alias derivados de @theme y los valores heredados chart/sidebar. Los recursos de diagnóstico, Dark y las dimensiones geométricas quedan fuera de esta consulta cromática. Revisar la clasificación antes de extenderla.
- La extracción reconoce bloques concretos de Light y sus overrides Standard y High Contrast sin colores forzados. Comprueba nombres, duplicados, referencias y literales del formato esperado. Si cambian selectores, orden o expresiones hay que revisar el extractor. No resuelve la cascada general, los portales ni las excepciones de cada estado. Comparar ambos ámbitos en navegador antes de aceptar cambios.
- Para Figma conservar nombre, referencia a primitiva o literal y dimensión de contraste. Verificar los usos por separado. Sin sincronización, creación de variables ni biblioteca en esta fase.

## Registro de validación local

Resultado final del 17 de diciembre. TypeScript y ESLint sobre los archivos revisados sin errores. 18 pruebas aprobadas en Chrome con un worker, 3 de explore-color, 2 de explore-pairs, 4 de br y 9 de public-experience. Los 43 roles coinciden en ambos ámbitos Light con las muestras calculadas en el navegador. El control de deriva del JSON está incluido. No se ejecutó el conjunto completo del repositorio ni una compilación de producción.

Chrome en Windows, Next en desarrollo, servidor local existente. [Recorrido](../tests/validation/explore-color.spec.mjs) a 320 y 1280 px con paleta, flechas, copia, tablas expandidas, Enter, Tab, Espacio, ubicación por fragmento, enlaces, preferencias locales, cambio ES → EN y conservación de selección. La inspección visual a 320 px motivó separar el nombre del rol de sus asignaciones. [Experiencia pública](../tests/validation/public-experience.spec.mjs) cubre además sesión, navegación, movimiento impuesto y almacenamiento bloqueado.

En el recorrido de medición a 1280 × 900, se vuelve al ejemplo por enlace y Tab después de marcarlo con Espacio. Se comprueba el trazo blanco del SVG, el relleno, el outline sólido y el fondo blanco de Card. Los pares inversos dan el mismo cociente de luminancia sRGB. Sea/500 sobre blanco da 5,98:1 y Sea/700 sobre blanco 11,30:1, redondeados para lectura. Es un resultado de estilos calculados en dos configuraciones de contraste, con claridad predeterminada. Quedan fuera hover, presión, capas intermedias, recortes, percepción, otros motores y tecnología de asistencia. El registro no se actualiza al cambiar un ajuste local.

Revisar con el autor el descubrimiento de los índices, la facilidad de consultar y copiar un tono, la claridad de la tabla estrecha y la distinción entre muestra, diagrama y evidencia. Verificar la redacción bilingüe con lectores. Pendientes otras combinaciones, zoom, colores forzados y evaluación con participantes. La extensión y la publicación requieren decisiones posteriores.
