"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useId, useRef, useState, type CSSProperties } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { contrast } from "../form-controls/measure"
import {
  LocalCompositionContext,
  PreferenceContext,
  resolvePreferences,
  standardPreset,
  useAdaptiveBinding,
  useSystemReducedMotion,
  type EffectivePreferences,
} from "@/components/adaptive/preferences"
import { useButtonTouchFeedback } from "@/components/adaptive/button-touch-feedback"
import styles from "./high-contrast.module.css"

const surfaces = [
  ["White", "card"], ["Neutral/50", "background"], ["Neutral/100", "muted"],
  ["Sand/50", "primitive-sand-50"], ["Sand/100", "primitive-sand-100"],
  ["Sand/200", "primitive-sand-200"],
] as const

const roles = [
  ["Texto principal", "foreground"],
  ["Texto secundario", "muted-foreground"],
  ["Enlace", "link-foreground"],
  ["Enlace hover/active", "link-interaction"],
  ["Primary", "primary-foreground", "primary"],
  ["Primary hover", "primary-foreground", "primary-interaction"],
  ["Secondary", "secondary-foreground", "secondary"],
  ["Destructive", "destructive-foreground", "destructive-surface"],
  ["Destructive hover", "destructive-interaction-ink", "destructive-interaction"],
  ["Diferencia Destructive → hover", "destructive-interaction", "destructive-surface"],
  ["Destructive anterior", "primitive-terracota-900", "primitive-terracota-200"],
  ["Destructive hover anterior", "primitive-terracota-900", "primitive-terracota-300"],
  ["Ghost hover anterior", "neutral-action-foreground", "primitive-neutral-100"],
  ["Relleno Ghost anterior / superficie", "primitive-neutral-100"],
  ["Ghost hover", "neutral-action-foreground", "ghost-interaction"],
  ["Relleno Ghost hover / superficie", "ghost-interaction"],
  ["Borde Outline", "outline-action-border"],
  ["Borde de campo", "input"],
  ["Borde de campo / interior", "input", "control-background"],
  ["Borde hover", "control-hover-border"],
  ["Borde Select Content / interior", "overlay-border", "popover"],
  ["Foco", "ring"],
  ["Indicador Selection", "selection"],
  ["Marca sobre Selection", "selection-foreground", "selection"],
  ["Pista de Switch apagado", "switch-track-off"],
  ["Thumb apagado", "switch-thumb", "switch-track-off"],
  ["Borde de validación", "validation-border"],
  ["Mensaje de validación", "validation-message"],
  ["Texto Disabled", "disabled-foreground"],
  ["Borde Disabled", "disabled-border"],
] as const satisfies readonly (readonly [string, string, string?])[]

const variants = ["default", "secondary", "destructive", "outline", "ghost", "link"] as const
const sizes = ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"] as const
type ButtonSize = (typeof sizes)[number]
const previews = [
  ["default", "Default"], ["hover", "Hover"], ["active", "Active"],
  ["focus", "Focus-visible"], ["disabled", "Disabled"], ["active-focus", "Active + foco"],
] as const

function FoundationSamples({ surface }: { surface: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [ratios, setRatios] = useState<string[]>([])

  useEffect(() => {
    const node = ref.current
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 1
    const context = canvas.getContext("2d", { willReadFrequently: true })
    if (!node || !context) return

    const forcedColors = matchMedia("(forced-colors: active)")
    const measure = () => {
      const css = getComputedStyle(node)
      const token = (name: string) => css.getPropertyValue("--" + name).trim()
      setRatios(roles.map(([, ink, fill]) => forcedColors.matches
        ? "Colores del sistema"
        : contrast(context, token(ink), css.backgroundColor, ...(fill ? [token(fill)] : []))))
    }

    measure()
    forcedColors.addEventListener("change", measure)
    return () => forcedColors.removeEventListener("change", measure)
  }, [surface])

  return (
    <div ref={ref} className={styles.surface} style={{ "--lab-surface": `var(--${surface})` } as CSSProperties}>
      <table className={styles.table}>
        <caption className="text-start font-semibold">Contraste efectivo en la superficie elegida</caption>
        <thead><tr><th scope="col">Rol o adyacencia</th><th scope="col">Ratio</th></tr></thead>
        <tbody>
          {roles.map(([label, ink, fill], index) => (
            <tr key={label}>
              <th scope="row" className="font-normal">
                <span aria-hidden="true" className={styles.sample} style={{ color: `var(--${ink})`, backgroundColor: fill && `var(--${fill})` }}>Aa</span>
                {" "}{label}
              </th>
              <td>{ratios[index] ?? "…"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ButtonPlayground({ surface, size }: { surface: string; size: ButtonSize }) {
  const [expanded, setExpanded] = useState(false)
  const [ghostExpanded, setGhostExpanded] = useState(false)
  const [invalid, setInvalid] = useState(false)
  const [activation, setActivation] = useState("")
  const iconOnly = size.startsWith("icon")
  const content = iconOnly ? <ArrowRight aria-hidden="true" /> : <span data-label>Acción</span>
  const expandedId = useId()
  const ghostExpandedId = useId()
  const ref = useRef<HTMLDivElement>(null)
  const [activeRatios, setActiveRatios] = useState<Record<string, string>>({})

  useEffect(() => {
    const node = ref.current
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 1
    const context = canvas.getContext("2d", { willReadFrequently: true })
    if (!node || !context) return
    const forced = matchMedia("(forced-colors: active)")
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const owner = node.closest("[data-contrast]")
    const measure = () => {
      const entries = Array.from(node.querySelectorAll<HTMLElement>('[data-preview="active"]'), (button) => {
        const css = getComputedStyle(button)
        const face = getComputedStyle(button, "::before")
        const fill = face.content === "none" ? css.backgroundColor : face.backgroundColor
        return [button.dataset.variant, forced.matches
          ? "Colores del sistema"
          : contrast(context, css.color, getComputedStyle(node).backgroundColor, fill)]
      })
      setActiveRatios(Object.fromEntries(entries))
    }

    measure()
    const observer = new MutationObserver(measure)
    if (owner) observer.observe(owner, { attributes: true, attributeFilter: ["data-motion"] })
    forced.addEventListener("change", measure)
    motion.addEventListener("change", measure)
    return () => {
      observer.disconnect()
      forced.removeEventListener("change", measure)
      motion.removeEventListener("change", measure)
    }
  }, [surface, size])

  return (
    <div ref={ref} className={`${styles.surface} grid gap-4`} data-surface style={{ "--lab-surface": `var(--${surface})` } as CSSProperties}>
      <label><input type="checkbox" checked={invalid} onChange={(event) => setInvalid(event.target.checked)} /> Combinar Outline con Invalid</label>
      <p className="text-sm">Mantén pulsado el botón de prueba con el puntero o con Espacio tras enfocarlo con Tab. Las demás muestras son estáticas.</p>
      {variants.map((variant) => (
        <div key={variant} className="grid gap-2">
          <h4 className="font-semibold">{variant} <span className="text-sm font-normal">· Texto en Active {activeRatios[variant]}</span></h4>
          <div className={styles.row} data-button-targets="expanded">
            <div className={styles.buttonSample}>
              <span className="text-xs">Interactivo</span>
              <Button
                type="button"
                size={size}
                variant={variant}
                data-live-button
                aria-label={`Probar ${variant}`}
                aria-invalid={variant === "outline" && invalid || undefined}
                aria-expanded={variant === "outline" ? expanded : variant === "ghost" ? ghostExpanded : undefined}
                aria-controls={variant === "outline" ? expandedId : variant === "ghost" ? ghostExpandedId : undefined}
                onClick={() => {
                  if (variant === "outline") setExpanded(!expanded)
                  if (variant === "ghost") setGhostExpanded(!ghostExpanded)
                  setActivation((previous) => previous === variant ? `${variant} de nuevo` : variant)
                }}
              >{content}</Button>
            </div>
            {previews.map(([key, label]) => (
              <div key={key} className={styles.buttonSample}>
                <span className="text-xs">{label}</span>
                <Button type="button" size={size} variant={variant} data-preview={key} disabled={key === "disabled"} aria-hidden="true" tabIndex={-1}>{content}</Button>
              </div>
            ))}
          </div>
          {variant === "outline" && <p id={expandedId} hidden={!expanded}>Contenido expandido de Outline.</p>}
          {variant === "ghost" && <p id={ghostExpandedId} hidden={!ghostExpanded}>Contenido expandido de Ghost.</p>}
        </div>
      ))}
      <p role="status" className="text-sm">{activation && `Activación registrada · ${activation}`}</p>
    </div>
  )
}

function ChannelSelect({ id, value, onValueChange, ...props }: {
  id: string
  value?: string
  onValueChange?: (value: string) => void
  "aria-invalid"?: true
  "aria-describedby"?: string
  disabled?: boolean
}) {
  return (
    <Select defaultValue="email" value={value} onValueChange={onValueChange} disabled={props.disabled}>
      <SelectTrigger id={id} {...props}><SelectValue /></SelectTrigger>
      <SelectContent position="popper" align="start">
        <SelectItem value="email">Correo</SelectItem>
        <SelectItem value="phone">Teléfono</SelectItem>
        <SelectItem value="postal" disabled>Correo postal</SelectItem>
      </SelectContent>
    </Select>
  )
}

function FormControls() {
  const id = useId()
  return (
    <div className="grid gap-4">
      <Field id={id + "-input"} label="Nombre" error="Introduce un nombre.">
        {(props) => <Input {...props} placeholder="Nombre completo" />}
      </Field>
      <Field id={id + "-readonly"} label="Identificador">
        {(props) => <Input {...props} readOnly defaultValue="ADS-013" />}
      </Field>
      <Field id={id + "-disabled"} label="Cuenta archivada">
        {(props) => <Input {...props} disabled defaultValue="Cuenta de prueba" />}
      </Field>
      <Field id={id + "-textarea"} label="Notas">
        {(props) => <Textarea {...props} placeholder="Añade un detalle" />}
      </Field>
      <Field id={id + "-checkbox"} label="Mostrar el historial" horizontal>
        {(props) => <Checkbox {...props} defaultChecked />}
      </Field>
      <Field id={id + "-checkbox-off"} label="Historial archivado" horizontal>
        {(props) => <Checkbox {...props} checked disabled />}
      </Field>
      <RadioGroup aria-label="Frecuencia" defaultValue="daily">
        <Field id={id + "-daily"} label="Diaria" horizontal>
          {(props) => <RadioGroupItem {...props} value="daily" />}
        </Field>
        <Field id={id + "-weekly"} label="Semanal" horizontal>
          {(props) => <RadioGroupItem {...props} value="weekly" />}
        </Field>
      </RadioGroup>
      <Field id={id + "-switch"} label="Avisos" horizontal>
        {(props) => <Switch {...props} />}
      </Field>
      <Field id={id + "-select"} label="Canal">
        {(props) => <ChannelSelect {...props} />}
      </Field>
      <Field id={id + "-select-invalid"} label="Canal alternativo" error="Elige un canal distinto.">
        {(props) => <ChannelSelect {...props} />}
      </Field>
    </div>
  )
}

function Settings() {
  const id = useId()
  const [email, setEmail] = useState("")
  const [channel, setChannel] = useState("email")
  const [notice, setNotice] = useState("")
  const [invalid, setInvalid] = useState(false)

  return (
    <form className="grid gap-4 rounded-xl bg-card p-4" noValidate onSubmit={(event) => {
      event.preventDefault()
      const valid = event.currentTarget.checkValidity()
      setInvalid(!valid)
      setNotice(valid ? "Preferencias guardadas en esta muestra." : "")
    }} onReset={() => {
      setEmail("")
      setChannel("email")
      setInvalid(false)
      setNotice("")
    }}>
      <p className="text-sm text-muted-foreground">Configura cómo recibir avisos de actividad.</p>
      <Field id={id + "-email"} label="Correo de contacto" required error={invalid && "Introduce un correo válido."}>
        {(props) => <Input {...props} type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />}
      </Field>
      <div className="grid gap-3 rounded-xl bg-muted p-3">
        <Field id={id + "-alerts"} label="Recibir el resumen semanal" horizontal>
          {(props) => <Checkbox {...props} defaultChecked />}
        </Field>
        <Field id={id + "-channel"} label="Canal preferido">
          {(props) => <ChannelSelect {...props} value={channel} onValueChange={setChannel} />}
        </Field>
      </div>
      <div className={styles.row}>
        <Button type="submit"><span data-label>Guardar preferencias</span></Button>
        <Button type="reset" variant="outline"><span data-label>Restablecer</span></Button>
        <Button asChild variant="link"><a href="#review">Guía de revisión</a></Button>
      </div>
      <p role="status" className="text-sm">{notice}</p>
    </form>
  )
}

const activeScales = ["0.98", "0.96", "0.94"] as const
const consolidatedScale = "0.96"

function ComparisonPanel({ title, surface, size, scale }: { title: string; surface: string; size: ButtonSize; scale: string }) {
  const binding = useAdaptiveBinding()
  const touch = useButtonTouchFeedback()

  return (
    <article
      {...binding}
      className={`${styles.panel} grid gap-6`}
      style={binding["data-contrast"] === "hc-b" && scale !== consolidatedScale ? { "--_button-active-scale": scale } as CSSProperties : undefined}
      {...touch}
    >
      <h2 className="text-xl font-semibold">{title}</h2>
      <section className="grid gap-2">
        <h3 className="font-semibold">Fundamentos semánticos</h3>
        <FoundationSamples surface={surface} />
      </section>
      <section className="grid gap-2">
        <h3 className="font-semibold">Button</h3>
        <ButtonPlayground surface={surface} size={size} />
        <div className={styles.row} data-button-composition>
          <Button size="xs" variant="outline" aria-invalid="true">
            <ArrowLeft data-icon="inline-start" aria-hidden="true" />
            <span>Volver a las preferencias de notificación de la cuenta</span>
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </Button>
        </div>
      </section>
      <section className="grid gap-2">
        <h3 className="font-semibold">Controles de formulario</h3>
        <div className={styles.surface} style={{ "--lab-surface": `var(--${surface})` } as CSSProperties}>
          <FormControls />
        </div>
      </section>
      <section className="grid gap-3">
        <h3 className="font-semibold">Selection Geometry</h3>
        <div className={styles.row}>
          <label className="flex items-start gap-2"><Checkbox defaultChecked /> Mostrar historial de actividad</label>
          <label className="flex items-center gap-2"><Checkbox checked="indeterminate" /> Selección parcial</label>
        </div>
        <RadioGroup aria-label="Comparar geometría de Radio" defaultValue="one" className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2"><RadioGroupItem value="one" /> Diario</label>
          <label className="flex items-center gap-2"><RadioGroupItem value="two" /> Semanal</label>
        </RadioGroup>
        <div className={styles.row}>
          <label className="flex items-center gap-2"><Switch defaultChecked /> Default</label>
          <label dir="rtl" className="flex items-center gap-2"><Switch size="sm" /> Small (RTL)</label>
        </div>
      </section>
      <section className="grid gap-2">
        <h3 className="font-semibold">Preferencias de notificación</h3>
        <Settings />
      </section>
    </article>
  )
}

export function HighContrastLab() {
  const [surface, setSurface] = useState<string>("background")
  const [size, setSize] = useState<ButtonSize>("default")
  const [reduce, setReduce] = useState(false)
  const [scale, setScale] = useState(consolidatedScale)
  const reducedMotion = useSystemReducedMotion()
  const requested = reduce ? { motion: "reduce" as const } : {}
  const system = { reducedMotion }
  const comparisons: [string, EffectivePreferences["contrast"]][] = [["Standard Light", "standard"], ["HC-B", "hc-b"]]

  return (
    <main className={`${styles.lab} grid gap-5`}>
      <header className="grid gap-2">
        <Link className="underline" href="/doc">Design System Playground</Link>
        <h1 className="text-3xl font-semibold">High Contrast Lab</h1>
        <p>Compara Standard Light y HC-B sobre los mismos componentes. Sand/50–200 son superficies de estrés.</p>
      </header>
      <div className={styles.row}>
        <label>Superficie{" "}
          <select value={surface} onChange={(event) => setSurface(event.target.value)}>
            {surfaces.map(([label, value]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label>Tamaño de Button{" "}
          <select value={size} onChange={(event) => {
            const next = sizes.find((value) => value === event.target.value)
            if (next) setSize(next)
          }}>
            {sizes.map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label>Escala Active en High Contrast{" "}
          <select value={scale} onChange={(event) => setScale(event.target.value)}>
            {activeScales.map((value) => <option key={value} value={value}>{value}{value === consolidatedScale ? " (vigente)" : ""}</option>)}
          </select>
        </label>
        <label><input type="checkbox" checked={reduce} onChange={(event) => setReduce(event.target.checked)} /> Reducir movimiento</label>
        {reducedMotion && <span>Movimiento reducido por el sistema</span>}
      </div>
      <div className={styles.columns}>
        {comparisons.map(([title, contrast]) => (
          <PreferenceContext.Provider key={contrast} value={resolvePreferences(requested, { ...standardPreset, contrast }, system)}>
            <LocalCompositionContext.Provider value={{ scheme: "light" }}>
              <ComparisonPanel title={title} surface={surface} size={size} scale={scale} />
            </LocalCompositionContext.Provider>
          </PreferenceContext.Provider>
        ))}
      </div>
      <section id="review" className="grid gap-2">
        <h2 className="text-xl font-semibold">Guía de revisión</h2>
        <p>Prueba el foco con Tab sobre las seis superficies. En Select usa las flechas y Escape para comprobar el foco interior y su retorno. Repite con movimiento reducido y con colores forzados del sistema.</p>
      </section>
    </main>
  )
}
