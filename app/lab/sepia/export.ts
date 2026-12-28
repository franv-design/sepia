import type { Config } from "./config"

async function raster(svg: Blob, c: Config) {
  const url = URL.createObjectURL(svg)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement("canvas")
    canvas.width = c.width
    canvas.height = c.height
    const ctx = canvas.getContext("2d")
    if (!ctx) throw Error()
    ctx.drawImage(image, 0, 0)
    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject()))
    )
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function download(format: string, c: Config, node: SVGSVGElement) {
  let file = new Blob([JSON.stringify(c, null, 2)], {
    type: "application/json",
  })
  if (format !== "JSON") {
    const copy = node.cloneNode(true) as SVGSVGElement
    copy.removeAttribute("style")

    for (const el of copy.querySelectorAll("[fill],stop")) {
      const attribute = el.tagName === "stop" ? "stop-color" : "fill"
      const value = el.getAttribute(attribute)
      if (!value?.startsWith("var(")) continue
      const color = getComputedStyle(node)
        .getPropertyValue(value.slice(4, -1))
        .trim()
      if (!/^#[a-f0-9]{6}$/i.test(color)) throw Error()
      el.setAttribute(attribute, color)
    }
    file = new Blob([new XMLSerializer().serializeToString(copy)], {
      type: "image/svg+xml",
    })
    if (format === "PNG") file = await raster(file, c)
  }
  const link = document.createElement("a")
  link.href = URL.createObjectURL(file)
  link.download = `sepia-${c.preset.toLowerCase()}-${c.seed}-${c.width}x${c.height}.${format.toLowerCase()}`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
