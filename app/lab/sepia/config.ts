export const ranges = {
  density: ["Cell density", 200, 3200, 50],
  size: ["Base radius (px)", 2, 48, 1],
  irregularity: ["Distribution irregularity", 0, 100, 1],
  deformation: ["Shape deformation", 0, 100, 1],
  activation: ["Activation", 0, 100, 1],
  scale: ["Pattern scale (px)", 40, 800, 5],
  clustering: ["Clustering", 0, 100, 1],
  contrast: ["Pattern contrast", 0, 100, 1],
  breaks: ["Region breaks", 0, 100, 1],
  intensity: ["Pigment intensity", 0, 100, 1],
} as const
export type Parameter = keyof typeof ranges
export const parameters = Object.keys(ranges) as Parameter[]
export const presets = {
  Uniform: {
    density: 2850,
    size: 8,
    irregularity: 70,
    deformation: 44,
    activation: 62,
    scale: 95,
    clustering: 12,
    contrast: 21,
    breaks: 0,
    intensity: 86,
  },
  Mottle: {
    density: 2250,
    size: 19,
    irregularity: 91,
    deformation: 73,
    activation: 49,
    scale: 235,
    clustering: 83,
    contrast: 61,
    breaks: 7,
    intensity: 98,
  },
  Disruptive: {
    density: 1450,
    size: 29,
    irregularity: 78,
    deformation: 86,
    activation: 53,
    scale: 410,
    clustering: 58,
    contrast: 93,
    breaks: 96,
    intensity: 100,
  },
}
export type Preset = keyof typeof presets
export const colors = ["neutral", "sand", "sea", "terracota", "lime"].flatMap(
  (name) => [50, 100, 300, 500, 700, 900].map((n) => name + "-" + n)
)
export const distributions = [
  "Random",
  "Spatial",
  "Activation",
  "Gradient",
] as const
export const appearance = {
  palette: [{ color: "neutral-900", weight: 1 }],
  distribution: "Random" as (typeof distributions)[number],
  colorClustering: 35,
}
export const initial = {
  ...appearance,
  version: 3,
  preset: "Mottle" as Preset,
  seed: 2417,
  width: 1440,
  height: 810,

  background: "neutral-50",
  transparent: false,
  ...presets.Mottle,
}
export type Config = typeof initial
export function parseConfig(source: string): Config {
  if (source.length > 4096) throw Error()
  let c = JSON.parse(source)
  if (c?.version === 1) {
    const { foreground, ...rest } = c
    if (Object.keys(appearance).some((k) => Object.hasOwn(rest, k)))
      throw Error()
    c = {
      ...rest,
      ...appearance,
      version: 3,
      palette: [{ color: foreground, weight: 1 }],
    }
  }
  if (c?.version === 2) {
    delete c.blurMode
    delete c.blurRadius
    delete c.blurVariation
    c.version = 3
  }
  const integer = (n: number, min: number, max: number) =>
    Number.isInteger(n) && n >= min && n <= max
  if (
    !c ||
    Object.keys(c).some((k) => !Object.hasOwn(initial, k)) ||
    c.version !== 3 ||
    typeof c.preset !== "string" ||
    !Object.hasOwn(presets, c.preset) ||
    !integer(c.seed, 0, 999999999) ||
    !integer(c.width, 128, 4096) ||
    !integer(c.height, 128, 4096) ||
    !Array.isArray(c.palette) ||
    c.palette.length < 1 ||
    c.palette.length > 6 ||
    c.palette.some(
      (item: Config["palette"][number]) =>
        !item ||
        Object.keys(item).length !== 2 ||
        !colors.includes(item.color) ||
        !integer(item.weight, 1, 10)
    ) ||
    !distributions.includes(c.distribution) ||
    !integer(c.colorClustering, 0, 100) ||
    !colors.includes(c.background) ||
    typeof c.transparent !== "boolean" ||
    parameters.some((k) => {
      const [, min, max, step] = ranges[k]
      return !integer(c[k], min, max) || (c[k] - min) % step !== 0
    })
  )
    throw Error()
  return c
}
