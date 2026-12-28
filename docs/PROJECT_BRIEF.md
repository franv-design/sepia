# Sepia Design System · Alcance y mapa documental

Preparación de la primera beta pública · RR.4 · 27 de diciembre de 2026 · Pendiente de autorización para publicar.

Sepia es un proyecto personal de investigación aplicada y portfolio de Product Design. Parte de shadcn/ui y trabaja sobre código funcional, con Figma como referencia complementaria. El diseñador dirige la investigación y decide qué adoptar. La IA apoya la exploración, la implementación y la documentación.

**Pregunta de investigación.** ¿Cómo podemos evolucionar un sistema de diseño existente para adaptarlo a diferentes necesidades de accesibilidad, utilizando la inteligencia artificial como soporte del proceso de diseño y manteniendo la consistencia, escalabilidad y mantenibilidad del sistema?

## Alcance implementado

La experiencia bilingüe conecta la portada (`/`), Sistema (`/doc`, fundamentos, tokens, componentes y formulario), Investigación (`/research`) y el chat con respuestas simuladas (`/demo`). Los laboratorios son herramientas internas de investigación. El chat permite estudiar contenido dinámico, espera, acciones y recuperación de errores sin conectar un modelo.

Una biblioteca compartida combina esquema claro u oscuro, contraste Standard o High Contrast, claridad y movimiento. La sesión empieza en Claro y se conserva al navegar internamente. Recargar reinicia las preferencias adaptativas. El idioma se guarda aparte. Ver [sesión y excepciones locales](PUBLIC_EXPERIENCE.md#recorridos-y-enlaces).

### Entrada a Low Cognitive Load

High Contrast Light aportó la base para explorar legibilidad y presentación por separado en LCL.2. LCL.3 consolidó Structured Clarity (Low Cognitive Load) como un único preset combinable. La personalización granular sigue en investigación. [Responsabilidades y consumidores](architecture/SEMANTIC_ROLE_ARCHITECTURE.md#lcl3--responsabilidades-de-low-cognitive-load).

## Investigación y criterios de evaluación

El ciclo combina requisitos, auditoría de la base original, exploración de alternativas, diseño de tokens y estados, prototipos, aplicación a tareas, validación técnica, revisión experta e iteración. Se comparan variantes y estados simultáneos con el baseline, incluida la información que se conserva al interactuar. Se evalúan también la reutilización y el coste de mantenimiento.

- **Accesibilidad.** [WCAG 2.2](https://www.w3.org/TR/WCAG22/) es la referencia principal. Standard tiene como objetivo AA y High Contrast persigue contraste de texto mejorado AAA. Complementar con [W3C COGA](https://www.w3.org/TR/coga-usable/). Combinar automatización, inspección manual y evaluación con personas.
- **Cobertura.** Revisar contraste textual y no textual, estados, semántica y nombres, teclado, foco, lectores de pantalla, áreas interactivas, ampliación, reflow, colores forzados, movimiento reducido, comprensión y recuperación de errores.
- **Hipótesis.** Investigar si jerarquía, espaciado, lenguaje claro, divulgación progresiva y acciones predecibles ayudan a comprender y actuar con autonomía. No asumir preferencias uniformes. Adaptar contenido generado sería otra línea de estudio.
- **IA.** Valorar cómo el acceso al código y la calidad del contexto afectan a la exploración creativa, la interacción y la distancia entre diseño e implementación. Registrar errores, supervisión y resultados además del tiempo ahorrado.

## Estrategia para la primera beta

Distinguir ratificación de diseño, implementación, preparación para publicar y validación con participantes. La revisión técnica y experta disponible no acredita conformidad WCAG completa ni beneficios perceptivos o cognitivos. Revisar riesgos y comunicar límites. Una barrera confirmada que impida completar una tarea esencial bloquea el lanzamiento hasta resolverla o validar una alternativa accesible.

La publicación requiere aprobación humana expresa. Se prevé aprovechar la difusión para captar participantes y evaluar las hipótesis después de la beta. El registry distribuible, la personalización granular y la conexión a un modelo quedan fuera de los requisitos de lanzamiento.

## Mapa documental

Consultar solo la fila pertinente. El código determina el comportamiento implementado. Una propuesta, un resultado técnico o una fecha posterior por sí solos no ratifican una decisión. Para presentar evidencia, citar ruta y sección originales, método, condiciones y límites.

| Consulta | Fuente y estado |
| --- | --- |
| Trabajo local | [README](../README.md) para arrancar y [AGENTS](../AGENTS.md) para las reglas vigentes. |
| Qué se aprobó y por qué | [DECISIONS](DECISIONS.md#decisiones-vigentes) resume lo vigente. Buscar el ID en la cronología para condiciones, alternativas descartadas y cambios de criterio. |
| Roles, estados, preferencias y portales | [Arquitectura semántica](architecture/SEMANTIC_ROLE_ARCHITECTURE.md), referencia por tema. Contrastar con `app/tokens/`, `components/adaptive/` y el consumidor. [Readiness](architecture/ARCHITECTURE_READINESS_REPORT.md) registra la evaluación 006A y la adopción acotada HC.2.4. |
| Reconstruir propuestas anteriores | En `architecture/`, MODE_ALTERNATIVES, TOKEN_ALTERNATIVES, STATE_MODEL, OPEN_DECISIONS y BUTTON_POC_SPEC documentan Task 003–004A. [BUTTON](specifications/BUTTON.md) describe la candidata de laboratorio. Estas fuentes históricas no definen el contrato actual. |
| Mantener la experiencia pública | [PUBLIC_EXPERIENCE](PUBLIC_EXPERIENCE.md) para rutas, sesión, inventario y fuentes por estudio. [EDITORIAL_LAYOUT](EDITORIAL_LAYOUT.md) para composición y lectura. [SEPIA_VISUAL_SYSTEM](SEPIA_VISUAL_SYSTEM.md) para patrones generativos y Visual Lab. |
| Preparar el lanzamiento | [PUBLIC_LAUNCH_STRATEGY](PUBLIC_LAUNCH_STRATEGY.md) para alcance y comunicación. Roadmap y narrativas son orientativos. [Inventario editorial](EXPLORE_EDITORIAL_INVENTORY.md), [muestra editorial](EXPLORE_EDITORIAL_SAMPLE.md), [documentación de fundamentos](EXPLORE_FOUNDATIONS_DOCUMENTATION.md) y [documentación de investigación](EXPLORE_RESEARCH_DOCUMENTATION.md) conservan matriz, muestra, fundamentos y estudios de la antigua página Explorar. |
| Rastrear riesgos | [FINDINGS](audit/FINDINGS.md) por ID y seguimiento. El resto de [audit](audit/README.md) documenta la auditoría inicial. [Figma](figma/README.md) conserva referencias de origen. |
| Verificar resultados | `experiments/` para protocolos y alternativas, `validation/` para Button y capturas, `research/` para requisitos, síntesis y mediciones. Localizar el original mediante [fuentes por estudio](PUBLIC_EXPERIENCE.md#research--21-de-diciembre-de-2026), [Standard Dark](research/STANDARD_DARK_VALIDATION_REPORT.md), [High Contrast Dark](research/HIGH_CONTRAST_DARK_REPORT.md) o [NVDA](research/NVDA_VALIDATION_REPORT.md). Los informes de beta son cortes históricos. |
| Reconstruir una intervención | [AI_LOG](AI_LOG.md) es el historial de aportaciones, errores y comprobaciones por tarea. Consultar solo la entrada relevante. |
