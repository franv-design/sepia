# Adaptabilidad

El baseline comparte una biblioteca y cambia roles de color entre claro y oscuro mediante una clase global. El proveedor, los portales, la composición con primitivas y las variantes existentes ofrecen puntos de extensión. Los tres modos del proyecto representan objetivos de experiencia.

| Modo | Palancas disponibles | Límites y preguntas a evaluar |
|---|---|---|
| Standard | Mantener semántica y composición. Ajustar pares textuales, superficies y límites mediante variables actuales. | Los estados se acoplan a primary/input/muted/ring/destructive mediante mezclas y alfa. Establecer primero una línea base de contraste, foco y navegación por variante. |
| High Contrast | Probar roles semánticos para borde de control, foco, error y estados que deban cambiar de modo independiente. Aumentar grosor o visibilidad mediante variables o clases. Conservar señal de forma para selección. | Hover, ring y contornos finos dependen del fondo y de opacidades. Forced colors requiere comprobar sus colores y señales propios. Contraste mejorado de texto es un objetivo específico de 1.4.6. |
| Low Cognitive Load | Explorar tipografía, separación y objetivos más amplios con variantes. Mantener etiquetas visibles, acción principal clara y errores concretos mediante composición y contenido. Reducir estímulos y evaluar divulgación progresiva. | Una paleta no puede ordenar acciones, decidir dónde va el foco, adaptar lenguaje o controlar anuncios. Varias clases fijan dimensiones, wrapping, transiciones y estructura visual. La conveniencia de cambios requiere evaluación con usuarios. |

| Nivel de adaptación | Candidatos de investigación |
|---|---|
| Semantic tokens | Valores compartidos para superficie, texto, separación visual, feedback y foco cuando el rol se repite. Probar si es preciso distinguir un borde decorativo de un límite de control. |
| Component tokens y CSS Custom Properties | Probar control localizado del scrim de Dialog, geometría de Switch o separación de Card si la necesidad se limita a ese componente. Contrastar alcance global, local y herencia en portal. |
| Component variants | Ver si tamaños existentes cubren las densidades, y estudiar variantes con objetivos mayores o iconos acompañados de texto cuando el cambio sea visible y optativo. |
| Component behavior | Conservación de la posición del foco, cierre y recuperación; ajustes de delay de Tooltip o cancelación de animaciones sin romper el ciclo de cierre. |
| Interaction patterns | Simplificar grupos de acciones, usar ayuda persistente y progresión comprensible. En conversación, probar estados de envío y procesamiento con anuncios proporcionados y opciones de recuperación. |
| Content adaptations | Explorar lenguaje directo, instrucciones junto al control, descripciones visibles y resúmenes para contenido largo. Mantener significado y comprobar la comprensión. |

## Combinación de preferencias

Claro/oscuro, refuerzo visual y carga cognitiva pueden variar independientemente. Es plausible ensayar selectores separados y reglas de precedencia para propiedades compartidas como spacing, grosor del foco y movimiento. Un perfil combinado debe alcanzar Dialog, Select y Tooltip en sus portales y respetar las preferencias del sistema. Comparar alcance en raíz y en regiones, precedencia, persistencia, hidratación inicial y combinaciones con reduced motion y forced colors. El coste de mantener combinaciones y su efecto en tareas reales informarán la decisión posterior. [Theming de shadcn/ui](https://ui.shadcn.com/docs/theming) · [Guía cognitiva W3C](https://www.w3.org/TR/coga-usable/)

## Alcance implementado en LCL.3

En el chat, «Lectura y comprensión» activa un preset reversible que combina Legibility y Presentation. Contraste, Esquema de color y Movimiento se configuran de forma independiente. La evidencia de beta cubre Standard Light, High Contrast Light y la combinación del preset con ambos. Dark conserva el carácter provisional. Las comparaciones granulares quedan disponibles en el Playground para investigación. [Responsabilidades y valores](../architecture/SEMANTIC_ROLE_ARCHITECTURE.md#lcl3--responsabilidades-de-low-cognitive-load) · [Hallazgos y límites](FINDINGS.md#lcl3--consolidación-y-validación)
