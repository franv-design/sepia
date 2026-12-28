import { memo, useMemo, type Ref } from "react"
import type { Config } from "./config"
import { pigmentFor } from "./appearance"
import { generate, type Cell } from "./engine"

function contour({ points }: Cell) {
  const midpoint = (i: number) => {
    const a = points[i],
      b = points[(i + 1) % points.length]
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      .map((n) => n.toFixed(1))
      .join(" ")
  }
  return (
    "M" +
    midpoint(points.length - 1) +
    points
      .map(
        ([x, y], i) =>
          "Q" + x.toFixed(1) + " " + y.toFixed(1) + " " + midpoint(i)
      )
      .join("") +
    "Z"
  )
}

export const Artwork = memo(function Artwork({
  config: c,
  ref,
}: {
  config: Config
  ref: Ref<SVGSVGElement>
}) {
  const {
    seed,
    width,
    height,
    density,
    size,
    irregularity,
    deformation,
    activation,
    scale,
    clustering,
    contrast,
    breaks,
  } = c
  const shapes = useMemo(
    () =>
      generate({
        seed,
        width,
        height,
        density,
        size,
        irregularity,
        deformation,
        activation,
        scale,
        clustering,
        contrast,
        breaks,
      }).map((cell) => ({ cell, d: contour(cell) })),
    [
      seed,
      width,
      height,
      density,
      size,
      irregularity,
      deformation,
      activation,
      scale,
      clustering,
      contrast,
      breaks,
    ]
  )
  const gradient = c.palette.length > 1 && c.distribution === "Gradient"
  const pigment = pigmentFor(c)
  const paths = shapes.map(({ cell, d }) => (
    <path
      key={cell.index}
      d={d}
      fill={gradient ? undefined : "var(--primitive-" + pigment(cell) + ")"}
      opacity={((c.intensity / 100) * (0.1 + 0.9 * cell.active)).toFixed(3)}
    />
  ))
  return (
    <svg
      ref={ref}
      role="img"
      aria-label={`${c.preset} pattern, seed ${c.seed}, ${c.width} by ${c.height} pixels. ${c.palette.map((p) => p.color).join(", ")} (${c.distribution}) on ${c.transparent ? "transparent background" : c.background}. Density ${c.density}, radius ${c.size}, activation ${c.activation}, clustering ${c.clustering}, contrast ${c.contrast}, region breaks ${c.breaks}, scale ${c.scale}, irregularity ${c.irregularity}, deformation ${c.deformation}, intensity ${c.intensity}.`}
      width={c.width}
      height={c.height}
      viewBox={`0 0 ${c.width} ${c.height}`}
      style={{
        maxWidth: "100%",
        maxHeight: "100%",
        width: "auto",
        height: "auto",
      }}
    >
      <defs>
        {gradient && (
          <linearGradient
            id="sepia-gradient"
            gradientUnits="userSpaceOnUse"
            x1="0"
            x2={width}
            y1="0"
            y2="0"
          >
            {c.palette.map((p, i) => (
              <stop
                key={i}
                offset={i / (c.palette.length - 1)}
                stopColor={"var(--primitive-" + p.color + ")"}
              />
            ))}
          </linearGradient>
        )}
      </defs>
      {!c.transparent && (
        <rect
          width="100%"
          height="100%"
          fill={`var(--primitive-${c.background})`}
        />
      )}
      <g fill={gradient ? "url(#sepia-gradient)" : undefined}>{paths}</g>
    </svg>
  )
})
