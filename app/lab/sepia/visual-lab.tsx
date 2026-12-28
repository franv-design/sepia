"use client"
import Link from "next/link"
import { useState, useRef, useId, useDeferredValue } from "react"
import { Download, Shuffle, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select"
import {
  PreferenceContext,
  LocalCompositionContext,
  resolvePreferences,
  standardPreset,
  lowCognitiveLoadPreset,
  useAdaptiveBinding,
  useSystemReducedMotion,
} from "@/components/adaptive/preferences"
import {
  colors,
  appearance,
  distributions,
  initial,
  parameters,
  parseConfig,
  presets,
  ranges,
  type Config,
  type Preset,
} from "./config"
import { Artwork } from "./renderer"
import { download } from "./export"

function Choice({
  label,
  value,
  options,
  change,
}: {
  label: string
  value: string
  options: string[]
  change: (v: string) => void
}) {
  const id = useId()
  return (
    <div className="grid gap-1">
      <label htmlFor={id}>{label}</label>
      <Select value={value} onValueChange={change}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent lang="en">
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {colors.includes(o) && (
                <span
                  aria-hidden
                  className="inline-block size-3 rounded-full border"
                  style={{ backgroundColor: "var(--primitive-" + o + ")" }}
                />
              )}
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function Slider({
  label,
  value,
  min = 0,
  max = 100,
  disabled = false,
  change,
}: {
  label: string
  value: number
  min?: number
  max?: number
  disabled?: boolean
  change: (value: number) => void
}) {
  return (
    <label className="grid">
      <span className="flex justify-between">
        {label}
        <span aria-hidden className="font-mono">
          {value}
        </span>
      </span>
      <input
        className="h-6 w-full accent-primary"
        type="range"
        min={min}
        max={max}
        value={value}
        disabled={disabled}
        onChange={(e) => change(Number(e.target.value))}
      />
    </label>
  )
}

function NumberField({
  label,
  value,
  seed = false,
  change,
}: {
  label: string
  value: number
  seed?: boolean
  change: (v: number) => void
}) {
  const min = seed ? 0 : 128,
    max = seed ? 999999999 : 4096
  const [draft, setDraft] = useState<string>()
  const valid = (s: string) =>
    /^\d+$/.test(s) && Number(s) >= min && Number(s) <= max
  return (
    <label className="grid min-w-0 gap-1">
      {label}
      <Input
        type="number"
        min={min}
        max={max}
        value={draft ?? value}
        aria-invalid={draft !== undefined && !valid(draft)}
        onBlur={() => setDraft(undefined)}
        onChange={(e) => {
          const s = e.target.value
          setDraft(s)
          if (valid(s)) change(Number(s))
        }}
      />
    </label>
  )
}

const formats = {
  "Square · 1:1": [1080, 1080],
  "Portrait · 4:5": [1080, 1350],
  "Landscape · 16:9": [1440, 810],
}
const custom = "Custom dimensions"

export function VisualLab() {
  const [high, setHigh] = useState(false),
    [low, setLow] = useState(false),
    [reduce, setReduce] = useState(false)
  const system = useSystemReducedMotion()
  const prefs = resolvePreferences(
    {
      contrast: high ? "high" : "standard",
      motion: reduce ? "reduce" : "standard",
    },
    low ? lowCognitiveLoadPreset : standardPreset,
    { reducedMotion: system }
  )
  return (
    <LocalCompositionContext.Provider value={{ scheme: "light" }}>
      <PreferenceContext.Provider value={prefs}>
        <Editor explicit={prefs.presentation === "explicit"}>
          <details>
            <summary className="cursor-pointer py-2 font-semibold">
              Interface preferences
            </summary>
            <div className="grid gap-3 py-3">
              {["High Contrast", "Low Cognitive Load", "Reduce motion"].map(
                (label, i) => (
                  <label className="flex gap-2" key={label}>
                    <input
                      type="checkbox"
                      checked={[high, low, reduce || system][i]}
                      disabled={i === 2 && system}
                      onChange={(e) =>
                        [setHigh, setLow, setReduce][i](e.target.checked)
                      }
                    />
                    {label}
                  </label>
                )
              )}
            </div>
          </details>
        </Editor>
      </PreferenceContext.Provider>
    </LocalCompositionContext.Provider>
  )
}

function Editor({
  children,
  explicit,
}: {
  children: React.ReactNode
  explicit: boolean
}) {
  const binding = useAdaptiveBinding()
  const [c, set] = useState(initial)
  const groupings = useRef<
    Partial<Record<Preset, Pick<Config, "scale" | "clustering" | "breaks">>>
  >({})
  const shown = useDeferredValue(c)
  const svg = useRef<SVGSVGElement>(null)
  const [format, setFormat] = useState("SVG")
  const [message, tell] = useState("")
  const [source, edit] = useState("")
  const [manual, setManual] = useState(false)
  const ratio = manual
    ? custom
    : (Object.entries(formats).find(
        ([, [w, h]]) => w * c.height === h * c.width
      )?.[0] ?? custom)
  function update(patch: Partial<Config>) {
    set((prev) => ({ ...prev, ...patch }))
    tell("")
  }
  function changePattern(preset: Preset) {
    const { scale, clustering, breaks } = c
    groupings.current[c.preset] = { scale, clustering, breaks }
    const next = groupings.current[preset] ?? presets[preset]
    update({
      preset,
      scale: next.scale,
      clustering: next.clustering,
      breaks: next.breaks,
    })
  }
  function reset(preset: Preset) {
    update({
      ...presets[preset],
      preset,
      ...appearance,
      background: initial.background,
      transparent: false,
    })
  }
  function load(saved = false) {
    try {
      const next = parseConfig(
        saved ? (localStorage.getItem("sepia-v1") ?? "") : source
      )
      groupings.current = {}
      set(next)
      setManual(false)
      tell("Configuration loaded.")
    } catch {
      tell(
        saved
          ? "No valid saved configuration."
          : "Invalid configuration. Use a complete version 1, 2 or 3 JSON with values in range."
      )
    }
  }
  async function save() {
    try {
      await download(format, c, svg.current!)
      tell(format + " download requested.")
    } catch {
      tell("Export failed. Try smaller dimensions or SVG.")
    }
  }
  async function copy() {
    const json = JSON.stringify(c, null, 2)
    edit(json)
    try {
      await navigator.clipboard.writeText(json)
      tell("Configuration copied.")
    } catch {
      tell("Select and copy the JSON in Configuration.")
    }
  }
  return (
    <main
      lang="en"
      {...binding}
      className="min-h-dvh bg-background text-sm text-foreground [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-offset-2 [&_summary:focus-visible]:outline-2"
    >
      <header className="flex flex-wrap items-end gap-3 border-b px-5 py-4">
        <h1 className="mr-auto self-center text-2xl font-semibold tracking-tight">
          Sepia Visual Lab
        </h1>
        <Button variant="outline" asChild>
          <Link href="/lab/sepia/motion">Motion Studio</Link>
        </Button>
        <Choice
          label="Pattern family"
          options={Object.keys(presets)}
          value={c.preset}
          change={(v) => changePattern(v as Preset)}
        />
        <div className="w-32">
          <NumberField
            label="Seed"
            seed
            value={c.seed}
            change={(seed) => update({ seed })}
          />
        </div>
        <Button
          variant="outline"
          onClick={() =>
            update({
              seed:
                (c.seed +
                  1 +
                  (crypto.getRandomValues(new Uint32Array(1))[0] % 999999999)) %
                1000000000,
            })
          }
        >
          <Shuffle />
          Generate variation
        </Button>
        <Button variant="ghost" onClick={() => reset(c.preset)}>
          <RotateCcw />
          Reset to preset
        </Button>
        <Choice
          label="File type"
          options={["SVG", "PNG", "JSON"]}
          value={format}
          change={setFormat}
        />
        <Button disabled={shown !== c} onClick={save}>
          <Download />
          Export
        </Button>
      </header>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_21rem]">
        <section
          aria-label="Preview"
          className="flex min-w-0 flex-col bg-muted p-4 lg:sticky lg:top-0 lg:h-[calc(100dvh-7rem)] lg:self-start lg:p-7"
        >
          <div className="mb-4 flex flex-wrap justify-between gap-2 font-mono">
            <span>
              {shown.preset} / {shown.seed}
            </span>
            <span>
              {shown.width} × {shown.height} px
            </span>
          </div>
          <div
            className="grid h-[45svh] min-h-0 place-items-center overflow-hidden lg:h-auto lg:flex-1"
            style={{
              gridTemplateRows: "minmax(0,1fr)",
              gridTemplateColumns: "minmax(0,1fr)",
            }}
          >
            <Artwork config={shown} ref={svg} />
          </div>
          <p role="status" className="mt-3 min-h-6">
            {shown !== c ? "Updating preview?" : message}
          </p>
        </section>
        <aside aria-label="Controls" className="min-w-0 divide-y border-l px-5">
          {children}
          <p className="py-3">
            Each family remembers its scale, clustering and region breaks during
            this session. The seed and all other settings are shared.
          </p>
          {explicit && (
            <p className="py-3">
              Change one value to update the preview. Generate variation changes
              only the seed. Reset keeps the seed and dimensions.
            </p>
          )}
          {["Structure", "Pattern", "Pigmentation", "Composition"].map(
            (title, i) => (
              <fieldset key={title} className="grid min-w-0 gap-3 pb-5">
                <legend className="py-4 text-lg font-semibold">{title}</legend>
                {parameters
                  .slice([0, 4, 9, 10][i], [4, 9, 10, 10][i])
                  .map((k) => {
                    const [label, min, max, step] = ranges[k]
                    return (
                      <label className="grid" key={k}>
                        <span className="flex justify-between">
                          {label}
                          <span aria-hidden className="font-mono">
                            {c[k]}
                          </span>
                        </span>
                        <input
                          type="range"
                          className="h-6 w-full accent-primary"
                          min={min}
                          max={max}
                          step={step}
                          value={c[k]}
                          onChange={(e) =>
                            update({ [k]: Number(e.target.value) })
                          }
                        />
                      </label>
                    )
                  })}
                {i === 2 && (
                  <>
                    <h3 className="font-medium">
                      Pigment palette ? {c.palette.length}/6
                    </h3>
                    {c.palette.map((p, index) => {
                      const patch = (values: Partial<typeof p>) =>
                        update({
                          palette: c.palette.map((item, j) =>
                            j === index ? { ...item, ...values } : item
                          ),
                        })
                      return (
                        <div key={index} className="grid gap-2 border-b pb-3">
                          <Choice
                            label={"Pigment " + (index + 1)}
                            options={colors}
                            value={p.color}
                            change={(color) => patch({ color })}
                          />
                          {c.palette.length > 1 && (
                            <>
                              {c.distribution !== "Gradient" && (
                                <Slider
                                  label={"Weight " + (index + 1)}
                                  min={1}
                                  max={10}
                                  value={p.weight}
                                  change={(weight) => patch({ weight })}
                                />
                              )}
                              <Button
                                variant="ghost"
                                onClick={() =>
                                  update({
                                    palette: c.palette.filter(
                                      (_, j) => j !== index
                                    ),
                                  })
                                }
                              >
                                Remove pigment {index + 1}
                              </Button>
                            </>
                          )}
                        </div>
                      )
                    })}
                    <Button
                      variant="outline"
                      disabled={c.palette.length === 6}
                      onClick={() =>
                        update({
                          palette: [
                            ...c.palette,
                            {
                              color: [
                                "sea-500",
                                "terracota-500",
                                "lime-500",
                                "sand-500",
                                "neutral-500",
                                "sea-300",
                              ].find(
                                (color) =>
                                  !c.palette.some((p) => p.color === color)
                              )!,
                              weight: 1,
                            },
                          ],
                        })
                      }
                    >
                      Add pigment
                    </Button>
                    {c.palette.length > 1 && (
                      <>
                        <Choice
                          label="Color distribution"
                          options={[...distributions]}
                          value={c.distribution}
                          change={(v) =>
                            update({
                              distribution: v as Config["distribution"],
                            })
                          }
                        />
                        {c.distribution === "Gradient" ? (
                          <p>
                            Continuous left-to-right blend with evenly spaced
                            colors.
                          </p>
                        ) : (
                          <p>
                            Relative weights control assignment, not visible
                            area.
                          </p>
                        )}
                        {c.distribution === "Spatial" && (
                          <Slider
                            label="Color clustering"
                            value={c.colorClustering}
                            change={(colorClustering) =>
                              update({ colorClustering })
                            }
                          />
                        )}
                      </>
                    )}
                    {!c.transparent && (
                      <Choice
                        label="Background"
                        value={c.background}
                        options={colors}
                        change={(background) => update({ background })}
                      />
                    )}
                    <label className="flex gap-2">
                      <input
                        type="checkbox"
                        checked={c.transparent}
                        onChange={(e) =>
                          update({ transparent: e.target.checked })
                        }
                      />
                      Transparent background
                    </label>
                  </>
                )}
                {i === 3 && (
                  <>
                    <Choice
                      label="Aspect ratio"
                      options={[...Object.keys(formats), custom]}
                      value={ratio}
                      change={(v) => {
                        setManual(v === custom)
                        if (v !== custom) {
                          const [width, height] =
                            formats[v as keyof typeof formats]
                          update({ width, height })
                        }
                      }}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      {(["width", "height"] as const).map((k) => (
                        <NumberField
                          key={k}
                          label={k === "width" ? "Width" : "Height"}
                          value={c[k]}
                          change={(v) => {
                            setManual(true)
                            update({ [k]: v })
                          }}
                        />
                      ))}
                    </div>
                    <p>
                      128–4096 px per side. Editing a side switches to custom
                      dimensions.
                    </p>
                  </>
                )}
              </fieldset>
            )
          )}
          <details className="py-4">
            <summary className="cursor-pointer text-lg font-semibold">
              Configuration
            </summary>
            <label className="my-3 grid gap-2">
              JSON - version {c.version} (accepts v1 and v2)
              <Textarea
                rows={6}
                maxLength={4096}
                className="font-mono"
                value={source}
                onChange={(e) => edit(e.target.value)}
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <Button onClick={copy}>Copy current JSON</Button>
              <Button variant="outline" onClick={() => load()}>
                Load JSON
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  try {
                    localStorage.setItem("sepia-v1", JSON.stringify(c))
                    tell("Saved in this browser.")
                  } catch {
                    tell("Local storage unavailable.")
                  }
                }}
              >
                Save locally
              </Button>
              <Button variant="outline" onClick={() => load(true)}>
                Restore local
              </Button>
            </div>
          </details>
        </aside>
      </div>
    </main>
  )
}
