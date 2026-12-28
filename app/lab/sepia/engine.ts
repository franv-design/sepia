import type { Config } from "./config"

export function mix(n: number) {
  n = Math.imul(n ^ (n >>> 16), 0x7feb352d)
  n = Math.imul(n ^ (n >>> 15), 0x846ca68b)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}
const smooth = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (n: number) => Math.max(0, Math.min(1, n))
type Point = [number, number]
export type Cell = {
  points: Point[]
  x: number
  y: number
  active: number
  index: number
}

export function fieldNoise(seed: number) {
  return (x: number, y: number, layer: number) => {
    const i = Math.floor(x),
      j = Math.floor(y),
      u = smooth(x - i),
      v = smooth(y - j)
    const at = (a: number, b: number) =>
      mix(
        seed +
          Math.imul(a, 73856093) +
          Math.imul(b, 19349663) +
          layer * 83492791
      )
    return lerp(
      lerp(at(i, j), at(i + 1, j), u),
      lerp(at(i, j + 1), at(i + 1, j + 1), u),
      v
    )
  }
}
export type Geometry = Pick<
  Config,
  | "seed"
  | "width"
  | "height"
  | "density"
  | "size"
  | "irregularity"
  | "deformation"
  | "activation"
  | "scale"
  | "clustering"
  | "contrast"
  | "breaks"
>
export function generate(c: Geometry): Cell[] {
  let state = c.seed
  const random = () => mix(++state)
  const noise = fieldNoise(c.seed)
  const cells: Cell[] = []
  const { width: w, height: h } = c
  // Bound the effective area so density stays responsive even at 4096 px.
  const count = Math.ceil(c.density * Math.min(1.25, (w * h) / 1e6))
  const cols = Math.max(1, Math.round(Math.sqrt((count * w) / h)))
  const rows = Math.ceil(count / cols)
  const jitter = c.irregularity / 100,
    cluster = c.clustering / 100,
    cut = c.breaks / 100
  for (let i = 0; i < rows * cols; i++) {
    const x = (((i % cols) + 0.5 + (random() - 0.5) * 1.85 * jitter) * w) / cols
    const y =
      ((Math.floor(i / cols) + 0.5 + (random() - 0.5) * 1.85 * jitter) * h) /
      rows
    const a = x / c.scale,
      b = y / c.scale
    // Warp coordinates before sampling three spatial frequencies.
    const u = a + 0.63 * noise(a * 1.6, b * 1.6, 1),
      v = b + 0.63 * noise(a * 1.6, b * 1.6, 2)
    const field =
      0.56 * noise(u, v, 3) +
      0.29 * noise(u * 2.7, v * 2.7, 4) +
      0.15 * noise(u * 6, v * 6, 5)
    // A second field cuts channels and reverses figure/ground across a boundary.
    const edge = noise(u * 1.35, v * 1.35, 6) - 0.5
    const region = Math.abs(edge) < 0.055 ? -0.55 : Math.sign(edge) * 0.27
    const signal = lerp(field - 0.5, region + 0.45 * (field - 0.5), cut)
    const local = cluster * signal + (random() - 0.5) * 0.11
    const active = clamp(
      c.activation / 100 + local * (0.7 + c.contrast * 0.046)
    )
    const angle = noise(u, v, 7) * Math.PI * 2 + random() * 0.8
    const deform = c.deformation / 100
    const r =
      c.size *
      (0.13 + active * 1.24) *
      (0.55 + random() * 0.88) *
      (1 + cut * (random() > 0.91 ? 2.4 : -0.35))
    const points: Point[] = []
    for (let k = 0; k < 8; k++) {
      const t = (k * Math.PI) / 4
      const radius = r * (1 + deform * (random() - 0.5) * 1.15)
      const dx = radius * Math.cos(t) * (1 + 0.54 * deform),
        dy = radius * Math.sin(t) * (1 - 0.32 * deform)
      points.push([
        x + dx * Math.cos(angle) - dy * Math.sin(angle),
        y + dx * Math.sin(angle) + dy * Math.cos(angle),
      ])
    }
    const visible = random()
    if (visible < 0.16 + cluster * (0.5 - active) * 1.5 && active < 0.5)
      continue
    cells.push({ points, x, y, active, index: i })
  }
  return cells
}
