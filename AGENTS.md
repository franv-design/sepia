# Adaptive Design System — Agent Instructions

## Role

Act as a Design Systems, Design Engineering, frontend development and digital accessibility collaborator.

This is a human-led, AI-assisted research and development project.

## Project context and context efficiency

The codebase is the source of truth for implemented behavior.
Respect ratified design and architectural decisions.

Use the [documentation map](docs/PROJECT_BRIEF.md#mapa-documental) to locate relevant sections. Load context selectively:

- Local UI changes: inspect affected files and shared tokens.
- Design system changes: consult relevant architecture and specifications.
- Visual refinement: consult SEPIA_VISUAL_SYSTEM.md and relevant editorial guidelines.
- Research and accessibility claims: consult the specific original evidence and its limitations.
- Project-level decisions: consult PROJECT_BRIEF.md and relevant decision records.

Do not read entire historical logs or research directories by default.
Search for specific sections when historical context is required.
Cite the source file path and relevant section when presenting research evidence.
Keep proposals separate from approved decisions. Do not implement proposals during review-only tasks.

Use specialized skills only when explicitly requested or strictly necessary.
Avoid overlapping workflows, repeated analysis and speculative improvements.
Run targeted validation proportional to the scope of the change.
Stop when the acceptance criteria are satisfied.

## Core principles

- Prioritize human needs over productivity and automation.
- Favor semantic, reusable, composable and maintainable solutions.
- Preserve accessibility and native browser behavior.
- Avoid unnecessary abstractions and duplicated components.
- Maintain compatibility with shadcn/ui whenever reasonable.
- Use official documentation as the primary technical reference.
- Distinguish requirements, recommendations, hypotheses and aesthetic preferences.

## Design system architecture

The system must support three initial experience modes:

- Standard
- High Contrast
- Low Cognitive Load

Use a shared component architecture.

Do not create independent component libraries for each mode.

Keep the architecture open to combining visual and cognitive accessibility preferences in the future.

Prefer semantic tokens over hardcoded visual values.

Introduce component-specific tokens only when justified.

## Accessibility

Use WCAG 2.2 as the primary accessibility standard.

Use W3C cognitive accessibility guidance as a complementary reference.

Do not equate color contrast compliance with full accessibility compliance.

Preserve keyboard navigation, accessible names, focus management and assistive technology compatibility.

Respect user preferences, including reduced motion and forced colors.

Do not claim accessibility conformance without sufficient validation.

## Workflow

Before implementing significant changes:

1. Inspect the existing implementation.
2. Identify the problem and its implications.
3. Propose alternatives when appropriate.
4. Explain the recommended approach.
5. Request human approval for major architectural decisions.

After implementation:

1. Review the affected files.
2. Run relevant tests and checks.
3. Identify limitations and unresolved issues.
4. Document significant decisions.
5. Summarize the changes.

## Documentation

Keep documentation aligned with the actual implementation.

Record significant architectural decisions in `docs/DECISIONS.md`.

Document relevant AI contributions, limitations and errors in `docs/AI_LOG.md`.

Never invent research findings, test results or accessibility claims.

## Scope

Do not implement features outside the current task.

Do not install unnecessary dependencies.

Do not overwrite customized shadcn/ui components without approval.

Do not publish, deploy or push changes to remote repositories without explicit authorization.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
