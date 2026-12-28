import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "./language"
import inventory from "./color-inventory.json"

export const primitives: Record<string, string> = {
  ...inventory.primitives,
  ...inventory.endpoints,
}
const names = Object.keys(inventory.primitives)
const families = Array.from(new Set(names.map((name) => name.split("-")[1])))
function label(key: string) {
  return key
    .replace("primitive-", "")
    .replace(/^./, (c) => c.toUpperCase())
    .replace("-", " / ")
}
const link = "underline underline-offset-4 text-[var(--link-foreground)]"
function Paint({ source }: { source: string }) {
  const value = primitives[source] ?? source
  return (
    <span className="flex flex-wrap items-center gap-2">
      <span
        aria-hidden
        className="size-6 shrink-0 border"
        style={{ backgroundColor: value }}
      />
      <span>
        {primitives[source] && <span className="block">{label(source)}</span>}
        <code>{value}</code>
      </span>
    </span>
  )
}

export function ChromaticAtlas() {
  const { t } = useLanguage()
  return (
    <figure className="grid gap-4">
      <figcaption className="font-semibold">
        {t("Colores primitivos", "Primitive colours")}
      </figcaption>
      {families.map((family) => (
        <div key={family}>
          <p className="mb-1 font-medium first-letter:uppercase">
            {family}
            {family === "lime" && t(" · reservada", " · reserved")}
          </p>
          <div className="grid grid-cols-10">
            {names
              .filter((key) => key.split("-")[1] === family)
              .map((key) => (
                <div key={key} className="text-center font-mono text-xs">
                  <div
                    aria-hidden
                    className="mb-1 h-12"
                    style={{ backgroundColor: primitives[key] }}
                  />
                  {key.split("-")[2]}
                </div>
              ))}
          </div>
        </div>
      ))}
      <details>
        <summary className="cursor-pointer py-2">
          {t("Consultar nombres y valores", "Inspect names and values")}
        </summary>
        <dl className="grid gap-x-8 font-mono text-sm lg:grid-cols-2">
          {names.map((key) => (
            <div
              className="flex flex-wrap justify-between gap-2 border-t py-2"
              key={key}
            >
              <dt>--{key}</dt>
              <dd>{primitives[key]}</dd>
            </div>
          ))}
        </dl>
      </details>
    </figure>
  )
}
const contexts = [
  ["standard", "Standard Light"],
  ["dark", "Standard Dark"],
  ["high", "High Contrast Light"],
  ["darkHigh", "High Contrast Dark"],
] as const
const examples = inventory.roles
  .flatMap((group) => group.items)
  .filter((role) =>
    ["primary", "background", "ring", "destructive"].includes(role.name)
  )

function TokenAtlas() {
  const { t } = useLanguage()
  const primary = examples.find((role) => role.name === "primary")!
  return (
    <>
      <figure className="grid gap-5 border-y bg-muted p-4 sm:p-8">
        <figcaption className="text-xl font-semibold">
          {t("Cómo se aplica un rol", "How a role is applied")}
        </figcaption>
        <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-start">
          {[
            [
              t("Recurso primitivo", "Primitive resource"),
              "--" + primary.standard,
            ],
            [t("Rol semántico", "Semantic role"), "--" + primary.name],
            [
              t("Componente compartido", "Shared component"),
              "Button · background: var(--primary)",
            ],
          ].map(([title, value], i) => (
            <div className="contents" key={title}>
              {i > 0 && (
                <span
                  aria-hidden
                  className="text-2xl text-[var(--link-foreground)] max-md:hidden md:pt-3"
                >
                  →
                </span>
              )}
              <div className="grid gap-2 border-t-2 border-primary pt-3">
                <strong>{title}</strong>
                <code className="text-sm">{value}</code>
              </div>
            </div>
          ))}
        </div>
        <p className="lcl-reading max-w-[42rem]">
          {t(
            "En Standard Light, el rol toma su valor de la primitiva. La clase .adaptive-button-default aplica ese rol al fondo de Button en reposo.",
            "In Standard Light the role takes its value from the primitive. The .adaptive-button-default class applies that role to the resting Button background."
          )}
        </p>
        <div className="grid gap-3 border-t border-dashed border-input pt-4 sm:grid-cols-[1fr_2fr]">
          <strong>
            {t("Preferencias adaptativas", "Adaptive preferences")}
          </strong>
          <p className="lcl-reading">
            {t(
              "El esquema y el contraste efectivos determinan la asignación de color. Structured Clarity ajusta la lectura y la composición. El movimiento se resuelve por separado.",
              "Effective scheme and contrast determine colour mappings. Structured Clarity adjusts reading and layout. Motion is resolved separately."
            )}
          </p>
        </div>
      </figure>
      <figure className="grid gap-5">
        <figcaption className="text-xl font-semibold">
          {t("Un rol en cuatro contextos", "One role across four contexts")}
        </figcaption>
        {examples.map((role) => (
          <div
            key={role.name}
            data-mapping={role.name}
            className="grid gap-3 border-t pt-4 lg:grid-cols-[9rem_1fr]"
          >
            <code className="font-semibold">--{role.name}</code>
            <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
              {contexts.map(([key, title]) => (
                <div key={key} className="grid grid-rows-[1fr_auto] gap-2">
                  <dt>{title}</dt>
                  <dd className="grid gap-1 font-mono text-xs">
                    <span
                      aria-hidden
                      className="mb-1 h-9 border"
                      style={{ backgroundColor: primitives[role[key]] }}
                    />
                    {label(role[key])}
                    <code>{primitives[role[key]]}</code>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </figure>
    </>
  )
}
export function ColorGuide() {
  const { t } = useLanguage()
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("")
  const [scheme, setScheme] = useState("Light")
  const [selected, select] = useState("primitive-sea-500")
  const [message, setMessage] = useState("")
  const [failure, setFailure] = useState("")
  async function copy(value: string) {
    setFailure("")
    setMessage("")
    try {
      await navigator.clipboard.writeText(value)
      setMessage(value)
    } catch {
      setFailure(value)
      setMessage("manual")
    }
  }
  const titles: Record<string, string> = {
    surfaces: t(
      "Superficies, texto y separadores",
      "Surfaces, Text & Dividers"
    ),
    controls: t("Controles, límites y foco", "Controls, Boundaries & Focus"),
    selection: t("Selección y listas", "Selection & Lists"),
    actions: t("Acciones y enlaces", "Actions & Links"),
    destructive: t("Acciones destructivas", "Destructive Actions"),
    feedback: t("Validación y disponibilidad", "Validation & Availability"),
  }
  const normalize = (value: string) =>
    value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim()
  const term = normalize(query)
  const results = inventory.roles
    .filter((g) => !category || category === g.group)
    .map((g) => ({
      ...g,
      items: g.items.filter((role) => {
        const sources =
          scheme === "Light"
            ? [role.standard, role.high]
            : [role.dark, role.darkHigh]
        return normalize(
          [
            titles[g.group],
            "--" + role.name,
            t(role.usage[0], role.usage[1]),
            ...sources.flatMap((source) => [
              "--" + source,
              label(source),
              primitives[source],
            ]),
          ].join(" ")
        ).includes(term)
      }),
    }))
    .filter((g) => g.items.length)
  const [enabled, setEnabled] = useState(true)
  return (
    <div className="grid min-w-0 gap-6 pb-8 text-base [overflow-wrap:anywhere]">
      <TokenAtlas />
      <div
        id="color-primitives"
        tabIndex={-1}
        className="mt-10 scroll-mt-6 border-t pt-8"
      >
        <h3 className="text-3xl font-semibold tracking-tight">
          {t("Primitivas de color", "Color Primitives")}
        </h3>
        <p className="lcl-reading my-2">
          {t(
            "Elige un tono para consultar su variable CSS. Con el teclado, usa las flechas dentro de la paleta.",
            "Choose a shade to inspect its CSS variable. Use the arrow keys within the palette."
          )}
        </p>
        <fieldset className="min-w-0">
          <legend className="sr-only">{t("Tonos", "Shades")}</legend>
          {[...families, "endpoints"].map((family) => (
            <div key={family} className="mt-4">
              <p className="mb-1 font-medium first-letter:uppercase">
                {family === "endpoints" ? t("Extremos", "Endpoints") : family}
                {family === "lime" && t(" · reservada", " · reserved")}
              </p>
              <div className="grid grid-cols-5 gap-2 md:grid-cols-10">
                {(family === "endpoints"
                  ? Object.keys(inventory.endpoints)
                  : names.filter((name) =>
                      name.startsWith("primitive-" + family + "-")
                    )
                ).map((name) => (
                  <label
                    key={name}
                    className="relative cursor-pointer text-center text-sm"
                  >
                    <input
                      type="radio"
                      name="sepia-shade"
                      className="peer sr-only"
                      aria-label={label(name) + " " + primitives[name]}
                      checked={selected === name}
                      onChange={() => {
                        select(name)
                        setMessage("")
                      }}
                    />
                    <span
                      style={{ backgroundColor: primitives[name] }}
                      className="block h-6 border peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring"
                    />
                    <span className="mt-1 block peer-checked:font-bold peer-checked:underline">
                      {name.split("-")[2] ?? label(name)}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </fieldset>
        <div className="mt-5 flex flex-wrap items-center gap-3 border-y py-4">
          <span
            className="size-14 border"
            style={{ backgroundColor: primitives[selected] }}
          />
          <div className="mr-auto">
            <strong>{label(selected)}</strong>
            <code className="block text-sm">--{selected}</code>
            <code>{primitives[selected]}</code>
          </div>
          {["--" + selected, primitives[selected]].map((value, i) => (
            <Button
              key={i}
              size="sm"
              variant="outline"
              type="button"
              onClick={() => copy(value)}
            >
              {i
                ? t("Copiar valor", "Copy value")
                : t("Copiar variable", "Copy variable")}
            </Button>
          ))}
        </div>
        <p role="status" className="text-sm">
          {message === "manual"
            ? t(
                "Selecciona el texto y copia manualmente.",
                "Select the text and copy manually."
              )
            : message && t("Copiado · ", "Copied · ") + message}
        </p>
      </div>
      <div
        id="color-roles"
        tabIndex={-1}
        className="mt-10 scroll-mt-6 border-t pt-8"
      >
        <h3 className="text-3xl font-semibold tracking-tight">
          {t("Roles semánticos", "Semantic Roles")}
        </h3>
        <p className="lcl-reading my-3">
          {t(
            "Consulta las asignaciones base sin cambiar el esquema de la página. La búsqueda usa los valores del esquema de la tabla.",
            "Inspect base mappings without changing the page scheme. Search uses values from the selected table scheme."
          )}
        </p>
        <details className="mb-4 text-sm">
          <summary className="cursor-pointer font-medium">
            {t(
              "Del valor base al color visible",
              "From base mapping to visible colour"
            )}
          </summary>
          <p className="lcl-reading mt-2">
            {t(
              "Button puede usar la variable privada --_hc-primary-fill al pulsar. Las capas translúcidas se mezclan con el fondo. En colores forzados, el navegador puede sustituir los colores definidos en CSS.",
              "A pressed Button can use the private --_hc-primary-fill variable. Translucent layers blend with their backdrop. In forced colours the browser can replace CSS colours."
            )}
          </p>
        </details>
        <fieldset className="mb-5 flex min-w-0 flex-wrap gap-5">
          <legend className="font-medium">
            {t("Esquema de la tabla", "Table colour scheme")}
          </legend>
          {["Light", "Dark"].map((value) => (
            <label key={value} className="flex items-center gap-2 py-2">
              <input
                type="radio"
                name="token-scheme"
                checked={scheme === value}
                onChange={() => setScheme(value)}
              />
              {value}
            </label>
          ))}
        </fieldset>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="find-role">
              {t(
                "Buscar por rol, uso, categoría, primitiva o valor",
                "Find by role, usage, category, primitive or value"
              )}
            </Label>
            <Input
              type="search"
              id="find-role"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="grid min-w-0 gap-2">
            <Label htmlFor="role-group">{t("Categoría", "Category")}</Label>
            <select
              id="role-group"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="min-h-9 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-sm"
            >
              <option value="">{t("Todas", "All")}</option>
              {inventory.roles.map((g) => (
                <option key={g.group} value={g.group}>
                  {titles[g.group]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="my-4 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite">
            {results.length
              ? t("Roles encontrados", "Matching roles") +
                " · " +
                results.reduce((n, g) => n + g.items.length, 0)
              : t(
                  "Sin resultados en este esquema. Prueba otro término o restablece los filtros.",
                  "No matches in this scheme. Try another term or reset filters."
                )}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setCategory("")
              setQuery("")
            }}
          >
            {t("Restablecer filtros", "Reset filters")}
          </Button>
        </div>
        {results.map(({ group, items }) => (
          <div key={group} className="border-t last:border-b">
            <h4 className="mb-3 bg-muted px-3 py-3 font-semibold">
              {titles[group]} · {items.length}
            </h4>
            <table className="w-full table-fixed text-left text-sm max-sm:block">
              <caption className="sr-only">{titles[group]}</caption>
              <thead className="max-sm:sr-only">
                <tr>
                  {[
                    t("Rol", "Role"),
                    "Standard " + scheme,
                    "High Contrast " + scheme,
                  ].map((s) => (
                    <th key={s} scope="col" className="pb-2">
                      {s}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-sm:block">
                {items.map((item) => (
                  <tr
                    key={item.name}
                    className="border-t max-sm:grid max-sm:grid-cols-2"
                  >
                    <th
                      scope="row"
                      className="col-span-2 py-3 pr-1 font-normal max-sm:pb-0"
                    >
                      <code className="block font-semibold">--{item.name}</code>
                      <span className="mt-1 block text-muted-foreground">
                        {t(item.usage[0], item.usage[1])}
                      </span>
                      <button
                        type="button"
                        className="min-h-7 cursor-pointer text-[var(--link-foreground)] underline underline-offset-4 hover:decoration-2"
                        aria-label={t("Copiar ", "Copy ") + "--" + item.name}
                        onClick={() => copy("--" + item.name)}
                      >
                        {message === "--" + item.name
                          ? t("Copiado", "Copied")
                          : t("Copiar", "Copy")}
                      </button>
                      {failure === "--" + item.name && (
                        <small className="block">
                          {t(
                            "Selecciona el nombre y cópialo manualmente.",
                            "Select the name and copy it manually."
                          )}
                        </small>
                      )}
                    </th>
                    {(scheme === "Light"
                      ? [item.standard, item.high]
                      : [item.dark, item.darkHigh]
                    ).map((source, i) => (
                      <td key={i} className="py-2 align-top">
                        <span
                          aria-hidden
                          className="mb-1 block font-medium sm:hidden"
                        >
                          {(i === 0 ? "Standard " : "High Contrast ") + scheme}
                        </span>
                        <Paint source={source} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
      <div className="grid gap-4 border-y bg-card p-5 text-card-foreground sm:p-8">
        <h4 className="font-semibold">
          {t(
            "Roles en uso con tus preferencias",
            "Roles in use with your preferences"
          )}
        </h4>
        <p>
          {t(
            "Usa Tab para localizar --ring en los tres controles. Compara --input en el campo y la casilla vacía con --selection al marcarla y --primary en el botón.",
            "Use Tab to find --ring on all three controls. Compare --input on the field and empty box with --selection when checked and --primary on the button."
          )}
        </p>
        <Label htmlFor="token-note">{t("Recordatorio", "Reminder")}</Label>
        <Input id="token-note" />
        <div className="flex flex-wrap items-center gap-5">
          <Label>
            <Checkbox
              checked={enabled}
              onCheckedChange={(v) => setEnabled(v === true)}
            />
            {t("Activo", "Enabled")}
          </Label>
          <Button onClick={() => setEnabled(!enabled)}>
            {enabled ? t("Desactivar", "Disable") : t("Activar", "Enable")}
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Badge variant="destructive">{t("Eliminar", "Delete")}</Badge>
        <code className="text-sm">
          --destructive-foreground / --destructive-surface
        </code>
      </div>
    </div>
  )
}

export function ContrastStudy() {
  const { t } = useLanguage()
  return (
    <>
      <p className="lcl-reading text-xl">
        {t(
          "¿Contra qué fondo se lee una marca cuando la casilla recibe el foco?",
          "Which background matters when a checked box receives focus?"
        )}
      </p>
      <p className="lcl-reading">
        {t(
          "Medir el azul contra el fondo de la página deja fuera la marca. Y medir solo la marca deja fuera el foco. En Checkbox, sigue las dos señales desde el centro hacia fuera.",
          "Measuring blue against the page misses the check mark. Measuring only the mark misses focus. In Checkbox, follow both signals from the centre out."
        )}
      </p>
      <figure className="grid gap-4 bg-card p-5 text-card-foreground @max-[22rem]/study:p-2 @min-[32rem]/study:grid-cols-[auto_1fr] @min-[32rem]/study:items-center @min-[32rem]/study:gap-10">
        <div
          aria-hidden
          className="m-4 grid size-20 place-items-center rounded-xl bg-[var(--selection)] text-5xl text-[var(--selection-foreground)] outline-4 outline-offset-8 outline-ring @max-[22rem]/study:size-14"
        >
          ✓
        </div>
        <figcaption className="grid gap-2">
          <strong>
            {t(
              "Esquema ampliado · reposo con foco",
              "Enlarged diagram · focused at rest"
            )}
          </strong>
          <span>
            {t("Interior · marca sobre relleno", "Inside · mark on fill")}
          </span>
          <code className="text-sm">--selection-foreground → --selection</code>
          <span>
            {t("Exterior · foco sobre tarjeta", "Outside · focus on card")}
          </span>
          <code className="text-sm">--ring → --card</code>
        </figcaption>
      </figure>
      <p className="lcl-reading">
        {t(
          "Sepia mantiene el valor dentro de la casilla y sitúa la respuesta al puntero alrededor. Al pulsar, la capa exterior cambia y hay que volver a comprobar qué toca el anillo.",
          "Sepia keeps the value inside the box and pointer feedback around it. On press, the outer layer changes, so the edges touching the ring must be checked again."
        )}
      </p>
      <Link className={link} href="/doc#checkbox">
        {t(
          "Comprobarlo con el teclado en Checkbox",
          "Check this with the keyboard in Checkbox"
        )}
      </Link>
      <h4 className="mt-3 text-xl font-semibold">
        {t(
          "Qué ocurrió al cambiar el fondo de Badge",
          "What happened when the Badge background changed"
        )}
      </h4>
      <p className="lcl-reading">
        {t(
          "En BR-C01 el texto de 12 px de Badge destructive registró 4:1 sobre una mezcla en Card blanca. Se corrigió el rol compartido y después se adoptó la superficie de la acción destructiva de Button. Con la misma tinta, el resultado cambió de nuevo.",
          "In BR-C01, 12 px destructive Badge text measured 4:1 on a blend over a white Card. The shared role was corrected, then Badge adopted Button’s destructive surface. With the same ink, the result changed again."
        )}
      </p>
      <figure>
        <div className="grid gap-3 @min-[32rem]/study:grid-cols-2">
          {[
            [
              "#f0e9e8",
              t("Mezcla intermedia", "Intermediate blend"),
              t("9,43", "9.43"),
            ],
            [
              "#f3d4ce",
              t("Superficie compartida", "Shared surface"),
              t("8,14", "8.14"),
            ],
          ].map(([bg, title, value]) => (
            <div key={bg} className="grid gap-1">
              <div
                className="p-5 text-3xl font-semibold"
                style={{ backgroundColor: bg, color: "#66261a" }}
              >
                {value}:1
              </div>
              <strong>{title}</strong>
              <code className="text-sm">#66261a / {bg}</code>
            </div>
          ))}
        </div>
        <figcaption className="mt-3 text-sm">
          {t(
            "Registro BR.1 · pares de color de dos revisiones. Las cifras son históricas y no cambian con tus preferencias.",
            "BR.1 record · colour pairs from two revisions. These historical figures stay fixed as preferences change."
          )}
        </figcaption>
      </figure>
      <p className="lcl-reading">
        {t(
          "Ambos pares superan la meta interna de 7:1 para texto en High Contrast. La decisión conservó una superficie compartida. Queda por investigar si las personas distinguen con la misma facilidad valor y foco durante la presión.",
          "Both pairs exceed the internal 7:1 High Contrast text target. The decision kept a shared surface. Whether people can distinguish value and focus as easily while pressing remains open."
        )}
      </p>
      <div>
        <a className={link} href="#research-accessibility-validation">
          {t("Consultar la evidencia", "Read the evidence")}
        </a>
      </div>
    </>
  )
}
export function PairEvidence() {
  const { t } = useLanguage()
  return (
    <>
      <h4 className="text-xl font-semibold">
        {t(
          "Checkbox · contraste de marca y foco",
          "Checkbox · mark and focus contrast"
        )}
      </h4>
      <p className="lcl-reading">
        {t(
          "PC.3.6b · 17 de diciembre de 2026. En Chrome local a 1280 × 900, Playwright marcó la primera casilla con Espacio y volvió con Tab. Comprobamos los estilos calculados del trazo, el relleno, el contorno y la tarjeta. Calculamos la luminancia relativa sRGB de cada par.",
          "PC.3.6b · 17 December 2026. In local Chrome at 1280 × 900, Playwright checked the first box with Space and returned with Tab. We verified computed styles for the stroke, fill, outline and card, then calculated relative sRGB luminance for each pair."
        )}
      </p>
      <table className="w-full table-fixed text-left text-sm">
        <caption className="pb-2 text-left">
          {t(
            "Registro histórico Light · foco de teclado, sin pulsación",
            "Historical Light record · keyboard focus, no active press"
          )}
        </caption>
        <thead>
          <tr>
            <th scope="col">{t("Par", "Pair")}</th>
            <th scope="col">Standard Light</th>
            <th scope="col">High Contrast Light</th>
          </tr>
        </thead>
        <tbody>
          {[
            t("Marca / relleno", "Mark / fill"),
            t("Anillo / tarjeta", "Ring / card"),
          ].map((pair) => (
            <tr key={pair} className="border-t">
              <th scope="row" className="py-3 text-left">
                {pair}
              </th>
              <td>{t("5,98", "5.98")}:1</td>
              <td>{t("11,30", "11.30")}:1</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="lcl-reading">
        {t(
          "Ambos pares superan las metas internas de señal funcional (3:1 y 4,5:1). Coinciden porque el azul y el blanco intercambian posiciones. La medición no cubre obstrucciones del foco, colores forzados ni reconocimiento con participantes.",
          "Both pairs exceed the internal functional signal targets (3:1 and 4.5:1). They match because blue and white trade places. This measurement excludes focus obstruction, forced colours and recognition by participants."
        )}
      </p>
      <h4 className="font-semibold">
        {t(
          "BR-C01 · Resultado técnico documentado",
          "BR-C01 · Documented technical result"
        )}
      </h4>
      <dl>
        {[
          [
            t("Revisión", "Revision"),
            t(
              "BR.1 · 15 de diciembre de 2026, base fc3f02a con cambios locales y ajuste posterior de Badge.",
              "BR.1 · 15 December 2026, base fc3f02a with local changes and subsequent Badge adjustment."
            ),
          ],
          [
            t("Método", "Method"),
            t(
              "Contraste por luminancia relativa sRGB de los colores CSS. La regresión automatizada con Playwright y axe comprueba el texto de Badge en Explore.",
              "Relative sRGB luminance of CSS colours. The Playwright and axe regression checks Badge text in Explore."
            ),
          ],
          [
            t("Condiciones", "Conditions"),
            t(
              "Badge destructive estático en reposo. Standard Light y High Contrast Light, con y sin Structured Clarity.",
              "Static destructive Badge at rest. Standard Light and High Contrast Light, with and without Structured Clarity."
            ),
          ],
          [
            t("Resultado", "Result"),
            t(
              "El par final registra 8,14:1. Supera las metas de texto normal de 4,5:1 y 7:1 en Light.",
              "The final pair measures 8.14:1. It exceeds the Light normal text targets of 4.5:1 and 7:1."
            ),
          ],
          [
            t("Límites", "Limits"),
            t(
              "El dato pertenece a Badge. No evalúa la marca de Checkbox, el foco, otros estados ni la comprensión. La conformidad global y la eficacia con participantes siguen sin establecerse.",
              "The figure belongs to Badge. It does not evaluate the Checkbox mark, focus, other states or comprehension. Overall conformance and effectiveness with participants remain unestablished."
            ),
          ],
        ].map(([key, value]) => (
          <div
            key={key}
            className="grid gap-2 border-t py-3 @min-[32rem]/study:grid-cols-[10rem_1fr]"
          >
            <dt className="font-semibold">{key}</dt>
            <dd className="lcl-reading">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
