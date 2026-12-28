"use client"
import { useLanguage } from "@/app/language"

import { usePreferenceSession } from "@/app/preference-session"

import { useState, type FormEvent, type ReactNode } from "react"
import { ArrowUp } from "lucide-react"
import {
  lowCognitiveLoadPreset,
  PreferenceContext,
  resolvePreferences,
  standardPreset,
  type RequestedPreferences,
} from "@/components/adaptive/preferences"
import { useButtonTouchFeedback } from "@/components/adaptive/button-touch-feedback"

import Link from "next/link"
import { catalog } from "./catalog"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { TooltipProvider } from "@/components/ui/tooltip"
import journal from "./research/journal.module.css"
import { ExploreNav, Foundations } from "./explore"
function Choice({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex items-center gap-2">
      {children}
      <Label htmlFor={id}>{label}</Label>
    </div>
  )
}

function DeliverySelect({
  id,
  size,
  disabled,
  invalid,
  name,
}: {
  id: string
  size?: "default" | "sm"
  disabled?: boolean
  invalid?: boolean
  name?: string
}) {
  const { t } = useLanguage()
  return (
    <Select
      disabled={disabled}
      name={name}
      defaultValue={invalid ? undefined : "email"}
    >
      <SelectTrigger id={id} size={size} aria-invalid={invalid}>
        <SelectValue placeholder={t("Elige un canal", "Choose a channel")} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="email">{t("Correo", "Email")}</SelectItem>
        <SelectItem value="app">{t("Aplicación", "App")}</SelectItem>
        <SelectItem value="sms" disabled>
          SMS
        </SelectItem>
      </SelectContent>
    </Select>
  )
}

export default function Explore() {
  const { t } = useLanguage()
  const [title, setTitle] = useState("")
  const components = catalog
  const groups: Record<string, string> = {
    button: t("Acciones", "Actions"),
    input: t("Controles de formulario", "Form Controls"),
    checkbox: t("Controles de selección", "Selection Controls"),
    dialog: t("Elementos superpuestos", "Overlays"),
    card: t("Contenido y estado", "Content & Status"),
  }
  const global = usePreferenceSession()
  const [requested, setRequested] = useState<
    Pick<RequestedPreferences, "contrast" | "motion">
  >({})
  const [localPreset, setPreset] = useState<boolean>()
  const preset = localPreset ?? global.preset
  const reducedMotion = global.systemReduced
  const preferences = resolvePreferences(
    { ...global.requested, ...requested },
    preset ? lowCognitiveLoadPreset : standardPreset,
    { reducedMotion }
  )
  const highContrast = preferences.contrast === "high"
  const touchFeedback = useButtonTouchFeedback()
  const [submission, setSubmission] = useState<{
    name: string
    app: boolean
    updates: boolean
  }>()
  const [missingName, setMissingName] = useState(false)
  const explicit = preferences.presentation === "explicit"
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmission({
      name: String(data.get("name")),
      app: data.get("channel") === "app",
      updates: data.has("updates"),
    })
  }

  return (
    <PreferenceContext.Provider value={preferences}>
      <TooltipProvider>
        <main
          id="main"
          tabIndex={-1}
          data-playground=""
          className="edition @container/reading bg-background py-8 text-foreground lg:py-12"
          data-contrast={preferences.contrast}
          data-legibility={preferences.legibility}
          data-motion={preferences.motion}
          {...touchFeedback}
        >
          <div
            id="playground-start"
            tabIndex={-1}
            className="grid items-center gap-8 pb-12 lg:gap-12 lg:pb-20 @min-[54rem]/reading:grid-cols-[5fr_7fr]"
          >
            <div className="grid gap-4">
              <h1 className="text-4xl font-semibold tracking-tight lg:text-[3.5rem] lg:leading-tight">
                {t("Sistema", "Design System")}
              </h1>
              <p className="text-lg lg:text-xl">
                {t(
                  "Explora los fundamentos, tokens y componentes que hacen de Sepia un sistema de diseño adaptable.",
                  "Explore the foundations, tokens and components that make Sepia an adaptable design system."
                )}
              </p>
              <a
                className="w-fit font-medium text-[var(--link-foreground)] underline underline-offset-4"
                href="#foundations"
              >
                {t("Explorar fundamentos", "Explore foundations")}{" "}
                <span aria-hidden>↓</span>
              </a>
            </div>
            <div className="grid min-w-0 gap-4 border-y bg-muted p-4 sm:p-8">
              <div className="grid gap-4 border-b pb-5">
                <div className="lcl-reading">
                  <p>
                    {t(
                      "Escribe un título y cambia las preferencias. El mismo campo conserva tu texto.",
                      "Enter a title and change preferences. The same field keeps your text."
                    )}
                  </p>
                  <p>
                    {t(
                      "Activa Structured Clarity para separar estas instrucciones y ver el nombre del grupo.",
                      "Enable Structured Clarity to separate these instructions and reveal the group name."
                    )}
                  </p>
                </div>
                <fieldset className="grid min-w-0 gap-2">
                  <legend
                    className={explicit ? "mb-2 font-semibold" : "sr-only"}
                  >
                    {t("Borrador", "Draft")}
                  </legend>
                  <Label htmlFor="intro-title">{t("Título", "Title")}</Label>
                  <div className="flex flex-wrap gap-3">
                    <Input
                      className="min-w-0 flex-[1_1_12rem]"
                      id="intro-title"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                    />
                    <Button
                      disabled={!title}
                      onClick={() => {
                        setTitle("")
                        document.getElementById("intro-title")?.focus()
                      }}
                    >
                      {t("Borrar título", "Clear title")}
                    </Button>
                  </div>
                </fieldset>
              </div>
              <h2 className="text-xl font-semibold">
                {t("Preferencias de exploración", "Exploration preferences")}
              </h2>
              <p className="text-sm">
                {t(
                  "Cada ajuste sigue tus preferencias globales hasta que lo cambias aquí. El esquema de color es global. Al salir de Sistema se descartan los ajustes locales y los datos de ejemplo.",
                  "Each setting follows your global preferences until you change it here. Colour scheme is global. Local overrides and sample data reset when you leave Design System."
                )}
              </p>
              <div className="grid gap-4 text-sm sm:grid-cols-2">
                <Choice
                  id="explore-scheme"
                  label={t("Esquema oscuro (global)", "Dark scheme (global)")}
                >
                  <Switch
                    id="explore-scheme"
                    checked={global.scheme === "dark"}
                    onCheckedChange={(on) =>
                      global.setScheme(on ? "dark" : "light")
                    }
                  />
                </Choice>
                <Choice id="explore-contrast" label="High Contrast">
                  <Checkbox
                    id="explore-contrast"
                    checked={highContrast}
                    onCheckedChange={(checked) =>
                      setRequested({
                        ...requested,
                        contrast: checked === true ? "high" : "standard",
                      })
                    }
                  />
                </Choice>
                <Choice id="explore-clarity" label="Structured Clarity">
                  <Checkbox
                    id="explore-clarity"
                    checked={preset}
                    onCheckedChange={(checked) => setPreset(checked === true)}
                  />
                </Choice>
                <Choice
                  id="explore-motion"
                  label={t("Reducir movimiento", "Reduced motion")}
                >
                  <Checkbox
                    id="explore-motion"
                    checked={preferences.motion === "reduce"}
                    disabled={reducedMotion}
                    onCheckedChange={(checked) =>
                      setRequested({
                        ...requested,
                        motion: checked === true ? "reduce" : "standard",
                      })
                    }
                  />
                </Choice>
              </div>
              {reducedMotion && (
                <p className="text-sm">
                  {t(
                    "El dispositivo mantiene el movimiento reducido.",
                    "Your device keeps reduced motion on."
                  )}
                </p>
              )}
              <Button
                className="h-auto w-fit max-w-full whitespace-normal"
                variant="outline"
                onClick={() => {
                  setRequested({})
                  setPreset(undefined)
                }}
              >
                {t("Usar preferencias globales", "Use global preferences")}
              </Button>
            </div>
          </div>
          <div className={journal.layout}>
            <ExploreNav
              components={components.map(([id, name]) => [id, name])}
            />
            <div className="min-w-0 space-y-20">
              <Foundations
                requested={requested}
                localPreset={localPreset}
                effective={preferences}
              />
              <div className="grid min-w-0 gap-6">
                <h2
                  id="components"
                  tabIndex={-1}
                  className="text-4xl font-semibold tracking-tight"
                >
                  {t("Componentes", "Components")}
                </h2>
                {components.map(([id, name, Example]) => (
                  <section
                    key={id}
                    id={id}
                    tabIndex={-1}
                    aria-labelledby={id + "-heading"}
                    className="grid min-w-0 scroll-mt-6 gap-5 border-t pt-8 pb-6 [overflow-wrap:anywhere]"
                  >
                    {groups[id] && (
                      <p className="font-mono text-sm text-[var(--link-foreground)]">
                        {groups[id]}
                      </p>
                    )}
                    <h3
                      className="text-3xl font-semibold tracking-tight"
                      id={id + "-heading"}
                    >
                      {name}
                    </h3>
                    <Example />
                  </section>
                ))}
                <section
                  id="formulario"
                  tabIndex={-1}
                  aria-labelledby="composition-title"
                  className="mt-10 grid min-w-0 scroll-mt-6 items-start gap-8 border-t pt-10 [overflow-wrap:anywhere] @min-[66rem]/reading:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @min-[66rem]/reading:gap-12"
                >
                  <div className="grid max-w-[42rem] gap-4">
                    <p className="font-mono text-sm text-[var(--link-foreground)]">
                      {t("Composición interactiva", "Interactive Composition")}
                    </p>
                    <h2
                      className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
                      id="composition-title"
                    >
                      {t(
                        "De los componentes a la experiencia.",
                        "From components to experience."
                      )}
                    </h2>
                    <p className="lcl-reading">
                      {t(
                        "El valor de un sistema de diseño se hace tangible cuando sus componentes trabajan conjuntamente. Experimenta con esta composición y adapta su presentación mientras completas una tarea.",
                        "The value of a design system becomes tangible when its components work together. Explore this composition and adapt its presentation while completing a task."
                      )}
                    </p>
                  </div>
                  <Card className="min-w-0 overflow-visible rounded-none border py-6 ring-0 [--card-spacing:1rem] sm:py-8 sm:[--card-spacing:2rem]">
                    <CardHeader className="gap-3">
                      <CardTitle>
                        <h3
                          id="form-heading"
                          className="text-2xl font-semibold tracking-tight"
                        >
                          {t("Contacta con nosotros", "Get in touch")}
                        </h3>
                      </CardTitle>
                      <CardDescription className="lcl-reading">
                        <p>
                          {t(
                            "Esta demostración es local. No se transmite ni se recopila información.",
                            "This demo runs locally. No information is sent or collected."
                          )}
                        </p>
                        <p>
                          {t(
                            "Elige un canal y decide si quieres recibir avisos antes de probar el envío.",
                            "Choose a channel and decide whether to receive notifications before submitting."
                          )}
                        </p>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form
                        aria-labelledby="form-heading"
                        onChange={() => setSubmission(undefined)}
                        onSubmit={handleSubmit}
                        className={
                          explicit ? "grid min-w-0 gap-8" : "grid min-w-0 gap-5"
                        }
                      >
                        <fieldset
                          className={
                            explicit
                              ? "grid min-w-0 gap-3"
                              : "grid min-w-0 gap-4"
                          }
                        >
                          <legend
                            className={
                              explicit ? "mb-2 font-semibold" : "sr-only"
                            }
                          >
                            {t("Datos de la solicitud", "Request details")}
                          </legend>
                          <Field
                            id="form-name"
                            label={t(
                              "Nombre completo (obligatorio)",
                              "Full name (required)"
                            )}
                            error={
                              missingName && (
                                <span role="alert">
                                  {t(
                                    "Escribe un nombre para continuar.",
                                    "Enter a name to continue."
                                  )}
                                </span>
                              )
                            }
                          >
                            {(props) => (
                              <Input
                                {...props}
                                name="name"
                                required
                                onInvalid={() => setMissingName(true)}
                                onChange={(event) => {
                                  if (event.currentTarget.validity.valid)
                                    setMissingName(false)
                                }}
                              />
                            )}
                          </Field>
                          <Field
                            id="form-note"
                            label={t(
                              "Información adicional",
                              "Additional information"
                            )}
                            description={t(
                              "Puedes añadir información opcional.",
                              "You can add optional information."
                            )}
                          >
                            {(props) => <Textarea {...props} name="note" />}
                          </Field>
                        </fieldset>
                        <fieldset
                          className={
                            explicit
                              ? "grid min-w-0 gap-3"
                              : "grid min-w-0 gap-4"
                          }
                        >
                          <legend
                            className={
                              explicit ? "mb-2 font-semibold" : "sr-only"
                            }
                          >
                            {t(
                              "Preferencias de comunicación",
                              "Communication preferences"
                            )}
                          </legend>
                          <Field
                            id="form-channel"
                            label={t(
                              "Método de contacto preferido",
                              "Preferred contact method"
                            )}
                          >
                            <DeliverySelect id="form-channel" name="channel" />
                          </Field>
                          <Choice
                            id="form-updates"
                            label={t(
                              "Recibir novedades sobre mi solicitud",
                              "Receive updates about my request"
                            )}
                          >
                            <Checkbox id="form-updates" name="updates" />
                          </Choice>
                        </fieldset>
                        <div className="flex flex-wrap items-center gap-4 border-t pt-5">
                          <Button type="submit">
                            {t("Enviar solicitud", "Send request")}
                          </Button>
                          <Button
                            asChild
                            variant="ghost"
                            size={explicit ? "default" : "icon"}
                          >
                            <a
                              href="#playground-start"
                              aria-label={
                                explicit
                                  ? undefined
                                  : t("Volver al inicio", "Back to top")
                              }
                            >
                              <ArrowUp aria-hidden="true" />
                              {explicit && t("Volver al inicio", "Back to top")}
                            </a>
                          </Button>
                        </div>
                        <output className="lcl-reading text-sm [overflow-wrap:anywhere] text-muted-foreground empty:-mt-4">
                          {submission &&
                            t(
                              `Solicitud de prueba para ${submission.name} por ${submission.app ? "aplicación" : "correo"}. Avisos ${submission.updates ? "activados" : "desactivados"}.`,
                              `Test request for ${submission.name} via ${submission.app ? "app" : "email"}. Notifications ${submission.updates ? "on" : "off"}.`
                            )}
                        </output>
                      </form>
                    </CardContent>
                  </Card>
                </section>
                <div className={journal.closing}>
                  <h2 className="max-w-[46rem] text-balance [overflow-wrap:anywhere]">
                    <strong>
                      {t(
                        "Diferentes preferencias. Una misma experiencia.",
                        "Different preferences. Same experience."
                      )}
                    </strong>
                  </h2>
                  <p>
                    {t(
                      "Explora cómo Sepia se adapta dentro de una experiencia de producto más completa.",
                      "Explore how Sepia adapts to a more complete product experience."
                    )}
                  </p>
                  <Button asChild className="mt-6">
                    <Link href="/demo">
                      {t("Explorar la demo", "Explore the demo")}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </TooltipProvider>
    </PreferenceContext.Provider>
  )
}
