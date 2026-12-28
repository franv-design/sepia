import { readFileSync } from "node:fs"
import assert from "node:assert/strict"

// Pares de Standard Dark y HC Dark y composición uniforme. No sustituye una prueba de pintura.
const read = file => readFileSync("app/tokens/" + file + ".css", "utf8")
const css = read("semantic")
const high = process.argv.includes("--high")
const dark = css.split('@scope (.dark,')[1].split("{")[2].split("}")[0]
const hc = css.split("/* BR.3 candidate */")[1].split('[data-contrast="hc-b"]) {')[1].split("}")[0]
const declarations = Object.fromEntries(
  [...(read("primitives") + dark + (high ? hc : "")).matchAll(/--([\w-]+):\s*([^;]+);/g)].map(m => [m[1], m[2]])
)
function resolve(role) {
  let color = declarations[role]
  for (let i = 0; i < 4 && color?.startsWith("var("); i++) {
    color = declarations[color.slice(6, -1)]
  }
  assert.match(color, /^#[0-9a-f]{6}$/i, role)
  return color
}
function luminance(role) {
  return resolve(role).slice(1).match(/../g).reduce((sum, hex, index) => {
    const s = parseInt(hex, 16) / 255
    const linear = s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
    return sum + linear * [0.2126, 0.7152, 0.0722][index]
  }, 0)
}
const pairs = []
function check(minimum, ink, fills, context) {
  if (high && ink.endsWith("-inset")) return
  if (high && !ink.startsWith("disabled-") && minimum) minimum = minimum === 3 ? 4.5 : 7
  for (const fill of fills.split(" ")) {
    const a = luminance(ink), b = luminance(fill)
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
    pairs.push({ ink, fill, minimum, ratio, context })
  }
}
const surfaces = "background card popover muted"
for (const ink of ["foreground", "muted-foreground", "validation-message", "disabled-foreground",
  "link-foreground", "link-interaction", "neutral-action-foreground"]) check(4.5, ink, surfaces)
check(4.5, "foreground", "control-background")
check(4.5, "card-foreground", "card")
check(4.5, "popover-foreground", "popover list-highlighted list-active")
check(4.5, "accent-foreground", "accent")
check(4.5, "primary-foreground", "primary")
check(4.5, "primary-interaction-ink", "primary-interaction")
check(4.5, "secondary-foreground", "secondary")
check(4.5, "secondary-interaction-ink", "secondary-interaction")
check(4.5, "destructive-foreground", "destructive-surface")
check(4.5, "destructive-interaction-ink", "destructive-interaction")
check(4.5, "neutral-action-foreground", "outline-action-interaction ghost-interaction")
for (const ink of ["ring", "selection", "input", "overlay-border", "control-hover-border",
  "validation-border", "outline-action-border", "disabled-border", "switch-track-off"]) check(3, ink, surfaces)
for (const ink of ["selection", "ring"]) check(3, ink, "list-highlighted list-active")
check(3, "selection-foreground", "selection")
check(3, "selection", "selection-hover selection-active")
check(3, "switch-thumb", "switch-track-off")
check(3, "outline-action-border", "outline-action-interaction")
check(3, "primary-active-inset", "primary-interaction")
check(3, "secondary-active-inset", "secondary-interaction")
check(3, "ghost-active-inset", "ghost-interaction")
// Adyacencias adicionales del perímetro y las State Layers existentes.
check(3, "validation-border", "control-background selection-hover selection-active")
check(3, "input", "selection-hover selection-active")
check(3, "switch-track-off", "selection-hover selection-active")
check(3, "ring", "selection-hover selection-active")
check(3, "destructive-active-inset", "destructive-interaction")
check(4.5, "muted-foreground", "control-background")
for (const ink of ["input", "ring", "control-hover-border"]) check(3, ink, "control-background")

// Combinaciones simultáneas. El anillo se separa de la cara mediante offset.
check(0, "validation-border", "outline-action-interaction ghost-interaction", "Invalid + Expanded")
check(0, "validation-border", "secondary-interaction destructive-interaction", high ? "Invalid + Hover" : "Invalid + Active")
if (!high) check(0, "validation-border", "outline-action-border", "Invalid junto al inset Outline")
check(0, "selection-hover", "muted")
check(0, "selection-active", "muted")
check(0, "primary", "card popover muted", "Relleno, no texto pequeño")
check(3, "muted-foreground", "muted", "Icono auxiliar")
check(3, "neutral-action-foreground", "outline-action-interaction ghost-interaction", "Icon-only Expanded")
check(3, "disabled-foreground", "popover", "Marca Select deshabilitada")

// El rótulo es texto pequeño. Su utility puede cambiar independientemente del botón.
const lab = readFileSync("app/lab/dark/page.tsx", "utf8")
const label = lab.match(/<p className="([^"]+)">[^<]*BR\.2[A-Z] \/ STANDARD DARK/)
const labelInk = label?.[1].match(/\btext-(primary|foreground|muted-foreground|link-foreground)\b/)?.[1]
assert.ok(labelInk, "Revisar el color computado del rótulo del laboratorio")
check(4.5, labelInk, "background", "Rótulo /lab/dark")
check(3, "muted-foreground", "control-background", "Chevron Select")

// Composición sRGB sobre una zona uniforme sin contenido ni desenfoque local.
function composite(ink, base, alpha) {
  const channels = role => resolve(role).slice(1).match(/../g).map(hex => parseInt(hex, 16))
  const under = channels(base)
  return "#" + channels(ink).map((value, i) =>
    Math.round(value * alpha + under[i] * (1 - alpha)).toString(16).padStart(2, "0")
  ).join("")
}
declarations.black = resolve("primitive-black")
declarations.scrim = composite("black", "background", 0.8)
declarations["lab-halo"] = composite("ring", "background", 0.5)
check(0, "lab-halo", "background", "Simulación histórica")
// Comparaciones perceptivas, sin mínimo entre estados ni entre superficies.
for (const ink of ["card", "popover", "control-background", "muted", "selection-hover",
  "selection-active", "primary", "secondary", "destructive-surface", "border"]) {
  check(0, ink, "background")
}
check(0, "popover", "scrim card")
check(0, "selection-active", "selection-hover card popover")
check(0, "selection-hover", "card popover")
check(0, "primary", "primary-interaction")
check(0, "secondary", "secondary-interaction")
check(0, "destructive-surface", "destructive-interaction")
check(0, "link-foreground", "link-interaction")
check(0, "validation-border", "selection switch-track-off primary primary-interaction")
check(0, "list-highlighted", "popover list-active")
check(0, "ghost-interaction", "background")
check(0, "outline-action-interaction", "background")
check(0, "ring", "validation-border")
if (!high) for (const [ink, fill] of [
  ["primitive-sea-300", "primary-interaction"],
  ["primitive-sand-400", "secondary-interaction"],
  ["primitive-terracota-200", "destructive-interaction"],
  ["primitive-neutral-400", "ghost-interaction"],
]) check(0, ink, fill, "Alternativa de inset")

if (high) {
  check(4.5, "primitive-sea-50", "_hc-primary-fill", "Primary Active")
  check(4.5, "_hc-secondary-ink", "_hc-secondary-fill", "Secondary Active")
  check(4.5, "_hc-destructive-ink", "_hc-destructive-fill", "Destructive Active")
  check(4.5, "_hc-outline-ink", "outline-action-border", "Outline Active")
  check(4.5, "_hc-ghost-ink", "_hc-ghost-fill", "Ghost Active")
  check(0, "validation-border", "_hc-primary-fill _hc-secondary-fill _hc-destructive-fill outline-action-border _hc-ghost-fill", "Invalid + HC Active")
  check(0, "border", "card popover")
  check(3, "overlay-border", "scrim")
  check(3, "destructive", surfaces, "Badge Invalid")
  check(0, "_hc-secondary-fill", "secondary-interaction", "Secondary Active / Hover")
  check(0, "_hc-destructive-fill", "destructive-interaction", "Destructive Active / Hover")
  for (const face of ["_hc-secondary-fill", "_hc-destructive-fill", "outline-action-border"]) {
    check(0, face, "background card", "Active edge")
  }
  check(0, "primitive-neutral-200", "ghost-interaction", "Ghost Active / Hover")
}
const results = pairs.map(({ink, fill, minimum, ratio, context}) => ({
  ink, fill, minimum, ratio, context, foreground: resolve(ink), background: resolve(fill),
  category: !minimum ? "observación" : ink.startsWith("disabled-") ? "voluntario"
    : ink.endsWith("-inset") || (ink === "outline-action-border" && fill === "outline-action-interaction")
      ? "interno" : minimum === (high ? 7 : 4.5) ? "texto" : "señal",
}))
const failures = results.filter(p => p.ratio < p.minimum)
if (process.argv.includes("--json")) {
  console.log(JSON.stringify(results, null, 2))
} else {
  for (const p of results) console.log(p.category, p.context ?? "", p.ink, p.fill, p.ratio.toFixed(3),
    !p.minimum ? "—" : p.ratio < p.minimum ? "< " + p.minimum : "≥ " + p.minimum)
  console.log(results.filter(p => p.minimum).length, "objetivos,", failures.length, "por debajo")
}
// El código de salida indica objetivos pendientes, no un dictamen WCAG.
if (failures.length) process.exitCode = 1
