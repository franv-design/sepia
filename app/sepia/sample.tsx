"use client"

import { useContext, useState } from "react"
import { CalendarPlus, RotateCcw } from "lucide-react"
import { useLanguage } from "@/app/language"
import {
  LocalCompositionContext,
  PreferenceContext,
  lowCognitiveLoadPreset,
  resolvePreferences,
  standardPreset,
  useAdaptiveBinding,
  useSystemReducedMotion,
} from "@/components/adaptive/preferences"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import styles from "./sample.module.css"

export function Sample() {
  const { t } = useLanguage()
  const global = useContext(PreferenceContext)!
  const [high, setHigh] = useState(false)
  const [dark, setDark] = useState(false)
  const [clarity, setClarity] = useState(false)
  const preferences = resolvePreferences(
    { contrast: high ? "high" : "standard", motion: global.motion },
    clarity ? lowCognitiveLoadPreset : standardPreset,
    { reducedMotion: useSystemReducedMotion() }
  )
  return (
    <section className={styles.sample} id="sample" tabIndex={-1}>
      <div className={styles.intro}>
        <h2 className="edition-section font-semibold">
          {t("Adáptala a tus necesidades", "Make it work for you")}
        </h2>
        <p className="lcl-reading text-xl">
          {t(
            "Cambia la apariencia y la presentación de la información sin perder lo que estás haciendo.",
            "Change how the interface looks and presents information, without losing what you are doing."
          )}
        </p>
      </div>
      <fieldset className={styles.controls}>
        <legend className="sr-only">
          {t("Adaptar el ejemplo", "Adapt the example")}
        </legend>
        <p>
          {t(
            "Estos ajustes solo afectan a este ejemplo.",
            "These settings only affect this example."
          )}
        </p>
        <Field horizontal id="sample-contrast" label="High Contrast">
          <Switch
            id="sample-contrast"
            checked={high}
            onCheckedChange={setHigh}
          />
        </Field>
        <Field
          horizontal
          id="sample-dark"
          label={t("Modo oscuro", "Dark mode")}
        >
          <Switch id="sample-dark" checked={dark} onCheckedChange={setDark} />
        </Field>
        <Field horizontal id="sample-clarity" label="Structured Clarity">
          <Switch
            id="sample-clarity"
            checked={clarity}
            onCheckedChange={setClarity}
          />
        </Field>
      </fieldset>
      <PreferenceContext.Provider value={preferences}>
        <LocalCompositionContext.Provider
          value={{ scheme: dark ? "dark" : "light" }}
        >
          <Workshop />
        </LocalCompositionContext.Provider>
      </PreferenceContext.Provider>
    </section>
  )
}

function Workshop() {
  const { t } = useLanguage()
  const explicit = useContext(PreferenceContext)!.presentation === "explicit"
  const [title, setTitle] = useState<string>()
  const [time, setTime] = useState("10:00")
  const [reminder, setReminder] = useState(true)
  const [saved, setSaved] = useState(false)
  const name = title ?? t("Taller de tipografía", "Typography workshop")
  const reset = t("Restablecer ejemplo", "Reset example")
  return (
    <div {...useAdaptiveBinding()} className={styles.stage}>
      <form
        className={styles.workshop}
        aria-labelledby="sample-title"
        onSubmit={(event) => {
          event.preventDefault()
          setSaved(true)
        }}
        onReset={(event) => {
          event.preventDefault()
          setTitle(undefined)
          setTime("10:00")
          setReminder(true)
          setSaved(false)
        }}
      >
        <div className={styles.poster}>
          <p className="flex flex-wrap justify-between gap-2 font-medium">
            <span>Sepia</span>
            <span>{t("Taller en línea", "Online workshop")}</span>
          </p>
          <div className={styles.type} aria-hidden="true">
            Aa
          </div>
          <div>
            <h3
              id="sample-title"
              className="text-3xl font-semibold text-balance"
            >
              {t("Tipografía accesible", "Accessible typography")}
            </h3>
            <p className="mt-2 text-lg">
              {t("18 de octubre", "18 October")} · {time}
            </p>
          </div>
        </div>
        <div className={styles.agenda}>
          <div>
            <h4 className="text-2xl font-semibold">
              {t("Mi agenda", "My schedule")}
            </h4>
            <p className="lcl-reading mt-1 text-muted-foreground">
              {t(
                "Prueba con un evento ficticio. Nada sale de esta página.",
                "Try a fictional event. Nothing leaves this page."
              )}
            </p>
          </div>
          <fieldset>
            <legend className={explicit ? styles.legend : "sr-only"}>
              {t("Datos del evento", "Event details")}
            </legend>
            <Field
              id="sample-name"
              label={t(
                "Título en la agenda (obligatorio)",
                "Calendar title (required)"
              )}
            >
              {(props) => (
                <Input
                  {...props}
                  name="event"
                  value={name}
                  onChange={(event) => {
                    setTitle(event.target.value)
                    setSaved(false)
                  }}
                  required
                  pattern=".*\S.*"
                  autoComplete="off"
                />
              )}
            </Field>
          </fieldset>
          <fieldset className="grid min-w-0 gap-4">
            <legend className={explicit ? styles.legend : "sr-only"}>
              {t("Horario y aviso", "Timing and reminder")}
            </legend>
            <div className="grid gap-1">
              <span id="sample-session" className="text-sm font-medium">
                {t("Sesión", "Session")}
              </span>
              <RadioGroup
                aria-labelledby="sample-session"
                name="session"
                className="flex flex-wrap gap-x-8"
                value={time}
                onValueChange={(value) => {
                  setTime(value)
                  setSaved(false)
                }}
              >
                {["10:00", "16:00", "19:00"].map((hour) => (
                  <Label className="min-h-8 text-base" key={hour}>
                    <RadioGroupItem value={hour} />
                    {hour}
                  </Label>
                ))}
              </RadioGroup>
            </div>
            <Field
              id="sample-reminder"
              horizontal
              label={t(
                "Avisarme 15 minutos antes",
                "Remind me 15 minutes before"
              )}
            >
              <Checkbox
                id="sample-reminder"
                name="reminder"
                checked={reminder}
                onCheckedChange={(value) => {
                  setReminder(value === true)
                  setSaved(false)
                }}
              />
            </Field>
          </fieldset>
          <div className="flex flex-wrap items-center gap-3 border-t pt-5">
            <Button type="submit" size="lg">
              <CalendarPlus aria-hidden />
              {t("Añadir a mi agenda", "Add to schedule")}
            </Button>
            <Button
              type="reset"
              variant="ghost"
              aria-label={reset}
              size={explicit ? "default" : "icon"}
            >
              <RotateCcw aria-hidden />
              {explicit && reset}
            </Button>
          </div>
          <output className="lcl-reading min-w-0 empty:hidden">
            {saved && (
              <>
                {t("Añadido al ejemplo", "Added to example")} · {name} · {time}{" "}
                ·{" "}
                {reminder
                  ? t("Con aviso", "Reminder on")
                  : t("Sin aviso", "Reminder off")}
              </>
            )}
          </output>
        </div>
      </form>
    </div>
  )
}
