# PC.1 — Public Launch Strategy

**Estrategia definida el 15 de diciembre de 2026 · Publicación pendiente**

Este documento fija la estrategia de comunicación pública y el alcance de la primera versión pública (v1). Prevalece sobre las planificaciones de beta anteriores. El código describe lo implementado y los informes delimitan la evidencia. La publicación requiere aprobación humana explícita.

## Propósito y posicionamiento

El proyecto investiga en abierto cómo una misma interfaz puede responder a distintas necesidades de interacción mediante una arquitectura compartida. La accesibilidad motiva la investigación. El pensamiento sistémico permite trasladarla a un sistema de diseño adaptable. La IA ayuda a explorar alternativas, implementar y preparar comprobaciones bajo criterio humano.

La presentación partirá de una necesidad concreta, como reconocer una opción seleccionada mientras se navega con teclado. Después mostrará qué cambia al ajustar las preferencias y qué decisiones técnicas lo hacen posible. Quedan fuera de la ambición del proyecto la accesibilidad universal y la competición directa con sistemas consolidados.

> One interface. Different ways to interact.

Tagline aprobado para Sepia. La [experiencia pública](PUBLIC_EXPERIENCE.md) concreta los recorridos y las dependencias de la candidata.

## Objetivos y audiencias

El lanzamiento debe aportar un caso de estudio sólido al portfolio y mostrar cómo el autor trabaja como Product Designer entre diseño y desarrollo. Interesa que otros profesionales puedan examinar sus decisiones, compartir aprendizajes, iniciar conversaciones, señalar oportunidades de evolución y abrir vías de colaboración o contratación.

- **Audiencia prioritaria.** Product Designers, Design Systems Designers, Design Managers, Design Leads y responsables de contratación de perfiles de diseño de producto.
- **Audiencias secundarias.** Frontend Developers, Design Engineers, profesionales de accesibilidad digital, comunidad open source y personas interesadas en interfaces adaptables.

## Alcance de la v1

PC.1 acordó incluir Component Playground, Research Labs, chat simulado, documentación pública y feedback. BR.4 amplió el alcance cromático a Claro y Oscuro. Ver [recorridos implementados y sesión](PUBLIC_EXPERIENCE.md#recorridos-y-enlaces).

PC.3.6 mantiene internos los laboratorios y la experiencia actual presenta estudios en Investigación. Queda por confirmar si esta selección cubre el objetivo de Research Labs de PC.1. El canal de feedback y la publicación requieren aprobación. La [planificación de beta](research/BETA_READINESS_REPORT.md) y la [propuesta de BR.2](research/BETA_FOUNDATION_CONSOLIDATION.md) quedan como antecedentes. Tampoco se exige un registry distribuible, personalización granular ni conexión a un modelo.

Solo se reabrirá el refinamiento técnico para resolver barreras esenciales de accesibilidad, errores funcionales o problemas que impidan comprender o utilizar la experiencia pública. Antes de publicar se revisarán los recorridos incluidos, los riesgos abiertos y las limitaciones que deban comunicarse. Si una barrera esencial impide completar una tarea, se resolverá antes del lanzamiento.

## Evidencia y límites de la comunicación

| Categoría | Aplicación al proyecto |
| --- | --- |
| Decisión | Compartir componentes y combinar preferencias. Explicar cómo los valores primitivos, los roles semánticos y las excepciones de componente reparten responsabilidades en la [arquitectura](architecture/SEMANTIC_ROLE_ARCHITECTURE.md). |
| Hipótesis | La estructura y las etiquetas de Low Cognitive Load podrían facilitar la comprensión. La revisión experta de LCL.3 no demuestra una reducción de carga cognitiva. |
| Resultado técnico | BR.1 corrigió BR-C01 y BR-C03 en composiciones concretas del Playground. Identificar siempre tarea, configuración, método y resultado observado. [Hallazgos](audit/FINDINGS.md) |
| Limitación | En la [ronda con NVDA](research/NVDA_VALIDATION_REPORT.md) se pudo confirmar la selección y continuar. Persisten dudas sobre navegación virtual en Select (F006A33-02) y otras combinaciones de tecnología de asistencia. BR-C02 sigue inconcluyente tras cerrar Preferencias en el chat. Revisar ambos riesgos en la candidata. |
| Investigación futura | Comparar comprensión, errores, esfuerzo percibido y recuperación en tareas equivalentes con participantes. Separar esa investigación del feedback espontáneo. |

La [auditoría](audit/ACCESSIBILITY.md) y la [validación contextual](research/CONTEXTUAL_ACCESSIBILITY_REPORT.md) orientan la lectura de los resultados. Distinguir pruebas técnicas, revisión experta y experiencia observada con participantes. Los objetivos de contraste y los modos no certifican conformidad WCAG AA o AAA. Identificar los experimentos como tales, documentar alternativas descartadas y evitar atribuir al sistema madurez, adopción o beneficios sin evidencia. Explicar qué propuestas de IA se revisaron y por qué, evitando centrar el relato en productividad o sustitución del diseñador.

## Arquitectura de la experiencia pública

La acción principal será explorar el sistema. La instalación queda en segundo plano.

| Nivel | Pregunta del visitante | Recorrido previsto |
| --- | --- | --- |
| Discovery · 30–60 segundos | ¿Qué necesidad aborda? | Reconocer el propósito, la autoría y un ejemplo de adaptación de una misma interfaz. |
| Exploration · 3–10 minutos | ¿Qué cambia al combinar preferencias? | Comparar un componente en el Playground y probar la misma interacción en el chat. Poder comunicar una dificultad. |
| Research · sin límite prefijado | ¿Por qué funciona así y qué queda por comprobar? | Seguir un caso desde Research Labs hasta los componentes, decisiones, pruebas, limitaciones y código. |

## Ecosistema de comunicación

El inglés será el idioma principal de la experiencia pública. La comunicación personal podrá hacerse en español o inglés según el contexto.

- El website del proyecto dará acceso a la exploración y al feedback.
- El portfolio personal explicará el problema, la contribución del autor y su criterio de diseño.
- LinkedIn personal abrirá conversaciones sobre decisiones concretas.
- GitHub permitirá contrastar la documentación con el código y los experimentos.
- El feedback directo y las conversaciones profesionales ayudarán a entender problemas y priorizar iteraciones.

Se aplazan los perfiles sociales independientes, newsletters, comunidades propias y campañas en Product Hunt.

## Cinco líneas narrativas provisionales

Son propuestas editoriales pendientes de desarrollo.

1. **Disabled y comprensión.** Qué información debe seguir siendo legible cuando una acción deja de estar disponible y cómo comprobarlo en distintas superficies.
2. **Coexistencia de estados.** Cómo resolver la prioridad visual de selección, hover y foco visible sin perder la referencia de teclado. [Modelo de estados](architecture/STATE_MODEL.md)
3. **Preferencias combinables.** Qué cambia al activar Low Cognitive Load sobre cada configuración Light y qué se conserva gracias a los roles compartidos.
4. **Del componente al producto.** Qué revela la validación de Select dentro del chat sobre foco, portales y recuperación que puede pasar inadvertido en aislamiento.
5. **Diseñar con IA sin delegar el criterio.** Reconstruir una alternativa propuesta, la evidencia que permitió cuestionarla y la decisión humana a partir del [registro de IA](AI_LOG.md).

## Roadmap orientativo

Plan original de diciembre. Las fases y estados de esta tabla son históricos. La [transición RR.4](PUBLIC_EXPERIENCE.md#rr4) recoge las rutas, los canales y los pasos de publicación vigentes.

Seis semanas de 4–6 horas, entre 24 y 36 horas en total. Las fases que coinciden comparten el presupuesto semanal. Para compatibilizar el trabajo con las responsabilidades profesionales y académicas del autor, se aplazarán ampliaciones y se ajustará la fecha si la revisión requiere más tiempo.

| Semana | Fase | Resultado previsto |
| --- | --- | --- |
| 1 | PC.1 — Public Launch Strategy · completed | Estrategia y alcance consolidados. |
| 1 | PC.2 — Brand Identity & Positioning | Nombre y posicionamiento aprobados. PC.2.4b y cierre visual pospuestos. |
| 2–3 | PC.3 — Public Product Experience | PC.3.2b en revisión humana. Pendientes el acceso al código y el canal de feedback. |
| 4 | PC.4 — Communication & Editorial Strategy | Priorizar historias, evidencias y canales. |
| 5 | PC.5 — Portfolio Case Study | Documentar el proceso, la contribución personal y los aprendizajes. |
| 6 | PC.6 — Public Launch | Revisar la candidata y publicar solo con aprobación expresa. |
| 6 y seguimiento | PC.7 — Feedback & Iteration | Abrir la recogida de aportaciones y revisar los primeros 60 días tras publicar. |

## Evaluación durante los primeros 60 días

Son referencias orientativas para evaluar la calidad del intercambio, sin valor predictivo. Viralidad, seguidores, estrellas de GitHub y alcance son secundarios.

| Indicador | Objetivo | Criterio de recuento |
| --- | --- | --- |
| Conversaciones profesionales relevantes | 8–12 | Intercambios con contenido sobre una decisión, aplicación o aprendizaje. |
| Aportaciones accionables | 5–8 | Observaciones distintas que permitan formular una mejora o una pregunta comprobable. |
| Nuevos contactos profesionales relevantes | 3–5 | Personas con las que se inicia una relación profesional vinculada al proyecto. |
| Posibles oportunidades profesionales | 1–2 | Propuestas concretas de colaboración, entrevista o proyecto. |

Agrupar aportaciones repetidas por tarea y problema. Registrar el contexto que la persona decida compartir y la siguiente acción. Nunca inferir discapacidad ni necesidades individuales a partir de las preferencias utilizadas. Al cierre del periodo, revisar qué se aprendió, qué merece otra iteración y qué requiere investigación con participantes.
