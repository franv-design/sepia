"use client"

import Link from "next/link"
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react"
import { Button } from "../historical/button"
import { Checkbox } from "../historical/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "../historical/radio-group"
import { Switch } from "../historical/switch"
import { Control, type Kind, type Model } from "./controls"
import { Field } from "./field"
import { inspectControl } from "./measure"
import { SelectItemMatrix } from "./select-item-matrix"
import styles from "./form-controls.module.css"

const kinds = ["Input", "Textarea", "Select"] as const
const interactions = [
  "Default",
  "Hover",
  "Active",
  "Focus",
  "Focus-visible",
] as const
const samples = {
  Input: "Referencia 0042",
  Textarea: "Primera línea\nSegunda línea",
  Select: "post",
}
const defaultHover = "Sea/500"
const defaultReadOnly = "B · Muted"
const defaultErrorColor = "Según superficie"

function Setting<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: readonly T[]
  onChange: (value: T) => void
}) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(event) => {
          const option = options[event.currentTarget.selectedIndex]
          onChange(option)
        }}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}

function Sample({
  kind,
  model,
  fontVariable,
  filled,
  availability,
  error,
}: {
  kind: Kind
  model: Model
  fontVariable: string
  filled?: boolean
  availability?: string
  error?: string
}) {
  const id = useId()
  return (
    <Field id={id} label={kind} error={error}>
      {(props) => (
        <Control
          {...props}
          kind={kind}
          model={model}
          fontVariable={fontVariable}
          value={filled ? samples[kind] : undefined}
          disabled={availability === "Disabled"}
          readOnly={availability === "Read-only"}
        />
      )}
    </Field>
  )
}

type FormField = "email" | "password" | "note" | "channel"
const formFields = ["email", "password", "note", "channel"] as const

function DeliveryForm({
  model,
  fontVariable,
}: {
  model: Model
  fontVariable: string
}) {
  const candidate = model === "candidate"
  const [errors, setErrors] = useState<Partial<Record<FormField, string>>>({})
  const [result, setResult] = useState("")
  const [channel, setChannel] = useState("")
  const id = useId()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (candidate) {
      const email = form.elements.namedItem("email") as HTMLInputElement
      const password = form.elements.namedItem("password") as HTMLInputElement
      const note = form.elements.namedItem("note") as HTMLTextAreaElement
      const nextErrors: typeof errors = {}
      if (email.validity.valueMissing)
        nextErrors.email = "Introduce tu correo electrónico."
      else if (email.validity.typeMismatch)
        nextErrors.email = "Usa un formato como nombre@ejemplo.com."
      if (password.validity.valueMissing || password.validity.tooShort) {
        nextErrors.password =
          "Introduce una contraseña de prueba de al menos 8 caracteres."
      }
      if (note.validity.valueMissing)
        nextErrors.note = "Describe brevemente las instrucciones de entrega."
      if (!channel) nextErrors.channel = "Elige un canal de entrega disponible."
      setErrors(nextErrors)
      const firstInvalid = formFields.find((field) => nextErrors[field])
      if (firstInvalid) {
        setResult("")
        requestAnimationFrame(() =>
          document.getElementById(id + firstInvalid)?.focus()
        )
        return
      }
    }
    const names = [...data.keys()].filter((name) => name !== "password")
    setResult(
      "Envío local preparado. Campos incluidos: " + names.join(", ") + "."
    )
  }

  return (
    <form
      className={styles.form}
      aria-label={
        candidate ? "Formulario Adaptive Candidate" : "Formulario Baseline Maia"
      }
      noValidate={candidate}
      onSubmit={submit}
      onChange={() => {
        if (result) setResult("")
      }}
    >
      <Field
        id={id + "email"}
        label="Correo electrónico"
        required
        description="Usa una dirección de prueba, como nombre@ejemplo.com."
        error={errors.email}
      >
        {(props) => (
          <Control
            {...props}
            model={model}
            fontVariable={fontVariable}
            kind="Input"
            type="email"
            autoComplete="email"
            name="email"
            required
          />
        )}
      </Field>
      <Field
        id={id + "password"}
        label="Contraseña de prueba"
        required
        description="Usa al menos 8 caracteres."
        error={errors.password}
      >
        {(props) => (
          <Control
            {...props}
            model={model}
            fontVariable={fontVariable}
            kind="Input"
            type="password"
            autoComplete="new-password"
            name="password"
            required
            minLength={8}
          />
        )}
      </Field>
      <Field
        id={id + "note"}
        label="Instrucciones adicionales para entregar el envío en una dirección internacional"
        description="Puedes escribir varias líneas."
        required
        error={errors.note}
      >
        {(props) => (
          <Control
            {...props}
            model={model}
            fontVariable={fontVariable}
            kind="Textarea"
            name="note"
            required
          />
        )}
      </Field>
      <Field
        id={id + "channel"}
        label="Canal de entrega"
        required
        description="Teléfono figura como opción deshabilitada."
        error={errors.channel}
      >
        {(props) => (
          <Control
            {...props}
            model={model}
            fontVariable={fontVariable}
            kind="Select"
            name="channel"
            required
            onValueChange={(value) => {
              setChannel(value)
              setResult("")
            }}
          />
        )}
      </Field>
      <Field
        id={id + "reference"}
        label="Referencia de entrega"
        description="Solo lectura. Puedes copiarla."
      >
        {(props) => (
          <Control
            {...props}
            model={model}
            fontVariable={fontVariable}
            kind="Input"
            name="reference"
            value="Referencia 0042"
            readOnly
          />
        )}
      </Field>
      <Field
        id={id + "history"}
        label="Historial de entrega"
        description="Solo lectura. Puedes seleccionar el texto de ambas líneas."
      >
        {(props) => (
          <Control
            {...props}
            model={model}
            fontVariable={fontVariable}
            kind="Textarea"
            name="history"
            value={"Etiqueta generada\nEnvío pendiente"}
            readOnly
          />
        )}
      </Field>
      <Field
        id={id + "archive"}
        label="Nota archivada"
        description="Deshabilitada. Conserva su contenido."
      >
        {(props) => (
          <Control
            {...props}
            model={model}
            fontVariable={fontVariable}
            kind="Textarea"
            name="archive"
            value={"Primera línea\nSegunda línea"}
            disabled
          />
        )}
      </Field>
      <Field
        id={id + "previous"}
        label="Canal anterior"
        description="Deshabilitado. Conserva la selección."
      >
        {(props) => (
          <Control
            {...props}
            model={model}
            fontVariable={fontVariable}
            kind="Select"
            name="previous"
            value="email"
            disabled
          />
        )}
      </Field>
      <Button type="submit" className="justify-self-start">
        Probar envío
      </Button>
      <output>{result}</output>
    </form>
  )
}

function SelectionFields() {
  const id = useId()
  return (
    <div className={styles.form}>
      <Field
        id={id + "receipt"}
        label="Incluir justificante"
        description="Incluye un justificante en el envío."
        horizontal
      >
        {(props) => <Checkbox {...props} />}
      </Field>
      <fieldset className={styles.form}>
        <legend>Frecuencia del resumen</legend>
        <p id={id + "frequency-help"}>Selecciona una frecuencia.</p>
        <RadioGroup
          aria-label="Frecuencia del resumen"
          aria-describedby={id + "frequency-help"}
          defaultValue="weekly"
        >
          <div className={styles.choice}>
            <RadioGroupItem id={id + "weekly"} value="weekly" />
            <Label htmlFor={id + "weekly"}>Semanal</Label>
          </div>
          <div className={styles.choice}>
            <RadioGroupItem id={id + "monthly"} value="monthly" />
            <Label htmlFor={id + "monthly"}>Mensual</Label>
          </div>
        </RadioGroup>
      </fieldset>
      <Field
        id={id + "updates"}
        label="Avisos de entrega"
        description="Activa las notificaciones de seguimiento."
        horizontal
      >
        {(props) => <Switch {...props} />}
      </Field>
    </div>
  )
}

function Panel({
  model,
  children,
  fontVariable,
  surface,
  hover,
  readOnly,
  errorColor,
  sizing,
}: {
  model: Model
  children: ReactNode
  fontVariable: string
  surface?: string
  hover?: string
  readOnly?: string
  errorColor?: string
  sizing?: string
}) {
  return (
    <article
      className={
        model === "candidate"
          ? [styles.panel, styles.tokens, fontVariable].join(" ")
          : styles.panel
      }
      data-model={model}
      data-host={surface}
      data-hover={hover}
      data-readonly={readOnly}
      data-error-color={errorColor}
      data-sizing={sizing}
    >
      <h3>{model === "candidate" ? "Adaptive Candidate" : "Baseline Maia"}</h3>
      {children}
    </article>
  )
}

export function FormControlsLab({ fontVariable }: { fontVariable: string }) {
  const [kind, setKind] = useState<Kind>("Input")
  const [interaction, setInteraction] =
    useState<(typeof interactions)[number]>("Default")
  const [availability, setAvailability] = useState("Enabled")
  const [content, setContent] = useState("Empty")
  const [validation, setValidation] = useState("Neutral")
  const [surface, setSurface] = useState("Blanco")
  const [hover, setHover] = useState(defaultHover)
  const [readOnly, setReadOnly] = useState(defaultReadOnly)
  const [errorColor, setErrorColor] = useState(defaultErrorColor)
  const [sizing, setSizing] = useState("Contenido")
  const [reading, setReading] = useState<{ key: string; rows: string[][] }>()
  const comparison = useRef<HTMLDivElement>(null)
  const error =
    validation === "Invalid"
      ? "Completa este campo con un valor adecuado."
      : undefined
  const key = [
    kind,
    interaction,
    availability,
    content,
    validation,
    surface,
    hover,
    readOnly,
    errorColor,
    sizing,
  ].join("/")
  const panel = { fontVariable, surface, hover, readOnly, errorColor, sizing }

  function resetSettings() {
    setKind("Input")
    setInteraction("Default")
    setAvailability("Enabled")
    setContent("Empty")
    setValidation("Neutral")
    setSurface("Blanco")
    setHover(defaultHover)
    setReadOnly(defaultReadOnly)
    setErrorColor(defaultErrorColor)
    setSizing("Contenido")
    setReading(undefined)
  }

  function measure() {
    const rows = [
      ...(comparison.current?.querySelectorAll<HTMLElement>("[data-model]") ??
        []),
    ].flatMap((host) => {
      const control = host.querySelector<HTMLElement>("[data-form-control]")
      return control
        ? [
            [
              host.dataset.model === "candidate"
                ? "Adaptive Candidate"
                : "Baseline Maia",
              "",
            ],
            ...inspectControl(control, host),
          ]
        : []
    })
    setReading({ key, rows })
  }

  return (
    <main className={styles.lab}>
      <header>
        <nav aria-label="Laboratorios" className={styles.nav}>
          <Link href="/doc">Playground</Link>
          <Link href="/lab/button">Button Lab</Link>
          <Link href="/lab/selection">Selection Lab</Link>
        </nav>
        <h1>Form Controls Lab</h1>
        <p>
          Compara Input, Textarea y Select de Maia con el candidato Adaptive.
          Los formularios de prueba incluyen etiquetas, instrucciones y
          validación local.
        </p>
      </header>

      <section aria-labelledby="inspector-heading">
        <h2 id="inspector-heading">Comparador de estados</h2>
        <p>
          Combina los ajustes para comparar la pintura de cada estado. Prueba
          la pulsación, el foco y la apertura de Select en los formularios.
        </p>
        <div className={styles.settings}>
          <Setting
            label="Componente"
            value={kind}
            options={kinds}
            onChange={(next) => {
              setKind(next)
              if (next === "Select" && availability === "Read-only")
                setAvailability("Enabled")
            }}
          />
          <Setting
            label="Interacción simulada"
            value={interaction}
            options={interactions}
            onChange={setInteraction}
          />
          <Setting
            label="Disponibilidad"
            value={availability}
            options={
              kind === "Select"
                ? ["Enabled", "Disabled"]
                : ["Enabled", "Disabled", "Read-only"]
            }
            onChange={setAvailability}
          />
          <Setting
            label="Contenido"
            value={content}
            options={["Empty", "Filled"]}
            onChange={setContent}
          />
          <Setting
            label="Validación"
            value={validation}
            options={["Neutral", "Invalid"]}
            onChange={setValidation}
          />
          <Setting
            label="Superficie anfitriona"
            value={surface}
            options={["Blanco", "Neutral/50", "Muted", "Sand/50", "Sand/100", "Sand/200"]}
            onChange={setSurface}
          />
          <Setting
            label="Hover"
            value={hover}
            options={[defaultHover, "A · Mínimo", "B · Contorno", "C · Superficie"]}
            onChange={setHover}
          />
          <Setting
            label="Read-only"
            value={readOnly}
            options={["A · Original", "B · Muted"]}
            onChange={setReadOnly}
          />
          <Setting
            label="Borde de error"
            value={errorColor}
            options={[defaultErrorColor, "Terracota/400", "Terracota/500"]}
            onChange={setErrorColor}
          />
          <Setting
            label="Altura de Textarea"
            value={sizing}
            options={["Contenido", "Resize vertical"]}
            onChange={setSizing}
          />
        </div>
        <Button variant="outline" type="button" onClick={resetSettings}>
          Restablecer ajustes
        </Button>
        <div
          className={styles.grid}
          ref={comparison}
          data-simulation={interaction}
        >
          {(["maia", "candidate"] as const).map((model) => (
            <Panel key={model} model={model} {...panel}>
              <div inert>
                <Sample
                  key={key}
                  kind={kind}
                  model={model}
                  fontVariable={fontVariable}
                  availability={availability}
                  filled={content === "Filled"}
                  error={error}
                />
              </div>
            </Panel>
          ))}
        </div>
        <Button variant="outline" type="button" onClick={measure}>
          Medir estilos y contraste
        </Button>
        {reading?.key === key && (
          <dl className={styles.reading}>
            {reading.rows.map(([label, value], index) => (
              <div key={index}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <section aria-labelledby="matrix-heading">
        <h2 id="matrix-heading">Matriz estática de Form Controls</h2>
        <p>Cada par mantiene el mismo contenido y la misma superficie.</p>
        <div className={styles.grid}>
          {(["maia", "candidate"] as const).map((model) => (
            <Panel key={model} model={model} {...panel}>
              <div className={styles.matrix}>
                {kinds.map((component) => (
                  <div className={styles.form} key={component}>
                    <p>
                      <strong>{component}</strong> · Vacío
                    </p>
                    <div inert>
                      <Sample
                        kind={component}
                        model={model}
                        fontVariable={fontVariable}
                      />
                    </div>
                    <p>Con valor · Disabled</p>
                    <div inert>
                      <Sample
                        kind={component}
                        model={model}
                        fontVariable={fontVariable}
                        filled
                        availability="Disabled"
                      />
                    </div>
                    <p>Con valor · Invalid + Focus-visible simulado</p>
                    <div inert data-simulation="Focus-visible">
                      <Sample
                        kind={component}
                        model={model}
                        fontVariable={fontVariable}
                        filled
                        error="Revisa el valor de este campo."
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          ))}
        </div>
      </section>

      <SelectItemMatrix fontVariable={fontVariable} />

      <section aria-labelledby="functional-heading">
        <h2 id="functional-heading">Formularios funcionales</h2>
        <p>
          Maia usa la validación del navegador. El candidato muestra mensajes
          junto al campo al intentar enviar. Los datos se quedan en esta página.
        </p>
        <div className={styles.grid}>
          {(["maia", "candidate"] as const).map((model) => (
            <Panel key={model} model={model} {...panel}>
              <DeliveryForm model={model} fontVariable={fontVariable} />
            </Panel>
          ))}
        </div>
      </section>
      <section aria-labelledby="selection-fields-heading">
        <h2 id="selection-fields-heading">Field con controles de selección</h2>
        <SelectionFields />
      </section>
    </main>
  )
}
