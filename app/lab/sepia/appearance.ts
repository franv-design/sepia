import type { Config } from "./config"
import { fieldNoise, mix, type Cell } from "./engine"

export function pigmentFor(c: Config) {
  const noise = fieldNoise(c.seed)
  const total = c.palette.reduce((sum, p) => sum + p.weight, 0)
  const scale =
    Math.min(c.width, c.height) * 0.035 * 32 ** (c.colorClustering / 100)
  return (cell: Cell) => {
    if (c.palette.length === 1) return c.palette[0].color
    let value = cell.active
    if (c.distribution === "Random") value = mix(c.seed + cell.index + 0x154ad)
    if (c.distribution === "Spatial") {
      const x = cell.x / scale,
        y = cell.y / scale
      const u = x + 0.7 * noise(x * 1.6, y * 1.6, 11),
        v = y + 0.7 * noise(x * 1.6, y * 1.6, 12)
      value = 0.75 * noise(u, v, 13) + 0.25 * noise(3 * u, 3 * v, 14)
    }
    let remaining = value * total
    for (const p of c.palette) {
      remaining -= p.weight
      if (remaining < 0) return p.color
    }
    return c.palette[c.palette.length - 1].color
  }
}
