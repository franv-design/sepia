// The canvas converts CSS colors to sRGB and composites transparency before measuring.
export function contrast(
  context: CanvasRenderingContext2D,
  ink: string,
  ...surfaces: string[]
) {
  function luminance(colors: string[]) {
    context.clearRect(0, 0, 1, 1)
    for (const color of colors) {
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
    }
    const pixel = context.getImageData(0, 0, 1, 1).data
    return [0.2126, 0.7152, 0.0722].reduce((sum, weight, index) => {
      const value = pixel[index] / 255
      return (
        sum +
        weight *
          (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
      )
    }, 0)
  }
  const a = luminance(surfaces)
  const b = luminance([...surfaces, ink])
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  return (Math.floor(ratio * 100) / 100).toFixed(2) + ":1"
}

export function inspectControl(node: HTMLElement, host: HTMLElement) {
  const css = getComputedStyle(node)
  const background = getComputedStyle(host).backgroundColor
  const error = node
    .closest('[data-slot="field"]')
    ?.querySelector('[data-slot="field-error"]')
  const errorStyle = error ? getComputedStyle(error) : undefined
  const { width, height } = node.getBoundingClientRect()
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const context = canvas.getContext("2d", { willReadFrequently: true })
  const placeholder = node.hasAttribute("data-placeholder")
    ? css.color
    : getComputedStyle(node, "::placeholder").color
  const name =
    node instanceof HTMLInputElement ||
    node instanceof HTMLTextAreaElement ||
    node instanceof HTMLButtonElement
      ? [...(node.labels ?? [])]
          .map((label) => label.textContent?.trim())
          .join(" ")
      : ""
  const canMeasure =
    context &&
    css.opacity === "1" &&
    !matchMedia("(forced-colors: active)").matches
  return [
    ["Dimensiones", `${width.toFixed(1)} × ${height.toFixed(1)} CSS px`],
    ["Tipografía", `${css.fontFamily} · ${css.fontSize}/${css.lineHeight}`],
    ["Padding y radio", `${css.padding} · ${css.borderRadius}`],
    ["Superficie y texto", `${css.backgroundColor} · ${css.color}`],
    ["Contorno", `${css.borderTop} · opacidad ${css.opacity}`],
    [
      "Foco y sombra",
      `${css.outline} · offset ${css.outlineOffset} · ${css.boxShadow}`,
    ],
    ["Nombre asociado", name],
    [
      "Rol",
      node.getAttribute("role") ??
        (node instanceof HTMLInputElement && node.type === "password"
          ? "input password"
          : "textbox"),
    ],
    [
      "Estados",
      [
        node.matches(":disabled") && "disabled",
        node.matches("[readonly]") && "read-only",
        node.matches("[required], [aria-required=true]") && "required",
        node.matches("[aria-invalid=true]") && "invalid",
        node.matches(":focus") && "focus",
        node.matches(":focus-visible") && "focus-visible",
        node.getAttribute("aria-expanded") !== null &&
          "expanded=" + node.getAttribute("aria-expanded"),
      ]
        .filter(Boolean)
        .join(" · ") || "habilitado",
    ],
    [
      "Contraste de texto / fondo",
      canMeasure
        ? contrast(context, css.color, background, css.backgroundColor)
        : "Sin medición",
    ],
    [
      "Contraste del placeholder / fondo",
      canMeasure &&
      (node.hasAttribute("data-placeholder") ||
        node.matches(":placeholder-shown"))
        ? contrast(context, placeholder, background, css.backgroundColor)
        : "Sin medición",
    ],
    [
      "Contraste de borde / anfitrión",
      canMeasure
        ? contrast(context, css.borderTopColor, background)
        : "Sin medición",
    ],
    [
      "Contraste de borde / interior",
      canMeasure
        ? contrast(context, css.borderTopColor, background, css.backgroundColor)
        : "Sin medición",
    ],
    [
      "Contraste de outline / anfitrión",
      canMeasure && css.outlineStyle !== "none"
        ? contrast(context, css.outlineColor, background)
        : "Sin medición",
    ],
    [
      "Contraste de mensaje / anfitrión",
      context && errorStyle && !matchMedia("(forced-colors: active)").matches
        ? contrast(context, errorStyle.color, background)
        : "Sin medición",
    ],
    [
      "Roles locales",
      [
        "input",
        "foreground",
        "background",
        "muted",
        "muted-foreground",
        "ring",
        "disabled-foreground",
        "disabled-border",
        "form-error-border",
        "form-error-foreground",
      ]
        .map((token) => [token, css.getPropertyValue("--" + token).trim()])
        .filter(([, value]) => value)
        .map(([token, value]) => `--${token} ${value}`)
        .join(" · "),
    ],
  ]
}
