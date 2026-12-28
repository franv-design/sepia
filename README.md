# Sepia — Adaptive Design System

**One interface. Different ways to interact.**

Sepia is a research-led design system exploring how a shared interface can adapt to different interaction needs without losing coherence. It combines Product Design, Design Engineering and digital accessibility through a working implementation built on shadcn/ui and Radix Primitives.

An independent project by [**Fran Valero**](https://franvalero.com), human-led and AI-assisted. The first public beta consolidates a prior private phase of research, design and development. Its original research records are preserved; the public Git history starts with the beta.

**[Explore Sepia](https://sepia-design-system.vercel.app) · Public Beta · 0.1.0-beta**

An exploratory system, not a production-ready component library or an accessibility certification.

## Explore the project

Explore in English or Spanish. Your language choice follows you across visits. Adaptive preferences follow the current session.

| Experience | Website | What to explore |
| --- | --- | --- |
| Home | [`/`](https://sepia-design-system.vercel.app/) | Purpose, adaptive interactions and Living Patterns. |
| Design System | [`/doc`](https://sepia-design-system.vercel.app/doc) | Foundations, semantic tokens, interactive components and a contextual form. |
| Research | [`/research`](https://sepia-design-system.vercel.app/research) | Design decisions, alternatives, evidence and open questions. |
| Demo | [`/demo`](https://sepia-design-system.vercel.app/demo) | A planning chat with simulated responses, dynamic content and recovery flows. |

The same components support independent Light/Dark color schemes and Standard/High Contrast settings, the Structured Clarity preset, and supported motion preferences. The chat is not connected to an AI model and does not send messages to a model.

## What the research examines

- How shared semantic roles preserve consistency across different preferences.
- How selection, focus, hover, pressed and disabled states can coexist without obscuring important information.
- How contextual surfaces, portals and dynamic content affect interaction and accessibility.
- Whether different presentations may support clarity and comprehension—a hypothesis that still needs evaluation with participants.

Start with these sources:

| If you want to understand… | Read |
| --- | --- |
| Research question and scope | [Project brief and documentation map](docs/PROJECT_BRIEF.md) |
| The system architecture | [Semantic role architecture](docs/architecture/SEMANTIC_ROLE_ARCHITECTURE.md) |
| What was researched in components | [Component research summary](docs/research/COMPONENT_RESEARCH_SUMMARY.md) |
| High Contrast beyond color | [High Contrast consolidation](docs/research/HIGH_CONTRAST_CONSOLIDATION_REPORT.md) |
| From components to product | [Contextual integration](docs/research/CONTEXTUAL_PRODUCT_INTEGRATION.md) |
| Validation evidence and known limitations | [Beta readiness report](docs/research/BETA_READINESS_REPORT.md) and [NVDA validation](docs/research/NVDA_VALIDATION_REPORT.md) |
| Why choices were made | [Decision record](docs/DECISIONS.md) and [AI collaboration log](docs/AI_LOG.md) |

Most detailed research records are in Spanish. Earlier proposals and experiments remain as historical evidence, not current specifications. Code is the source of truth for implemented behavior.

## Run locally

Validated during preparation with Node.js 24 and pnpm 11.25.0. Use the lockfile and avoid changing dependencies when reproducing a result.

```sh
git clone https://github.com/franv-design/sepia.git
cd sepia
pnpm install --frozen-lockfile
pnpm dev
```

Open [Home](http://localhost:3000/) or [Design System](http://localhost:3000/doc).

For a production build and automated checks:

```sh
pnpm lint
pnpm build
pnpm typecheck
node tests/validation/dark-color-pairs.mjs
node tests/validation/dark-color-pairs.mjs --high
pnpm exec playwright install chromium
pnpm start --hostname 127.0.0.1 --port 3104
```

In a second terminal, point the existing Playwright suite to that production server:

```sh
BUTTON_BASE_URL=http://127.0.0.1:3104 pnpm exec playwright test
```

PowerShell:

```powershell
$env:BUTTON_BASE_URL = "http://127.0.0.1:3104"
pnpm exec playwright test
```

Without `BUTTON_BASE_URL`, the test configuration starts a development server. Results and known historical discrepancies are documented in the [beta readiness report](docs/research/BETA_READINESS_REPORT.md), not represented as a universally passing suite.

## Repository structure

| Location | Role |
| --- | --- |
| [app/tokens/](app/tokens/) | Primitives, semantic roles and adaptive interaction states. |
| [components/ui/](components/ui/) | Shared shadcn-based components. |
| [components/adaptive/](components/adaptive/) | Shared preference resolution and interaction behavior. |
| [app/](app/) | Public experience and research labs. |
| [tests/validation/](tests/validation/) | Technical checks and regression probes. |
| [docs/](docs/) | Technical reference, decision history, research protocols and evidence. |

The labs under `/lab` remain accessible by direct URL for research, but are not part of the public navigation and are excluded from indexing. They are experimental, not part of the supported public experience. No registry or package distribution is provided.

## Accessibility and scope

Sepia uses WCAG 2.2 contrast and interaction criteria as research references, alongside technical checks and limited manual review. Contrast results do not establish full WCAG conformance. Manual NVDA review is encouraging in the reported scenarios, but retains known Select and announcement limitations, incomplete environment records and restricted assistive-technology coverage. The benefits of the experimental Structured Clarity preset have not been established with participants.

See the [beta readiness report](docs/research/BETA_READINESS_REPORT.md) and [findings](docs/audit/FINDINGS.md) for scope, conditions and open risks.

## Feedback and contribution

The first beta aims to learn from real interaction, not to maximize component coverage. Feedback is particularly useful when it describes the task, steps to reproduce, expected and observed behavior, active preferences, and (optionally) browser or assistive technology.

[Browse the source](https://github.com/franv-design/sepia). Report reproducible problems and accessibility barriers in [GitHub Issues](https://github.com/franv-design/sepia/issues). Share proposals and research questions in [GitHub Discussions](https://github.com/franv-design/sepia/discussions) under Ideas. For direct professional contact, reach Fran on [LinkedIn](https://www.linkedin.com/in/franciscojaviervalero). English and Spanish are welcome. Other people can see public contributions. Please do not share private information, sensitive personal details or credentials in public feedback. Contributions should retain research traceability, distinguish hypotheses from evidence, and avoid changing tests simply to pass them.

## License and credits

- Software implementation: [MIT](LICENSE).
- Original research and documentation: [CC BY 4.0](LICENSE-CONTENT.md).
- Sepia identity artwork and marks: rights reserved as specified in [content and identity scope](LICENSE-CONTENT.md).
- [Third-party notices](THIRD_PARTY_NOTICES.md): shadcn/ui, Radix, Lucide/Feather, fonts and dependencies retain their original terms.

The project acknowledges prior open-source work and the sources of its research. Licensing does not imply third-party endorsement.
