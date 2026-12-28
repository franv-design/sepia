import {
  Layers,
  DisabledComparison,
  Adjacency,
  Roles,
  Directions,
  Ratios,
  Reading,
  Portals,
  ChatViews,
} from "./research-examples"
import journal from "./research/journal.module.css"
import { SemanticSpecimen } from "./semantic-specimen"
import { useEffect, useState } from "react"
import { type ReactNode } from "react"

import Link from "next/link"
import Image from "next/image"
import clipped from "../docs/img/research/no-clearance.svg"
import clear from "../docs/img/research/clearance.svg"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useLanguage } from "./language"
import { ContrastStudy, PairEvidence } from "./explore-color"
type T = ReturnType<typeof useLanguage>["t"]
const link = "underline underline-offset-4 text-[var(--link-foreground)]"
export function researchGroups(t: T) {
  return [
    {
      name: t("Problema y método", "Problem and method"),
      links: [
        [
          "research-overview",
          t("Investigar sobre código", "Research through code"),
        ],
      ],
    },
    {
      name: t("Diseñar interacciones", "Designing interactions"),
      links: [
        [
          "research-state-composition",
          t("Composición de estados", "Interaction state composition"),
        ],
        [
          "research-disabled",
          t(
            "Conservar el valor al deshabilitar",
            "Disabled state preservation"
          ),
        ],
        [
          "research-contextual-contrast",
          t("Contraste contextual", "Contextual contrast"),
        ],
        ["research-geometry", t("Geometría adaptativa", "Adaptive geometry")],
      ],
    },
    {
      name: t("Diseñar un sistema adaptativo", "Designing an adaptive system"),
      links: [
        [
          "research-semantic-architecture",
          t("Arquitectura semántica", "Semantic architecture"),
        ],
        ["research-high-contrast", "High Contrast"],
        ["research-structured-clarity", "Structured Clarity"],
        ["research-portals", t("Contexto y portales", "Context & portals")],
      ],
    },
    {
      name: t("Probar en contexto", "Testing in context"),
      links: [
        [
          "research-product-integration",
          t("Integración en producto", "Product integration"),
        ],
      ],
    },
    {
      name: t("Validación", "Validation"),
      links: [
        [
          "research-accessibility-validation",
          t("Validación de accesibilidad", "Accessibility validation"),
        ],
      ],
    },
    {
      name: t("Aprender y evolucionar", "Learning & evolving"),
      links: [
        [
          "research-ai",
          t("IA en el proceso de diseño", "AI in the design process"),
        ],
        [
          "research-questions",
          t(
            "Preguntas abiertas y próximas investigaciones",
            "Open questions & future research"
          ),
        ],
      ],
    },
  ]
}
function Figure({
  kind,
  children,
}: {
  kind: "live" | "record" | "model" | "proposal"
  children: ReactNode
}) {
  const { t } = useLanguage()
  return (
    <figure className={journal.figure} data-kind={kind}>
      <figcaption>
        {kind === "live"
          ? t("Prueba interactiva", "Try it")
          : kind === "record"
            ? t("Registro histórico", "Historical record")
            : kind === "proposal"
              ? t("Propuesta de investigación", "Research proposal")
              : t("Esquema ilustrativo", "Illustration")}
      </figcaption>
      {children}
    </figure>
  )
}
function Matrix({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <table
      className={
        journal.matrix +
        " w-full table-fixed text-left text-sm @max-[32rem]/study:block"
      }
    >
      <thead className="@max-[32rem]/study:sr-only">
        <tr>
          {headers.map((h) => (
            <th key={h} scope="col" className="pr-2 pb-2">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="@max-[32rem]/study:block">
        {rows.map(([name, ...cells]) => (
          <tr
            key={name}
            className="border-t align-top @max-[32rem]/study:grid @max-[32rem]/study:py-2"
          >
            <th scope="row" className="py-2 pr-2">
              {name}
            </th>
            {cells.map((cell, i) => (
              <td key={i} className="py-2 pr-2">
                <strong aria-hidden className="block @min-[32rem]/study:hidden">
                  {headers[i + 1]}
                </strong>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
function Sequence({ steps }: { steps: string[] }) {
  return (
    <ol className={journal.sequence}>
      {steps.map((s, i) => (
        <li className="font-medium" key={s}>
          {i > 0 && (
            <span aria-hidden className="mr-3">
              →
            </span>
          )}
          {s}
        </li>
      ))}
    </ol>
  )
}
function SelectionDemo() {
  const { t } = useLanguage()
  const [value, setValue] = useState<boolean | "indeterminate">("indeterminate")
  const [invalid, setInvalid] = useState(true)
  return (
    <Figure kind="live">
      <p>
        {t(
          "Pulsa Espacio para cambiar el valor, usa Tab para ir al botón y retirar el error, y vuelve con Mayús + Tab. Fíjate en qué señales cambian y cuáles se mantienen.",
          "Press Space to change the value, then Tab to move to the button. Activate it to clear the error, then press Shift + Tab to go back. Notice which cues change and which stay the same."
        )}
      </p>
      <div className="flex flex-wrap items-center gap-5">
        <div className="flex items-center gap-3">
          <Checkbox
            id="study-choice"
            checked={value}
            onCheckedChange={setValue}
            aria-invalid={invalid}
          />
          <Label htmlFor="study-choice">
            {t("Seleccionar el grupo", "Select the group")}
          </Label>
        </div>
        <Button variant="outline" onClick={() => setInvalid(!invalid)}>
          {invalid
            ? t("Retirar error", "Clear error")
            : t("Mostrar error", "Show error")}
        </Button>
        <Button variant="ghost" onClick={() => setValue("indeterminate")}>
          {t("Volver a parcial", "Restore mixed state")}
        </Button>
      </div>
      <output>
        {t("Valor", "Value")} ·{" "}
        {value === "indeterminate"
          ? t("parcial", "mixed")
          : value
            ? t("marcado", "checked")
            : t("vacío", "unchecked")}{" "}
        / aria-invalid · {String(invalid)}
      </output>
    </Figure>
  )
}
function ContrastDemo() {
  const { t } = useLanguage()
  const [scale, setScale] = useState("shared")
  const [count, setCount] = useState(0)
  return (
    <Figure kind="live">
      <p>
        {t(
          "Dos ámbitos fijos con el movimiento actual. Enfoca el campo y mantén pulsado el botón. Observa el borde y la etiqueta por separado.",
          "Two fixed scopes with your current motion setting. Focus the field and hold the button. Watch the edge and label separately."
        )}
      </p>
      <p>
        {t(
          "La caja y el foco permanecen estables. Con movimiento reducido la cara no se transforma. Cambia la escala solo para la muestra High Contrast y mantén pulsado.",
          "The hit box and focus stay fixed. Reduced motion removes the transformation. Change the scale for the High Contrast sample only and hold the button."
        )}
      </p>
      <div className="flex flex-wrap gap-3">
        {["0.98", "0.94", "shared"].map((v) => (
          <Button
            variant="outline"
            key={v}
            aria-pressed={scale === v}
            onClick={() => setScale(v)}
          >
            {v === "shared" ? t("Actual", "Current") : v}
          </Button>
        ))}
      </div>
      <div className="grid gap-6 @min-[32rem]/study:grid-cols-2">
        {["standard", "high"].map((mode) => (
          <div
            key={mode}
            data-standard-light=""
            data-contrast={mode}
            style={
              mode === "high" && scale !== "shared"
                ? ({ "--_button-active-scale": scale } as React.CSSProperties)
                : undefined
            }
            className="grid min-w-0 grid-cols-1 gap-4 bg-background p-3 text-foreground @max-[22rem]/study:p-1"
          >
            <strong>
              {mode === "standard" ? "Standard Light" : "High Contrast Light"}
            </strong>
            <Label htmlFor={"study-" + mode}>{t("Título", "Title")}</Label>
            <Input id={"study-" + mode} defaultValue="Sepia" />
            <Button variant="outline" onClick={() => setCount((n) => n + 1)}>
              {t("Probar pulsación", "Try pressing")}
            </Button>
          </div>
        ))}
      </div>
      <output>
        {t("Activaciones", "Activations")} · {count}
      </output>
    </Figure>
  )
}
type Story = {
  headline: string
  question?: string
  body: ReactNode
  sources: string
}

function interactionStudies(t: T): Record<string, Story> {
  return {
    "research-overview": {
      headline: t(
        "Diseñar para la diversidad sin perder coherencia",
        "Designing for diversity without losing coherence"
      ),
      question: t(
        "¿Cómo pueden adaptarse las interfaces a distintas necesidades humanas preservando la información, el contexto y la coherencia?",
        "How can interfaces adapt to different human needs while preserving information, context and coherence?"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "Un dibujo estático en Figma solo captura un instante, pero las interfaces reales fallan cuando las cosas ocurren a la vez: por ejemplo, cuando una casilla deshabilitada todavía necesita comunicar una elección. Partir de componentes de shadcn/ui me permitió modificar su estilo directamente y observar en el navegador cómo reaccionaban el valor, el foco y la navegación por teclado.",
              "A static mock-up in Figma captures a single moment. In a real interface, problems arise when several things happen at once. A disabled checkbox, for instance, still needs to show what someone chose. Starting with shadcn/ui components let me edit their styles directly and see how the value, focus and keyboard navigation behaved in the browser."
            )}
          </p>
          <Figure kind="model">
            <Sequence
              steps={[
                t("Observar", "Observe"),
                t("Explorar", "Explore"),
                t("Prototipar", "Prototype"),
                t("Evaluar", "Evaluate"),
                t("Refinar", "Refine"),
              ]}
            />
            <p>
              {t(
                "Desde el punto de partida (Maia) hasta el chat, cada iteración sirvió para revisar a la vez el control y las reglas compartidas: ¿sigue viéndose la elección cuando coinciden foco, error y pulsación?",
                "From Maia, our starting point, through to the chat, each iteration gave me a chance to review the control and the shared rules together. Can you still see what’s selected when the control has focus, shows an error and is being pressed?"
              )}
            </p>
          </Figure>
          <p className="lcl-reading">
            {t(
              "En cada vuelta comparé alternativas usando las mismas tareas, medí el contraste y comprobé si las señales seguían distinguiéndose al coincidir. Después llevé esas reglas a una conversación simulada. Probarlas en un contexto de producto cambió incluso una decisión que ya habíamos dado por cerrada sobre el efecto de pulsación.",
              "At each iteration, I compared alternatives using the same tasks, measured contrast and checked whether I could still tell the cues apart when they appeared together. Then I tested those rules in a simulated conversation. Trying them in a product setting even led us to revisit a decision we thought we’d settled about the press effect."
            )}
          </p>
          <p className="lcl-reading">
            {t(
              "En esta página encontrarás tres tipos de evidencia: ejemplos interactivos que responden a tus acciones, esquemas que explican relaciones y registros históricos que documentan una revisión concreta con sus límites. Lo que sigue pendiente es validar la comprensión real con participantes.",
              "You’ll find three kinds of evidence on this page. Interactive examples respond to your actions, diagrams explain relationships, and historical records document a specific review and its limitations. We still need to test what participants actually understand."
            )}
          </p>
        </>
      ),
      sources: t(
        "Alcance del proyecto · Investigación de componentes · Decisiones de High Contrast",
        "Project scope · Component research · High Contrast decisions"
      ),
    },
    "research-state-composition": {
      headline: t(
        "Diseñar para la coexistencia de estados",
        "Designing for overlapping states"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "Si el efecto al pasar el puntero o pulsar ocurre dentro de la casilla, compite con la marca de selección. En los ensayos separé lo que debe permanecer de lo que termina al soltar el botón. La solución aprobada fue una sola capa exterior opaca que acompaña la forma del control sin invadir su interior.",
              "When hover or press effects appear inside a checkbox, they compete with the tick. In the trials, I separated what needs to stay visible from what disappears when you release the mouse button. We approved a single opaque outer layer that follows the shape of the control and leaves the inside clear."
            )}
          </p>
          <Figure kind="model">
            <Layers />
          </Figure>
          <SelectionDemo />
          <Figure kind="model">
            <Matrix
              headers={[
                t("Señal", "Signal"),
                t("Dónde se lee", "Where to look"),
                t("Cuándo cambia", "When it changes"),
              ]}
              rows={[
                [
                  t("Valor", "Value"),
                  t("Relleno y marca interior", "Fill and inner mark"),
                  t(
                    "Al elegir. La marca persiste al deshabilitar.",
                    "On selection. The mark survives disabling."
                  ),
                ],
                [
                  t("Límite operativo", "Operable boundary"),
                  t("Perímetro", "Perimeter"),
                  t(
                    "Delimita el control frente al fondo",
                    "Distinguishes control from background"
                  ),
                ],
                [
                  t("Disponibilidad", "Availability"),
                  t("Trazo discontinuo", "Dashed stroke"),
                  "Disabled",
                ],
                [
                  t("Puntero y presión", "Hover and press"),
                  t("Capa exterior", "Outer layer"),
                  t(
                    "En reposo desaparece. La presión sustituye a hover.",
                    "Absent at rest. Press replaces hover."
                  ),
                ],
                [
                  t("Error", "Error"),
                  t("Borde de la casilla", "Checkbox edge"),
                  "aria-invalid",
                ],
                [
                  t("Foco", "Focus"),
                  t("Contorno separado", "Separate outline"),
                  ":focus-visible",
                ],
              ]}
            />
          </Figure>
          <Figure kind="record">
            <p>
              {t(
                "005A · El foco Sea/500 contra la capa de pulsación pasó de 2,42:1 con Sand/300 a 3,41:1 con Sand/200. Contra Hover Sand/100 alcanzaba 4,67:1. La marca blanca sobre Sea/500 mantenía 5,98:1.",
                "005A · Sea/500 focus against the press layer moved from 2.42:1 on Sand/300 to 3.41:1 on Sand/200. Against Sand/100 hover it reached 4.67:1. The white mark on Sea/500 retained 5.98:1."
              )}
            </p>
          </Figure>
          <p className="lcl-reading">
            {t(
              "El ensayo superó nueve pruebas automatizadas en Chrome, pero la separación técnica deja abierta una pregunta perceptiva: ¿se distingue bien el foco cuando la capa de pulsación toca el anillo? En un desplegable (Select) el reto es parecido, ya que también hay que diferenciar la opción recorrida del valor confirmado y de lo que anuncia el lector de pantalla.",
              "The prototype passed nine automated tests in Chrome. Even with the layers technically separate, one question remains. Can you still see focus clearly when the press layer touches the focus ring? A dropdown (Select) poses a similar challenge. We need to distinguish the option you’re navigating to, the confirmed value and what the screen reader announces."
            )}
          </p>
        </>
      ),
      sources: t(
        "Estudio de controles de selección · Decisiones sobre estados · Implementación de estados",
        "Selection controls study · State decisions · State implementation"
      ),
    },
    "research-disabled": {
      headline: t(
        "No disponible, pero no ilegible",
        "Unavailable, not unreadable"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "La solución habitual para deshabilitar un control es bajarle la opacidad a todo el bloque, pero eso también debilita la información que contiene. Por eso descartamos la opacidad global como regla general. En su lugar, Sepia separa la tinta del perímetro: deja ver el fondo anfitrión, usa el trazo discontinuo para indicar que no está disponible y mantiene intacta la marca o la posición del interruptor.",
              "A common way to show that a control is disabled is to lower the opacity of the whole block. That also makes the information inside harder to see, so we ruled out applying opacity to the whole control by default. Sepia styles the foreground and the outline separately. The underlying surface shows through, a dashed outline signals that the control is unavailable, and the tick or switch position stays intact."
            )}
          </p>
          <Figure kind="model">
            <DisabledComparison />
          </Figure>
          <Figure kind="live">
            <p>
              {t(
                "Pulsa Tab desde el primer campo. Verás que el valor de solo lectura permite seleccionar el texto, mientras que el campo y la casilla deshabilitados quedan fuera del recorrido del teclado.",
                "Press Tab from the first field. You can select the text in the read-only field, while the keyboard skips the disabled field and checkbox."
              )}
            </p>
            <div className="grid gap-4 @min-[32rem]/study:grid-cols-2">
              {[false, true].map((off) => (
                <div key={String(off)} className="grid gap-2">
                  <Label htmlFor={"locked-" + off}>
                    {off
                      ? t("Deshabilitado", "Disabled")
                      : t("Solo lectura", "Read only")}
                  </Label>
                  <Input
                    id={"locked-" + off}
                    defaultValue="Sepia"
                    readOnly={!off}
                    disabled={off}
                  />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <Checkbox id="locked-choice" disabled defaultChecked />
              <Label htmlFor="locked-choice">
                {t("Avisos activados", "Notifications enabled")}
              </Label>
            </div>
          </Figure>
          <Figure kind="record">
            <p>
              {t(
                "BR.1 · Opción seleccionada y deshabilitada simulada sobre Sand/200. El cálculo de contraste pasó de 4,27:1 con Neutral/700 a 7,57:1 con Neutral/800. El cambio fue local. El par nominal original sigue dando 4,27:1.",
                "BR.1 · Simulated selected, disabled option on Sand/200. Calculated contrast moved from 4.27:1 with Neutral/700 to 7.57:1 with Neutral/800. The adjustment was local. The original nominal pair still yields 4.27:1."
              )}
            </p>
          </Figure>
          <p className="lcl-reading">
            {t(
              "Los controles inactivos están exentos en los criterios de contraste citados. Sepia se fija voluntariamente 4,5:1 para texto y 3:1 para indicadores. Falta comprobar si se entiende a la vez el valor y la indisponibilidad sobre otras superficies.",
              "Inactive controls are exempt under the cited contrast criteria. Sepia voluntarily targets 4.5:1 for text and 3:1 for indicators. Whether people recognise both value and unavailability on other surfaces remains open."
            )}
          </p>
        </>
      ),
      sources: t(
        "Decisiones sobre Disabled · Consolidación de fundamentos",
        "Disabled decisions · Foundations consolidation"
      ),
    },
    "research-contextual-contrast": {
      headline: t(
        "El contraste es una relación",
        "Contrast is a relationship"
      ),
      body: (
        <>
          <Figure kind="record">
            <p>
              {t(
                "Standard Light · Sand/500 frente a tres fondos. Debajo, el mismo borde Invalid de Terracota/400 se distingue por dentro y cae por debajo de 3:1 por fuera.",
                "Standard Light · Sand/500 against three backgrounds. Below, the same Terracota/400 Invalid edge stands out inside and falls below 3:1 outside."
              )}
            </p>
            <Adjacency />
            <p>
              {t(
                "En la prueba de estrés tuvimos que oscurecer el borde de error y dar al mensaje su propia tinta más profunda. La regla práctica es sencilla: compara siempre el texto y la marca con su relleno, y el anillo de foco con la superficie sobre la que se dibuja.",
                "In the stress test, we had to darken the error border and give the message its own darker text colour. A useful rule of thumb is to check text and marks against their fill, and the focus ring against the surface it appears on."
              )}
            </p>
          </Figure>
          <ContrastStudy />
          <p className="lcl-reading">
            {t(
              "En una revisión intermedia usamos una tinta al 10 % sobre blanco para lograr ese tono, pero la superficie final es opaca. Si quieres trasladar esta decisión a otro sistema, identifica primero cuál es la última capa visible que toca cada señal antes de calcular el contraste.",
              "In an earlier review, we achieved that shade by applying ink at 10% opacity over white. The final surface is opaque. To apply this decision in another system, identify the visible layer directly touching each cue before calculating contrast."
            )}
          </p>
          <Matrix
            headers={[
              t("Uso", "Use"),
              "WCAG 2.2 AA¹",
              "Sepia · Standard / High Contrast",
            ]}
            rows={[
              [t("Texto normal", "Normal text"), "4.5:1", "4.5:1 / 7:1"],
              [t("Texto grande", "Large text"), "3:1", "3:1 / 7:1"],
              [t("Señal necesaria", "Required cue"), "3:1", "3:1 / 4.5:1"],
            ]}
          />
          <p className="lcl-reading">
            {t(
              "¹ Referencias de diseño sujetas a aplicabilidad y excepciones. Las metas internas HC-D01 no certifican conformidad. La visibilidad y la obstrucción del foco se evalúan aparte.",
              "¹ Design references subject to applicability and exceptions. Internal HC-D01 targets do not certify conformance. Focus visibility and obstruction need separate checks."
            )}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              className={link}
              href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
            >
              WCAG 1.4.3
            </a>
            <a
              className={link}
              href="https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"
            >
              WCAG 1.4.11
            </a>
          </div>
        </>
      ),
      sources: t(
        "Estudio de Form Controls · Consolidación de High Contrast · Consolidación de fundamentos · Muestra editorial",
        "Form Controls study · High Contrast consolidation · Foundations consolidation · Editorial sample"
      ),
    },
    "research-geometry": {
      headline: t(
        "La geometría es más que el tamaño",
        "Geometry is more than size"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "Un botón compacto puede tener una zona de pulsación mayor que su caja visual, pero si invade al control vecino acabas cambiando qué acción recibe el clic. Una etiqueta larga plantea justo el problema contrario: entonces es la caja la que necesita crecer para no recortar el contenido.",
              "A compact button can have a hit area larger than its visible bounds. If that area overlaps a neighbouring control, though, it can change which action a click triggers. A long label poses the opposite problem. The button itself needs to grow to avoid clipping the text."
            )}
          </p>
          <Figure kind="model">
            <div className={journal.targets}>
              <span className="border border-dashed border-foreground p-4">
                <span className="inline-block rounded-full bg-primary px-4 py-2 text-primary-foreground">
                  {t("Caja", "Box")}
                </span>
              </span>
              <span>
                <span aria-hidden>↔</span> {t("Espacio libre", "Clear gap")}
              </span>
              <span className="border border-dashed border-foreground p-4">
                {t("Otro objetivo", "Next target")}
              </span>
            </div>
            <p>
              {t(
                "Línea discontinua · zona de activación ilustrada sin escala. El foco y la sombra no definen esa zona.",
                "Dashed line · illustrative hit area, not to scale. Focus and shadow do not define it."
              )}
            </p>
          </Figure>
          <Figure kind="record">
            <Matrix
              headers={[t("Control", "Control"), "005A · px", "Balanced · px"]}
              rows={[
                ["Checkbox / Radio", "16 × 16", "20 × 20"],
                ["Switch Default", "32 × 18.4", "40 × 24"],
                ["Switch Small", "24 × 14", "32 × 20"],
              ]}
            />
            <p>
              {t(
                "Balanced se incorporó a la base compartida. También cambia la geometría en Standard. En 004D, ampliar 2 px por lado dejaba 4 px libres con una separación de 8 px. Con 1 px habría 3 px de solapamiento.",
                "Balanced joined the shared foundations, including Standard. In 004D, extending each side by 2 px left 4 px free across an 8 px gap. A 1 px gap would produce 3 px of overlap."
              )}
            </p>
          </Figure>
          <p>
            {t(
              "WCAG 2.2 mide el área de pulsación en píxeles CSS: fija un mínimo de 24 × 24 px en nivel AA (o un espacio equivalente alrededor para no solaparse) y 44 × 44 px en nivel AAA. Ambos niveles contemplan excepciones para controles equivalentes, texto en línea o casos donde el tamaño es esencial.",
              "WCAG 2.2 measures target size in CSS pixels. Level AA sets a minimum of 24 × 24 px, with a spacing exception for smaller targets. Level AAA sets a minimum of 44 × 44 px. Both levels allow exceptions for equivalent controls, inline text and cases where the size is essential."
            )}{" "}
            <a
              className={link}
              href="https://www.w3.org/TR/WCAG22/#target-size-minimum"
            >
              2.5.8
            </a>{" "}
            ·{" "}
            <a
              className={link}
              href="https://www.w3.org/TR/WCAG22/#target-size-enhanced"
            >
              2.5.5
            </a>
          </p>
          <div className={journal.finding + " " + journal.reflowFinding}>
            <h4>
              <code>B004C-05</code>
              {t(
                "Desbordamiento del grupo de botones",
                "Button group overflow"
              )}
            </h4>
            <figure className={journal.reflowChart}>
              <figcaption>
                {t(
                  "Ancho de página medido a 320 CSS px de viewport, con texto simulado al 200 % y espaciado personalizado (sin zoom nativo).",
                  "Measured page width at a 320 CSS px viewport, with simulated 200% text and custom spacing (no native zoom)."
                )}
              </figcaption>
              {[
                {
                  label: t("Composición original", "Original layout"),
                  width: 339,
                },
                {
                  label: t("Composición resiliente", "Resilient layout"),
                  width: 320,
                },
              ].map(({ label, width }) => (
                <div key={width} className={journal.reflowRow}>
                  <div className={journal.reflowLabel}>
                    <span>{label}</span>
                    <strong>{width} CSS px</strong>
                  </div>
                  <div className={journal.reflowTrack} aria-hidden="true">
                    <div
                      className={journal.reflowBar}
                      style={{ inlineSize: `${(width / 339) * 100}%` }}
                    />
                    {width > 320 && (
                      <div
                        className={journal.reflowExcess}
                        style={{
                          insetInlineStart: `${(320 / 339) * 100}%`,
                          inlineSize: `${((width - 320) / 339) * 100}%`,
                        }}
                      />
                    )}
                    <span
                      className={journal.reflowLimit}
                      style={{ insetInlineStart: `${(320 / 339) * 100}%` }}
                    />
                  </div>
                  <p className={journal.reflowMeasure}>
                    {t("Exceso:", "Overflow:")} {width > 320 ? "+" : ""}
                    {width - 320} CSS px
                  </p>
                </div>
              ))}
            </figure>
            <p>
              {t(
                "Apilar los botones no fue suficiente para evitar el desbordamiento horizontal. La composición resiliente funcionó al combinar el apilamiento con etiquetas multilínea y cajas capaces de crecer según su contenido.",
                "Stacking the buttons alone didn’t prevent horizontal overflow. The layout held up when we combined stacking with multiline labels and let the buttons grow to fit their content."
              )}
            </p>
            <p>
              <strong>
                {t(
                  "Resuelto en las condiciones probadas.",
                  "Resolved in tested conditions."
                )}
              </strong>{" "}
              {t(
                "La composición original conserva la limitación. Queda por comprobar el orden de foco en grupos reales.",
                "The original layout retains the known limitation. Focus order in real groups still needs checking."
              )}
            </p>
          </div>
          <details>
            <summary>
              {t(
                "Datos del exceso horizontal por tamaño",
                "Horizontal group overflow by size"
              )}
            </summary>
            <p>
              {t(
                "Ensayo a 320 CSS px, etiqueta larga, texto simulado al 200 % y espaciado personalizado. Estos datos miden el exceso del grupo en píxeles CSS, no el ancho de página. Cero indica que el grupo cabía.",
                "Study at 320 CSS px, long label, simulated 200% text and custom spacing. These figures measure group overflow in CSS pixels, not page width. Zero means the group fit."
              )}
            </p>
            <Matrix
              headers={[
                t("Tamaño", "Size"),
                "Maia",
                t("Candidato inicial", "Initial candidate"),
                t("Con crecimiento", "With growth"),
              ]}
              rows={[
                ["xs", "703", "694", "0"],
                ["default", "844", "849", "0"],
              ]}
            />
          </details>
          <figure className={journal.figure} data-kind="record">
            <figcaption>
              {t(
                "Reconstrucciones de ensayos históricos",
                "Reconstructions of historical studies"
              )}
            </figcaption>
            <div className={journal.focusStudy}>
              <h4>
                {t(
                  "004C–004D · El foco y su espacio",
                  "004C–004D · Focus and its clearance"
                )}
              </h4>
              <ol className={journal.focusSequence} role="list">
                <li>
                  <h5>
                    {t("Maia · Anillo translúcido", "Maia · Translucent ring")}
                  </h5>
                  <div className={journal.focusPlate} aria-hidden="true">
                    <span className={journal.focusMaia}>
                      {t("Primero", "First")}
                    </span>
                  </div>
                  <p>
                    {t(
                      "Anillo exterior: 1,49:1; 1,42:1 en Destructive.",
                      "Outer ring: 1.49:1; 1.42:1 on Destructive."
                    )}
                  </p>
                </li>
                <li>
                  <h5>
                    {t(
                      "Candidato · Contorno separado",
                      "Candidate · Separate outline"
                    )}
                  </h5>
                  <div className={journal.focusPlate} aria-hidden="true">
                    <span className={journal.focusCandidate}>
                      {t("Primero", "First")}
                    </span>
                  </div>
                  <p>
                    {t(
                      "Mínimo medido: 5,39:1 en seis variantes sobre las superficies probadas.",
                      "Measured minimum: 5.39:1 across six variants on the tested surfaces."
                    )}
                  </p>
                </li>
                <li>
                  <h5>{t("Sin reserva", "No clearance")}</h5>
                  <div className={journal.focusPlate}>
                    <Image
                      unoptimized
                      src={clipped}
                      alt={t(
                        "El contorno del primer control queda recortado y toca el segundo.",
                        "The outline around the first control is clipped and touches the second."
                      )}
                    />
                  </div>
                </li>
                <li>
                  <h5>{t("Con reserva", "With clearance")}</h5>
                  <div className={journal.focusPlate}>
                    <Image
                      unoptimized
                      src={clear}
                      alt={t(
                        "El contorno del primer control se ve completo y separado del segundo.",
                        "The outline around the first control is complete and separated from the second."
                      )}
                    />
                  </div>
                  <p>
                    {t(
                      "4 px al recorte · 5 px entre controles",
                      "4 px to clipping edge · 5 px between controls"
                    )}
                  </p>
                </li>
              </ol>
            </div>
            <p className="lcl-reading">
              {t(
                "Las cuatro muestras son reconstrucciones, no capturas ni componentes interactivos. Los ratios corresponden a las mediciones de 004C, no a estas ilustraciones ni al indicador combinado de Maia. Las dos últimas reproducen la geometría documentada en 004D. En la fila ensayada se mantuvo el orden con Tab y Mayús + Tab. No se probaron capas superpuestas.",
                "All four samples are reconstructions, not screenshots or interactive components. Ratios come from the 004C measurements, not these illustrations or Maia’s combined indicator. The last two reproduce the geometry documented in 004D. Tab and Shift + Tab retained their order in the tested row. Overlays were not tested."
              )}
            </p>
          </figure>
          <Figure kind="model">
            <div className={journal.anatomy}>
              <div className={journal.anatomyPlate} aria-hidden="true">
                <svg
                  className={journal.anatomyDrawing}
                  viewBox="0 38 320 178"
                  focusable="false"
                >
                  {/* Equal 18-unit intervals magnify the 2px width and offset. */}
                  <rect
                    className={journal.anatomyBody}
                    x="48"
                    y="94"
                    width="168"
                    height="72"
                    rx="36"
                  />
                  <rect
                    className={journal.anatomyRing}
                    x="21"
                    y="67"
                    width="222"
                    height="126"
                    rx="63"
                    strokeWidth="18"
                    fill="none"
                  />
                  <g
                    className={journal.anatomyGuides}
                    fill="none"
                    strokeWidth="1"
                  >
                    <path
                      d="M148 58H296 M148 76H296 M148 94H296"
                      strokeDasharray="3 4"
                    />
                    <path
                      d="M278 58V94 M273 58H283 M273 76H283 M273 94H283"
                      strokeWidth="1.5"
                    />
                  </g>
                </svg>
              </div>
              <div>
                <h4>
                  {t("Foco exterior de Button", "Button’s outer focus ring")}
                </h4>
                <p>
                  {t(
                    "Esquema ampliado, no a escala real. El grosor y la separación del contorno suman 4 CSS px fuera de la caja del botón.",
                    "Enlarged diagram, not actual size. The outline width and offset add up to 4 CSS px beyond the button box."
                  )}
                </p>
                <dl>
                  <div>
                    <dt>
                      <span
                        className={journal.anatomyWidthKey}
                        aria-hidden="true"
                      />
                      --focus-width
                    </dt>
                    <dd>2 px</dd>
                  </div>
                  <div>
                    <dt>
                      <span
                        className={journal.anatomyOffsetKey}
                        aria-hidden="true"
                      />
                      --focus-offset
                    </dt>
                    <dd>2 px</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Figure>
          <p className="lcl-reading">
            {t(
              "El precio de esa resiliencia fue la altura: el botón principal llegó a crecer hasta 268 px en el caso más extremo. Además, encontramos huecos sin activación entre botones separados 8 px. Hoy la regla es reservar espacio para ampliar los objetivos y permitir que las etiquetas salten de línea, aunque queda por medir cuántos errores táctiles ocurren en grupos reales.",
              "The trade-off was height. In the most extreme case, the primary button grew to 268 px tall. We also found gaps where clicks did nothing between buttons spaced 8 px apart. We now leave room to expand targets and let labels wrap. We still need to measure how often people tap the wrong target in real groups of controls."
            )}
          </p>
        </>
      ),
      sources: t(
        "Hallazgos y estudios de Button · Resiliencia de Button · Implementación de tokens y estados",
        "Button findings and studies · Button resilience · Token and state implementation"
      ),
    },
  }
}

function systemStudies(t: T): Record<string, Story> {
  return {
    "research-semantic-architecture": {
      headline: t(
        "Diseñar por significado, no por apariencia",
        "Design for meaning, not appearance"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "Un separador organiza contenido, el borde de un campo ayuda a localizarlo y el perímetro de una lista flotante la separa de un fondo cambiante. Aunque se parezcan visualmente, igualar los tres bajo el mismo token acoplaría decisiones muy distintas.",
              "A divider organises content, a field border helps you find the field, and the outline of a floating list sets it apart from a changing background. They may look alike, but using one token for all three would tie together very different decisions."
            )}
          </p>
          <Figure kind="model">
            <p>
              {t(
                "Tres propuestas de arquitectura. Solo C pasó a ser el contrato compartido.",
                "Three architectural proposals. Only C became the shared contract."
              )}
            </p>
            <Matrix
              headers={[
                t("Alternativa", "Alternative"),
                t("Ruta propuesta", "Proposed path"),
                t("Consecuencia", "Implication"),
              ]}
              rows={[
                [
                  t("A · Ampliar", "A · Extend"),
                  "shadcn/ui → + roles",
                  t(
                    "Poca migración, riesgo de acoplar usos",
                    "Little migration, risk of coupling uses"
                  ),
                ],
                [
                  t("B · Sustituir", "B · Replace"),
                  t("Primitivas → contrato nuevo", "Primitives → new contract"),
                  t(
                    "Más libertad, migración de consumidores",
                    "More freedom, consumers must migrate"
                  ),
                ],
                [
                  t("C · Híbrida", "C · Constrained hybrid"),
                  "shadcn/ui → Action / Selection",
                  t(
                    "Una acción termina al soltar. Una selección permanece.",
                    "An action ends on release. A choice persists."
                  ),
                ],
              ]}
            />
          </Figure>
          <div className={journal.mapping}>
            <h4>
              {t(
                "Una primitiva, dos responsabilidades",
                "One primitive, two responsibilities"
              )}
            </h4>
            <p>
              {t(
                "Standard Light · Ejemplo de asignación",
                "Standard Light · Example mapping"
              )}
            </p>
            <div className={journal.mappingGraph}>
              <div className={journal.mappingSource}>
                <span className={journal.mappingSwatch} aria-hidden="true" />
                <span>{t("Primitiva", "Primitive")}</span>
                <code>--primitive-sand-500</code>
              </div>
              <ul
                className={journal.mappingBranches}
                role="list"
                aria-label={t(
                  "Roles semánticos y consumidores",
                  "Semantic roles and consumers"
                )}
              >
                <li>
                  <div className={journal.mappingRole}>
                    <code>--input</code>
                    <span>{t("Borde del campo", "Field boundary")}</span>
                  </div>
                  <div className={journal.mappingConsumer}>
                    <div className={journal.mappingPlate} aria-hidden="true">
                      <SemanticSpecimen kind="input" />
                    </div>
                    <code>Input</code>
                  </div>
                </li>
                <li>
                  <div className={journal.mappingRole}>
                    <code>--overlay-border</code>
                    <span>{t("Perímetro del menú", "Menu perimeter")}</span>
                  </div>
                  <div className={journal.mappingConsumer}>
                    <div className={journal.mappingPlate} aria-hidden="true">
                      <SemanticSpecimen kind="overlay" />
                    </div>
                    <code>SelectContent</code>
                  </div>
                </li>
              </ul>
            </div>
            <p className="lcl-reading">
              {t(
                "Color Scheme y Contrast cambian la asignación de los roles, no su significado. Structured Clarity actúa sobre la lectura y la presentación.",
                "Color Scheme and Contrast change the role mappings, not their meaning. Structured Clarity acts on reading and presentation."
              )}
            </p>
          </div>
          <Figure kind="live">
            <Roles />
          </Figure>
          <p>
            {t(
              "Aquí la primitiva aporta el color base, el rol define para qué se usa, la variante configura la respuesta concreta y las variables privadas se encargan de pintarla dentro del componente.",
              "Here, the primitive supplies the base colour, the role defines its purpose, the variant determines how the control responds, and private variables apply the result inside the component."
            )}
          </p>
          <details>
            <summary>006A.3.7 · Edge</summary>
            {t(
              "Pasaron 40 pruebas históricas y 13 de integración. El análisis estático no encontró alias entre roles semánticos.",
              "40 historical and 13 integration checks passed. Static inspection found no aliases between semantic roles."
            )}
          </details>
          <p className="lcl-reading">
            {t(
              "Tras auditar cómo se usaban los componentes, decidí conservar el contrato de shadcn/ui y ampliarlo según la responsabilidad de cada control. Incluso cuando evalué exponer un token público para el rebaje interior de Button, al haber un solo consumidor preferí mantenerlo como variable privada (--_button-inset) que toma su color de la variante.",
              "After auditing how the components were used, I decided to keep the shadcn/ui contract and extend it according to each control’s responsibilities. I considered exposing a public token for the inset on Button. Since only one component used it, I kept it as a private variable (--_button-inset) that gets its colour from the variant."
            )}
          </p>
          <p className="lcl-reading">
            {t(
              "Aunque un inventario previo contaba 58 roles cromáticos y la referencia pública documenta 43, no se trata de eliminaciones sino de un cambio en el criterio de clasificación. Como faltan actas individuales de las primeras alternativas, la atribución exacta queda pendiente de revisión humana.",
              "An earlier inventory counted 58 colour roles, while the public reference documents 43. The difference reflects a change in classification. No roles were removed. We lack individual records for the early alternatives, so the exact attribution still needs human review."
            )}
          </p>
          <p className="lcl-reading">
            {t(
              "Antes de convertir un ajuste local en un token compartido, conviene buscar otro componente que necesite cambiar por el mismo motivo y preguntarse: ¿seguirían cambiando juntos en otro estado?",
              "Before turning a local adjustment into a shared token, look for another component that needs to change for the same reason. Would the two still change together in a different state?"
            )}
          </p>
          <p className={journal.takeaway}>
            {t(
              "Significado compartido. Adaptación independiente.",
              "Shared meaning. Independent adaptation."
            )}
          </p>
        </>
      ),
      sources: t(
        "Alternativas de tokens · Arquitectura de roles semánticos · Decisiones y consolidación de High Contrast · Documentación de fundamentos",
        "Token alternatives · Semantic role architecture · High Contrast decisions and consolidation · Foundations documentation"
      ),
    },
    "research-high-contrast": {
      headline: t(
        "Más allá del contraste cromático",
        "Beyond colour contrast"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "Un campo de texto, un botón y una conversación seleccionada no necesitan el mismo énfasis. Entre tres enfoques —cromático, refuerzo estructural y máxima claridad—, elegimos el refuerzo estructural para destacar solo los límites y estados que realmente aportan información.",
              "A text field, a button and a selected conversation each need a different degree of emphasis. We compared three approaches based on colour, structural reinforcement and maximum clarity. We chose structural reinforcement to highlight only the boundaries and states that convey information."
            )}
          </p>
          <Figure kind="record">
            <p>
              {t(
                "HC.1 · Focus + Invalid · Reconstrucción en HTML de Figma con radios adaptados",
                "HC.1 · Focus + Invalid · HTML reconstruction of Figma designs with adapted corner radii"
              )}
            </p>
            <Directions />
          </Figure>
          <ContrastDemo />
          <Figure kind="record">
            <Ratios />
          </Figure>
          <Figure kind="record">
            <Matrix
              headers={[
                t("Revisión", "Review"),
                t("Escala de la cara", "Face scale"),
                t("Aplicación", "Application"),
              ]}
              rows={[
                [
                  "HC.2",
                  t("0,94", "0.94"),
                  t(
                    "Se compararon 0,98, 0,96 y 0,94. Se aprobó la última.",
                    "Compared 0.98, 0.96 and 0.94. The last was approved."
                  ),
                ],
                [
                  "HC.3.2",
                  t("0,96", "0.96"),
                  t(
                    "Tras probar el chat, se revisó el valor compartido de Button.",
                    "After chat testing, the shared Button value changed."
                  ),
                ],
                [
                  "HC.3.3A",
                  "1",
                  t(
                    "Historial con selección persistente. Cambian fondo y tinta.",
                    "History with persistent selection. Fill and ink change."
                  ),
                ],
              ]}
            />
          </Figure>
          <p className="lcl-reading">
            {t(
              "En el efecto compartido de pulsación, el texto y los iconos mantienen su tamaño, y la transición de 120 ms desaparece si la persona prefiere movimiento reducido. En Select sacamos el segundo trazo al exterior para despejar las opciones. Todo el conjunto pasó 86 pruebas en Chrome y tres en Edge antes del ajuste final en el chat.",
              "The shared press effect keeps text and icons at their original size and removes the 120 ms transition for people who prefer reduced motion. In Select, we moved the second stroke outside to give the options more room. The full set passed 86 tests in Chrome and three in Edge before the final adjustment in the chat."
            )}
          </p>
          <p className="lcl-reading">
            {t(
              "Una revisión experta posterior validó la integración, pero aún falta probar con participantes si se reconoce mejor la pulsación y si distinguen una fila seleccionada de una acción momentánea.",
              "A subsequent expert review confirmed the integration. We still need to test whether participants find it easier to recognise a press and can distinguish a selected row from a momentary action."
            )}
          </p>
          <p className={journal.takeaway}>
            {t(
              "Claridad sin sobrecarga visual.",
              "Clarity without visual overload."
            )}
          </p>
        </>
      ),
      sources: t(
        "Investigación y consolidación de High Contrast · Registro de decisiones",
        "High Contrast research and consolidation · Decision record"
      ),
    },
    "research-structured-clarity": {
      headline: t(
        "Diseñar para facilitar la comprensión",
        "Designing for understanding"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "Un botón con icono puede tener un nombre accesible para lectores de pantalla y, aun así, obligar a quien mira la pantalla a recordar qué significa el símbolo. Por eso separé dos cosas: facilitar la lectura del texto y hacer explícita la estructura de la tarea.",
              "An icon button can have an accessible name for screen readers and still leave people looking at the screen to recall what the symbol means. That’s why I treated making text easier to read and making the task structure explicit as separate goals."
            )}
          </p>
          <Figure kind="live">
            <Reading />
          </Figure>
          <p>
            {t(
              "La capa de legibilidad ajusta los párrafos largos a un interlineado de 1,65, un ancho máximo de 65 caracteres y 1 em de separación, dejando intactos los controles. La capa de presentación, por su parte, agrupa las tareas y nombra explícitamente las acciones.",
              "For long paragraphs, the readability layer sets a line height of 1.65, limits lines to 65 characters and adds 1 em of spacing between paragraphs. It leaves controls unchanged. The presentation layer groups tasks and gives actions explicit labels."
            )}
          </p>
          <Figure kind="model">
            <div className="grid gap-6 @min-[32rem]/study:grid-cols-2">
              {[false, true].map((explicit) => (
                <div
                  key={String(explicit)}
                  className="grid content-start gap-3"
                >
                  <strong>
                    {explicit ? "Structured Clarity" : "Standard"}
                  </strong>
                  {explicit && (
                    <b>{t("Datos de la solicitud", "Request details")}</b>
                  )}
                  <span>{t("Nombre · Nota", "Name · Note")}</span>
                  {explicit && (
                    <b className="mt-3 border-t pt-3">
                      {t("Preferencias de contacto", "Contact preferences")}
                    </b>
                  )}
                  <span>{t("Canal · Avisos", "Channel · Notifications")}</span>
                </div>
              ))}
            </div>
            <p>
              {t(
                "Esquema del formulario. Mismos datos, distintas pistas para orientarse.",
                "Form outline. Same data, different orientation cues."
              )}
            </p>
          </Figure>
          <p className="lcl-reading">
            {t(
              "En los ensayos combiné ambos ajustes y comprobé el uso por teclado, la recuperación de errores y la conservación del estado en 320 px. La revisión experta percibió más coherencia cuando ambas ayudas iban juntas en el chat, así que descartamos ofrecer la presentación como un ajuste separado en esta beta.",
              "In the trials, I combined both settings and checked keyboard use, error recovery and state preservation at a width of 320 px. The expert review found the chat more consistent with both features working together, so we decided against offering presentation as a separate setting in this beta."
            )}
          </p>
          <p className="lcl-reading">
            {t(
              "Hoy Structured Clarity agrupa el formulario y muestra el texto de las cuatro acciones del chat. Para afirmar que realmente reduce la carga cognitiva, todavía necesitamos medir por separado la comprensión, las relecturas y el esfuerzo percibido.",
              "Structured Clarity now groups related parts of the form and displays text labels for all four chat actions. Before we can say it reduces cognitive load, we still need to measure comprehension, rereading and perceived effort separately."
            )}
          </p>
          <p>
            {t(
              "LCL-AD05 reunió ambas ayudas en Structured Clarity para ofrecer una sola decisión. Low Cognitive Load sigue siendo la línea de investigación. LCL.3 registró 102/102 pruebas en Chrome y nueve dirigidas en Edge. La guía cognitiva del W3C complementa WCAG sin añadir requisitos normativos.",
              "LCL-AD05 combined both aids in Structured Clarity to offer a single choice. Low Cognitive Load remains the research track. LCL.3 recorded 102/102 Chrome tests and nine targeted Edge checks. W3C cognitive guidance complements WCAG without adding normative requirements."
            )}{" "}
            <a
              className={link + " inline-block"}
              lang="en"
              href="https://www.w3.org/TR/coga-usable/"
            >
              Making Content Usable
            </a>
          </p>
          <p className={journal.takeaway}>
            {t(
              "Facilitar el reconocimiento del significado.",
              "Make meaning easier to find."
            )}
          </p>
        </>
      ),
      sources: t(
        "Decisiones y hallazgos de Low Cognitive Load · Implementación de la demo",
        "Low Cognitive Load decisions and findings · Demo implementation"
      ),
    },
    "research-portals": {
      headline: t(
        "La adaptación debe acompañar a la interacción",
        "Adaptation should follow the interaction"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "El disparador de un menú vive dentro del panel que elegiste adaptar, pero la lista desplegable suele renderizarse al final del body para evitar recortes. Al cambiar de sitio en el DOM, hereda otros estilos aunque en React siga siendo el mismo componente.",
              "A menu trigger sits inside the panel you chose to adapt, but the dropdown usually renders at the end of the body to avoid clipping. Its position in the DOM means it inherits different styles, even though it’s still part of the same React component."
            )}
          </p>
          <Figure kind="model">
            <Portals />
          </Figure>
          <Figure kind="record">
            <Matrix
              headers={[
                t("Ensayo", "Trial"),
                t("Qué conservó", "What survived"),
                t("Coste observado", "Observed cost"),
              ]}
              rows={[
                [
                  "body",
                  t("Valores raíz", "Root values"),
                  t(
                    "El cambio local se quedó en el panel.",
                    "The local change stayed inside the panel."
                  ),
                ],
                [
                  t("Destino local", "Local host"),
                  t("Herencia CSS", "CSS inheritance"),
                  t(
                    "contain: paint recortó la zona operable y el fondo modal.",
                    "contain: paint clipped the usable area and modal backdrop."
                  ),
                ],
                [
                  t("Valores explícitos", "Explicit values"),
                  t("Posición y foco", "Placement and focus"),
                  t(
                    "Había que enumerar seis propiedades del ensayo.",
                    "Six trial properties had to be listed."
                  ),
                ],
              ]}
            />
          </Figure>
          <Figure kind="model">
            <Sequence
              steps={[
                t("Disparador local", "Local trigger"),
                "React Context",
                "usePortalAdaptiveBinding",
                t("Panel bajo body", "Panel under body"),
              ]}
            />
          </Figure>
          <p className="lcl-reading">
            {t(
              "La solución consiste en transportar los identificadores de preferencia activos hasta el portal para que su CSS reconstruya el contraste, la legibilidad y el movimiento (mientras que la presentación se queda en el panel local). Esta lógica superó las pruebas iniciales y la comprobación de un Select dentro de un Dialog, incluso cambiando preferencias con el menú abierto.",
              "We pass the active preference identifiers to the portal so its CSS can reapply the contrast, readability and motion settings. Presentation stays local to the panel. This approach passed the initial tests and a check with a Select inside a Dialog, even when preferences changed while the menu was open."
            )}
          </p>
          <p className="lcl-reading">
            {t(
              "Si activas una excepción de contraste y abres el selector de Canal, verás que el menú conserva su perímetro y devuelve el foco al cerrar con Escape. Lo que sigue siendo una pregunta aparte es cómo se comporta el cursor virtual en lectores de pantalla.",
              "Apply a local contrast override and open the Channel selector. You’ll see that the menu keeps its outline and returns focus to the trigger when you press Escape. How the virtual cursor behaves in screen readers remains an open question."
            )}
          </p>
          <p>
            {t(
              "006A.8–9 · Las 28 comprobaciones de integración, portales y preferencias pasaron en el build final de Edge. El enlace reconstruye las preferencias acordadas. Un ajuste CSS arbitrario del panel no viaja con él.",
              "006A.8–9 · All 28 integration, portal and preference checks passed in Edge on the final build. The binding reconstructs agreed preferences. Arbitrary panel CSS overrides stay behind."
            )}
          </p>
          <p className={journal.takeaway}>
            {t(
              "El contexto pertenece a la interacción.",
              "Context belongs to the interaction."
            )}
          </p>
        </>
      ),
      sources: t(
        "Investigación de contexto en portales · Validación de arquitectura · Resolver de preferencias",
        "Portal context research · Architecture validation · Preference resolver"
      ),
    },
  }
}

function contextStudies(t: T): Record<string, Story> {
  return {
    "research-product-integration": {
      headline: t(
        "De los componentes a las experiencias",
        "From components to experiences"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "Fue al llevar los botones al chat cuando tuve que revisar el efecto de pulsación. Mientras lees una respuesta, necesitas saber en qué conversación estás. En el historial, el botón se encogía al pulsarlo y, si había poco espacio, la palabra «Actual» podía saltar de línea y restarle sitio al título. Ahora reservamos espacio para una marca, indicamos la conversación activa con aria-current y mantenemos el tamaño de la fila al pulsarla.",
              "Once I put the buttons in the chat, I had to rethink the press effect. As you read a reply, you need to know which conversation you’re in. In the history list, the button shrank when pressed, and in a narrow row the word “Current” could wrap and crowd the title. We now reserve space for a tick, identify the current conversation with aria-current and keep the row at full size when pressed."
            )}
          </p>
          <Figure kind="record">
            <ChatViews />
            <p>
              {t(
                "Demo local · 1280 y 390 px. El historial orienta, el hilo conserva la lectura y el compositor guarda el borrador. El chat combina componentes de Sepia siguiendo patrones inspirados en AI Elements.",
                "Local demo · 1280 and 390 px. History locates the conversation, the thread holds the reading position and the composer keeps the draft. The chat combines Sepia components in patterns inspired by AI Elements."
              )}
            </p>
          </Figure>
          <p>
            {t(
              "También cuidamos tres fricciones frecuentes: si subes para releer, la respuesta no debe arrastrarte al final; si cambias tus preferencias, el borrador y el hilo deben seguir intactos; y si la generación falla, ofrecemos reintentar sin marcar como inválido lo que escribiste.",
              "We also addressed three common frustrations. If you scroll up to reread something, the reply shouldn’t pull you back to the bottom. If you change your preferences, your draft and conversation should stay intact. And if the reply fails to generate, you can retry without seeing your message marked as invalid."
            )}
          </p>
          <Figure kind="model">
            <Sequence
              steps={[
                t("01 Componer", "01 Compose"),
                t("02 Leer", "02 Read"),
                t("03 Recuperar", "03 Recover"),
                t("04 Navegar", "04 Navigate"),
                t("05 Configurar", "05 Configure"),
                t("06 Adaptar", "06 Adapt"),
              ]}
            />
            <p>
              {t(
                "Recorrido sugerido. Antes de enviar, prueba a cambiar de hilo y regresar. Al volver, busca tu texto y la fila actual. Después observa dónde queda el foco al detener la respuesta.",
                "Suggested journey. Before sending, switch threads and come back. Find your text and the current row. Then check where focus lands after stopping a response."
              )}
            </p>
            <Link className={link} href="/demo">
              {t("Explorar la demo de producto", "Explore Product Demo")}
            </Link>
          </Figure>
          <p className="lcl-reading">
            {t(
              "La demo funciona con datos locales y respuestas predefinidas en memoria. Así, Textarea y Button se ocupan de la edición y las acciones mientras el chat gestiona hilos y recuperación, permitiéndonos repetir pruebas sin depender de un modelo de IA real.",
              "The demo uses local data and predefined replies held in memory. Textarea and Button handle editing and actions, while the chat manages threads and recovery. This lets us repeat tests without relying on a live AI model."
            )}
          </p>
          <Figure kind="record">
            <Matrix
              headers={[
                t("Escenario", "Scenario"),
                t("Comprobación de teclado y DOM", "Keyboard and DOM check"),
              ]}
              rows={[
                [
                  "HC-CS01 / 02",
                  t(
                    "Mayús + Enter creó una línea, Enter envió. Los votos actualizaron aria-pressed.",
                    "Shift + Enter inserted a line, Enter sent. Votes updated aria-pressed."
                  ),
                ],
                [
                  "HC-CS03 / 04",
                  t(
                    "Se comprobó la recuperación tras error, el foco al detener y el borrador al volver al hilo.",
                    "Checks covered error recovery, focus after stopping and draft retrieval on return."
                  ),
                ],
                [
                  "HC-CS05 / 06",
                  t(
                    "Se comprobó el retorno desde Modelo y la conservación de modelo y borrador al adaptar.",
                    "Checks covered focus return from Model and retained model and draft across preference changes."
                  ),
                ],
              ]}
            />
          </Figure>
          <p className="lcl-reading">
            {t(
              "Cuando volví al chat con NVDA, pude completar los cinco recorridos, incluso interrumpir una respuesta a mitad de camino. Al repasar la transcripción, encontré los avisos de inicio, fin y detención, pero el registro del error y del cambio de conversación estaba incompleto. En otros contextos aún tenemos que comprobar con qué frecuencia se oyen esos avisos y qué entiende quien los escucha.",
              "When I returned to the chat with NVDA, I completed all five tasks, including stopping a reply midway through. Reading back through the transcript, I found the announcements for when a reply started, finished or was stopped. The record of the error and the switch between conversations was incomplete. We still need to explore how often people hear these announcements in other contexts and what they understand from them."
            )}
          </p>
          <p>
            {t(
              "HC.3.2 · Pasaron 94/94 pruebas en Chrome y 26 dirigidas en Edge. A 320 CSS px se revisaron títulos multilínea, iconos, selección, puntero y foco en el historial con Standard, High Contrast y colores forzados emulados.",
              "HC.3.2 · 94/94 Chrome tests and 26 targeted Edge checks passed. At 320 CSS px the history check covered multiline titles, icons, selection, pointer states and focus in Standard, High Contrast and emulated forced colours."
            )}
          </p>
          <p className={journal.takeaway}>
            {t(
              "Los sistemas de diseño evolucionan mediante su uso.",
              "Design systems evolve through use."
            )}
          </p>
        </>
      ),
      sources: t(
        "Integración contextual · Revisión de accesibilidad en contexto · Validación con NVDA · Implementación de la demo",
        "Contextual integration · Contextual accessibility review · NVDA validation · Demo implementation"
      ),
    },
    "research-accessibility-validation": {
      headline: t(
        "La accesibilidad no es una lista de comprobaciones",
        "Accessibility is not a checklist"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "Al probar el selector de Modelo, mover el foco a otra opción dejaba temporalmente ambas opciones marcadas como no seleccionadas (aria-selected=false). Fue un buen recordatorio de que las flechas, el valor confirmado, el foco en el DOM y la voz del lector cuentan historias distintas.",
              "When we tested the Model selector, moving focus to another option briefly left both options marked as unselected (aria-selected=false). It was a useful reminder that arrow key navigation, the confirmed value, DOM focus and screen reader announcements can each tell a different story."
            )}
          </p>
          <Figure kind="model">
            <p>
              {t(
                "Radix Select · Reconstrucción al mover el foco en Modelo. El valor confirmado sigue siendo Guía detallada y se conserva al cerrar con Escape.",
                "Radix Select · Reconstruction after moving focus in Model. Detailed guide stays committed and survives Escape."
              )}
            </p>
            <Matrix
              headers={[
                t("Opción", "Option"),
                t("Marca visible", "Visible check"),
                t("Foco DOM", "DOM focus"),
                "aria-selected",
              ]}
              rows={[
                [
                  t("Guía detallada", "Detailed guide"),
                  t("Sí", "Yes"),
                  "No",
                  "false",
                ],
                [t("Guía", "Guide"), "No", t("Sí", "Yes"), "false"],
              ]}
            />
          </Figure>
          <Figure kind="record">
            <p>NVDA · Speech Viewer · LCL.4B · A</p>
            <blockquote lang="es">
              Guía detallada 2 de 2<br />
              Guía sin seleccionar 1 de 2
            </blockquote>
            {t(
              "",
              "English translation · Detailed guide 2 of 2. Guide unselected 1 of 2."
            )}
          </Figure>
          <p>
            {t(
              "En la primera sesión con Chrome, Windows y NVDA pudimos confirmar opciones y continuar trabajando sin una barrera bloqueante. Sin embargo, al no haber registrado todas las versiones y ajustes exactos, la sesión no es completamente reproducible y la navegación virtual quedó inconclusa.",
              "In our first session with Chrome and NVDA on Windows, we could confirm options and keep working without encountering a barrier that stopped us. We didn’t record every version and setting, so we can’t fully reproduce the session. The results for virtual navigation were inconclusive."
            )}
          </p>
          <Figure kind="record">
            <div className={journal.validationOverview}>
              <h4>{t("Qué cubrió cada método", "What each method covered")}</h4>
              <ul className={journal.validationMethods} role="list">
                <li>
                  <div className={journal.validationResult}>
                    <h5>
                      {t("Regresión automatizada", "Automated regression")}
                    </h5>
                    <p className={journal.validationRef}>
                      HC.3.3A · Playwright
                    </p>
                    <dl className={journal.validationSuites}>
                      <div>
                        <dt>Chrome</dt>
                        <dd>
                          <strong>97/97</strong>
                          <span>
                            {t("Regresión completa", "Full regression")}
                          </span>
                        </dd>
                      </div>
                      <div>
                        <dt>Edge</dt>
                        <dd>
                          <strong>33/33</strong>
                          <span>
                            {t("Pruebas dirigidas", "Targeted cases")}
                          </span>
                        </dd>
                      </div>
                    </dl>
                    <p>
                      {t(
                        "Pruebas sobre el build de producción, incluidas comprobaciones de teclado.",
                        "Tests run against the production build, including keyboard checks."
                      )}
                    </p>
                  </div>
                  <p className={journal.validationLimit}>
                    <strong>{t("Límite", "Limit")}</strong>
                    {t(
                      "Suites de distinto alcance. Firefox agotó el tiempo de conexión y WebKit no estaba instalado en esa ejecución.",
                      "Suites with different scopes. Firefox timed out and WebKit was not installed in that run."
                    )}
                  </p>
                </li>
                <li>
                  <div className={journal.validationResult}>
                    <h5>{t("Análisis automatizado", "Automated analysis")}</h5>
                    <p className={journal.validationRef}>axe · Select</p>
                    <p>
                      {t(
                        "La prueba con Modelo abierto espera",
                        "The open Model test expects"
                      )}{" "}
                      <code>aria-hidden-focus</code>.
                    </p>
                  </div>
                  <p className={journal.validationLimit}>
                    <strong>{t("Límite", "Limit")}</strong>
                    {t(
                      "Que la prueba pase reproduce el hallazgo; no demuestra que la infracción esté resuelta.",
                      "A passing test reproduces the finding; it does not show that the violation is resolved."
                    )}
                  </p>
                </li>
                <li>
                  <div className={journal.validationResult}>
                    <h5>{t("Revisión experta", "Expert review")}</h5>
                    <p className={journal.validationRef}>HC.3.3B</p>
                    <p>
                      {t(
                        "Se revisaron favorablemente ocho áreas de High Contrast Light, sin observaciones.",
                        "Eight High Contrast Light areas received favourable expert review, with no observations."
                      )}
                    </p>
                  </div>
                  <p className={journal.validationLimit}>
                    <strong>{t("Límite", "Limit")}</strong>
                    {t(
                      "Sin registro de una matriz de dispositivos y tecnologías de asistencia.",
                      "No recorded matrix of devices and assistive technologies."
                    )}
                  </p>
                </li>
                <li>
                  <div className={journal.validationResult}>
                    <h5>
                      {t("Tecnología de asistencia", "Assistive technology")}
                    </h5>
                    <p className={journal.validationRef}>LCL.4B · NVDA</p>
                    <p>
                      {t(
                        "Se confirmó una opción y se pudo continuar en la sesión con NVDA.",
                        "An option was confirmed and work could continue in the NVDA session."
                      )}
                    </p>
                  </div>
                  <p className={journal.validationLimit}>
                    <strong>{t("Límite", "Limit")}</strong>
                    {t(
                      "Navegación virtual inconcluyente y registro incompleto del entorno.",
                      "Inconclusive virtual navigation and incomplete environment record."
                    )}
                  </p>
                </li>
              </ul>
              <div className={journal.validationPending}>
                <h5>
                  {t(
                    "Investigación con participantes · Pendiente",
                    "Participant research · Pending"
                  )}
                </h5>
                <p>
                  {t(
                    "Falta evaluar reconocimiento, comprensión, esfuerzo y autonomía en tareas contextualizadas. Los resultados técnicos anteriores no acreditan conformidad WCAG ni beneficios cognitivos.",
                    "Recognition, understanding, effort and autonomy in contextual tasks remain to be evaluated. The technical results above do not establish WCAG conformance or cognitive benefits."
                  )}
                </p>
              </div>
            </div>
          </Figure>
          <details>
            <summary className="cursor-pointer font-semibold">
              {t(
                "Modelo · reconstrucción del registro de voz",
                "Model · reconstruction from the speech record"
              )}
            </summary>
            <p className="lcl-reading">
              {t(
                "Windows, Chrome y NVDA en español, Next en desarrollo local. Se partió de «Guía detallada». A y B usaron teclado asistido. C combinó esa comprobación con exploración manual. Se conservan las palabras originales en español. Faltan versiones, ajustes, zoom y sincronización completa entre voz, foco y cursor.",
                "Windows, Chrome and Spanish NVDA, local Next development. The initial value was “Guía detallada” (Detailed guide). A and B used assisted keyboard input. C combined it with manual exploration. Original Spanish speech is retained. Versions, settings, zoom and full speech, focus and cursor synchronisation are missing."
              )}
            </p>
            <Figure kind="record">
              <Matrix
                headers={[
                  t("Paso", "Step"),
                  t("Valor y foco", "Value and focus"),
                  t("Voz y datos ausentes", "Speech and missing data"),
                ]}
                rows={[
                  [
                    t("A · Explorar", "A · Explore"),
                    t(
                      "Escape conservó Guía detallada y devolvió el foco al disparador.",
                      "Escape kept Guía detallada and returned focus to the trigger."
                    ),
                    t(
                      "«Guía sin seleccionar». Anuncio al regresar inconcluyente.",
                      "“Guía sin seleccionar” (Guide unselected). Return announcement inconclusive."
                    ),
                  ],
                  [
                    t("B · Confirmar", "B · Confirm"),
                    t(
                      "Se eligió Guía. El disparador recuperó foco y se reabrió la lista.",
                      "Guía was chosen. The trigger regained focus and the list was reopened."
                    ),
                    t(
                      "«Seleccionado». Al volver, «Guía 1 de 2» sin repetir la selección.",
                      "“Seleccionado” (selected). On return, “Guía 1 de 2” (Guide 1 of 2) without repeating selection."
                    ),
                  ],
                  [
                    t("C · Explorar el fondo", "C · Explore background"),
                    t(
                      "Tab y Mayús + Tab quedaron dentro. Se desconoce la causa de un cierre. Al repetir H y Mayús + H el menú siguió visible.",
                      "Tab and Shift + Tab stayed inside. One closure remains unexplained. On repeating H and Shift + H the menu stayed visible."
                    ),
                    t(
                      "El aviso de herramientas de desarrollo llegó con el menú cerrado. Sin voz registrada en la repetición ni posición confirmada del cursor.",
                      "The developer tools announcement came with the menu closed. No speech recorded on repeat and no confirmed cursor position."
                    ),
                  ],
                ]}
              />
            </Figure>
          </details>
          <p className="lcl-reading">
            {t(
              "Cuando volví a probar Modelo con NVDA, intenté llegar a los encabezados del fondo con el menú abierto. No pude alcanzarlos y, al cerrar el menú, recuperé el foco y seguí trabajando. También completé las diez comprobaciones de Canal y Modelo.",
              "When I tested Model again with NVDA, I tried to reach the headings behind the open menu. I couldn’t reach them, and once I closed the menu I regained focus and carried on working. I also completed all ten checks across Channel and Model."
            )}
          </p>
          <p className="lcl-reading">
            {t(
              "Al recorrer las opciones, sigue habiendo un instante en que ninguna figura como seleccionada. También seguimos teniendo en cuenta el hallazgo de axe. Por ahora mantenemos Radix Select. Como no quedaron registradas las versiones ni pudimos confirmar qué compilación usé, repetiremos la exploración del fondo en producción.",
              "As you move through the options, there’s still a moment when neither is marked as selected. We’re also keeping the axe finding on record. For now, we’re keeping Radix Select. We didn’t record the versions or confirm which build I used, so we still need to repeat the check for access to background content in production."
            )}
          </p>
          <details>
            <summary className="cursor-pointer font-semibold">
              {t(
                "Alternativas aplazadas en LCL.4B",
                "Alternatives deferred in LCL.4B"
              )}
            </summary>
            <p className="lcl-reading mt-3">
              {t(
                "Sobrescribir aria-selected o añadir mensajes puede duplicar anuncios. Mover el portal o forzar el foco puede alterar Escape y el retorno. Sustituir Select por un control nativo requeriría revisar teclado y formularios en cada uso. Si se confirma una barrera esencial, habrá que comparar alternativas accesibles y remitir el cambio a revisión humana.",
                "Overriding aria-selected or adding messages could duplicate announcements. Moving the portal or forcing focus could interfere with Escape and focus return. Replacing Select with a native control would require checking keyboard and form behaviour in each use. A confirmed essential barrier would call for comparing accessible alternatives and submitting the change for human review."
              )}
            </p>
          </details>
          <PairEvidence />
          <p className="lcl-reading">
            {t(
              "Al cerrar Preferencias en el chat, una prueba automatizada señaló un posible problema de contraste. No guardamos el nodo original y, al repetir la prueba tres veces, el aviso no volvió a aparecer. Seguimos sin saber qué ocurrió aquella vez ni si podría volver a pasar.",
              "An automated test flagged a possible contrast issue after Preferences closed in the chat. We didn’t save the original DOM node, and the warning didn’t appear in any of the three reruns. We still don’t know what happened that first time or whether it could happen again."
            )}
          </p>
          <p className={journal.takeaway}>
            {t(
              "La accesibilidad debe experimentarse, no darse por supuesta.",
              "Accessibility must be experienced, not assumed."
            )}
          </p>
        </>
      ),
      sources: t(
        "Validación con NVDA · Registro de hallazgos · Revisión de accesibilidad en contexto · Preparación de la beta",
        "NVDA validation · Findings record · Contextual accessibility review · Beta readiness"
      ),
    },
    "research-ai": {
      headline: t(
        "Diseñar con IA, no delegar el diseño",
        "Designing with AI, not delegating design"
      ),
      body: (
        <>
          <p className="lcl-reading">
            {t(
              "El autor fija el problema, revisa las alternativas y decide qué adoptar. El registro permite distinguir lo que Codex propuso o implementó de lo que una persona observó directamente.",
              "The author frames the problem, reviews alternatives and decides what to adopt. The record distinguishes what Codex proposed or implemented from what someone observed directly."
            )}
          </p>
          <Figure kind="model">
            <strong>Human-led, AI-assisted</strong>
            <Sequence
              steps={[
                t("Comprender", "Understand"),
                t("Explorar", "Explore"),
                t("Prototipar", "Prototype"),
                t("Evaluar", "Evaluate"),
                t("Decidir y refinar", "Decide and refine"),
              ]}
            />
            <p>
              {t(
                "En este proyecto yo fijo el problema, reviso las alternativas y decido qué entra en el sistema. El registro deja claro en todo momento qué propuso o implementó la IA (Codex) y qué observó una persona directamente.",
                "In this project, I define the problem, review the alternatives and decide what goes into the system. The log makes clear throughout what the AI (Codex) proposed or implemented and what a person observed directly."
              )}
            </p>
          </Figure>
          <p>
            {t(
              "Ese reparto funcionó muy bien en tres momentos: comparar contratos me ayudó a elegir la arquitectura híbrida; prototipar varias escalas en Button permitió corregir la pulsación cuando chocó con el historial; y en la prueba con NVDA, mis notas humanas marcaron el límite de lo que la IA podía interpretar.",
              "That division of work proved especially useful on three occasions. Comparing contracts helped me choose the hybrid architecture. Prototyping several scale factors in Button helped us adjust the press effect when it clashed with the chat history. And during the NVDA test, my own notes set the limits of what the AI could infer."
            )}
          </p>
          <Figure kind="record">
            <Matrix
              headers={[
                t("Caso", "Case"),
                t("Aportación asistida", "Assisted work"),
                t("Corrección o límite", "Correction or limit"),
              ]}
              rows={[
                [
                  t("Portada", "Landing page"),
                  t(
                    "El autor pidió sustituir la comparación de contraste. Codex propuso tres tamaños de lectura y se probó el teclado en cinco anchos.",
                    "The author requested a replacement for the contrast comparison. Codex proposed three reading sizes and keyboard use was checked at five widths."
                  ),
                  t(
                    "La propuesta se sustituyó por patrones gráficos. Aquellas pruebas no establecieron comprensión ni una escala tipográfica pública.",
                    "Graphic patterns replaced the proposal. Those tests established neither comprehension nor a public type scale."
                  ),
                ],
                [
                  t("Ajustes de Explore", "Explore settings"),
                  t(
                    "La implementación asistida introdujo casillas nativas en lugar del componente compartido.",
                    "The assisted implementation introduced native checkboxes in place of the shared component."
                  ),
                  t(
                    "La corrección reutilizó Checkbox y Label. La regresión comprueba activación con etiqueta y teclado y movimiento impuesto.",
                    "The correction reused Checkbox and Label. Regression checks cover label and keyboard activation and enforced reduced motion."
                  ),
                ],
                [
                  "NVDA",
                  t(
                    "El responsable aportó la voz y las observaciones. Codex organizó el registro y lo contrastó con el código.",
                    "The project lead supplied speech and observations. Codex organised the record and checked it against the code."
                  ),
                  t(
                    "Codex no ejecutó NVDA. El regreso de A y el cursor de C siguen sin confirmación.",
                    "Codex did not run NVDA. The return in A and cursor position in C remain unconfirmed."
                  ),
                ],
              ]}
            />
          </Figure>
          <p className="lcl-reading">
            {t(
              "Una revisión honesta siempre pregunta quién obtuvo el dato, qué prueba podría refutarlo y quién aprobó el cambio. Si falta un registro de voz, dejamos el vacío visible para que la interpretación siga abierta a revisión humana.",
              "An honest review asks who collected the data, what evidence could disprove the finding and who approved the change. When a speech record is missing, we make that gap clear so the interpretation stays open to human review."
            )}
          </p>
          <p>
            {t(
              "En PC.3.3a el problema era apartarse del contrato compartido. Las casillas nativas pueden ser accesibles. AI_LOG.md documenta las aportaciones, DECISIONS.md las elecciones y FINDINGS.md los riesgos. El código muestra qué quedó implementado.",
              "PC.3.3a departed from the shared contract. Native checkboxes can be accessible. AI_LOG.md tracks contributions, DECISIONS.md records choices and FINDINGS.md follows risks. Source code shows what shipped into the build."
            )}
          </p>
          <p className={journal.takeaway}>
            {t(
              "Más posibilidades. La misma responsabilidad.",
              "More possibilities. The same responsibility."
            )}
          </p>
        </>
      ),
      sources: t(
        "Registro de colaboración con IA · Registro de decisiones",
        "AI collaboration log · Decision record"
      ),
    },
    "research-questions": {
      headline: t(
        "Una invitación a seguir cuestionando",
        "An invitation to keep questioning"
      ),
      body: (
        <>
          <div className={journal.synthesis}>
            <h4>{t("Qué aprendimos", "What we learned")}</h4>
            <p>
              {t(
                "Si tuviéramos que resumir lo aprendido en tres ideas: una selección debe seguir visible aunque se mueva el foco, un campo deshabilitado todavía comunica un valor y un menú que se abre fuera de su panel necesita conservar sus preferencias.",
                "Three lessons stand out. A selection should stay visible as focus moves. A disabled field still communicates a value. And a menu that opens outside its panel needs to retain the panel’s preferences."
              )}
            </p>
            <dl>
              <div>
                <dt>{t("Alcance de la evaluación", "Evaluation scope")}</dt>
                <dd>
                  {t(
                    "Prototipos en código, mediciones de contraste, revisión experta y recorridos de teclado. El registro de NVDA documenta un entorno concreto.",
                    "Coded prototypes, contrast measurements, expert review and keyboard journeys. The NVDA record covers one specific environment."
                  )}
                </dd>
              </div>
              <div>
                <dt>
                  {t("Límites de la evidencia", "Limits of the evidence")}
                </dt>
                <dd>
                  {t(
                    "No sabemos aún si la adaptación reduce el esfuerzo. Faltan estudios con participantes, más navegadores y tecnologías de asistencia y tareas en productos reales.",
                    "We do not yet know whether adaptation reduces effort. Participant studies, broader browser and assistive technology coverage and tasks in real products are still needed."
                  )}
                </dd>
              </div>
            </dl>
          </div>
          <p className="lcl-reading">
            {t(
              "Las próximas investigaciones nacen de los riesgos que siguen abiertos. La prioridad es garantizar que cualquiera pueda completar una tarea esencial y recuperar el contexto: si apareciera una barrera confirmada sin alternativa accesible, bloquearía la publicación.",
              "The risks that remain will guide our next studies. Our priority is to make sure everyone can complete an essential task and regain their bearings. A confirmed barrier with no accessible alternative would block release."
            )}
          </p>
          <ol className={journal.questions}>
            {[
              t(
                "¿Se reconocen mejor los estados de interacción?",
                "Can people recognise interaction states more easily?"
              ),
              t(
                "¿La claridad reduce el esfuerzo de comprensión?",
                "Does clarity reduce the effort to understand?"
              ),
              t(
                "¿Se mantiene la orientación al adaptar la interfaz?",
                "Does adaptation preserve orientation?"
              ),
              t("¿Cuánto control resulta útil?", "How much control is useful?"),
              t(
                "¿Puede crecer el sistema sin perder coherencia?",
                "Can the system grow without losing coherence?"
              ),
            ].map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
          <Figure kind="proposal">
            <Matrix
              headers={[
                t("Horizonte", "Horizon"),
                t("Siguiente paso posible", "Possible next step"),
              ]}
              rows={[
                [
                  t("Preparación del lanzamiento", "Release readiness"),
                  t(
                    "Investigar posibles bloqueos y resolver cualquier barrera esencial confirmada sin alternativa accesible.",
                    "Investigate potential blockers and resolve any confirmed essential barrier without an accessible alternative."
                  ),
                ],
                [
                  t("Investigación con personas", "Human research"),
                  t(
                    "Tras el lanzamiento, separar el feedback espontáneo de tareas estructuradas sobre reconocimiento, comprensión, interacción, esfuerzo percibido y capacidad de decidir.",
                    "After launch, distinguish spontaneous feedback from structured tasks on recognition, understanding, interaction, perceived effort and agency."
                  ),
                ],
                [
                  t("Evolución del sistema", "System evolution"),
                  t(
                    "Explorar una biblioteca de Figma, la distribución del sistema o ajustes más granulares.",
                    "Explore a Figma library, system distribution or finer controls."
                  ),
                ],
              ]}
            />
          </Figure>
          <Figure kind="proposal">
            <Matrix
              headers={[
                t("Pregunta pendiente", "Open question"),
                t("Prueba propuesta", "Proposed task"),
                t("Qué haría revisar el diseño", "Reason to revisit design"),
              ]}
              rows={[
                [
                  t("¿Hay salida?", "Can people exit?"),
                  t(
                    "Repetir la exploración del fondo de Modelo en producción y ampliar la cobertura de Canal y Modelo. Registrar voz, cursor, cierre y recuperación.",
                    "Repeat background exploration in Model in production and extend Channel and Model coverage. Record speech, cursor, closure and recovery."
                  ),
                  t(
                    "Pérdida de contexto que impida continuar o confirmar el valor.",
                    "Context loss preventing progress or value confirmation."
                  ),
                ],
                [
                  t("¿Qué se oye?", "What is heard?"),
                  t(
                    "Ampliar la revisión de interrupciones y cambios de hilo a otros contextos. Registrar avisos repetidos y omitidos.",
                    "Extend the interruption and thread-switch review to other contexts. Log repeated and missing announcements."
                  ),
                  t(
                    "No poder identificar el hilo o el estado de generación.",
                    "Inability to identify the thread or generation state."
                  ),
                ],
                [
                  t("¿Ayudan las etiquetas?", "Do labels help?"),
                  t(
                    "Comparar tareas equivalentes con participantes. Separar errores, relecturas, tiempo, esfuerzo y preferencia.",
                    "Compare equivalent tasks with participants. Separate errors, rereading, time, effort and preference."
                  ),
                  t(
                    "Más errores o esfuerzo pese a preferir la presentación.",
                    "More errors or effort despite preferring the presentation."
                  ),
                ],
                [
                  t("¿Se reconoce el valor?", "Is the value clear?"),
                  t(
                    "Pedir que identifiquen un Switch bloqueado y activen su vecino en pantalla táctil.",
                    "Ask people to identify a locked switch and activate its neighbour on a touchscreen."
                  ),
                  t(
                    "Confusión entre apagado e inactivo o pulsaciones cruzadas.",
                    "Confusing off with disabled or activating the wrong target."
                  ),
                ],
              ]}
            />
          </Figure>
          <p className="lcl-reading">
            {t(
              "Quedan por acordar participantes, entornos y criterios de interpretación. Las propuestas no tienen resultados ni calendario aprobado.",
              "Participants, environments and interpretation criteria need agreement. These proposals have no results or approved schedule."
            )}
          </p>
          <h4 className="text-xl font-semibold">
            {t(
              "Diseñar para la diversidad es un esfuerzo colectivo.",
              "Designing for diversity is a collective effort."
            )}
          </h4>
          <p>
            {t(
              "¿En qué momento perdiste el hilo o sentiste fricción? Cuando abramos los canales públicos podrás compartir tu experiencia y explorar el código; por ahora el repositorio sigue siendo privado.",
              "Where did you lose track or run into difficulty? Once we open the public channels, you’ll be able to share your experience and explore the code. For now, the repository remains private."
            )}
          </p>
          <div className={journal.closing}>
            <strong lang="en">Coherence without uniformity.</strong>
            <p>
              {t(
                "Diseñar experiencias digitales coherentes no debería significar diseñar la misma experiencia para todas las personas.",
                "Designing consistent digital experiences should not mean designing the same experience for everyone."
              )}
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link href="/doc">
                {t("Explorar el sistema", "Explore the system")}
              </Link>
            </Button>
          </div>
        </>
      ),
      sources: t(
        "Registro de hallazgos · Preparación de la beta",
        "Findings record · Beta readiness"
      ),
    },
  }
}
export function Research() {
  const { t } = useLanguage()
  const groups = researchGroups(t)
  const [expanded, setExpanded] = useState(false)
  const [current, setCurrent] = useState("research-overview")
  useEffect(() => {
    function update() {
      const article = Array.from(document.querySelectorAll("main article"))
        .filter((el) => el.getBoundingClientRect().top <= 100)
        .pop()
      setCurrent(article?.id || "research-overview")
    }
    function follow() {
      setCurrent(
        location.hash.startsWith("#research-")
          ? location.hash.slice(1)
          : "research-overview"
      )
    }
    follow()
    const target = document.getElementById(location.hash.slice(1))
    if (target?.id.startsWith("research")) {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    }
    window.addEventListener("hashchange", follow)
    window.addEventListener("scroll", update)
    return () => {
      window.removeEventListener("hashchange", follow)
      window.removeEventListener("scroll", update)
    }
  }, [])
  useEffect(() => {
    const item = document.querySelector<HTMLElement>("main nav [aria-current]")
    const nav = item?.closest("nav")
    if (
      item &&
      nav &&
      !nav.matches(":focus-within") &&
      nav.scrollHeight > nav.clientHeight
    )
      nav.scrollTop +=
        item.getBoundingClientRect().top -
        nav.getBoundingClientRect().top -
        nav.clientHeight / 2
  }, [current])
  const stories = {
    ...interactionStudies(t),
    ...systemStudies(t),
    ...contextStudies(t),
  }
  return (
    <section
      id="research"
      tabIndex={-1}
      aria-labelledby="research-title"
      className="@container/reading min-w-0 scroll-mt-6 [overflow-wrap:anywhere]"
    >
      <div className={journal.intro}>
        <h1 id="research-title" className="font-semibold">
          {t("Investigación", "Research")}
        </h1>
        <p className="lcl-reading">
          {t(
            "Cuando adaptamos una interfaz —subiendo el contraste o simplificando su estructura—, es fácil que por el camino se pierda información clave, como saber qué había elegido la persona antes. Sepia investiga cómo evitarlo, desde el estado más pequeño de un control hasta una conversación completa. Lo que todavía nos queda por validar es si todo este trabajo se traduce en una mayor sensación de control para quien usa la pantalla.",
            "When we adapt an interface by increasing contrast or simplifying its structure, it’s easy to lose key information along the way, such as what someone had already selected. Sepia explores how to preserve that information, from the smallest change in a control’s state to an entire conversation. We still need to find out whether this work helps people feel more in control as they use the interface."
          )}
        </p>
        <p className={journal.byline}>
          {t(
            "Investigación independiente de diseño",
            "Independent design research"
          )}
          <span>Fran Valero</span>
        </p>
      </div>
      <div className={journal.layout}>
        <nav
          aria-label={t("En Investigación", "In Research")}
          className={journal.index}
        >
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="journal-index"
            onClick={() => setExpanded(!expanded)}
          >
            {t("Índice de investigación", "Research contents")}
            <span aria-hidden>{expanded ? "−" : "+"}</span>
          </button>
          <ul id="journal-index">
            {groups.map(({ name, links }) => (
              <li key={links[0][0]}>
                <strong>{name}</strong>
                <ul>
                  {links.map(([id, title]) => (
                    <li key={id}>
                      <a
                        href={"#" + id}
                        className="block underline-offset-4 hover:underline"
                        data-current={current === id || undefined}
                        aria-current={current === id ? "location" : undefined}
                      >
                        {title}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0">
          {groups.map(({ name, links }, groupIndex) => (
            <div className={journal.chapter} key={links[0][0]}>
              <h2>
                <span aria-hidden>
                  {String(groupIndex + 1).padStart(2, "0")}
                </span>
                {name}
              </h2>
              {links.map(([id, title]) => {
                const study = stories[id]
                return (
                  <article
                    key={id}
                    id={id}
                    tabIndex={-1}
                    aria-labelledby={id + "-title"}
                    className={journal.study + " @container/study"}
                  >
                    <h3 id={id + "-title"}>
                      <span className="mb-3 block text-base font-medium text-[var(--link-foreground)]">
                        {title}
                      </span>
                      {study.headline}
                    </h3>
                    {study.question && (
                      <p className={journal.question + " lcl-reading"}>
                        {study.question}
                      </p>
                    )}
                    {study.body}
                    <footer>
                      <strong>{t("Fuentes", "Sources")}</strong>
                      <p>{study.sources}</p>
                    </footer>
                  </article>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
