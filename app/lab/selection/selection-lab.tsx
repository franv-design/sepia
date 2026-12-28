"use client"

import { useId, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react"
import { CheckIcon, MinusIcon } from "lucide-react"
import Link from "next/link"
import { Checkbox as CheckboxPrimitive, RadioGroup, Switch as SwitchPrimitive } from "radix-ui"

import { Checkbox } from "../historical/checkbox"
import { RadioGroupItem } from "../historical/radio-group"
import { Switch } from "../historical/switch"
import palette from "@/docs/figma/primitive-colors.tokens.json"
import styles from "./selection-lab.module.css"

const sand = {
  "100": palette.Sand["100"].$value.hex,
  "200": palette.Sand["200"].$value.hex,
  "300": palette.Sand["300"].$value.hex,
}

const initial = {
  kind: "checkbox",
  value: "off",
  interaction: "default",
  surface: "white",
  layout: "form",
  density: "regular",
  radius: "expanded",
  size: "default",
  hover: "100",
  active: "200",
  hoverOpacity: 100,
  activeOpacity: 100,
  extent: 4,
} as const

type Kind = "checkbox" | "radio" | "switch"
type Variant = "maia" | "reference" | "previous" | "sand400" | "layer"
type Value = "off" | "on" | "mixed"
type State = { [K in keyof typeof initial]: typeof initial[K] extends number ? number : string }

const kinds: Record<Kind, string> = { checkbox: "Checkbox", radio: "Radio Group", switch: "Switch" }
const variants: Record<Variant, string> = {
  maia: "Baseline Maia",
  reference: "Candidato sin capa",
  previous: "Adaptive Candidate 005A.1",
  sand400: "Adaptive Candidate 005A.2",
  layer: "Adaptive Candidate",
}
const interactions = {
  default: "Default",
  hover: "Hover",
  active: "Active",
  focus: "Focus-visible",
  "hover-focus": "Hover + Focus-visible",
  "active-focus": "Active + Focus-visible",
  disabled: "Disabled",
}

function valueLabels(kind: Kind): Record<string, string> {
  if (kind === "switch") return { off: "Off", on: "On" }
  if (kind === "radio") return { off: "Unchecked", on: "Checked" }
  return { off: "Unchecked", on: "Checked", mixed: "Indeterminate" }
}

function Selection({
  kind, variant, value, disabled, size, label, description, isolated, interaction, name,
}: {
  kind: Kind
  variant: Variant
  value: Value
  disabled: boolean
  size: "default" | "sm"
  label: string
  description?: ReactNode
  isolated?: boolean
  interaction?: string
  name?: string
}) {
  const id = useId()
  const [keyPressed, setKeyPressed] = useState(false)
  const [pointerPressed, setPointerPressed] = useState(false)
  const checked = value === "mixed" ? "indeterminate" : value === "on"
  const props = {
    id,
    disabled,
    "aria-label": isolated ? label : undefined,
    "aria-describedby": description ? id + "-description" : undefined,
    "data-control": kind,
  }
  const pointerEvents = {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (!disabled && event.isPrimary && event.button === 0) setPointerPressed(true)
    },
    onPointerUp() { setPointerPressed(false) },
    onPointerCancel() { setPointerPressed(false) },
    onPointerLeave() { setPointerPressed(false) },
  }
  const candidateProps = {
    ...props,
    ...pointerEvents,
    className: styles.control,
    onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
      if (!disabled && (event.key === " " || (kind === "switch" && event.key === "Enter"))) setKeyPressed(true)
    },
    onKeyUp(event: KeyboardEvent<HTMLButtonElement>) {
      if (event.key === " " || event.key === "Enter") setKeyPressed(false)
    },
    onBlur() { setKeyPressed(false) },
  }

  let control: ReactNode
  if (variant === "maia") {
    if (kind === "checkbox") control = <Checkbox {...props} defaultChecked={checked} name={name} />
    if (kind === "radio") control = <RadioGroupItem {...props} value={label} />
    if (kind === "switch") control = <Switch {...props} defaultChecked={value === "on"} size={size} name={name} />
  } else {
    if (kind === "checkbox") control = (
      <CheckboxPrimitive.Root {...candidateProps} defaultChecked={checked} name={name}>
        <CheckboxPrimitive.Indicator className={styles.mark} aria-hidden="true">
          <CheckIcon /><MinusIcon />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    )
    if (kind === "radio") control = (
      <RadioGroup.Item {...candidateProps} value={label}>
        <RadioGroup.Indicator className={styles.dot} aria-hidden="true" />
      </RadioGroup.Item>
    )
    if (kind === "switch") control = (
      <SwitchPrimitive.Root {...candidateProps} defaultChecked={value === "on"} data-size={size} name={name}>
        <SwitchPrimitive.Thumb className={styles.thumb} aria-hidden="true" />
      </SwitchPrimitive.Root>
    )
  }

  return (
    <div className={styles.row} data-kind={kind} data-variant={variant} data-interaction={interaction}
      data-pressed={keyPressed || pointerPressed || undefined}>
      <span className={styles.frame} data-frame>{control}</span>
      {!isolated && (
        <div className={styles.copy}>
          <label htmlFor={id} {...(variant !== "maia" ? pointerEvents : {})}>{label}</label>
          {description && <div id={id + "-description"} className={styles.description}>{description}</div>}
        </div>
      )}
    </div>
  )
}

function Example({ settings, variant, snapshot }: {
  settings: State
  variant: Variant
  snapshot?: { value: Value; interaction: string }
}) {
  const kind = settings.kind as Kind
  const value = snapshot?.value ?? settings.value as Value
  const interaction = snapshot?.interaction
  const disabled = (interaction ?? settings.interaction) === "disabled"
  const isolated = Boolean(snapshot) || settings.layout === "isolated"
  const size = settings.size === "sm" ? "sm" : "default"
  const labels = kind === "radio" ? ["Resumen diario", "Resumen semanal"] : kind === "checkbox"
    ? ["Incluir actividad de los proyectos que sigo en el resumen de mi cuenta", "Incluir menciones"]
    : ["Enviar avisos cuando cambie el estado de un proyecto que sigo", "Activar avisos semanales"]
  const primaryLabel = isolated ? kinds[kind] : settings.layout === "form" && kind === "radio"
    ? "Recibir un resumen diario de la actividad de todos los proyectos que sigo" : labels[0]
  const description = settings.layout === "form" && !snapshot
    ? <>Puedes cambiar esta preferencia más adelante. <a href="#selection-help">Ayuda sobre avisos</a></>
    : undefined
  const items = (
    <>
      <Selection kind={kind} variant={variant} value={value} disabled={disabled} size={size}
        label={primaryLabel} description={description} isolated={isolated} interaction={interaction} name="principal" />
      {!isolated && (
        <Selection kind={kind} variant={variant} value="off" disabled={disabled} size={size}
          label={labels[1]} name="secundario" />
      )}
    </>
  )
  const layout = settings.layout === "horizontal" ? styles.horizontal : styles.stack

  if (kind === "radio") {
    const group = (
      <RadioGroup.Root className={layout} defaultValue={value === "on" ? primaryLabel : undefined}
        orientation={settings.layout === "horizontal" ? "horizontal" : undefined}
        aria-label="Frecuencia del resumen" name="frecuencia">
        {items}
      </RadioGroup.Root>
    )
    return settings.layout === "form" && !snapshot ? <form>{group}</form> : group
  }
  return settings.layout === "form" && !snapshot
    ? <form className={layout} aria-label="Preferencias de avisos">{items}</form>
    : <div className={layout}>{items}</div>
}

export function SelectionLab({ fontVariable }: { fontVariable: string }) {
  const [settings, setSettings] = useState<State>(initial)
  const [revision, setRevision] = useState(0)
  const kind = settings.kind as Kind
  const values = valueLabels(kind)

  function update(key: keyof State, value: string | number) {
    setSettings((previous) => ({
      ...previous,
      ...(key === "kind" ? { value: "off" } : {}),
      [key]: value,
    }))
  }

  function select(key: keyof State, label: string, options: Record<string, string>) {
    return <label>{label}
      <select value={settings[key]} onChange={(event) => update(key, event.target.value)}>
        {Object.entries(options).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
      </select>
    </label>
  }

  function range(key: "hoverOpacity" | "activeOpacity" | "extent", label: string, max: number, unit: string) {
    return <label>{label} <span aria-hidden="true">{settings[key]} {unit}</span>
      <input type="range" min={0} max={max} value={settings[key]}
        aria-valuetext={settings[key] + " " + unit}
        onChange={(event) => update(key, event.target.valueAsNumber)} />
    </label>
  }

  const sandOptions = Object.fromEntries(Object.entries(sand).map(([shade, hex]) => [shade, "Sand/" + shade + " · " + hex]))
  const properties = {
    "--selection-hover-layer-color": settings.hover === "neutral"
      ? palette.neutral["100"].$value.hex : sand[settings.hover as keyof typeof sand],
    "--selection-active-layer-color": settings.active === "neutral"
      ? palette.neutral["200"].$value.hex : sand[settings.active as keyof typeof sand],
    "--selection-hover-layer-opacity": settings.hoverOpacity / 100,
    "--selection-active-layer-opacity": settings.activeOpacity / 100,
    "--layer-extent": settings.extent + "px",
    "--selection-focus": palette.Sea["500"].$value.hex,
    "--selection": palette.Sea["500"].$value.hex,
    "--selection-input": palette.Sand["500"].$value.hex,
    "--switch-track-off": palette.Sand["500"].$value.hex,
    "--switch-thumb": palette.white.$value.hex,
    "--selection-previous-fill": palette.Sea["600"].$value.hex,
    "--selection-previous-active": sand["200"],
    "--selection-historical-sand": palette.Sand["400"].$value.hex,
    "--selection-neutral-50": palette.neutral["50"].$value.hex,
    "--selection-neutral": palette.neutral["100"].$value.hex,
    "--selection-sand": palette.Sand["100"].$value.hex,
    "--selection-sand-200": sand["200"],
  } as CSSProperties

  return (
    <main className={styles.lab + " " + fontVariable} style={properties}
      data-radius={settings.radius} data-density={settings.density}>
      <header className={styles.header}>
        <Link href="/">Inicio</Link>
        <h1>Selection Lab</h1>
        <p>Compara el feedback de interacción con el valor persistente de Checkbox, Radio Group y Switch.</p>
      </header>

      <section aria-labelledby="selection-settings">
        <h2 id="selection-settings">Configuración experimental</h2>
        <div className={styles.settings}>
          <fieldset>
            <legend>Contexto</legend>
            {select("kind", "Control", kinds)}
            {select("value", "Valor inicial", values)}
            {select("interaction", "Estado en la vista estática", interactions)}
            <p>Disabled también se aplica a los ejemplos interactivos y conserva su valor actual.</p>
            {select("surface", "Superficie", { white: "Blanca", "neutral-50": "Neutral/50", neutral: "Neutral/100", sand: "Sand/100", "sand-200": "Sand/200" })}
            {select("layout", "Composición", { form: "Formulario", isolated: "Aislado", vertical: "Grupo vertical", horizontal: "Grupo horizontal" })}
            {select("density", "Densidad", { regular: "Regular", dense: "Compacta" })}
            {kind === "switch" && select("size", "Tamaño Maia", { default: "Default", sm: "Small" })}
          </fieldset>
          <fieldset>
            <legend>State Layer</legend>
            {select("hover", "Color Hover", { ...sandOptions, neutral: "Neutral/100 · 005B.4" })}
            {select("active", "Color Active", { ...sandOptions, neutral: "Neutral/200 · 005B.4" })}
            {range("hoverOpacity", "Opacidad Hover", 100, "%")}
            {range("activeOpacity", "Opacidad Active", 100, "%")}
            {range("extent", "Extensión exterior", 14, "px")}
            {select("radius", "Radio de Checkbox", { expanded: "Radio ampliado", fixed: "Radio nominal fijo" })}
          </fieldset>
        </div>
        <button type="button" className={styles.reset} onClick={() => {
          setSettings(initial)
          setRevision((value) => value + 1)
        }}>Restablecer ensayo</button>
      </section>

      <section aria-labelledby="selection-compare">
        <h2 id="selection-compare">Comparación interactiva</h2>
        <div className={styles.comparison}>
          {(Object.keys(variants) as Variant[]).map((variant) => (
            <article key={variant} data-variant={variant} data-surface={settings.surface} className={styles.panel}>
              <h3>{variants[variant]}</h3>
              <Example key={[revision, kind, settings.value, settings.layout].join(":")}
                settings={settings} variant={variant} />
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="selection-preview">
        <h2 id="selection-preview">Comparación estática</h2>
        <p>{values[settings.value]} · {interactions[settings.interaction as keyof typeof interactions]}</p>
        <div className={styles.comparison}>
          {(Object.keys(variants) as Variant[]).map((variant) => (
            <article key={variant} data-variant={variant} data-surface={settings.surface} className={styles.panel}>
              <h3>{variants[variant]}</h3>
              <div inert>
                <Example key={[kind, settings.value].join(":")} variant={variant} settings={settings}
                  snapshot={{ value: settings.value as Value, interaction: settings.interaction }} />
              </div>
            </article>
          ))}
        </div>
        <details className={styles.matrix}>
          <summary>Matriz de valores y estados</summary>
          <div className={styles.comparison}>
            {Object.entries(values).map(([value, label]) => (
              <article key={value} data-surface={settings.surface} className={styles.panel}>
                <h3>{label}</h3>
                <ul>
                  {Object.entries(interactions).map(([interaction, name]) => (
                    <li key={interaction}>
                      <div inert><Example settings={settings} variant="layer" snapshot={{ value: value as Value, interaction }} /></div>
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </details>
      </section>

      <section id="selection-help" aria-labelledby="selection-notes">
        <h2 id="selection-notes">Notas del ensayo</h2>
        <p>La extensión Sand es visual. El contorno de foco y el área que activa el control se pueden comprobar por separado.</p>
        <p>Adaptive Candidate usa el contorno discontinuo y los indicadores Neutral/700 aprobados para Disabled. Las comparaciones conservan la atenuación anterior. En los estados habilitados, 005A.2 conserva Sand/400 y 4 px de extensión, 005A.1 conserva su paleta y sus 8 px, y el candidato sin capa usa la paleta aprobada de 005A.3.</p>
      </section>
    </main>
  )
}
