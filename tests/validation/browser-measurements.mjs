export function readGeometry(node) {
  function box(element) {
    const { x, y, width, height } = element.getBoundingClientRect()
    return { x, y, width, height }
  }

  const rect = box(node)
  const style = getComputedStyle(node)
  const label = node.querySelector("[data-label]")
  const viewport = node.closest("[data-matrix-viewport]") ?? node.parentElement
  const hits = [1, rect.width / 2, rect.width - 1].flatMap((x) =>
    [1, rect.height / 2, rect.height - 1].map((y) =>
      node.contains(document.elementFromPoint(rect.x + x, rect.y + y))
    )
  )

  return {
    rect,
    neighbor: node.nextElementSibling ? box(node.nextElementSibling) : null,
    label: label ? box(label) : null,
    icons: [...node.querySelectorAll("svg")].map(box),
    hits,
    centered24: [-11.9, 0, 11.9].every((x) => [-11.9, 0, 11.9].every((y) =>
      node.contains(document.elementFromPoint(rect.x + rect.width / 2 + x, rect.y + rect.height / 2 + y))
    )),
    font: style.fontFamily,
    fontLoaded: [...document.fonts].some((face) => style.fontFamily.includes(face.family) && face.status === "loaded"),
    typography: [style.fontSize, style.fontWeight, style.lineHeight, style.letterSpacing],
    gapAndPadding: [style.columnGap, style.paddingLeft, style.paddingRight],
    labelTypography: label ? [getComputedStyle(label).fontSize, getComputedStyle(label).lineHeight,
      getComputedStyle(label).letterSpacing, getComputedStyle(label).wordSpacing] : null,
    overflow: viewport.scrollWidth - viewport.clientWidth,
    focus: node.matches(":focus-visible"),
    active: node.matches(":active"),
    touch: node.hasAttribute("data-touch-pressed"),
    outline: [style.outlineStyle, style.outlineWidth, style.outlineColor, style.outlineOffset],
    transition: style.transitionProperty,
    translate: style.translate,
  }
}

export function readContrast(node) {
  const style = getComputedStyle(node)
  const pseudo = getComputedStyle(node, "::before")
  const face = pseudo.content === "none" ? style : pseudo
  const surface = getComputedStyle(node.closest("[data-surface]")).backgroundColor
  const icon = node.querySelector("svg")
  const label = node.querySelector("[data-label]")
  const ink = label ? getComputedStyle(label).color : style.color
  const stroke = icon ? getComputedStyle(icon).stroke : null
  const opacity = Number(style.opacity)
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  const layer = canvas.cloneNode().getContext("2d")
  const shadow = face.boxShadow
  const inset = shadow.includes("inset") ? shadow.match(/^[a-z-]+\([^)]+\)/i)?.[0] : null
  const ring = style.outlineStyle === "solid"
    ? style.outlineColor
    : style.boxShadow.match(/^[a-z-]+\([^)]+\)/i)?.[0]

  function painted(...colors) {
    layer.clearRect(0, 0, 1, 1)
    ctx.clearRect(0, 0, 1, 1)
    ctx.fillStyle = surface
    ctx.fillRect(0, 0, 1, 1)
    for (const color of colors.filter(Boolean)) {
      layer.fillStyle = color
      layer.fillRect(0, 0, 1, 1)
    }
    ctx.globalAlpha = opacity
    ctx.drawImage(layer.canvas, 0, 0)
    ctx.globalAlpha = 1
    return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }

  function luminance(rgb) {
    return rgb.reduce((sum, channel, index) => {
      const srgb = channel / 255
      const linear = srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
      return sum + linear * [0.2126, 0.7152, 0.0722][index]
    }, 0)
  }

  function ratio(a, b) {
    const values = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return (values[0] + 0.05) / (values[1] + 0.05)
  }

  const outside = painted()
  const fill = painted(face.backgroundColor)
  const text = painted(face.backgroundColor, ink)
  const iconPixels = stroke ? painted(face.backgroundColor, stroke) : null
  // Maia clips its fill inside the border. The lab pseudo-element paints under it.
  const border = painted(face === style ? null : face.backgroundColor, face.borderTopColor)
  const focus = ring ? painted(ring) : null

  return {
    computed: {
      ink, stroke, surface, background: face.backgroundColor, border: face.borderTopColor,
      borderStyle: face.borderTopStyle, opacity, shadow, ring,
      underline: label ? getComputedStyle(label).textDecorationThickness : null,
    },
    effective: { outside, fill, text, icon: iconPixels, border, focus },
    ratios: {
      text: ratio(text, fill),
      icon: iconPixels ? ratio(iconPixels, fill) : null,
      fillOutside: ratio(fill, outside),
      borderOutside: ratio(border, outside),
      borderInside: ratio(border, fill),
      focusOutside: focus ? ratio(focus, outside) : null,
      insetFill: inset ? ratio(painted(face.backgroundColor, inset), fill) : null,
    },
  }
}
