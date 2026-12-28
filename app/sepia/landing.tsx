"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { site } from "../site"
import { useLanguage } from "@/app/language"

import { useButtonTouchFeedback } from "@/components/adaptive/button-touch-feedback"
import Link from "next/link"
import { useContext, useState, type ReactNode } from "react"
import { Input as MaiaInput } from "../lab/historical/input"
import {
  ArrowUp,
  CopyIcon,
  MessageSquareIcon,
  CheckIcon,
  RotateCwIcon,
  ThumbsUpIcon,
  ThumbsDownIcon,
} from "lucide-react"
import {
  PreferenceContext,
  resolvePreferences,
  standardPreset,
  lowCognitiveLoadPreset,
  useAdaptiveBinding,
  type EffectivePreferences,
} from "@/components/adaptive/preferences"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"

import { useChatLanguage } from "../demo/chat/chat-language"
import { initialConversations } from "../demo/chat/conversation-data"
import { HighContrastDirections } from "../high-contrast-directions"
import hero from "./hero.module.css"
import { PatternPicker } from "./hero-pattern-picker"
import { SemanticSpecimen } from "../semantic-specimen"
import chat from "../demo/chat/chat.module.css"

const action = "flex flex-wrap items-center gap-4"
const title = "edition-section font-semibold"
const link = "underline underline-offset-4 hover:decoration-2"

function Scope({
  value,
  children,
}: {
  value: EffectivePreferences
  children: ReactNode
}) {
  return (
    <PreferenceContext.Provider value={value}>
      <div
        data-standard-light=""
        data-contrast={value.contrast}
        data-legibility={value.legibility}
        data-motion={value.motion}
        className="min-w-0 bg-background text-foreground"
      >
        {children}
      </div>
    </PreferenceContext.Provider>
  )
}

function Options({
  prefix,
  high,
  clarity,
  onHigh,
  onClarity,
}: {
  prefix: string
  high: boolean
  clarity: boolean
  onHigh: (value: boolean) => void
  onClarity: (value: boolean) => void
}) {
  const { t } = useLanguage()
  return (
    <>
      <Field
        description={t(
          "Compara el refuerzo del contraste y de los límites funcionales.",
          "Compare the stronger contrast and functional boundaries."
        )}
        horizontal
        id={prefix + "-contrast"}
        label={t("High Contrast Light primero", "High Contrast Light first")}
      >
        {(props) => (
          <Switch {...props} checked={high} onCheckedChange={onHigh} />
        )}
      </Field>
      <Field
        description={t(
          "Adapta el espaciado de lectura, la estructura de la información y las etiquetas de las acciones.",
          "Adjusts reading spacing, information structure and action labels."
        )}
        horizontal
        id={prefix + "-clarity"}
        label="Structured Clarity"
      >
        {(props) => (
          <Switch {...props} checked={clarity} onCheckedChange={onClarity} />
        )}
      </Field>
    </>
  )
}

function Sample({ motion }: { motion: EffectivePreferences["motion"] }) {
  const { t } = useLanguage()
  const [high, setHigh] = useState(false)
  const [clarity, setClarity] = useState(false)
  const [result, setResult] = useState<{ name: string; updates: boolean }>()
  const [name, setName] = useState("")
  const [updates, setUpdates] = useState(false)
  const preferences = (contrast: EffectivePreferences["contrast"]) =>
    resolvePreferences(
      { contrast, motion },
      clarity ? lowCognitiveLoadPreset : standardPreset,
      { reducedMotion: false }
    )

  return (
    <section className={hero.sample} id="sample" tabIndex={-1}>
      <div className="grid gap-5">
        <h2 className={title}>
          {t("Adáptala a tus necesidades", "Make it work for you")}
        </h2>
        <p className="lcl-reading text-xl">
          {t(
            "Cambia la apariencia y la presentación de la información sin perder lo que estás haciendo.",
            "Change how the interface looks and presents information, without losing what you are doing."
          )}
        </p>
        <h3 className="text-2xl font-semibold">
          {t("Pruébalo tú mismo", "Try it yourself")}
        </h3>
        <p>
          {t(
            "Escribe un nombre, selecciona tus preferencias y explora cómo se adapta la interfaz.",
            "Enter a name, select your preferences and explore how the interface adapts."
          )}
        </p>
        <fieldset className="grid min-w-0 gap-4">
          <legend className="mb-3 text-sm">
            {t(
              "Estos ajustes solo afectan a este ejemplo.",
              "These settings only affect this example."
            )}{" "}
            {t(
              "Los dos formularios comparten los datos.",
              "Both forms share the same data."
            )}
          </legend>
          <Options
            prefix="sample"
            high={high}
            clarity={clarity}
            onHigh={setHigh}
            onClarity={setClarity}
          />
        </fieldset>
      </div>
      <div className={hero.comparison}>
        {[high, !high].map((isHigh, index) => {
          const value = preferences(isHigh ? "high" : "standard")
          const explicit = value.presentation === "explicit"
          const mode = isHigh ? "High Contrast Light" : "Standard Light"
          const prefix = index ? "paired-" : ""
          return (
            <Scope key={prefix} value={value}>
              <form
                aria-label={mode}
                className={hero.form}
                onSubmit={(event) => {
                  event.preventDefault()
                  setResult({ name, updates })
                }}
              >
                <h3 className="text-xl font-semibold">
                  <span className="mb-4 block text-sm text-primary">
                    {mode}
                  </span>
                  {t("Preferencias de contacto", "Contact preferences")}
                </h3>
                <p
                  className={
                    value.legibility === "enhanced" ? "lcl-reading" : ""
                  }
                >
                  {t(
                    "Los datos no se envían ni se guardan de forma permanente.",
                    "Your data is never sent or stored permanently."
                  )}
                </p>
                <Field
                  id={prefix + "name"}
                  label={t("Nombre (obligatorio)", "Name (required)")}
                >
                  {(props) => (
                    <Input
                      {...props}
                      name="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                      pattern=".*\S.*"
                      autoComplete="off"
                    />
                  )}
                </Field>
                <Field
                  horizontal
                  id={prefix + "updates"}
                  label={t("Recibir novedades", "Receive updates")}
                >
                  <Checkbox
                    id={prefix + "updates"}
                    name="updates"
                    checked={updates}
                    onCheckedChange={(v) => setUpdates(v === true)}
                  />
                </Field>
                <div className={action}>
                  <Button type="submit">{t("Vista previa", "Preview")}</Button>
                  <Button
                    asChild
                    variant="ghost"
                    size={explicit ? "default" : "icon"}
                  >
                    <a
                      href="#top"
                      aria-label={t("Volver arriba", "Back to top")}
                    >
                      <ArrowUp aria-hidden />
                      {explicit && t("Volver arriba", "Back to top")}
                    </a>
                  </Button>
                </div>
                <output
                  aria-live={index ? "off" : "polite"}
                  className="min-w-0 empty:hidden"
                >
                  {result &&
                    result.name +
                      t(" · Novedades ", " · Updates ") +
                      (result.updates
                        ? t("activadas", "on")
                        : t("desactivadas", "off"))}
                </output>
              </form>
            </Scope>
          )
        })}
      </div>
    </section>
  )
}

const subtitle = "text-2xl font-semibold text-balance"
const section = "grid gap-12 border-t py-16 md:py-24 lg:py-28"
function ResearchLink() {
  const { t } = useLanguage()
  return (
    <Link className={link + " justify-self-start"} href="/research">
      {t("Explorar la investigación", "Explore the research")}
    </Link>
  )
}

function Interaction() {
  const { t } = useLanguage()
  const selected = t("Seleccionado", "Selected")
  const channel = t("Correo", "Email")
  return (
    <section className={section}>
      <div className={hero.statement}>
        <h2 className={title}>
          {t("Cada interacción importa", "Interaction matters")}
        </h2>
        <p className="lcl-reading text-xl">
          {t(
            "Las pequeñas decisiones de diseño influyen en cómo comprendemos e interactuamos con una interfaz. Sepia investiga cómo preservar la información relevante, incluso cuando coinciden diferentes estados de interacción.",
            "Small design decisions shape how people understand and interact with an interface. Sepia explores how to preserve meaningful information, even when different interaction states coexist."
          )}
        </p>
      </div>
      <div className={hero.principles}>
        <article>
          <h3 className={subtitle}>
            {t("Preservar lo importante", "Preserving what matters")}
          </h3>
          <p className="lcl-reading">
            {t(
              "El feedback de interacción no debería ocultar decisiones previas. Sepia separa las señales temporales de la información persistente, permitiendo que selección, hover y foco convivan.",
              "Interaction feedback should not hide previous choices. Sepia separates temporary feedback from persistent information, allowing selection, hover and focus to coexist."
            )}
          </p>
          <div className="grid content-start gap-5">
            <figure className="grid gap-6">
              <figcaption className="text-sm">
                {t(
                  "Estados ilustrativos · La marca permanece",
                  "Illustrated states · The checkmark stays visible"
                )}
              </figcaption>
              <ol className="grid gap-5 text-sm sm:grid-cols-3 sm:gap-2 sm:text-center">
                {["", " + Hover", " + Hover + Focus-visible"].map(
                  (suffix, i) => (
                    <li
                      className="flex items-center gap-4 sm:grid sm:content-start sm:justify-items-center"
                      key={suffix}
                    >
                      <div inert>
                        <Checkbox
                          checked
                          className={
                            i === 2
                              ? hero.focus
                              : i === 1
                                ? hero.hover
                                : undefined
                          }
                        />
                      </div>
                      <span>
                        {selected}
                        {suffix}
                      </span>
                    </li>
                  )
                )}
              </ol>
            </figure>
            <Field
              horizontal
              id="saved"
              label={t("Guardar una copia", "Keep a copy")}
              description={t(
                "Prueba con el puntero o con Tab y Espacio.",
                "Try the pointer or use Tab and Space."
              )}
            >
              {(props) => <Checkbox defaultChecked {...props} />}
            </Field>
          </div>
        </article>
        <article id="availability" tabIndex={-1}>
          <h3 className={subtitle}>
            {t("No disponible, pero legible", "Unavailable, not unreadable")}
          </h3>
          <p className="lcl-reading">
            {t(
              "Un control deshabilitado puede seguir conteniendo información relevante. Sepia distingue la indisponibilidad de una acción de su valor informativo, adoptando objetivos voluntarios de contraste.",
              "A disabled control may still contain relevant information. Sepia distinguishes unavailable actions from their informational value, adopting voluntary contrast targets for disabled components."
            )}
          </p>
          <figure className="grid content-start gap-4">
            <figcaption className="text-sm">
              {t(
                "Canal de entrega · Campos deshabilitados",
                "Delivery channel · Disabled fields"
              )}
            </figcaption>
            <Field
              id="maia-channel"
              label={t(
                "Maia · Referencia histórica con opacidad global",
                "Maia · Historical reference with overall opacity"
              )}
            >
              <MaiaInput disabled id="maia-channel" defaultValue={channel} />
            </Field>
            <Field
              id="channel"
              label={t(
                "Sepia · Contraste del valor y del borde",
                "Sepia · Value and border contrast"
              )}
            >
              <Input disabled id="channel" defaultValue={channel} />
            </Field>
          </figure>
        </article>
        <article>
          <h3 className={subtitle}>
            {t(
              "Mismo color, distintas responsabilidades",
              "Same colour, different responsibilities"
            )}
          </h3>
          <p className="lcl-reading">
            {t(
              "Por qué propiedades visualmente idénticas pueden necesitar roles semánticos independientes para construir un sistema adaptable.",
              "Why visually identical properties may require independent semantic roles to support an adaptable system."
            )}
          </p>
          <figure className={hero.roles} data-semantic-mapping="home">
            <figcaption className={hero.rolesSource}>
              <span aria-hidden="true" className={hero.rolesSwatch} />
              <span>Standard Light</span>
              <code>--primitive-sand-500</code>
            </figcaption>
            <dl className={hero.rolesBranches}>
              <div>
                <dt>
                  <code>--input</code>
                </dt>
                <dd>
                  <span className={hero.roleSpecimen}>
                    <SemanticSpecimen kind="input" />
                  </span>
                  {t("Límite del campo Input", "Input field boundary")}
                </dd>
              </div>
              <div>
                <dt>
                  <code>--overlay-border</code>
                </dt>
                <dd>
                  <span className={hero.roleSpecimen}>
                    <SemanticSpecimen kind="overlay" />
                  </span>
                  {t(
                    "Perímetro del menú SelectContent",
                    "SelectContent menu perimeter"
                  )}
                </dd>
              </div>
            </dl>
          </figure>
        </article>
      </div>
      <ResearchLink />
    </section>
  )
}

function Product() {
  const { t, translate, localBlock } = useChatLanguage()
  const global = useContext(PreferenceContext)!
  const [override, setOverride] = useState<boolean>()
  const structured = override ?? global.presentation === "explicit"
  const value = resolvePreferences(
    { contrast: global.contrast, motion: global.motion },
    structured ? lowCognitiveLoadPreset : standardPreset,
    { reducedMotion: false }
  )
  const turn = initialConversations[1].turns[0]
  const actions = [
    [CopyIcon, t("Copiar", "Copy")],
    [RotateCwIcon, t("Regenerar", "Regenerate")],
    [ThumbsUpIcon, t("Útil", "Helpful")],
    [ThumbsDownIcon, t("No útil", "Unhelpful")],
  ] as const
  return (
    <section className={hero.product}>
      <div className={hero.productIntro}>
        <h2 className={title}>
          {t(
            "Más allá de los componentes aislados",
            "Beyond isolated components"
          )}
        </h2>
        <p className="lcl-reading text-xl">
          {t(
            "Las decisiones de diseño adquieren un nuevo significado cuando los componentes trabajan juntos. Sepia explora las interacciones adaptativas en una interfaz conversacional, donde la información, las acciones y el contexto deben preservarse a medida que cambia la experiencia.",
            "Design decisions take on new meaning when components work together. Sepia explores adaptive interactions within a conversational interface, where information, actions and context need to be preserved as the experience changes."
          )}
        </p>
        <p>
          {t(
            "Demo interactiva con respuestas simuladas.",
            "Interactive demo with simulated responses."
          )}
        </p>
        <Button
          size="lg"
          variant="outline"
          className="bg-background text-foreground"
          asChild
        >
          <Link href="/demo">{t("Probar la demo", "Try the demo")}</Link>
        </Button>
      </div>
      <figure className={hero.excerpt}>
        <figcaption className={hero.toolbar}>
          <span>
            {t(
              "Mismo fragmento de chat · Solo cambia esta muestra.",
              "Same chat excerpt · Only this sample changes."
            )}
          </span>
          <span
            role="group"
            aria-label={t("Presentación del fragmento", "Excerpt presentation")}
            className="flex flex-wrap gap-2"
          >
            {["Standard", "Structured Clarity"].map((label, i) => (
              <Button
                key={label}
                variant={structured === !!i ? "default" : "outline"}
                aria-pressed={structured === !!i}
                onClick={() => setOverride(!!i)}
              >
                {label}
              </Button>
            ))}
          </span>
        </figcaption>
        <PreferenceContext.Provider value={value}>
          <div
            className={hero.preview}
            data-structured={structured}
            data-legibility={value.legibility}
            data-motion={value.motion}
          >
            <div className={chat.topbar}>
              <div>
                <strong className="text-xl">
                  {t("Chat de planificación", "Planning chat")}
                </strong>
                <p>
                  {t("Sepia · Simulación local", "Sepia · Local simulation")}
                </p>
              </div>
            </div>
            <div className={chat.history + " " + hero.history} inert>
              <strong>{t("Historial", "History")}</strong>
              <ul className={chat.historyList}>
                {initialConversations.map((thread) => (
                  <li key={thread.id}>
                    <Button
                      variant="ghost"
                      aria-current={
                        thread === initialConversations[1] ? "true" : undefined
                      }
                      className={chat.threadButton}
                    >
                      <MessageSquareIcon aria-hidden />
                      <span className="min-w-0 flex-1">
                        {translate(thread.title)}
                      </span>
                      <CheckIcon aria-hidden className={chat.threadCheck} />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <div className={chat.threadHeader + " border-b"}>
                <strong>{translate(initialConversations[1].title)}</strong>
              </div>
              <div className={chat.transcript}>
                <div className={chat.turn}>
                  <div className={chat.user}>
                    <h3>{t("Tú", "You")}</h3>
                    <p className={structured ? "lcl-reading" : ""}>
                      {translate(turn.prompt)}
                    </p>
                  </div>
                  <div className={chat.reply}>
                    <h3>
                      {t("Asistente", "Assistant")}{" "}
                      <span>· {translate(turn.model)}</span>
                    </h3>
                    <div
                      // A global enhanced ancestor also matches the chat's reading rule.
                      className={
                        chat.reading + (structured ? " lcl-reading" : " gap-3!")
                      }
                    >
                      {turn.blocks
                        .slice(0, 2)
                        .map(localBlock)
                        .map((block) => (
                          <div key={block.text} className={chat.block}>
                            {block.title && <h4>{block.title}</h4>}
                            <p>{block.text}</p>
                          </div>
                        ))}
                    </div>
                    <div inert className={chat.actions}>
                      {actions.map(([Icon, label]) => (
                        <Button
                          key={label}
                          variant="ghost"
                          size={structured ? "default" : "icon"}
                          className={chat.messageAction}
                        >
                          <Icon aria-hidden />
                          {structured && label}
                        </Button>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {t("Acciones ilustrativas", "Illustrative actions")} ·{" "}
                      {structured
                        ? t("Iconos con etiquetas", "Labelled icons")
                        : t("Solo iconos", "Icons only")}
                      <span className="sr-only">
                        {" "}
                        {actions.map(([, label]) => label).join(", ")}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PreferenceContext.Provider>
      </figure>
      <div className={hero.context}>
        {" "}
        <h3 className={subtitle + " mt-5"}>
          {t("De los componentes al contexto", "From components to context")}
        </h3>
        <p className="lcl-reading">
          {t(
            "Las pruebas en contexto revelaron la necesidad de reconsiderar decisiones previamente exploradas en componentes aislados.",
            "Testing in context revealed the need to reconsider decisions that had already been explored in isolation."
          )}
        </p>
      </div>
    </section>
  )
}
function Research() {
  const { t } = useLanguage()
  return (
    <section id="research" className={section + " " + hero.research}>
      <div className="grid content-start gap-5">
        <h2 className={title}>
          {t(
            "Detrás de las decisiones de diseño",
            "Behind the design decisions"
          )}
        </h2>
        <p className="lcl-reading text-xl">
          {t(
            "Sepia explora cómo las interfaces comunican información, se adaptan y responden a la interacción. Descubre los experimentos, las decisiones y las preguntas abiertas detrás del sistema.",
            "Sepia is an ongoing exploration of how interfaces communicate, adapt and respond to interaction. Discover the experiments, decisions and open questions behind the system."
          )}
        </p>
        <ResearchLink />
      </div>
      <div className={hero.evidence}>
        <article className="grid gap-3">
          <h3 className={subtitle}>
            {t(
              "Alto contraste más allá del color",
              "High contrast beyond colour"
            )}
          </h3>
          <p className="lcl-reading">
            {t(
              "Cómo la exploración de diferentes enfoques de contraste condujo a un refuerzo selectivo de los límites funcionales y los estados de interacción.",
              "How exploring different approaches to contrast led to a selective reinforcement of functional boundaries and interaction states."
            )}
          </p>
          <figure className="grid gap-4">
            <figcaption className="text-sm">
              {t(
                "Reconstrucción adaptada de HC.1 · Campo con foco y error",
                "Adapted HC.1 reconstruction · Field with focus and error"
              )}
            </figcaption>
            <HighContrastDirections />
          </figure>
        </article>
        <article className="grid gap-3">
          <h3 className={subtitle}>
            {t(
              "Más allá de las pruebas automatizadas de accesibilidad",
              "Beyond automated accessibility testing"
            )}
          </h3>
          <p className="lcl-reading">
            {t(
              "Qué reveló la investigación de Select con un lector de pantalla sobre el foco, la selección y las limitaciones de la validación automatizada.",
              "What investigating a Select component with a screen reader revealed about focus, selection and the limits of automated validation."
            )}
          </p>
          <figure className="grid gap-3 text-sm">
            <figcaption>
              {t(
                "Esquema de Select · Exploración antes de confirmar",
                "Select illustration · Exploring before confirmation"
              )}
            </figcaption>
            <div
              data-nvda-specimen=""
              className={hero.nvdaSpecimen}
              role="img"
              aria-label={t(
                "Reconstrucción: Guía tiene el foco DOM; Guía detallada conserva la marca del valor confirmado.",
                "Reconstruction: Guide has DOM focus; Detailed guide retains the confirmed value checkmark."
              )}
            >
              <div className={hero.nvdaMenu}>
                <div className={hero.nvdaFocused}>
                  <span>{t("Guía", "Guide")}</span>
                </div>
                <div className={hero.nvdaSelected}>
                  <span>{t("Guía detallada", "Detailed guide")}</span>
                  <CheckIcon aria-hidden="true" />
                </div>
              </div>
              <span className={hero.nvdaFocusLabel}>
                {t("Opción enfocada", "Focused option")}
              </span>
              <span className={hero.nvdaSelectionLabel}>
                {t("Valor confirmado", "Confirmed value")}
              </span>
            </div>
            <p>
              {t(
                "NVDA anunció «Guía sin seleccionar 1 de 2». Ambas opciones exponían temporalmente",
                "NVDA announced “Guide not selected 1 of 2” (translated). Both options temporarily exposed"
              )}{" "}
              <code>aria-selected=false</code>.
            </p>
          </figure>
        </article>
      </div>
    </section>
  )
}
export function Landing() {
  const router = useRouter()
  useEffect(() => {
    function migrate(event?: HashChangeEvent) {
      const id = location.hash.slice(1)
      if (!id || document.getElementById(id)) return
      // Fragments never reach the server. Keep Home anchors and unknown IDs local.
      let path
      if (id.startsWith("research-")) {
        path = "/research"
      } else if (
        /^(playground-start|intro-title|foundations|foundation-.+|explore-.+|tokens|color-primitives|color-roles|components|button|input|input-invalid|textarea|label|checkbox|radio-group|switch|select|dialog|tooltip|card|badge|formulario|composition-title|form-.+)$/.test(
          id
        )
      ) {
        path = "/doc"
      }
      if (!path) return
      const destination = path + location.search + location.hash
      // A bookmark starts in the destination’s default language. In-page
      // fragment changes retain the current session, even without storage.
      if (event) router.replace(destination)
      else location.replace(destination)
    }
    migrate()
    window.addEventListener("hashchange", migrate)
    return () => window.removeEventListener("hashchange", migrate)
  }, [router])
  const { t } = useLanguage()
  const value = useContext(PreferenceContext)!
  return (
    <div
      {...useAdaptiveBinding()}
      {...useButtonTouchFeedback()}
      className="[container-type:inline-size] w-full"
    >
      <main
        id="main"
        tabIndex={-1}
        className="edition [overflow-wrap:anywhere]"
      >
        <section className={hero.spread}>
          <div className={hero.copy}>
            <p className="font-medium">
              {t(
                "Un sistema de diseño adaptativo",
                "An adaptive design system"
              )}
            </p>
            <h1 className="font-semibold tracking-tight text-balance">
              {t("Una interfaz", "One interface")}
              <br />
              <span className="text-primary">
                {t(
                  "Distintas formas de interactuar",
                  "Different ways to interact"
                )}
              </span>
            </h1>
            <p className="lcl-reading max-w-lg text-xl sm:text-2xl">
              {t(
                "Sepia explora cómo las interfaces pueden adaptarse a diferentes necesidades visuales y cognitivas, preservando la información, el contexto y la coherencia.",
                "Sepia explores how interfaces can adapt to different visual and cognitive needs while preserving information, context and coherence."
              )}
            </p>
            <div className={action}>
              <Button size="lg" asChild>
                <Link href="/doc">
                  {t("Explorar el sistema", "Explore the system")}
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/demo">{t("Probar la demo", "Try the demo")}</Link>
              </Button>
            </div>
          </div>
          <PatternPicker />
        </section>
        <Sample motion={value.motion} />
        <Interaction />
        <Product />
        <Research />
        <section id="about" className={hero.about}>
          <div className="grid gap-5">
            <h2 className={title}>
              {t("Diseñado para evolucionar", "Designed to evolve")}
            </h2>
            <p className="lcl-reading text-xl">
              {t(
                "Sepia es un proyecto independiente de investigación en diseño de Fran Valero que explora la adaptabilidad, la accesibilidad y la interacción a través del diseño y el código.",
                "Sepia is an independent design research project by Fran Valero, exploring adaptability, accessibility and interaction through design and code."
              )}
            </p>
            <p className="lcl-reading">
              {t(
                "Desarrollado mediante un proceso dirigido por el diseñador y asistido por IA, el proyecto conecta investigación, experimentación e implementación, documentando tanto las decisiones de diseño como las preguntas y limitaciones que surgen durante el proceso.",
                "Developed through a human-led, AI-assisted process, the project connects research, experimentation and implementation, documenting not only design decisions but also the questions and limitations that emerge along the way."
              )}
            </p>
            <p>
              Fran Valero · Product Designer ·{" "}
              <a className={link} href={site.portfolio}>
                Portfolio
              </a>
            </p>
          </div>
          <div className="grid gap-4">
            <h3 id="accessibility" className={subtitle}>
              {t(
                "La accesibilidad es un compromiso continuo",
                "Accessibility is an ongoing commitment"
              )}
            </h3>
            <p className="lcl-reading">
              {t(
                "Sepia utiliza WCAG 2.2 y las orientaciones de accesibilidad cognitiva como referencias durante su proceso de diseño y desarrollo.",
                "Sepia uses WCAG 2.2 and cognitive accessibility guidance as references throughout its design and development process."
              )}
            </p>
            <p className="lcl-reading">
              {t(
                "Las pruebas técnicas y las revisiones de diseño fundamentan la implementación actual. Ampliar la cobertura de tecnologías de asistencia y realizar investigaciones con participantes forman parte de sus próximas etapas.",
                "Technical testing and design reviews inform the current implementation. Broader assistive technology coverage and research with participants remain part of its next stages."
              )}
            </p>
            <p>
              {t(
                "Sepia no declara conformidad completa con WCAG.",
                "Sepia does not claim full WCAG conformance."
              )}
            </p>
            <Link
              id="docs"
              className={link + " justify-self-start"}
              href="/research#research-accessibility-validation"
            >
              {t(
                "Consultar la validación de accesibilidad y sus límites",
                "Review accessibility testing and its limitations"
              )}
            </Link>
          </div>
          <div className={hero.closing}>
            <h3 id="feedback" className={title}>
              {t("Sigamos explorando", "Let's keep exploring")}
            </h3>
            <p className="lcl-reading">
              {t(
                "La beta pública de Sepia es una invitación a explorar cómo los sistemas de diseño pueden responder a la diversidad humana.",
                "Sepia’s Public Beta is an invitation to explore how design systems can respond to human diversity."
              )}
            </p>
            <p className="lcl-reading">
              {t(
                "Si te has enfrentado a retos similares, tienes una perspectiva diferente sobre alguna decisión de diseño o identificas oportunidades para seguir investigando, me encantaría conocer tu opinión.",
                "If you have encountered similar challenges, disagree with a design decision or see opportunities for further research, I'd love to hear your perspective."
              )}
            </p>
            <p>
              <a className={link} href={site.repository}>
                {t(
                  "Consultar el código de Sepia en GitHub",
                  "Explore Sepia’s code on GitHub"
                )}
              </a>
            </p>
            <p>
              <a className={link} href={site.issues}>
                {t(
                  "Comunicar incidencias reproducibles y barreras de accesibilidad en GitHub Issues",
                  "Report reproducible issues and accessibility barriers on GitHub Issues"
                )}
              </a>
            </p>
            <p>
              <a className={link} href={site.discussions}>
                {t(
                  "Compartir ideas, propuestas y preguntas de investigación en GitHub Discussions",
                  "Share ideas, proposals and research questions on GitHub Discussions"
                )}
              </a>
            </p>
            <p>
              <a className={link} href={site.linkedin}>
                {t(
                  "Contactar con Fran Valero en LinkedIn",
                  "Contact Fran Valero on LinkedIn"
                )}
              </a>
            </p>
            <p id="github" className="text-sm text-muted-foreground">
              {t(
                "Otras personas pueden ver tus aportaciones en GitHub. Evita compartir información personal o sensible.",
                "Others can see your contributions on GitHub. Please leave out personal or sensitive information."
              )}
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
