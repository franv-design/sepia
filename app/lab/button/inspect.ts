export type Reading = {
  title: string
  rows: [name: string, value: string][]
}

function luminance(color: string) {
  const channels = /^rgb\(([\d.]+), ([\d.]+), ([\d.]+)\)$/.exec(color)
  if (!channels) return undefined

  return [0.2126, 0.7152, 0.0722].reduce((total, weight, index) => {
    const channel = Number(channels[index + 1]) / 255
    const linear =
      channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    return total + weight * linear
  }, 0)
}

function ratio(first: string, second: string) {
  const a = luminance(first)
  const b = luminance(second)
  if (a === undefined || b === undefined) return "No calculado"

  return ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2) + ":1"
}

function measureContent(node: HTMLButtonElement): Reading["rows"] {
  const box = node.getBoundingClientRect()
  const content = [...node.children].map((child) =>
    child.getBoundingClientRect()
  )
  const rows: Reading["rows"] = []

  for (const [index, child] of [...node.children].entries()) {
    const rect = content[index]
    const label = child.hasAttribute("data-label")
    const y = rect.top + rect.height / 2 - (box.top + box.height / 2)
    rows.push([
      label
        ? "Caja de la etiqueta · ancho × alto / centro Y"
        : "Caja del icono · ancho × alto / centro Y",
      `${rect.width.toFixed(2)} × ${rect.height.toFixed(2)} / ${y.toFixed(2)} CSS px`,
    ])
    if (label) {
      const style = getComputedStyle(child)
      rows.push(
        ["Fuente y peso", `${style.fontFamily} · ${style.fontWeight}`],
        ["Tamaño / interlineado", `${style.fontSize} / ${style.lineHeight}`],
        [
          "Espaciado de letras / palabras",
          `${style.letterSpacing} / ${style.wordSpacing}`,
        ]
      )
    }
  }

  const extendsOutside = content.some(
    (rect) =>
      rect.top < box.top ||
      rect.bottom > box.bottom ||
      rect.left < box.left ||
      rect.right > box.right
  )
  const viewport = node.closest<HTMLElement>("[data-matrix-viewport]")
  rows.push(
    ["Contenido fuera de la caja", extendsOutside ? "Sí" : "No"],
    [
      "Matriz con desplazamiento horizontal",
      viewport && viewport.scrollWidth > viewport.clientWidth ? "Sí" : "No",
    ]
  )
  return rows
}

export function inspect(node: HTMLButtonElement, title: string): Reading {
  const root = getComputedStyle(node)
  const face =
    node.dataset.sample === "maia" ? root : getComputedStyle(node, "::before")
  const surface = node.closest<HTMLElement>("[data-surface]")
  const background = surface ? getComputedStyle(surface).backgroundColor : ""
  const { width, height } = node.getBoundingClientRect()
  const canCompare =
    root.opacity === "1" && !matchMedia("(forced-colors: active)").matches
  const textBackground =
    face.backgroundColor === "rgba(0, 0, 0, 0)"
      ? background
      : face.backgroundColor
  const hasOutline = root.outlineStyle !== "none" && root.outlineWidth !== "0px"
  const innerAdjacentColor =
    face.borderTopWidth !== "0px" && face.borderTopColor !== "rgba(0, 0, 0, 0)"
      ? face.borderTopColor
      : textBackground
  const label = node.querySelector("[data-label]")
  const labelStyle = label && getComputedStyle(label)
  const icon = node.querySelector("svg")
  const iconStroke = icon && getComputedStyle(icon).stroke
  const underline = [root, labelStyle].find((style) =>
    style?.textDecorationLine.includes("underline")
  )

  return {
    title,
    rows: [
      [
        "Caja del navegador",
        width.toFixed(2) + " × " + height.toFixed(2) + " CSS px",
      ],
      ...measureContent(node),
      ["Gap", root.columnGap],
      [
        "Padding horizontal · inicio / fin",
        root.paddingInlineStart + " / " + root.paddingInlineEnd,
      ],
      [
        "Fondo de muestra / superficie",
        face.backgroundColor + " / " + background,
      ],
      ...(labelStyle ? [["Texto", labelStyle.color] as [string, string]] : []),
      ...(iconStroke ? [["Trazo del icono", iconStroke] as [string, string]] : []),
      ...(node.dataset.variant === "link"
        ? ([
            [
              "Subrayado",
              underline?.textDecorationThickness ?? "Sin subrayado",
            ],
          ] as [string, string][])
        : []),
      [
        "Borde",
        [face.borderWidth, face.borderStyle, face.borderColor].join(" · "),
      ],
      [
        "Outline",
        hasOutline
          ? [
              root.outlineWidth,
              root.outlineColor,
              "offset " + root.outlineOffset,
            ].join(" · ")
          : "Sin outline",
      ],
      [
        "Sombra",
        [face.boxShadow, root.boxShadow]
          .filter(
            (value, index, list) =>
              value !== "none" && list.indexOf(value) === index
          )
          .join(" / ") || "Sin sombra",
      ],
      ["Opacidad del control", root.opacity],
      [
        "Padding vertical · inicio / fin",
        root.paddingBlockStart + " / " + root.paddingBlockEnd,
      ],
      ["Traslación / transform", root.translate + " / " + root.transform],
      ...(labelStyle
        ? [["Texto / fondo · cálculo", canCompare ? ratio(labelStyle.color, textBackground) : "No calculado"] as [string, string]]
        : []),
      ...(iconStroke
        ? [["Icono / fondo · cálculo", canCompare ? ratio(iconStroke, textBackground) : "No calculado"] as [string, string]]
        : []),
      [
        "Borde / superficie · cálculo",
        canCompare && face.borderTopWidth !== "0px"
          ? ratio(face.borderTopColor, background)
          : "No calculado",
      ],
      [
        "Outline / superficie · cálculo",
        canCompare && hasOutline
          ? ratio(root.outlineColor, background)
          : "No calculado",
      ],
      [
        "Outline / adyacencia interior · cálculo",
        canCompare && hasOutline && root.outlineOffset === "0px"
          ? ratio(root.outlineColor, innerAdjacentColor)
          : "No calculado",
      ],
    ],
  }
}
