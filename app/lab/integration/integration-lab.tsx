"use client"

import Link from "next/link"
import { PortalContextFixture } from "./portal-context-fixture"
import { AdaptiveReadinessFixture } from "./adaptive-readiness-fixture"
import { ArrowDown, ArrowRight, Plus } from "lucide-react"
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import styles from "./integration.module.css"

const families = ["neutral", "sand", "sea", "terracota", "lime"]
const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]
const surfaces = [
  ["White", "#fff"],
  ["Background", "var(--background)"],
  ["Card", "var(--card)"],
  ["Muted", "var(--muted)"],
  ["Neutral/50", "var(--primitive-neutral-50)"],
  ["Neutral/100", "var(--primitive-neutral-100)"],
  ["Sand/50", "var(--primitive-sand-50)"],
  ["Sand/100", "var(--primitive-sand-100)"],
  ["Sand/200", "var(--primitive-sand-200)"],
] as const
const variants = [
  "default",
  "secondary",
  "destructive",
  "outline",
  "ghost",
  "link",
] as const
const sizes = [
  "xs",
  "sm",
  "default",
  "lg",
  "icon-xs",
  "icon-sm",
  "icon",
  "icon-lg",
] as const
const surfaceRoles = [
  ["Background", "--background"],
  ["Card", "--card"],
  ["Popover", "--popover"],
  ["Muted", "--muted"],
  ["Control surface", "--control-background"],
] as const
const pairs = [
  ["Texto / Background", "--foreground", "--background"],
  ["Texto / Card", "--card-foreground", "--card"],
  ["Texto / Popover", "--popover-foreground", "--popover"],
  ["Texto / Muted", "--muted-foreground", "--muted"],
  [
    "Contenido principal / Control surface",
    "--foreground",
    "--control-background",
  ],
  ["Contenido principal / Read-only", "--foreground", "--muted"],
  ["Contenido auxiliar / Background", "--muted-foreground", "--background"],
  ["Contenido auxiliar / Card", "--muted-foreground", "--card"],
  ["Contenido auxiliar / Popover", "--muted-foreground", "--popover"],
  [
    "Placeholder y chevrón / Control surface",
    "--muted-foreground",
    "--control-background",
  ],
  ["Primary", "--primary-foreground", "--primary"],
  ["Primary hover", "--primary-foreground", "--primary-interaction"],
  ["Secondary", "--secondary-foreground", "--secondary"],
  ["Destructive hover", "--destructive-interaction-ink", "--destructive-interaction"],
  ["Límite / superficie de control", "--input", "--control-background"],
  ["Límite de SelectContent / Popover", "--overlay-border", "--popover"],
  ["Marca / selección", "--selection-foreground", "--selection"],
  ["Foco / Sand 200", "--ring", "--primitive-sand-200"],
  ["Mensaje / Background", "--validation-message", "--background"],
  ["Indisponible / Sand 200", "--disabled-foreground", "--primitive-sand-200"],
] as const

function contrast(ctx: CanvasRenderingContext2D, a: string, b: string) {
  function luminance(color: string) {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, 1, 1)
    const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data)
      .slice(0, 3)
      .map((channel) => {
        const value = channel / 255
        return value <= 0.04045
          ? value / 12.92
          : ((value + 0.055) / 1.055) ** 2.4
      })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const x = luminance(a)
  const y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

const geometryOverrides = {
  "--focus-width": "3px",
  "--focus-offset": "5px",
  "--selection-layer-extent": "6px",
} as const

function GeometryFixture({ values }: { values: Record<string, string> }) {
  const [override, setOverride] = useState("")
  const sampleStyle = {
    [override]: geometryOverrides[override as keyof typeof geometryOverrides],
  } as CSSProperties

  return (
    <section id="semantic-geometry" className={styles.panel} aria-labelledby="geometry-heading">
      <h3 id="geometry-heading">Geometría semántica</h3>
      <dl className={styles.readout}>
        {Object.keys(geometryOverrides).map((token) => (
          <div key={token}>
            <dt>{token}</dt>
            <dd>{values[token]}</dd>
          </div>
        ))}
      </dl>
      <label htmlFor="geometry-override">Variar una medida del fixture</label>
      <select
        id="geometry-override"
        className={styles.surfaceOverride}
        value={override}
        onChange={(event) => setOverride(event.target.value)}
      >
        <option value="">Valores predeterminados</option>
        {Object.entries(geometryOverrides).map(([token, sample]) => (
          <option key={token} value={token}>{token} · {sample}</option>
        ))}
      </select>
      <div className={styles.flow} style={override ? sampleStyle : undefined}>
        <Field id="geometry-checkbox" horizontal label="Checkbox con valor">
          {(props) => <Checkbox {...props} defaultChecked />}
        </Field>
        <RadioGroup defaultValue="on" aria-label="Radio de geometría">
          <Field id="geometry-radio" horizontal label="Radio con valor">
            {(props) => <RadioGroupItem {...props} value="on" />}
          </Field>
        </RadioGroup>
        <Field id="geometry-switch" horizontal label="Switch con valor">
          {(props) => <Switch {...props} defaultChecked />}
        </Field>
        <Field id="geometry-select" label="Select de geometría">
          {(props) => (
            <Select defaultValue="one">
              <SelectTrigger {...props}><SelectValue /></SelectTrigger>
              <SelectContent
                aria-label="Opciones de geometría"
                position="popper"
                style={override ? sampleStyle : undefined}
              >
                <SelectItem value="one">Primera opción guardada</SelectItem>
                <SelectItem value="two">Segunda opción</SelectItem>
              </SelectContent>
            </Select>
          )}
        </Field>
      </div>
    </section>
  )
}

function Foundations() {
  const [values, setValues] = useState<Record<string, string>>({})
  const [ratios, setRatios] = useState<Record<string, number>>({})

  useEffect(() => {
    const root = document.documentElement
    function readFoundations() {
      const computed = getComputedStyle(root)
      const tokens = Object.fromEntries(
        Array.from(computed)
          .filter((name) => name.startsWith("--"))
          .map((name) => [name, computed.getPropertyValue(name).trim()])
      )
      setValues(tokens)
      const canvas = document.createElement("canvas")
      canvas.width = canvas.height = 1
      const ctx = canvas.getContext("2d", { willReadFrequently: true })
      if (ctx)
        setRatios(
          Object.fromEntries(
            pairs.flatMap(([label, a, b]) =>
              tokens[a] && tokens[b]
                ? [[label, contrast(ctx, tokens[a], tokens[b])]]
                : []
            )
          )
        )
    }
    readFoundations()
    const observer = new MutationObserver(readFoundations)
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  const semantic = Object.entries(values).filter(
    ([name, value]) =>
      /^--[a-z]/.test(name) &&
      !/^--(?:color-|primitive-|tw-|text-|default-)/.test(name) &&
      CSS.supports("color", value)
  )

  return (
    <section id="foundations" className={styles.section}>
      <h2>Foundations</h2>
      <SurfaceRoles values={values} />
      <GeometryFixture values={values} />
      <section className={styles.panel} aria-labelledby="role-contract-heading">
        <h3 id="role-contract-heading">Boundary &amp; Action Roles</h3>
        <p>
          <code>border</code> delimita estructura, <code>input</code> delimita
          controles y <code>overlay-border</code> delimita el menú de Select.
          Foco, hover, validación y disponibilidad tienen roles propios.
        </p>
        <p>
          Las seis variantes se muestran en el catálogo. El sufijo{" "}
          <code>-interaction</code> identifica el valor compartido por Hover y
          Active. Outline y Ghost comparten <code>neutral-action-foreground</code>.
          Las variables CSS internas usan <code>--_componente-propósito</code>.
        </p>
        <Button variant="link" asChild>
          <a href="#components">Ver catálogo de acciones</a>
        </Button>
      </section>
      <div className={styles.palette}>
        {families.map((family) => (
          <section key={family} aria-label={family}>
            <h3 className="capitalize">{family}</h3>
            <ul className={styles.swatches}>
              {steps.map((step) => {
                const token = "--primitive-" + family + "-" + step
                return (
                  <li key={step}>
                    <span
                      aria-hidden="true"
                      style={{ background: "var(" + token + ")" }}
                    />
                    <small>
                      {step}
                      <br />
                      <code>{values[token]}</code>
                    </small>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
      <div className={styles.columns}>
        <div className={styles.panel}>
          <h3>Tipografía y geometría</h3>
          <p>Atkinson Hyperlegible Next · interfaz y encabezados</p>
          <p className="font-mono">
            Atkinson Hyperlegible Mono · 0O 1lI [] → ≠ 日本語
          </p>
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-xs">xs</span>
            <span className="text-sm">sm</span>
            <span className="text-base">base</span>
            <span className="text-lg">lg</span>
            <span className="text-xl">xl</span>
            <span className="text-2xl">2xl</span>
            <span className="text-3xl">3xl</span>
            <span className="text-4xl">4xl</span>
          </div>
          <p>
            Spacing base <code>{values["--spacing"]}</code> · Radio base{" "}
            <code>{values["--radius"]}</code>
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "rounded-sm",
              "rounded-md",
              "rounded-lg",
              "rounded-xl",
              "rounded-2xl",
              "rounded-3xl",
              "rounded-4xl",
            ].map((radius) => (
              <span
                className={
                  radius +
                  " grid size-8 place-items-center border bg-muted text-xs"
                }
                key={radius}
              >
                {radius.slice(8)}
              </span>
            ))}
          </div>
          <p>
            Foco exterior de 2 px con 2 px de separación. Pasa el puntero por el
            checkbox para ver la capa exterior de 4 px.
          </p>
          <Field id="layer-sample" label="Muestra de selección" horizontal>
            {(props) => <Checkbox {...props} defaultChecked />}
          </Field>
        </div>
        <div className={styles.panel}>
          <h3>Contraste nominal</h3>
          <dl className={styles.readout}>
            {pairs.map(([label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{ratios[label] ? ratios[label].toFixed(2) + ":1" : "—"}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <details className={styles.panel}>
        <summary>Roles cromáticos efectivos</summary>
        <dl className={styles.roles}>
          {semantic.map(([name, value]) => (
            <div key={name}>
              <dt>
                <i style={{ background: value }} aria-hidden="true" />
                {name}
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  )
}

function SurfaceRoles({ values }: { values: Record<string, string> }) {
  const [override, setOverride] = useState("")
  const localColor = "var(--primitive-neutral-200)"

  return (
    <section className={styles.panel} aria-labelledby="surface-roles-heading">
      <h3 id="surface-roles-heading">Surface &amp; Content Roles</h3>
      <p>
        Neutral Surface Policy admite Neutral/50–900, blanco y negro para
        superficies generales y operativas. Los rellenos de acción, selección,
        interacción y validación tienen sus propios criterios.
      </p>
      <dl className={styles.roles}>
        {[
          ...surfaceRoles,
          ["Contenido principal", "--foreground"],
          ["Contenido auxiliar", "--muted-foreground"],
        ].map(([label, role]) => (
          <div key={role}>
            <dt>
              <i style={{ background: values[role] }} aria-hidden="true" />
              {label}
            </dt>
            <dd>
              <code>{role}</code> · {values[role]}
            </dd>
          </div>
        ))}
      </dl>
      <Label htmlFor="surface-role-override">
        Variar una superficie del fixture
      </Label>
      <select
        id="surface-role-override"
        className={styles.surfaceOverride}
        value={override}
        onChange={(event) => setOverride(event.target.value)}
      >
        <option value="">Standard Light de referencia</option>
        {surfaceRoles.map(([label, role]) => (
          <option value={role} key={role}>
            {label} a Neutral/200
          </option>
        ))}
      </select>
      <p className="text-sm text-muted-foreground">
        Compara el fondo del fixture, Card, el campo de solo lectura y los tres
        controles. Abre el menú para ver Popover. El menú recibe su variación
        explícitamente en el portal.
      </p>
      <div
        id="surface-role-fixture"
        data-standard-light=""
        className="grid min-w-0 gap-4 rounded-lg border bg-background p-4 text-foreground"
        style={
          override && override !== "--popover"
            ? ({ [override]: localColor } as CSSProperties)
            : undefined
        }
      >
        <p>Background del fixture</p>
        <Card>
          <CardHeader>
            <CardTitle>Card del fixture</CardTitle>
            <CardDescription>Descripción auxiliar sobre Card</CardDescription>
          </CardHeader>
        </Card>
        <Field
          id="surface-role-input"
          label="Input del fixture"
          description="Descripción auxiliar sobre Background"
        >
          {(props) => <Input {...props} placeholder="Placeholder de Input" />}
        </Field>
        <Field id="surface-role-textarea" label="Textarea del fixture">
          {(props) => (
            <Textarea {...props} placeholder="Placeholder de Textarea" />
          )}
        </Field>
        <Field
          id="surface-role-readonly"
          label="Campo de solo lectura del fixture"
        >
          {(props) => <Input {...props} value="Superficie Muted" readOnly />}
        </Field>
        <Field id="surface-role-select" label="Select del fixture">
          {(props) => (
            <Select>
              <SelectTrigger {...props} className="w-full">
                <SelectValue placeholder="Elige una opción" />
              </SelectTrigger>
              <SelectContent
                position="popper"
                aria-label="Opciones del fixture de superficies"
                data-standard-light=""
                style={
                  override === "--popover"
                    ? ({ "--popover": localColor } as CSSProperties)
                    : undefined
                }
              >
                <SelectGroup>
                  <SelectLabel>Descripción auxiliar sobre Popover</SelectLabel>
                  <SelectItem value="one">Primera opción</SelectItem>
                  <SelectItem value="two">Segunda opción</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        </Field>
      </div>
    </section>
  )
}

function Channel({
  id,
  disabled,
  value,
  onValueChange,
}: {
  id: string
  disabled?: boolean
  value?: string
  onValueChange?: (value: string) => void
}) {
  return (
    <Field id={id} label="Canal de contacto">
      {(props) => (
        <Select
          name="channel"
          disabled={disabled}
          defaultValue="email"
          value={value}
          onValueChange={onValueChange}
        >
          <SelectTrigger {...props} className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            position="popper"
            align="start"
            aria-label="Canales de contacto"
          >
            <SelectGroup>
              <SelectLabel>Canales digitales</SelectLabel>
              <SelectItem value="email">Correo electrónico</SelectItem>
              <SelectItem value="sms">Mensaje de texto</SelectItem>
              <SelectItem value="phone" disabled>
                Teléfono (no disponible)
              </SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Otros canales</SelectLabel>
              <SelectItem value="post">
                Correo postal con instrucciones de entrega para direcciones
                internacionales
              </SelectItem>
              <SelectItem value="desk">Recogida en oficina</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    </Field>
  )
}

function Status({
  children,
  kind = "adaptive",
}: {
  children: ReactNode
  kind?: "adaptive" | "maia" | "pending"
}) {
  return (
    <p className={styles.status} data-kind={kind}>
      {children}
    </p>
  )
}

export function IntegrationLab() {
  const [width, setWidth] = useState(640)
  const [long, setLong] = useState(false)
  const [invalid, setInvalid] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [readOnly, setReadOnly] = useState(false)
  const [spacing, setSpacing] = useState(false)
  const [motion, setMotion] = useState(false)
  const [resizeText, setResizeText] = useState(false)
  const [surface, setSurface] = useState(1)
  const [channel, setChannel] = useState("email")
  const [error, setError] = useState("")
  const [result, setResult] = useState("")
  const [catalogResult, setCatalogResult] = useState("")
  const [measurement, setMeasurement] = useState("")
  const sample = useRef<HTMLDivElement>(null)
  const email = useRef<HTMLInputElement>(null)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.current?.validity.valid) {
      setError("Introduce una dirección de correo electrónico válida.")
      email.current?.focus()
      return
    }
    setError("")
    setResult("Datos validados en el laboratorio.")
  }

  function measure() {
    const control = email.current
    if (!control || !sample.current) return
    const box = control.getBoundingClientRect()
    const css = getComputedStyle(control)
    setMeasurement(
      [
        box.width.toFixed(1) + " × " + box.height.toFixed(1) + " px",
        "fondo " + css.backgroundColor,
        "borde " + css.borderTopColor,
        "texto " + css.color,
        "contenedor " + sample.current.clientWidth + " px",
      ].join(" · ")
    )
  }

  return (
    <main className={styles.lab}>
      <header className={styles.hero}>
        <nav aria-label="Laboratorios">
          <Link href="/doc">Playground</Link>
          <Link href="/lab/button">Button histórico</Link>
          <Link href="/lab/selection">Selection histórico</Link>
          <Link href="/lab/form-controls">Form Controls histórico</Link>
        </nav>
        <div>
          <Badge variant="outline">Standard Light · 006A.X</Badge>
          <h1>Global Integration Preview</h1>
          <p>
            Revisa las foundations y los componentes activos en composiciones
            reales del Adaptive Design System.
          </p>
        </div>
        <nav aria-label="En esta página">
          <a href="#review">
            Composiciones <ArrowDown size={16} aria-hidden />
          </a>
          <a href="#components">Componentes</a>
          <a href="#foundations">Foundations</a>
        </nav>
      </header>

      <section id="review" className={styles.section}>
        <h2>Composiciones interactivas</h2>
        <div className={styles.review}>
          <aside className={styles.panel} aria-labelledby="review-settings">
            <h3 id="review-settings">Controles de revisión</h3>
            <Label htmlFor="review-width">Ancho máximo · {width} px</Label>
            <input
              id="review-width"
              type="range"
              min="240"
              max="640"
              step="10"
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
            />
            <Label htmlFor="review-surface">Superficie de referencia</Label>
            <select
              id="review-surface"
              value={surface}
              onChange={(e) => setSurface(Number(e.target.value))}
            >
              {surfaces.map(([label], index) => (
                <option value={index} key={label}>
                  {label}
                </option>
              ))}
            </select>
            {(
              [
                ["long", "Contenido largo", long, setLong],
                ["invalid", "Mostrar error", invalid, setInvalid],
                ["disabled", "Deshabilitar controles", disabled, setDisabled],
                ["readonly", "Activar solo lectura", readOnly, setReadOnly],
                ["spacing", "Simular espaciado de texto", spacing, setSpacing],
                ["resize", "Simular texto al 200 %", resizeText, setResizeText],
                ["motion", "Simular movimiento reducido", motion, setMotion],
              ] as const
            ).map(([key, label, checked, setter]) => (
              <Field key={key} id={"review-" + key} label={label} horizontal>
                {(props) => (
                  <Checkbox
                    {...props}
                    checked={checked}
                    onCheckedChange={(value) => setter(value === true)}
                  />
                )}
              </Field>
            ))}
            <p className="text-sm text-muted-foreground">
              Las simulaciones afectan la composición en línea. El navegador
              controla las preferencias reales y los portales.
            </p>
            <Button type="button" variant="outline" onClick={measure}>
              Medir campo de correo
            </Button>
            <output className="font-mono text-xs [overflow-wrap:anywhere]">
              {measurement}
            </output>
          </aside>

          <div className={styles.stage}>
            <div
              ref={sample}
              className={styles.sample}
              data-surface={surfaces[surface][0]}
              data-standard-light={
                surface === 0 || surface >= 4 ? "" : undefined
              }
              data-spacing={spacing}
              data-resize={resizeText}
              data-motion={motion}
              style={
                {
                  maxInlineSize: width,
                  "--sample-surface": surfaces[surface][1],
                } as CSSProperties
              }
            >
              <form className={styles.flow} noValidate onSubmit={submit}>
                <h3>Datos personales</h3>
                <Field id="personal-name" label="Nombre completo">
                  {(props) => (
                    <Input
                      {...props}
                      name="name"
                      autoComplete="name"
                      defaultValue="Valeria Pérez"
                      disabled={disabled}
                      readOnly={readOnly}
                    />
                  )}
                </Field>
                <Field
                  id="personal-email"
                  label="Correo electrónico"
                  required
                  description="La dirección se usa para confirmar cambios."
                  error={
                    error ||
                    (invalid
                      ? "Introduce una dirección de correo electrónico válida."
                      : undefined)
                  }
                >
                  {(props) => (
                    <Input
                      {...props}
                      ref={email}
                      name="email"
                      autoComplete="email"
                      type="email"
                      required
                      disabled={disabled}
                      readOnly={readOnly}
                      onChange={() => {
                        setError("")
                        setResult("")
                      }}
                    />
                  )}
                </Field>
                <Channel
                  id="personal-channel"
                  disabled={disabled}
                  value={channel}
                  onValueChange={setChannel}
                />
                <Field id="personal-notes" label="Instrucciones adicionales">
                  {(props) => (
                    <Textarea
                      {...props}
                      placeholder="Escribe instrucciones para el equipo"
                      disabled={disabled}
                      readOnly={readOnly}
                    />
                  )}
                </Field>
                <div className={styles.actions}>
                  <Button type="submit" disabled={disabled}>
                    {long
                      ? "Guardar las preferencias de contacto para futuras comunicaciones internacionales"
                      : "Guardar cambios"}
                    <ArrowRight data-icon="inline-end" aria-hidden />
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={disabled}
                    onClick={() => setResult("Edición en curso.")}
                  >
                    Seguir editando
                  </Button>
                  <Button
                    type="reset"
                    variant="link"
                    disabled={disabled}
                    onClick={() => {
                      setError("")
                      setResult("")
                      setChannel("email")
                    }}
                  >
                    Restablecer
                  </Button>
                </div>
                <output role="status">{result}</output>
              </form>

              <section
                className={styles.flow}
                aria-labelledby="preferences-heading"
              >
                <h3 id="preferences-heading">Preferencias</h3>
                <Field
                  id="news"
                  label="Recibir novedades por correo"
                  horizontal
                >
                  {(props) => (
                    <Checkbox {...props} defaultChecked disabled={disabled} />
                  )}
                </Field>
                <Field id="reminder" label="Activar recordatorios" horizontal>
                  {(props) => (
                    <Switch {...props} defaultChecked disabled={disabled} />
                  )}
                </Field>
                <RadioGroup
                  aria-label="Frecuencia de recordatorios"
                  defaultValue="weekly"
                  disabled={disabled}
                >
                  <Field id="weekly" label="Cada semana" horizontal>
                    {(props) => <RadioGroupItem {...props} value="weekly" />}
                  </Field>
                  <Field id="monthly" label="Cada mes" horizontal>
                    {(props) => <RadioGroupItem {...props} value="monthly" />}
                  </Field>
                </RadioGroup>
              </section>

              <section
                className={styles.flow}
                aria-labelledby="preservation-heading"
              >
                <h3 id="preservation-heading">Preservación del valor</h3>
                <Field
                  id="account-code"
                  label="Código de cuenta · solo lectura"
                >
                  {(props) => (
                    <Input {...props} defaultValue="ADS-006A" readOnly />
                  )}
                </Field>
                <Field id="saved-notes" label="Nota guardada · deshabilitada">
                  {(props) => (
                    <Textarea
                      {...props}
                      defaultValue="Recogida en oficina."
                      disabled
                    />
                  )}
                </Field>
                <Field
                  id="saved-pref"
                  label="Avisos activados · deshabilitado"
                  horizontal
                >
                  {(props) => <Switch {...props} checked disabled />}
                </Field>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section id="components" className={styles.section}>
        <h2>Biblioteca local</h2>
        <div className={styles.columns}>
          <section className={styles.panel}>
            <Status>Integrated Adaptive Candidate</Status>
            <h3>Button</h3>
            <div className={styles.matrix}>
              {variants.map((variant) => (
                <div key={variant} className={styles.actions}>
                  <Button
                    variant={variant}
                    onClick={() =>
                      setCatalogResult("Acción en el catálogo: " + variant)
                    }
                  >
                    {variant === "default" ? "Primary" : variant}
                  </Button>
                  <Button variant={variant} disabled>
                    {variant === "default" ? "Primary" : variant}
                  </Button>
                </div>
              ))}
            </div>
            <output role="status">{catalogResult}</output>
            <div
              className={styles.actions}
              data-button-targets="expanded"
              role="group"
              aria-label="Tamaños de Button"
            >
              {sizes.map((size) => (
                <Button
                  variant="outline"
                  size={size}
                  key={size}
                  aria-label={"Tamaño " + size}
                >
                  {size.startsWith("icon") ? <Plus aria-hidden /> : size}
                </Button>
              ))}
            </div>
          </section>
          <section className={styles.panel}>
            <Status>Integrated Adaptive Candidate</Status>
            <h3>Checkbox, Radio Group y Switch</h3>
            <Field id="demo-mixed" horizontal label="Checkbox indeterminado">
              {(props) => (
                <Checkbox {...props} defaultChecked="indeterminate" />
              )}
            </Field>
            <Field
              id="demo-checked"
              horizontal
              label="Checkbox seleccionado · deshabilitado"
            >
              {(props) => <Checkbox {...props} defaultChecked disabled />}
            </Field>
            <Field id="demo-small" horizontal label="Switch pequeño">
              {(props) => <Switch {...props} size="sm" />}
            </Field>
            <RadioGroup defaultValue="a" aria-label="Muestras de Radio Group">
              <Field id="radio-a" horizontal label="Radio seleccionado">
                {(props) => <RadioGroupItem {...props} value="a" />}
              </Field>
              <Field id="radio-b" horizontal label="Radio deshabilitado">
                {(props) => <RadioGroupItem {...props} value="b" disabled />}
              </Field>
            </RadioGroup>
            <Status>Integrated Adaptive Candidate</Status>
            <h3>Input, Textarea y Field</h3>
            <p className="text-sm">
              Los ejemplos de datos personales permiten editar valores, validar
              el correo y probar solo lectura.
            </p>
          </section>
          <section className={styles.panel}>
            <Status kind="pending">Experimental · Pending validation</Status>
            <h3>Select</h3>
            <Channel id="catalog-channel" />
            <p className="text-sm">
              Abre con Espacio, explora con las flechas y confirma con Enter. El
              check indica el valor guardado. F005B5-02 sigue abierto.
            </p>
          </section>
          <section className={styles.panel}>
            <Status kind="maia">Unmodified Maia components</Status>
            <h3>Card, Badge, Label, Dialog y Tooltip</h3>
            <Card>
              <CardHeader>
                <CardTitle>Perfil de contacto</CardTitle>
                <CardDescription>
                  Composición con un formulario portado.
                </CardDescription>
              </CardHeader>
              <CardContent className={styles.actions}>
                <Badge variant="secondary">Cuenta activa</Badge>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Editar contacto</Button>
                  </DialogTrigger>
                  <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-auto pe-8">
                    <DialogHeader>
                      <DialogTitle>Editar contacto</DialogTitle>
                      <DialogDescription>
                        Prueba el foco y el Select dentro del diálogo.
                      </DialogDescription>
                    </DialogHeader>
                    <Field id="dialog-name" label="Nombre de contacto">
                      {(props) => (
                        <Input {...props} defaultValue="Valeria Pérez" />
                      )}
                    </Field>
                    <Channel id="dialog-channel" />
                    <Field id="dialog-note" label="Nota de contacto">
                      {(props) => <Textarea {...props} />}
                    </Field>
                    <DialogClose asChild>
                      <Button>Terminar</Button>
                    </DialogClose>
                  </DialogContent>
                </Dialog>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost">Ayuda</Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      Opciones del perfil de contacto
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </CardContent>
            </Card>
          </section>
        </div>
      </section>

      <PortalContextFixture />
      <Foundations />
      <AdaptiveReadinessFixture />
    </main>
  )
}
