# Task 002 · Auditoría inicial del sistema

La base `ce490fd` instala los doce componentes solicitados. Next.js y React montan una sola aplicación. shadcn/ui radix-maia aporta wrappers locales, Tailwind 4 genera utilidades desde CSS, Radix proporciona primitivas interactivas y next-themes alterna claro/oscuro con una clase global. Los roles de color en OKLCH y el radio base son los principales puntos de tematización. [Decisiones de instalación](../DECISIONS.md)

## Resultados

- Conservar la composición de una sola biblioteca, los controles HTML nativos, las primitivas Radix, los pares semánticos y los contratos de variantes ya instalados.
- BR.1 retiró el atajo global D y localizó los cierres de Dialog. Revisar límites y foco. La inspección también identificó etiquetas de cierre sin localizar, un glifo común en Checkbox marcado y mixto, y estados visuales acoplados por opacidades.
- La base permite probar roles semánticos más específicos y ajustes locales. Densidad, legibilidad, foco y carga cognitiva también dependen de variantes, patrones y contenidos. Explorar preferencias combinables con pruebas de precedencia, portales y tareas de usuario.

## Entregables

| Documento | Contenido |
|---|---|
| [Inventario](TOKEN_INVENTORY.md) | Variables, valores, consumidores y foundations importadas |
| [Matriz de componentes](COMPONENT_MATRIX.md) | API, tamaños, estados y semántica |
| [Accesibilidad](ACCESSIBILITY.md) | Requisitos, observaciones y pruebas pendientes |
| [Adaptabilidad](ADAPTABILITY.md) | Puntos de extensión y preguntas de investigación |
| [Hallazgos](FINDINGS.md) | Evidencia trazable, prioridad y alternativas |

## Comprobaciones y revisión humana

Se inspeccionaron los estilos globales, el layout, el proveedor, la configuración, los doce wrappers y las composiciones del playground. Se contrastaron los criterios con documentación oficial. La validación en navegador disponible corresponde a Task 001 y está registrada como antecedente. Task 002 aporta evidencia estática y no establece conformidad AA o AAA.

La revisión humana debe confirmar contraste compuesto, foco y teclado, lector de pantalla, objetivo efectivo, zoom, forced colors y movimiento reducido. La comprensión de etiquetas, ayuda, errores y jerarquía requiere evaluación con usuarios. Posponer las decisiones sobre nuevos tokens y precedencia de preferencias hasta revisar esa evidencia.
