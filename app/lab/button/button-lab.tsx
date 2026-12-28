"use client"

import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState, type CSSProperties, type PointerEvent } from "react"
import { Button } from "../historical/button"
import { inspect, type Reading } from "./inspect"
import styles from "./button-lab.module.css"

const samples = [
  ["maia", "Baseline Maia", "Button original con el tema claro del preset."],
  [
    "figma",
    "Figma",
    "Paleta exportada. Profundidad, discontinuidad y foco aproximados.",
  ],
  [
    "adaptive",
    "Adaptive Candidate",
    "Foundations Maia con Atkinson Hyperlegible Next y Neutral/700 en Disabled.",
  ],
] as const

const variants = [
  ["default", "Primary", "Continuar"],
  ["secondary", "Secondary", "Guardar borrador"],
  ["destructive", "Destructive", "Eliminar borrador"],
  ["outline", "Outline", "Ver opciones"],
  ["ghost", "Ghost", "Cancelar"],
  ["link", "Link", "Mostrar detalles"],
] as const

const states = [
  "Default",
  "Hover",
  "Active",
  "Focus-visible",
  "Disabled",
  "Hover Focus-visible",
  "Active Focus-visible",
] as const
const textSizes = ["xs", "sm", "default", "lg"] as const
const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const
const contents = [
  ["text", "Solo texto"],
  ["leading", "Icono inicial"],
  ["trailing", "Icono final"],
  ["both", "Dos iconos"],
  ["icon", "Solo icono"],
  ["long", "Texto largo"],
] as const
const focusColors = ["300", "500", "600", "700"] as const
const experiments = [
  ["explicit", "Colores explícitos en Hover y Active", true],
  ["inset", "Sombra interior en Active", true],
  ["translation", "Traslación del botón completo (comparación)", false],
  ["dashed", "Borde discontinuo en Disabled", true],
  ["transparent", "Fondo transparente en Disabled", true],
  ["opacity", "Opacidad global en Disabled", false],
  ["focus", "Indicador de foco independiente", true],
  ["active-ink", "Tinta clara en Destructive Active", false],
  ["historical-disabled", "Colores históricos en Disabled", false],
  ["figma-focus", "Anillo alternativo de mayor contraste", false],
  ["figma-ink", "Tinta clara alternativa en Destructive Active", false],
] as const

type Sample = (typeof samples)[number][0]
type Variant = (typeof variants)[number][0]
type State = (typeof states)[number]
type Size = (typeof textSizes)[number] | (typeof iconSizes)[number]
type Content = (typeof contents)[number][0]

function Specimen({
  sample,
  variant,
  label,
  name,
  state,
  disabled,
  size,
  content,
  reference,
  onClick,
}: {
  sample: Sample
  variant: Variant
  label: string
  name?: string
  state?: State
  disabled?: boolean
  size: Size
  content: Content
  reference?: "fixed-sizing" | "static-link"
  onClick?: () => void
}) {
  const [touchPressed, setTouchPressed] = useState(false)
  const trackTouch = sample !== "maia" && !state && !disabled
  function endTouch(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch" && event.isPrimary) {
      setTouchPressed(false)
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={styles.sample}
      data-sample={sample}
      data-preview={state}
      data-reference={reference}
      data-touch-pressed={trackTouch && touchPressed ? "" : undefined}
      disabled={disabled || state === "Disabled"}
      aria-label={name ?? (content === "icon" ? label : undefined)}
      onPointerDown={
        trackTouch
          ? (event) => {
              if (event.pointerType === "touch" && event.isPrimary) {
                setTouchPressed(true)
              }
            }
          : undefined
      }
      onPointerUp={trackTouch ? endTouch : undefined}
      onPointerCancel={trackTouch ? endTouch : undefined}
      onLostPointerCapture={trackTouch ? endTouch : undefined}
      onClick={onClick}
    >
      {(content === "leading" || content === "both") && (
        <ChevronLeft data-icon="inline-start" aria-hidden="true" />
      )}
      {content !== "icon" && <span data-label>{label}</span>}
      {(content === "trailing" || content === "both" || content === "icon") && (
        <ChevronRight
          data-icon={content === "icon" ? undefined : "inline-end"}
          aria-hidden="true"
        />
      )}
    </Button>
  )
}

export function ButtonLab({ fontVariable }: { fontVariable: string }) {
  const [variant, setVariant] = useState<Variant>("default")
  const [surface, setSurface] = useState("paper")
  const [state, setState] = useState<State>("Default")
  const [primaryPalette, setPrimaryPalette] = useState("balanced")
  const [activeBackground, setActiveBackground] = useState("hover")
  const [pressOffset, setPressOffset] = useState(1)
  const [focusColor, setFocusColor] = useState("500")
  const [focusWidth, setFocusWidth] = useState(2)
  const [focusOffset, setFocusOffset] = useState(2)
  const [clipFocus, setClipFocus] = useState(false)
  const [reserveFocus, setReserveFocus] = useState(true)
  const [historicalHierarchy, setHistoricalHierarchy] = useState(false)
  const [resilienceAction, setResilienceAction] = useState({ label: "", count: 0 })
  const [textSize, setTextSize] =
    useState<(typeof textSizes)[number]>("default")
  const [iconSize, setIconSize] = useState<(typeof iconSizes)[number]>("icon")
  const [content, setContent] = useState<Content>("text")
  const [textZoom, setTextZoom] = useState(false)
  const [textSpacing, setTextSpacing] = useState(false)
  const [settings, setSettings] = useState(() =>
    Object.fromEntries(experiments.map(([key, , initial]) => [key, initial]))
  )
  const [counts, setCounts] = useState({ maia: 0, figma: 0, adaptive: 0 })
  const [hierarchyAction, setHierarchyAction] = useState<{
    label: string
    count: number
  }>()
  const [focusActivations, setFocusActivations] = useState(0)
  const [readings, setReadings] = useState<Reading[]>([])
  const action = variants.find(([id]) => id === variant)?.[2] ?? "Continuar"
  const label =
    content === "long"
      ? `${action} y revisar los cambios antes de confirmar la operación`
      : action
  const size = content === "icon" ? iconSize : textSize
  function recordResilienceAction(label: string) {
    setResilienceAction(({ count }) => ({ label, count: count + 1 }))
  }
  const flags = Object.fromEntries(
    Object.entries(settings).map(([key, value]) => [
      `data-${key}`,
      String(value),
    ])
  )

  return (
    <main className={`${styles.lab} ${fontVariable}`}>
      <header className={styles.header}>
        <Link href="/doc">Volver al playground</Link>
        <h1>Button Interaction Lab</h1>
        <p>
          Compara Baseline Maia, la referencia histórica de Figma y el candidato
          con los ocho tamaños Maia sobre una superficie clara común.
        </p>
      </header>

      <section className={styles.panel} aria-labelledby="setup">
        <h2 id="setup">Configuración</h2>
        <div className={styles.fields}>
          <label>
            Variante
            <select
              value={variant}
              onChange={(event) => {
                setVariant(event.target.value as Variant)
                setReadings([])
              }}
            >
              {variants.map(([id, title]) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Superficie de comparación
            <select
              value={surface}
              onChange={(event) => {
                setSurface(event.target.value)
                setReadings([])
              }}
            >
              <option value="paper">Blanca</option>
              <option value="neutral">Neutral/50</option>
              <option value="sand">Sand/50</option>
            </select>
          </label>
          <label>
            Contenido
            <select
              value={content}
              onChange={(event) => {
                setContent(event.target.value as Content)
                setReadings([])
              }}
            >
              {contents.map(([id, title]) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
          </label>
          <label>
            Tamaño Maia
            <select
              value={size}
              onChange={(event) => {
                if (content === "icon") {
                  setIconSize(event.target.value as typeof iconSize)
                } else {
                  setTextSize(event.target.value as typeof textSize)
                }
                setReadings([])
              }}
            >
              {(content === "icon" ? iconSizes : textSizes).map((id) => (
                <option key={id}>{id}</option>
              ))}
            </select>
          </label>
        </div>
        <fieldset className={styles.experiments}>
          <legend>Pruebas tipográficas</legend>
          <div className={styles.checks}>
            <label>
              <input
                type="checkbox"
                checked={textZoom}
                onChange={(event) => {
                  setTextZoom(event.target.checked)
                  setReadings([])
                }}
              />
              Texto al 200% (simulación)
            </label>
            <label>
              <input
                type="checkbox"
                checked={textSpacing}
                onChange={(event) => {
                  setTextSpacing(event.target.checked)
                  setReadings([])
                }}
              />
              Espaciado de texto personalizado
            </label>
          </div>
        </fieldset>
        {[
          {
            legend: "Alternativas experimentales del candidato",
            options: experiments.slice(0, -2),
          },
          { legend: "Alternativas para Figma", options: experiments.slice(-2) },
        ].map(({ legend, options }) => (
          <fieldset key={legend} className={styles.experiments}>
            <legend>{legend}</legend>
            {options[0][0] === "explicit" && (
              <div className={styles.fields}>
                <label>
                  Paleta de Primary
                  <select
                    value={primaryPalette}
                    onChange={(event) => {
                      setPrimaryPalette(event.target.value)
                      setReadings([])
                    }}
                  >
                    <option value="balanced">
                      Proposal D — Balanced Primary
                    </option>
                    <option value="previous">
                      Asignación inicial del laboratorio
                    </option>
                  </select>
                </label>
                <label>
                  Fondo de Active
                  <select
                    value={activeBackground}
                    onChange={(event) => {
                      setActiveBackground(event.target.value)
                      setReadings([])
                    }}
                  >
                    <option value="hover">Igual a Hover</option>
                    <option value="independent">Independiente</option>
                  </select>
                </label>
                <label>
                  Desplazamiento interno en Active ({pressOffset} CSS px)
                  <input
                    type="range"
                    min={0}
                    max={4}
                    step={1}
                    value={pressOffset}
                    onChange={(event) => {
                      setPressOffset(event.target.valueAsNumber)
                      setReadings([])
                    }}
                  />
                </label>
              </div>
            )}
            <div className={styles.checks}>
              {options.map(([key, title]) => (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={settings[key]}
                    onChange={(event) => {
                      const checked = event.target.checked
                      setSettings((current) => ({ ...current, [key]: checked }))
                      setReadings([])
                    }}
                  />
                  {title}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <fieldset className={styles.experiments} disabled={!settings.focus}>
          <legend>Foco independiente del candidato</legend>
          <div className={styles.fields}>
            <label>
              Color de foco
              <select
                value={focusColor}
                onChange={(event) => {
                  setFocusColor(event.target.value)
                  setReadings([])
                }}
              >
                {focusColors.map((step) => (
                  <option key={step} value={step}>
                    Sea/{step}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Grosor de foco ({focusWidth} CSS px)
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={focusWidth}
                onChange={(event) => {
                  setFocusWidth(event.target.valueAsNumber)
                  setReadings([])
                }}
              />
            </label>
            <label>
              Separación de foco ({focusOffset} CSS px)
              <input
                type="range"
                min={0}
                max={5}
                step={1}
                value={focusOffset}
                onChange={(event) => {
                  setFocusOffset(event.target.valueAsNumber)
                  setReadings([])
                }}
              />
            </label>
          </div>
        </fieldset>
      </section>

      <div
        className={styles.surface}
        data-surface={surface}
        data-focus-color={focusColor}
        data-primary-palette={primaryPalette}
        data-active-background={activeBackground}
        data-text-zoom={textZoom}
        data-text-spacing={textSpacing}
        style={
          {
            "--lab-adaptive-press-offset": `${pressOffset}px`,
            "--lab-focus-ring-width": `${focusWidth}px`,
            "--lab-focus-ring-offset": `${focusOffset}px`,
          } as CSSProperties
        }
        {...flags}
      >
        <section className={styles.panel} aria-labelledby="live">
          <h2 id="live">Interacción real</h2>
          <p>
            Usa Tab, Enter, Espacio o el puntero. El contador registra las
            activaciones.
          </p>
          <div className={styles.columns}>
            {samples.map(([id, title, note]) => (
              <article key={id} className={styles.specimen}>
                <h3>{title}</h3>
                <p>{note}</p>
                <div
                  className={styles.liveActions}
                  data-layout={id === "adaptive" ? "adaptive" : undefined}
                  tabIndex={0}
                  role="group"
                  aria-label={`Muestras interactivas de ${title}`}
                >
                  <Specimen
                    sample={id}
                    variant={variant}
                    label={label}
                    size={size}
                    content={content}
                    name={`${label} · ${title}`}
                    onClick={() =>
                      setCounts((current) => ({
                        ...current,
                        [id]: current[id] + 1,
                      }))
                    }
                  />
                  <Specimen
                    sample={id}
                    variant={variant}
                    label="No disponible"
                    size={size}
                    content={content}
                    name={`No disponible · ${title}`}
                    disabled
                  />
                </div>
                <output aria-label={`Activaciones de ${title}`}>
                  Activaciones: {counts[id]}
                </output>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.panel} aria-labelledby="hierarchy">
          <h2 id="hierarchy">Jerarquía de las seis variantes</h2>
          <p>Acciones del Adaptive Candidate sobre la superficie elegida.</p>
          <label className={styles.focusReserve}>
            <input
              type="checkbox"
              checked={historicalHierarchy}
              onChange={(event) => setHistoricalHierarchy(event.target.checked)}
            />
            Reproducir la composición original de 004C
          </label>
          <ul className={historicalHierarchy ? styles.actions : styles.resilienceActions}>
            {variants.map(([id, title, action]) => (
              <li key={id}>
                <Specimen
                  sample="adaptive"
                  variant={id}
                  label={action}
                  name={`${action} · ${title}`}
                  size="default"
                  content="text"
                  reference={historicalHierarchy ? "fixed-sizing" : undefined}
                  onClick={() =>
                    setHierarchyAction((previous) => ({
                      label: action,
                      count: (previous?.count ?? 0) + 1,
                    }))
                  }
                />
              </li>
            ))}
          </ul>
          <output>
            {hierarchyAction &&
              `Acción simulada: ${hierarchyAction.label}. Activaciones: ${hierarchyAction.count}.`}
          </output>
          <p>
            «Mostrar detalles» ejecuta una acción como botón.{" "}
            <a className={styles.navigationLink} href="#inspection">
              Ir a la inspección
            </a>{" "}
            es un enlace que navega a una sección del laboratorio.
          </p>
        </section>

        <section className={styles.panel} aria-labelledby="focus-check">
          <h2 id="focus-check">Prueba de foco y recorte</h2>
          <p>
            Usa Tab para comparar el foco con y sin espacio de reserva. Mantén
            pulsado Espacio para combinar foco y Active.
          </p>
          <div className={styles.checks}>
            <label>
              <input
                type="checkbox"
                checked={clipFocus}
                onChange={(event) => setClipFocus(event.target.checked)}
              />
              Recortar el indicador en el límite del contenedor
            </label>
          </div>
          <div
            className={styles.focusTrack}
            data-focus-clip={clipFocus}
            data-focus-reserve={reserveFocus}
            role="group"
            aria-label="Controles próximos del candidato"
          >
            <Specimen
              sample="adaptive"
              variant={variant}
              label="Primero"
              size="default"
              content="text"
              onClick={() => setFocusActivations((count) => count + 1)}
            />
            <Specimen
              sample="adaptive"
              variant={variant}
              label="Segundo"
              size="default"
              content="text"
              onClick={() => setFocusActivations((count) => count + 1)}
            />
          </div>
          <output>Activaciones de la prueba de foco: {focusActivations}</output>
          <label className={styles.focusReserve}>
            <input
              type="checkbox"
              checked={reserveFocus}
              onChange={(event) => setReserveFocus(event.target.checked)}
            />
            Reservar espacio para el outline
          </label>
        </section>

        <section className={styles.panel} aria-labelledby="resilience">
          <h2 id="resilience">Resiliencia adaptativa</h2>
          <p>Aplica los ajustes tipográficos y de tamaño para comparar las mismas acciones.</p>
          <div className={styles.resilienceComparisons}>
            {([
              ["maia", "maia", "Baseline Maia"],
              ["fixed", "adaptive", "Candidato anterior · altura fija"],
              ["fluid", "adaptive", "Adaptive Candidate"],
            ] as const).map(([id, sample, title]) => (
              <article key={id} data-resilience={id} aria-labelledby={`resilience-${id}`}>
                <h3 id={`resilience-${id}`}>{title}</h3>
                <ul className={styles.resilienceActions}>
                  {variants.map(([idVariant, , action], index) => {
                    const actionLabel =
                      index === 0 && content === "long"
                        ? `${action} y revisar los cambios antes de confirmar la operación`
                        : action
                    return (
                      <li key={idVariant}>
                        <Specimen
                          sample={sample}
                          reference={id === "fixed" ? "fixed-sizing" : undefined}
                          variant={idVariant}
                          label={actionLabel}
                          size={size}
                          content={content}
                          onClick={() => recordResilienceAction(actionLabel)}
                        />
                      </li>
                    )
                  })}
                </ul>
              </article>
            ))}
          </div>

          <h3 id="link-press">Pulsación de Link icon-only</h3>
          <div className={`${styles.actions} ${styles.linkTrials}`} role="group" aria-labelledby="link-press">
            {(["Referencia sin desplazamiento", "Candidato · desplazamiento de 1 px"] as const).map((name, index) => (
              <div key={name}>
                <p>{name}</p>
                <Specimen
                  sample="adaptive"
                  reference={index ? undefined : "static-link"}
                  variant="link"
                  label={`Mostrar detalles · ${name}`}
                  size={iconSize}
                  content="icon"
                  onClick={() => recordResilienceAction(name)}
                />
              </div>
            ))}
          </div>

          <h3>Área interactiva</h3>
          {(["xs", "icon-xs", "icon-sm"] as const).map((targetSize) => (
            <article key={targetSize} data-target-size={targetSize}>
              <h4>{targetSize}</h4>
              <div className={styles.targetComparisons}>
                {([
                  ["dense", "Densa"],
                  ["spaced", "Separada"],
                  ["expanded", "Área ampliada"],
                ] as const).map(([mode, title]) => (
                  <div key={mode}>
                    <p>{title}</p>
                    <div className={styles.targetTrack} data-target-mode={mode} role="group" aria-label={`${targetSize} · ${title}`}>
                      {["Anterior", "Siguiente"].map((name) => (
                        <Specimen
                          key={name}
                          sample="adaptive"
                          variant="outline"
                          label={name}
                          size={targetSize}
                          content={targetSize === "xs" ? "text" : "icon"}
                          onClick={() => recordResilienceAction(name)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
          <output data-resilience-output>
            {resilienceAction.count > 0 &&
              `${resilienceAction.label}. Activaciones: ${resilienceAction.count}.`}
          </output>
        </section>

        <section className={styles.panel} aria-labelledby="matrix">
          <h2 id="matrix">Matriz visual</h2>
          <p>
            Representaciones estáticas. Usa la sección anterior para ensayar
            foco, teclado y puntero.
          </p>
          <div className={styles.columns}>
            {samples.map(([id, title]) => (
              <div key={id} className={styles.specimen}>
                <h3>{title}</h3>
                <div
                  className={styles.matrixViewport}
                  data-layout={id === "adaptive" ? "adaptive" : undefined}
                  data-matrix-viewport
                  tabIndex={0}
                  role="group"
                  aria-label={`Matriz de ${title}`}
                >
                  <dl className={styles.matrix}>
                    {states.map((preview) => (
                      <div key={preview}>
                        <dt>
                          {preview.replace(
                            " Focus-visible",
                            " + Focus-visible"
                          )}
                        </dt>
                        <dd inert>
                          <Specimen
                            sample={id}
                            variant={variant}
                            label={label}
                            size={size}
                            content={content}
                            state={preview}
                          />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className={styles.panel} aria-labelledby="inspection">
        <h2 id="inspection" tabIndex={-1}>
          Inspección de la matriz
        </h2>
        <p>
          La caja y los estilos provienen del navegador. Los ratios se calculan
          para colores sRGB opacos conocidos.
        </p>
        <div className={styles.fields}>
          <label>
            Estado representado
            <select
              value={state}
              onChange={(event) => {
                setState(event.target.value as State)
                setReadings([])
              }}
            >
              {states.map((preview) => (
                <option key={preview}>{preview}</option>
              ))}
            </select>
          </label>
          <Button
            type="button"
            variant="outline"
            className={styles.inspect}
            onClick={async (event) => {
              const lab = event.currentTarget.closest("main")
              await document.fonts.ready
              setReadings(
                samples.flatMap(([id, title]) => {
                  const node = lab?.querySelector<HTMLButtonElement>(
                    `[data-sample="${id}"][data-preview="${state}"]`
                  )
                  return node ? [inspect(node, title)] : []
                })
              )
            }}
          >
            Leer estilos
          </Button>
        </div>
        <div role="status">
          {readings.length > 0 &&
            `Lectura de ${state} disponible para ${readings.length} muestras.`}
        </div>
        {readings.length > 0 && (
          <div className={styles.columns}>
            {readings.map(({ title, rows }) => (
              <div key={title} className={styles.specimen}>
                <h3>{title}</h3>
                <dl className={styles.reading}>
                  {rows.map(([name, value]) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
