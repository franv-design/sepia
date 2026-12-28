import { usage } from "./role-usage.mjs"
import { readFileSync, writeFileSync } from "node:fs"
import assert from "node:assert/strict"

// Editorial allowlist. New declarations need a classification before publication.
const groups = {
  surfaces:
    "background foreground card card-foreground popover popover-foreground muted muted-foreground border",
  controls: "control-background input control-hover-border overlay-border ring",
  selection:
    "selection selection-foreground selection-hover selection-active switch-track-off switch-thumb list-highlighted list-active",
  actions:
    "primary primary-foreground primary-interaction primary-active-inset secondary secondary-foreground secondary-interaction neutral-action-foreground outline-action-border outline-action-interaction ghost-interaction link-foreground link-interaction",
  destructive:
    "destructive destructive-surface destructive-foreground destructive-interaction",
  feedback:
    "validation-border validation-message disabled-foreground disabled-border",
}
const excluded = [
  "accent",
  "accent-foreground",
  "primary-interaction-ink",
  "secondary-interaction-ink",
  "destructive-interaction-ink",
  "button-active-inset-offset",
  "button-active-content-shift",
  "secondary-active-inset",
  "destructive-active-inset",
  "ghost-active-inset",
]
const read = (name) =>
  readFileSync(
    new URL("../app/tokens/" + name + ".css", import.meta.url),
    "utf8"
  ).replace(/\/\*[\s\S]*?\*\//g, "")
function declarations(block) {
  assert.ok(block, "Missing token block")
  const entries = [...block.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map(
    ([, name, value]) => [name, value.trim()]
  )
  assert.equal(entries.length, new Set(entries.map(([name]) => name)).size)
  return Object.fromEntries(entries)
}
// Keep unnumbered aliases separate from the palette.
const allPrimitives = declarations(read("primitives"))
const primitives = Object.fromEntries(
  Object.entries(allPrimitives).filter(
    ([key]) => !/^primitive-(white$|black$|legacy-|experimental-)/.test(key)
  )
)
for (const [key, value] of Object.entries(primitives)) {
  assert.match(key, /^primitive-[a-z]+-\d+$/)
  assert.match(value, /^#[\da-f]{6}$/i)
}
const css = read("semantic")
const base = declarations(
  css.match(/:root,\s*\[data-standard-light\]\s*\{([^}]+)\}/)?.[1]
)
const light = css.slice(css.indexOf("@scope (:root:not("))
const standard = declarations(
  light.match(/:where\(\[data-contrast="standard"\][^{]+\{([^}]+)\}/)?.[1]
)
const high = declarations(
  light.match(
    /@media \(forced-colors: none\)\s*\{[^{]*data-contrast="high"[^{]+\{([^}]+)\}/
  )?.[1]
)
const darkScope = css.slice(
  css.indexOf("@scope (.dark"),
  css.indexOf("@scope (:root:not(")
)
const dark = declarations(
  darkScope.match(/:scope,\s*:where\([^{}]+\{([^}]+)/)?.[1]
)
const darkHigh = declarations(
  darkScope.match(/:scope:where\(\[data-contrast="high"\][^{}]+\{([^}]+)/)?.[1]
)
const endpoints = Object.fromEntries(
  ["primitive-white", "primitive-black"].map((key) => [key, allPrimitives[key]])
)
const allowed = Object.values(groups).join(" ").split(" ")
assert.deepEqual([...allowed, ...excluded].sort(), Object.keys(base).sort())
for (const key of [...Object.keys(standard), ...Object.keys(high)])
  assert.ok(
    allowed.includes(key) ||
      /^_hc-(primary-fill|(secondary|destructive|ghost)-(fill|ink)|outline-ink)$/.test(
        key
      ),
    key
  )
function source(value) {
  const alias = value.match(/^var\(--(primitive-[\w-]+)\)$/)?.[1]
  if (alias) {
    if (endpoints[alias]) return alias
    assert.ok(primitives[alias], alias)
    return alias
  }
  assert.match(value, /^(#[\da-f]{6}|oklch\(1 0 0\))$/i)
  return value
}
assert.deepEqual(Object.keys(usage).sort(), [...allowed].sort())
for (const pair of Object.values(usage))
  assert.ok(pair.length === 2 && pair.every((s) => s.trim()))
const geometry = declarations(css.match(/:root\s*\{([^}]+)\}/)?.[1])
assert.deepEqual(Object.keys(geometry), [
  "focus-width",
  "focus-offset",
  "selection-layer-extent",
])
const globals = read("../globals")
const { radius } = declarations(globals.match(/:root\s*\{([^}]+)\}/)?.[1])
assert.match(radius, /^[\d.]+rem$/)
const aliases = Object.entries(
  declarations(globals.match(/@theme inline\s*\{([^}]+)\}/)?.[1])
)
const radii = Object.fromEntries(
  aliases.filter(([key]) => key.startsWith("radius-"))
)
const fonts = Object.fromEntries(
  aliases.filter(([key]) => key.startsWith("font-"))
)
const layout = readFileSync(
  new URL("../app/layout.tsx", import.meta.url),
  "utf8"
)
const families = Object.fromEntries(
  [
    ...layout.matchAll(
      /src: "\.\/fonts\/([^"]+)",\s+variable: "--(font-ui-[^"]+)",[^}]*?weight: "([^"]+)"/g
    ),
  ].map(([, file, key, weight]) => [key, { file, weight }])
)
assert.deepEqual(Object.keys(families), ["font-ui-sans", "font-ui-mono"])
const roles = Object.entries(groups).map(([group, names]) => ({
  group,
  items: names.split(" ").map((name) => ({
    name,
    usage: usage[name],
    standard: source(standard[name] ?? base[name]),
    high: source(high[name] ?? base[name]),
    dark: source(dark[name] ?? base[name]),
    darkHigh: source(darkHigh[name] ?? dark[name] ?? base[name]),
  })),
}))
const path = new URL("../app/color-inventory.json", import.meta.url)
const json =
  JSON.stringify(
    { primitives, endpoints, roles, geometry, radius, radii, fonts, families },
    null,
    2
  ) + "\n"
if (process.argv.includes("--check"))
  assert.equal(
    readFileSync(path, "utf8").replaceAll("\r\n", "\n"),
    json,
    "Run node scripts/color-inventory.mjs"
  )
else writeFileSync(path, json)
