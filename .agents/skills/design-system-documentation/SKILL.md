---
name: design-system-documentation
description: "Proponer fichas de uso de Sepia para Sistema, vinculando una tarea con el contrato real de un componente, token o preferencia. Para redactar ejemplos técnicos, no para modificar la implementación."
---

# Sepia · design system documentation

Sigue AGENTS.md. Consulta únicamente el código y las secciones documentales necesarias para la tarea. Usa fuentes primarias cuando debas justificar afirmaciones o decisiones. No autoriza publicar ni ampliar el alcance del encargo.

## Documentar el contrato que se puede comprobar
Parte de una decisión de quien implementa o usa el sistema. Sigue el control desde app/explore-*.tsx o app/public-preferences.tsx hasta su dueño de estado, componente en components y, si afecta a la apariencia, rol en app/tokens. Distingue el alcance local del global, el laboratorio del producto y el valor semántico de su pintura según el esquema. Verifica los nombres exportados antes de mostrar código.

Propón una ficha en dos capas. Primero, cuándo usarlo, acción concreta, resultado observable y excepción que afecte a la tarea. Después, ejemplo mínimo extraído del uso real, referencia al símbolo y comprobación reproducible con teclado o preferencia pertinente. Explica qué permanece estable. Evita inventar props o recomendar un token privado como API.

Contrasta con docs/PUBLIC_EXPERIENCE.md y tests/validation. Distingue una comprobación propuesta de una ejecutada. Si el ejemplo depende de contexto, indícalo junto al fragmento. Señala al diseñador qué detalle merece quedar visible por su riesgo de confusión.

Uso: $design-system-documentation Prepara una ficha que explique qué cambia al consultar Oscuro en Tokens.
