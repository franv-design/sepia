import { writeFile } from "node:fs/promises"
import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"
import { readContrast, readGeometry } from "./browser-measurements.mjs"

const variants = ["default", "secondary", "destructive", "outline", "ghost", "link"]
const surfaces = ["paper", "neutral", "sand"]
const samples = ["adaptive", "maia"]
const states = ["Default", "Hover", "Active", "Disabled", "Focus-visible", "Hover Focus-visible", "Active Focus-visible"]
const heights = { xs: 24, sm: 32, default: 36, lg: 40, "icon-xs": 24, "icon-sm": 32, icon: 36, "icon-lg": 40 }

const specimen = (page, sample, state) =>
  page.locator(`[data-sample="${sample}"][data-preview="${state}"]`)
const live = (page, sample) =>
  page.locator(`[aria-labelledby="live"] [data-sample="${sample}"]:enabled`)
const select = (page, label, value) =>
  page.getByRole("combobox", { name: new RegExp("^" + label) }).selectOption(value)
const attach = async (info, name, data) => {
  const path = info.outputPath(name + ".json")
  await writeFile(path, JSON.stringify(data, null, 2))
  await info.attach(name, { contentType: "application/json", path })
}
const capture = async (info, name, locator) => {
  const path = info.outputPath(name + ".png")
  await locator.screenshot({ path })
  await info.attach(name, { contentType: "image/png", path })
}

test.beforeEach(async ({ page }) => {
  await page.goto("/lab/button")
  await expect(page.getByRole("heading", { name: "Button Interaction Lab" })).toBeVisible()
  await page.evaluate(async () => { await document.fonts.ready })
  await select(page, "Contenido", "both")
  await expect(live(page, "adaptive").locator("svg")).toHaveCount(2)
})

test("approved palette and effective contrast on each surface", async ({ page, browser }, info) => {
  const rows = []
  for (const surface of surfaces) {
    await select(page, "Superficie de comparación", surface)
    for (const variant of variants) {
      await select(page, "Variante", variant)
      for (const sample of samples) {
        for (const state of states) {
          const measurement = await specimen(page, sample, state).evaluate(readContrast)
          rows.push({ sample, variant, surface, state, ...measurement })
        }
      }
    }
  }
  await attach(info, "contrast", { browser: browser.version(), os: process.platform, rows })
  const approved = {
    default: [[0, 81, 143], [0, 101, 179], [245, 251, 255]],
    secondary: [[240, 225, 208], [223, 190, 154], [16, 10, 5]],
    destructive: [[228, 162, 149], [214, 112, 92], [16, 6, 4]],
    outline: [null, [240, 225, 208], [16, 10, 5]],
    link: [null, null, [0, 81, 143]],
  }
  for (const row of rows.filter(({ sample }) => sample === "adaptive")) {
    const { state, variant, surface, ratios, effective, computed } = row
    const id = `${variant}/${surface}/${state}`
    const [base, hover, ink] = approved[variant] ?? []
    if (state === "Disabled") {
      const contrast = { paper: 7.493, neutral: 7.188, sand: 6.758 }[surface]
      expect.soft(computed.opacity, id).toBe(1)
      expect.soft(effective.fill, id).toEqual(effective.outside)
      expect.soft(effective.text, id).toEqual([98, 82, 65])
      expect.soft(effective.icon, id).toEqual([98, 82, 65])
      expect.soft(ratios.text, id).toBeCloseTo(contrast, 2)
      expect.soft(ratios.icon, id).toBeCloseTo(contrast, 2)
      expect.soft(computed.borderStyle, id).toBe(variant === "link" ? "none" : "dashed")
      if (variant !== "link") expect.soft(ratios.borderOutside, id).toBeCloseTo(contrast, 2)
      continue
    }
    const pressed = state.startsWith("Active")
    const resting = state === "Default" || state === "Focus-visible"
    if (ink) {
      expect.soft(effective.fill, id).toEqual((resting ? base : hover) ?? effective.outside)
      expect.soft(effective.text, id).toEqual(variant === "link" && !resting ? [0, 101, 179] : ink)
    }
    expect.soft(ratios.text, id).toBeGreaterThanOrEqual(4.5)
    expect.soft(ratios.icon, id).toBeGreaterThanOrEqual(3)
    if (state.includes("Focus-visible")) expect.soft(ratios.focusOutside, id).toBeGreaterThanOrEqual(3)
    if (pressed) {
      if (variant === "link") expect.soft(computed.underline, id).toBe("2px")
      else expect.soft(computed.shadow, id).toContain("inset")
      if (variant === "outline") {
        expect.soft(computed.shadow, id).toBe(`${computed.border} 0px 2px 0px 0px inset`)
        expect.soft(ratios.borderOutside, id).toBeGreaterThanOrEqual(3)
      }
    }
  }
  await select(page, "Variante", "link")
  await select(page, "Contenido", "icon")
  const iconOnly = {}
  for (const state of states) {
    iconOnly[state] = await specimen(page, "adaptive", state).evaluate(readContrast)
  }
  await attach(info, "link-icon-only", iconOnly)
  await select(page, "Contenido", "both")
  await select(page, "Variante", "outline")
  await capture(info, "outline-sand-matrix", page.locator('[aria-labelledby="matrix"]'))
})

test("keeps Disabled content and geometry across Button variants and sizes", async ({ page }) => {
  const normal = specimen(page, "adaptive", "Default")
  const disabled = specimen(page, "adaptive", "Disabled")
  const signature = (button) => button.evaluate((node) => {
    const root = node.getBoundingClientRect()
    return [node, ...node.children].map((element) => {
      const rect = element.getBoundingClientRect()
      return [rect.x - root.x, rect.y - root.y, rect.width, rect.height, element.textContent]
    })
  })
  const historical = page.getByRole("checkbox", { name: "Colores históricos en Disabled" })
  const oldInk = ["rgb(0, 101, 179)", "rgb(124, 83, 39)", "rgb(187, 70, 47)", "rgb(124, 83, 39)", "rgb(98, 82, 65)", "rgb(98, 82, 65)"]
  for (const [index, variant] of variants.entries()) {
    await select(page, "Variante", variant)
    await historical.check()
    await expect(disabled).toHaveCSS("color", oldInk[index])
    await historical.uncheck()
    for (const [size, height] of Object.entries(heights)) {
      const iconOnly = size.startsWith("icon")
      await select(page, "Contenido", iconOnly ? "icon" : "both")
      await select(page, "Tamaño Maia", size)
      await expect(disabled).toBeDisabled()
      await expect(disabled).toHaveAccessibleName(await normal.getAttribute("aria-label") ?? await normal.innerText())
      await expect(disabled.locator("svg")).toHaveCount(iconOnly ? 1 : 2)
      await expect(disabled.locator("[data-label]")).toHaveCount(iconOnly ? 0 : 1)
      expect(await signature(disabled)).toEqual(await signature(normal))
      expect((await disabled.boundingBox()).height).toBe(height)
      const { computed, effective } = await disabled.evaluate(readContrast)
      expect(effective.icon).toEqual([98, 82, 65])
      expect(effective.text).toEqual([98, 82, 65])
      expect(computed.shadow).toBe("none")
      if (variant === "link") {
        expect(computed.borderStyle).toBe("none")
        if (!iconOnly) await expect(disabled.locator("[data-label]")).toHaveCSS("text-decoration-line", "none")
      }
    }
  }
  await page.emulateMedia({ forcedColors: "active" })
  for (const variant of variants) {
    await select(page, "Variante", variant)
    const { ink, stroke, border, borderStyle, opacity } = (await disabled.evaluate(readContrast)).computed
    expect(stroke).toBe(ink)
    expect(opacity).toBe(1)
    expect(borderStyle).toBe(variant === "link" ? "none" : "dashed")
    if (variant !== "link") expect(border).toBe(ink)
  }
})

test("004D.1 depth reaches the painted perimeter", async ({ page }, info) => {
  const rows = []
  for (const variant of variants.filter((name) => name !== "link")) {
    await select(page, "Variante", variant)
    const active = specimen(page, "adaptive", "Active")
    const measurement = await active.evaluate(readContrast)
    const png = await active.screenshot({ scale: "css", style: "nextjs-portal { display: none; }" })
    const scan = await page.evaluate(async (data) => {
      const bitmap = new Image()
      bitmap.src = `data:image/png;base64,${data}`
      await bitmap.decode()
      const canvas = document.createElement("canvas")
      canvas.width = bitmap.width
      canvas.height = bitmap.height
      const ctx = canvas.getContext("2d")
      ctx.drawImage(bitmap, 0, 0)
      return Array.from({ length: 5 }, (_, y) =>
        [...ctx.getImageData(Math.floor(bitmap.width / 2), y, 1, 1).data].slice(0, 3))
    }, png.toString("base64"))
    // At a fractional top coordinate the locator screenshot can include one row above the face.
    const start = scan[0].every((channel, index) => channel === measurement.effective.outside[index]) ? 1 : 0
    const pixels = scan.slice(start, start + 4)
    const widths = {}
    for (const state of ["Default", "Hover", "Active", "Disabled", "Active Focus-visible"]) {
      widths[state] = await specimen(page, "adaptive", state).evaluate((node) => ({
        native: getComputedStyle(node).borderTopWidth,
        face: getComputedStyle(node, "::before").borderTopWidth,
      }))
    }
    rows.push({ variant, widths, pixels, ...measurement })
    expect.soft(pixels[0], variant).toEqual(pixels[1])
    if (variant === "outline") {
      expect.soft(pixels.slice(0, 3), variant).toEqual(Array(3).fill(measurement.effective.border))
      expect.soft(pixels[3], variant).toEqual(measurement.effective.fill)
    } else {
      expect.soft(pixels[2], variant).toEqual(measurement.effective.fill)
      expect.soft(pixels[0], variant).not.toEqual(pixels[2])
    }
    for (const [state, { native, face }] of Object.entries(widths)) {
      expect.soft(native, `${variant}/${state}`).toBe("1px")
      expect.soft(face, `${variant}/${state}`).toBe(variant === "outline" || state === "Disabled" ? "1px" : "0px")
    }
    const button = live(page, "adaptive")
    await button.hover()
    const resting = await button.evaluate(readGeometry)
    await page.mouse.down()
    const pressed = await button.evaluate(readGeometry)
    await page.mouse.up()
    expect.soft(pressed.active, variant).toBe(true)
    expect.soft(pressed.rect, variant).toEqual(resting.rect)
    expect.soft(pressed.hits, variant).toEqual(resting.hits)
    expect.soft(pressed.label, variant).toEqual({ ...resting.label, y: resting.label.y + 1 })
    expect.soft(pressed.icons, variant).toEqual(resting.icons.map((icon) => ({ ...icon, y: icon.y + 1 })))
    if (variant === "default" || variant === "outline") {
      const candidate = page.locator('[aria-label="Matriz de Adaptive Candidate"]')
      await capture(info, `004D1-${variant}-matrix`, candidate)
    }
  }
  await attach(info, "004D1-perimeter", rows)

  await select(page, "Variante", "default")
  await page.emulateMedia({ reducedMotion: "reduce" })
  const button = live(page, "adaptive")
  await button.hover()
  const resting = await button.evaluate(readGeometry)
  await page.mouse.down()
  const pressed = await button.evaluate(readGeometry)
  expect(pressed.label).toEqual(resting.label)
  expect(pressed.icons).toEqual(resting.icons)
  expect((await button.evaluate(readContrast)).computed.shadow).toContain("inset")
  await page.mouse.up()
})

test("Maia sizes, icon alignment and live hit area", async ({ page }, info) => {
  const rows = []
  for (const variant of variants) {
    await select(page, "Variante", variant)
    for (const [size, height] of Object.entries(heights)) {
      const iconOnly = size.startsWith("icon")
      await select(page, "Contenido", iconOnly ? "icon" : "both")
      await select(page, "Tamaño Maia", size)
      const readings = {}
      for (const sample of samples) {
        const button = live(page, sample)
        await button.scrollIntoViewIfNeeded()
        await expect(button).toHaveAccessibleName(/.+/)
        expect.soft(await button.locator("svg:not([aria-hidden=true])").count()).toBe(0)
        readings[sample] = {
          live: await button.evaluate(readGeometry),
          resting: await specimen(page, sample, "Default").evaluate(readGeometry),
          pressed: await specimen(page, sample, "Active").evaluate(readGeometry),
        }
      }
      rows.push({ variant, size, readings })
      const { adaptive, maia } = readings
      const id = `${variant}/${size}`
      expect.soft(adaptive.live.rect.height, id).toBe(height)
      expect.soft(adaptive.live.rect.width, id).toBeGreaterThanOrEqual(iconOnly ? height : 24)
      if (iconOnly) expect.soft(adaptive.live.rect.width, id).toBe(height)
      expect.soft(adaptive.live.hits, id).toEqual(maia.live.hits)
      expect.soft(adaptive.live.hits[4], id).toBe(true)
      expect.soft(adaptive.live.typography, id).toEqual(maia.live.typography)
      expect.soft(adaptive.live.gapAndPadding, id).toEqual(maia.live.gapAndPadding)
      expect.soft(adaptive.live.font, id).toMatch(/Atkinson/i)
      expect.soft(adaptive.live.fontLoaded, id).toBe(true)
      expect.soft(adaptive.pressed.translate, id).toBe("none")
      expect.soft(maia.pressed.translate, id).toBe("0px 1px")
      for (const key of ["width", "height"]) {
        expect.soft(adaptive.pressed.rect[key], id).toBe(adaptive.resting.rect[key])
      }
      const relativeCenter = (reading, item) => item.y + item.height / 2 - reading.rect.y
      const contents = (reading) => [reading.label, ...reading.icons].filter(Boolean)
      contents(adaptive.resting).forEach((item, index) => {
        const pressed = contents(adaptive.pressed)[index]
        const baseline = contents(maia.resting)[index]
        expect.soft(relativeCenter(adaptive.resting, item), id).toBeCloseTo(relativeCenter(maia.resting, baseline), 1)
        expect.soft(relativeCenter(adaptive.pressed, pressed) - relativeCenter(adaptive.resting, item), id)
          .toBeCloseTo(variant === "link" && !iconOnly ? 0 : 1, 1)
      })
    }
  }
  await attach(info, "sizes", rows)
})

test("pointer and keyboard activation, disabled and focus combinations", async ({ page }, info) => {
  const rows = []
  for (const sample of samples) {
    const button = live(page, sample)
    const group = button.locator("..")
    const disabled = group.getByRole("button", { name: /No disponible/ })
    const count = group.locator("../output")
    await button.scrollIntoViewIfNeeded()
    await group.focus()
    await page.keyboard.press("Tab")
    await expect(button).toBeFocused()
    const base = await button.evaluate(readGeometry)
    await button.hover()
    const hover = await button.evaluate(readGeometry)
    await page.keyboard.down("Space")
    const keyboardPress = await button.evaluate(readGeometry)
    await page.keyboard.up("Space")
    await expect(count).toHaveText("Activaciones: 1")
    await page.keyboard.press("Enter")
    await expect(count).toHaveText("Activaciones: 2")
    await page.mouse.down()
    if (sample === "maia") await expect.poll(async () => (await button.evaluate(readGeometry)).translate).toBe("0px 1px")
    const pointerPress = await button.evaluate(readGeometry)
    await page.mouse.up()
    await expect(count).toHaveText("Activaciones: 3")
    await expect(disabled).toBeDisabled()
    const box = await disabled.boundingBox()
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    await disabled.evaluate((node) => { node.focus(); node.click() })
    await expect(disabled).not.toBeFocused()
    await expect(count).toHaveText("Activaciones: 3")
    await button.focus()
    await page.keyboard.press("Tab")
    await expect(disabled).not.toBeFocused()
    rows.push({ sample, base, hover, keyboardPress, pointerPress })
    expect(hover.focus).toBe(true)
    expect(keyboardPress.focus).toBe(true)
    expect(keyboardPress.active).toBe(true)
    expect(pointerPress.active).toBe(true)
    expect(pointerPress.neighbor).toEqual(hover.neighbor)
    if (sample === "adaptive") {
      expect(pointerPress.rect).toEqual(hover.rect)
      expect(pointerPress.hits).toEqual(hover.hits)
      expect(pointerPress.label.y - hover.label.y).toBe(1)
      pointerPress.icons.forEach((icon, index) => expect(icon.y - hover.icons[index].y).toBe(1))
      expect(keyboardPress.outline).toEqual(base.outline)
    } else {
      expect(pointerPress.rect.y - hover.rect.y).toBe(1)
    }
  }
  await attach(info, "interactions", rows)

  const action = page.locator('[aria-labelledby="hierarchy"]').getByRole("button", { name: /Mostrar detalles/ })
  await expect(action).toHaveJSProperty("tagName", "BUTTON")
  await action.focus()
  await page.keyboard.press("Space")
  await page.keyboard.press("Enter")
  await expect(page.getByText("Acción simulada: Mostrar detalles. Activaciones: 2.")).toBeVisible()
  const link = page.getByRole("link", { name: "Ir a la inspección" })
  await link.focus()
  await page.keyboard.press("Space")
  expect(page.url()).not.toContain("#inspection")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/#inspection$/)

  await page.goto("/doc")
  const slot = page.locator("#formulario").getByRole("link", { name: "Volver al inicio" })
  await expect(slot).toHaveJSProperty("tagName", "A")
  await expect(slot).toHaveAttribute("data-slot", "button")
  await slot.focus()
  await page.keyboard.press("Space")
  expect(page.url()).not.toContain("#playground-start")
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/#playground-start$/)
})

test("historical characterization: original 004C hierarchy at 320 CSS px", async ({ page }, info) => {
  await page.getByLabel("Reproducir la composición original de 004C").check()
  const rows = []
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 900 })
    for (const content of ["both", "long"]) {
      await select(page, "Contenido", content)
      for (const size of ["xs", "sm", "default", "lg"]) {
        await select(page, "Tamaño Maia", size)
        for (const [zoom, spacing] of [[false, false], [true, false], [false, true], [true, true]]) {
          await page.getByLabel(/Texto al 200%/).setChecked(zoom)
          await page.getByLabel(/Espaciado de texto personalizado/).setChecked(spacing)
          const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth)
          for (const sample of samples) {
            rows.push({ width, content, size, zoom, spacing, sample, pageWidth,
              ...await live(page, sample).evaluate(readGeometry) })
          }
          const historicalOverflow = width === 320 && zoom && spacing
          expect.soft(pageWidth, `${width}/${content}/${size}/${zoom}/${spacing}`).toBe(historicalOverflow ? 339 : width)
        }
      }
    }
  }
  await attach(info, "text-and-reflow", rows)
  await attach(info, "root-overflow", await page.evaluate(() => [...document.querySelectorAll("main *")]
    .filter((node) => !node.closest('[data-matrix-viewport], [aria-labelledby="live"]') && node.getBoundingClientRect().right > innerWidth)
    .map((node) => ({ tag: node.tagName, text: node.textContent.slice(0, 100), right: node.getBoundingClientRect().right }))))
  await capture(info, "320-long-label", page.locator('[aria-labelledby="live"]'))
  await page.evaluate(() => window.scrollTo(0, document.querySelector("#hierarchy").getBoundingClientRect().top + scrollY - 30))
  const path = info.outputPath("320-reflow.png")
  await page.screenshot({ path })
  await info.attach("320-reflow", { contentType: "image/png", path })
})

test("axe scan and focus under clipping, forced colors and reduced motion", async ({ page }, info) => {
  const axe = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze()
  await attach(info, "axe", { violations: axe.violations, incomplete: axe.incomplete, passes: axe.passes.map(({ id }) => id) })
  const track = page.getByRole("group", { name: "Controles próximos del candidato" })
  const first = track.getByRole("button", { name: "Primero" })
  const second = track.getByRole("button", { name: "Segundo" })
  const clip = page.getByLabel(/Recortar el indicador/)
  const reserve = page.getByLabel(/Reservar espacio/)
  await clip.focus()
  await page.keyboard.press("Tab")
  await expect(first).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(second).toBeFocused()
  await page.keyboard.press("Shift+Tab")
  await expect(first).toBeFocused()
  await capture(info, "focus-neighbors", page.locator('[aria-labelledby="focus-check"]'))
  await reserve.uncheck()
  await clip.check()
  await page.keyboard.press("Tab")
  await expect(first).toBeFocused()
  await capture(info, "focus-clipped", page.locator('[aria-labelledby="focus-check"]'))
  await reserve.check()
  await clip.uncheck()
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" })
  await page.keyboard.press("Tab")
  await expect(first).toBeFocused()
  const resting = await first.evaluate(readGeometry)
  await page.keyboard.down("Space")
  const pressed = await first.evaluate(readGeometry)
  const forcedFace = await first.evaluate((node) => {
    const style = getComputedStyle(node, "::before")
    return { width: style.borderTopWidth, style: style.borderTopStyle, shadow: style.boxShadow }
  })
  await attach(info, "forced-and-reduced", { resting, pressed, contrast: await first.evaluate(readContrast) })
  await capture(info, "forced-colors-pressed", page.locator('[aria-labelledby="focus-check"]'))
  await page.keyboard.up("Space")
  const reportedNodes = axe.violations.flatMap(({ id, nodes }) =>
    nodes.map(({ target }) => ({ id, selector: target.join(" ") })))
  // The new Maia comparison exposes the existing Destructive finding B004C-01 to axe.
  expect(reportedNodes).toEqual([
    { id: "color-contrast", selector: expect.stringContaining('[data-resilience="maia"]') },
  ])
  expect(resting.outline[0]).toBe("solid")
  expect(pressed.outline).toEqual(resting.outline)
  expect(pressed.label).toEqual(resting.label)
  expect(pressed.transition).toBe("none")
  expect(forcedFace).toEqual({ width: "1px", style: "solid", shadow: "none" })
})

test.describe("touch emulation", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

  test("touch starts and releases press without moving the target", async ({ page }, info) => {
    const button = live(page, "adaptive")
    await button.scrollIntoViewIfNeeded()
    const before = await button.evaluate(readGeometry)
    const { x, y, width, height } = before.rect
    const session = await page.context().newCDPSession(page)
    const touchPoints = [{ x: x + width / 2, y: y + height / 2 }]
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints })
    await expect(button).toHaveAttribute("data-touch-pressed", "")
    const pressed = await button.evaluate(readGeometry)
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
    await expect(button).not.toHaveAttribute("data-touch-pressed")
    await expect(button.locator("../../output")).toHaveText("Activaciones: 1")
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints })
    await expect(button).toHaveAttribute("data-touch-pressed", "")
    await session.send("Input.dispatchTouchEvent", { type: "touchCancel", touchPoints: [] })
    await expect(button).not.toHaveAttribute("data-touch-pressed")
    await expect(button.locator("../../output")).toHaveText("Activaciones: 1")
    await attach(info, "touch", { before, pressed })
    expect(pressed.rect).toEqual(before.rect)
    expect(pressed.hits).toEqual(before.hits)
    expect(pressed.label.y - before.label.y).toBe(1)
  })
})
