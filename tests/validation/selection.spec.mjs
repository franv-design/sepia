import { expect, test } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"
import { readGeometry } from "./browser-measurements.mjs"

test.use({ actionTimeout: 8000 })

const live = (page) => page.locator('article[data-variant="layer"]').first()
const isolated = (page) => page.getByLabel("Composición").selectOption("isolated")

async function paint(control) {
  return control.evaluate((node) => {
    const style = getComputedStyle(node)
    const layer = getComputedStyle(node.parentElement, "::before")
    return {
      face: [style.backgroundColor, style.borderColor, style.color],
      indicator: [...node.querySelectorAll("span,svg")].map((child) => {
        const computed = getComputedStyle(child)
        return [computed.backgroundColor, computed.color, computed.display, computed.translate]
      }),
      outline: [style.outlineWidth, style.outlineStyle, style.outlineOffset, style.outlineColor],
      layer: [layer.backgroundColor, layer.opacity, layer.inset, layer.borderRadius, layer.pointerEvents],
    }
  })
}

test.beforeEach(async ({ page }) => {
  await page.goto("/lab/selection")
  await expect(page.getByRole("heading", { name: "Selection Lab" })).toBeVisible()
})

test("preserves geometry, hit testing and persistent paint in all live states", async ({ page }) => {
  await isolated(page)
  for (const [kind, width, height, radius, values] of [
    ["checkbox", 16, 16, "10px", ["off", "on", "mixed"]],
    ["radio", 16, 16, "50%", ["off", "on"]],
    ["switch", 32, 18.4, "9999px", ["off", "on"]],
  ]) {
    await page.getByRole("combobox", { name: "Control", exact: true }).selectOption(kind)
    const control = live(page).locator("[data-control]")
    for (const value of values) {
      await page.getByLabel("Valor inicial").selectOption(value)
      await control.scrollIntoViewIfNeeded()
      await page.mouse.move(0, 0)
      const normal = await paint(control)
      const geometry = await control.evaluate(readGeometry)
      expect(geometry.rect.width).toBe(width)
      expect(geometry.rect.height).toBeCloseTo(height, 1)
      expect(normal.layer[1]).toBe("0")
      await control.hover()
      expect((await paint(control)).layer).toEqual(["rgb(240, 225, 208)", "1", "-4px", radius, "none"])
      await page.mouse.down()
      const active = await paint(control)
      expect(active.layer).toEqual(["rgb(223, 190, 154)", "1", "-4px", radius, "none"])
      expect(active.face).toEqual(normal.face)
      expect(active.indicator).toEqual(normal.indicator)
      const pressedGeometry = await control.evaluate(readGeometry)
      expect(pressedGeometry.rect).toEqual(geometry.rect)
      expect(pressedGeometry.hits).toEqual(geometry.hits)
      expect(pressedGeometry.centered24).toEqual(geometry.centered24)
      await page.mouse.move(0, 0)
      await page.mouse.up()
      const outside = await control.evaluate((el) => {
        const { left, top, height } = el.getBoundingClientRect()
        return el.contains(document.elementFromPoint(left - 2, top + height / 2))
      })
      expect(outside).toBe(false)
    }
  }
})

test("measures persistent paint and focus against hosts and State Layers", async ({ page }) => {
  const snapshot = page.locator('article[data-variant="layer"]').nth(1).locator("[data-control]")
  const state = page.getByLabel("Estado en la vista estática")

  const measure = (control = snapshot) => control.evaluate((node) => {
    const { outlineColor, borderTopColor, backgroundColor: fill } = getComputedStyle(node)
    const surface = getComputedStyle(node.closest("[data-surface]")).backgroundColor
    const { backgroundColor, opacity } = getComputedStyle(node.parentElement, "::before")
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 1
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    function luminance(...layers) {
      ctx.clearRect(0, 0, 1, 1)
      for (const [color, alpha = 1] of layers) {
        ctx.fillStyle = color
        ctx.globalAlpha = alpha
        ctx.fillRect(0, 0, 1, 1)
      }
      return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3).reduce((sum, channel, index) => {
        const c = channel / 255
        return sum + [0.2126, 0.7152, 0.0722][index] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
      }, 0)
    }
    const adjacent = luminance([surface], [backgroundColor, Number(opacity)])
    const host = luminance([surface])
    const ratio = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05)
    const indicator = node.querySelector("span, svg")
    const ink = indicator && getComputedStyle(indicator)
    return {
      outlineInner: ratio(luminance([outlineColor]), adjacent),
      outlineOuter: ratio(luminance([outlineColor]), host),
      layerAgainstHost: ratio(adjacent, host),
      border: ratio(luminance([borderTopColor]), adjacent),
      fill: ratio(luminance([fill]), adjacent),
      indicator: ink && ratio(luminance([ink.backgroundColor === "rgba(0, 0, 0, 0)" ? ink.color : ink.backgroundColor]), luminance([fill])),
    }
  })

  for (const kind of ["checkbox", "radio", "switch"]) {
    await page.getByRole("combobox", { name: "Control", exact: true }).selectOption(kind)
    for (const [surface, sandContrast, seaContrast] of [
      ["white", 6.72, 5.98], ["neutral-50", 6.45, 5.74], ["neutral", 6.03, 5.36], ["sand", 5.25, 4.67], ["sand-200", 3.83, 3.41],
    ]) {
      await page.getByLabel("Superficie").selectOption(surface)
      for (const value of kind === "checkbox" ? ["off", "on", "mixed"] : ["off", "on"]) {
        await page.getByLabel("Valor inicial").selectOption(value)
        const selected = value !== "off"
        for (const [interaction, sand, sea] of [
          ["focus", sandContrast, seaContrast], ["hover-focus", 5.25, 4.67], ["active-focus", 3.83, 3.41],
        ]) {
          await state.selectOption(interaction)
          const result = await measure()
          expect(result.outlineOuter).toBeCloseTo(seaContrast, 2)
          expect(result.outlineInner).toBeCloseTo(sea, 2)
          expect(result.outlineOuter).toBeGreaterThanOrEqual(3)
          expect(result.outlineInner).toBeGreaterThanOrEqual(3)
          expect(result.border).toBeCloseTo(selected ? sea : sand, 2)
          expect(result.border).toBeGreaterThanOrEqual(3)
          if ((interaction === "hover-focus" && surface === "sand") ||
              (interaction === "active-focus" && surface === "sand-200")) {
            expect(result.layerAgainstHost).toBe(1)
          }
          if (selected || kind === "switch") {
            expect(result.fill).toBeCloseTo(selected ? sea : sand, 2)
            expect(result.indicator).toBeCloseTo(selected ? 5.98 : 6.72, 2)
            expect(result.indicator).toBeGreaterThanOrEqual(3)
          }
        }
      }
    }
  }
  await page.getByLabel("Valor inicial").selectOption("off")
  const historical = page.locator('article[data-variant="sand400"]').nth(1).locator("[data-control]")
  expect((await measure(historical)).fill).toBeCloseTo(2.14, 2)
  expect((await measure(historical)).indicator).toBeCloseTo(3.76, 2)
  expect((await measure()).fill).toBeCloseTo(3.83, 2)
  await page.getByLabel("Color Active").selectOption("300")
  expect((await measure()).outlineInner).toBeCloseTo(2.42, 2)
  expect((await measure(historical)).fill).toBeCloseTo(2.14, 2)
})

test("uses associated labels, native selection and a separate keyboard outline", async ({ page }) => {
  const panel = live(page)
  const checkbox = panel.getByRole("checkbox").first()
  const label = panel.locator("label").first()
  await page.getByLabel("Valor inicial").selectOption("mixed")
  await expect(checkbox).toHaveAttribute("aria-checked", "mixed")
  await label.hover()
  expect((await paint(checkbox)).layer[0]).toBe("rgb(240, 225, 208)")
  await page.mouse.down()
  expect((await paint(checkbox)).layer[0]).toBe("rgb(223, 190, 154)")
  await page.mouse.up()
  await expect(checkbox).toBeChecked()
  const help = panel.getByRole("link")
  await help.hover()
  expect((await paint(checkbox)).layer[1]).toBe("0")
  await help.click()
  await expect(checkbox).toBeChecked()

  await page.keyboard.press("Tab")
  await checkbox.focus()
  await expect(checkbox).toBeFocused()
  expect((await paint(checkbox)).outline).toEqual(["2px", "solid", "2px", "rgb(0, 101, 179)"])
  await label.hover()
  expect((await paint(checkbox)).layer[0]).toBe("rgb(240, 225, 208)")
  await page.keyboard.down("Space")
  const keyboardPress = await paint(checkbox)
  expect(keyboardPress.layer[0]).toBe("rgb(223, 190, 154)")
  expect(keyboardPress.outline).toEqual(["2px", "solid", "2px", "rgb(0, 101, 179)"])
  await page.keyboard.up("Space")
  await expect(checkbox).not.toBeChecked()

  await page.getByRole("combobox", { name: "Control", exact: true }).selectOption("radio")
  const radios = panel.getByRole("radio")
  await radios.first().click()
  await expect(radios.first()).toBeChecked()
  await expect(radios.first()).toBeFocused()
  await page.keyboard.down("ArrowDown")
  await expect(radios.last()).toBeFocused()
  await expect(radios.last()).toBeChecked()
  await page.keyboard.up("ArrowDown")
  await panel.locator("label").first().click()
  await expect(radios.first()).toBeChecked()

  await page.getByRole("combobox", { name: "Control", exact: true }).selectOption("switch")
  await page.getByLabel("Valor inicial").selectOption("on")
  await page.getByLabel("Estado en la vista estática").selectOption("disabled")
  const disabled = panel.getByRole("switch").first()
  await expect(disabled).toBeDisabled()
  await panel.locator("label").first().click({ force: true })
  await expect(disabled).toBeChecked()
  expect(await disabled.evaluate((node) => getComputedStyle(node.parentElement, "::before").content)).toBe("none")
})

test("keeps every Disabled value, geometry and contrast in the approved candidate", async ({ page }) => {
  const state = page.getByLabel("Estado en la vista estática")
  const panel = live(page)
  const ink = "rgb(98, 82, 65)"
  const bounds = (locator) => locator.evaluate((node) => {
    const { x, y, width, height } = node.getBoundingClientRect()
    return [x + window.scrollX, y + window.scrollY, width, height]
  })
  for (const [kind, size, radius, values] of [
    ["checkbox", null, "6px", ["off", "on", "mixed"]],
    ["radio", null, "50%", ["off", "on"]],
    ["switch", "default", "9999px", ["off", "on"]],
    ["switch", "sm", "9999px", ["off", "on"]],
  ]) {
    await page.getByRole("combobox", { name: "Control", exact: true }).selectOption(kind)
    if (size) await page.getByLabel("Tamaño Maia").selectOption(size)
    const control = panel.getByRole(kind).first()
    const label = panel.locator("label").first()
    await expect(control).toHaveAccessibleName(await label.innerText())
    for (const value of values) {
      await page.getByLabel("Valor inicial").selectOption(value)
      const before = await bounds(control)
      const indicator = control.locator("span, svg").filter({ visible: true }).last()
      const indicatorBefore = await indicator.count() ? await bounds(indicator) : null
      await state.selectOption("disabled")
      await expect(control).toBeDisabled()
      expect(await bounds(control)).toEqual(before)
      await expect(control).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
      await expect(control).toHaveCSS("border-top-style", "dashed")
      await expect(control).toHaveCSS("border-radius", radius)
      await expect(control).toHaveCSS("opacity", "1")
      await expect(label).toHaveCSS("opacity", "1")
      if (indicatorBefore) {
        expect(await bounds(indicator)).toEqual(indicatorBefore)
        await expect(indicator).toHaveCSS(kind === "checkbox" ? "stroke" : "background-color", ink)
        if (kind === "checkbox") {
          await expect(indicator).toHaveClass(value === "mixed" ? /lucide-minus/ : /lucide-check/)
        }
        if (kind === "switch") await expect(indicator).toHaveCSS("border-top-width", "0px")
      } else {
        await expect(indicator).toHaveCount(0)
      }
      await label.hover()
      await page.mouse.down()
      expect(await control.evaluate((node) => getComputedStyle(node.parentElement, "::before").content)).toBe("none")
      await page.mouse.up()
      await control.click({ force: true })
      await control.focus()
      await expect(control).not.toBeFocused()
      await expect(control).toHaveAttribute("aria-checked", { off: "false", on: "true", mixed: "mixed" }[value])
      await state.selectOption("default")
      expect(await bounds(control)).toEqual(before)
    }

    await panel.locator("label").last().click()
    const second = panel.getByRole(kind).last()
    await expect(second).toBeChecked()
    await state.selectOption("disabled")
    await expect(second).toBeChecked()
    await panel.getByRole("link").focus()
    await page.keyboard.press("Shift+Tab")
    await expect(control).not.toBeFocused()
    await expect(second).not.toBeFocused()
    await label.click({ force: true })
    await expect(second).toBeChecked()
    await state.selectOption("default")
    await expect(second).toBeChecked()
  }

  await page.getByLabel("Valor inicial").selectOption("on")
  await state.selectOption("disabled")
  const control = panel.getByRole("switch").first()
  for (const [surface, expected] of [
    ["white", 7.49], ["neutral-50", 7.19], ["neutral", 6.72], ["sand", 5.85], ["sand-200", 7.58],
  ]) {
    await page.getByLabel("Superficie").selectOption(surface)
    const [boundary, thumb, label] = await control.evaluate((node) => {
      function luminance(color) {
        return color.match(/\d+/g).reduce((sum, channel, index) => {
          const c = Number(channel) / 255
          return sum + [0.2126, 0.7152, 0.0722][index] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
        }, 0)
      }
      const host = luminance(getComputedStyle(node.closest("article")).backgroundColor)
      return [
        getComputedStyle(node).borderTopColor,
        getComputedStyle(node.querySelector("span")).backgroundColor,
        getComputedStyle(node.labels[0]).color,
      ].map((color) => (host + .05) / (luminance(color) + .05))
    })
    expect(boundary).toBeCloseTo(expected, 2)
    expect(thumb).toBeCloseTo(expected, 2)
    expect(label).toBeGreaterThanOrEqual(4.5)
  }
})

test("compares extent, radius, opacity and Sand tones, and resets", async ({ page }, testInfo) => {
  const snapshot = page.locator('article[data-variant="layer"]').nth(1).locator("[data-control]")
  await page.getByLabel("Estado en la vista estática").selectOption("hover-focus")
  await page.getByLabel("Color Hover").selectOption("neutral")
  expect((await paint(snapshot)).layer[0]).toBe("rgb(245, 242, 240)")
  await page.getByLabel("Estado en la vista estática").selectOption("active-focus")
  await page.getByLabel("Color Active").selectOption("neutral")
  expect((await paint(snapshot)).layer[0]).toBe("rgb(231, 225, 218)")
  await page.getByLabel("Color Active").selectOption("300")
  await page.getByRole("slider", { name: /Opacidad Active/ }).press("Home")
  await page.getByRole("slider", { name: /Opacidad Active/ }).press("ArrowRight")
  await page.getByRole("slider", { name: /Extensión exterior/ }).press("End")
  await page.getByLabel("Radio de Checkbox").selectOption("fixed")
  expect((await paint(snapshot)).layer).toEqual(["rgb(206, 155, 100)", "0.01", "-14px", "6px", "none"])
  await page.getByRole("button", { name: "Restablecer ensayo" }).click()
  await expect(page.getByRole("slider", { name: /Extensión exterior/ })).toHaveValue("4")
  await expect(page.getByLabel("Color Hover")).toHaveValue("100")
  await expect(page.getByLabel("Color Active")).toHaveValue("200")
  const previous = page.locator('article[data-variant="previous"]').nth(1).locator("[data-control]")
  await page.getByLabel("Valor inicial").selectOption("on")
  await page.getByLabel("Estado en la vista estática").selectOption("active")
  expect((await paint(previous)).face[0]).toBe("rgb(0, 81, 143)")
  expect((await paint(previous)).layer).toEqual(["rgb(223, 190, 154)", "1", "-8px", "14px", "none"])

  await page.getByText("Matriz de valores y estados").click()
  for (const kind of ["checkbox", "radio", "switch"]) {
    await page.getByRole("combobox", { name: "Control", exact: true }).selectOption(kind)
    await page.locator("details").screenshot({ path: testInfo.outputPath(kind + "-matrix.png") })
  }
  await page.getByLabel("Tamaño Maia").selectOption("sm")
  await page.locator("details").screenshot({ path: testInfo.outputPath("switch-small-matrix.png") })
  await page.setViewportSize({ width: 320, height: 900 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test("keeps persistent signals with forced colors and reduced motion", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" })
  await page.getByRole("combobox", { name: "Control", exact: true }).selectOption("switch")
  await page.getByLabel("Tamaño Maia").selectOption("sm")
  const control = live(page).getByRole("switch").first()
  const thumb = control.locator("span")
  await expect(thumb).toHaveCSS("transition-duration", "0s")
  await expect(thumb).toHaveCSS("translate", "none")
  await control.press("Space")
  await expect(control).toBeChecked()
  await expect(thumb).toHaveCSS("translate", "calc(100% - 2px)")
  expect(await control.evaluate((node) => getComputedStyle(node.parentElement, "::before").display)).toBe("none")
  expect((await control.boundingBox()).width).toBe(24)
  await page.getByLabel("Estado en la vista estática").selectOption("disabled")
  await expect(control).toBeDisabled()
  await expect(control).toBeChecked()
  await expect(control).toHaveCSS("border-top-style", "dashed")
  await expect(control).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
  await expect(thumb).toHaveCSS("background-color", await control.evaluate((node) => getComputedStyle(node).borderTopColor))
  await expect(thumb).toHaveCSS("translate", "calc(100% - 2px)")
})

test("keeps the outline inside the panel and exposes tight clearances in dense layouts", async ({ page }) => {
  const kind = page.getByRole("combobox", { name: "Control", exact: true })
  await kind.selectOption("radio")
  await page.getByLabel("Composición").selectOption("vertical")
  await page.getByLabel("Densidad").selectOption("dense")
  const control = live(page).getByRole("radio").first()
  await control.hover()
  const clearance = await control.evaluate((node) => {
    const panel = node.closest("article").getBoundingClientRect()
    const [first, second] = [...node.closest("article").querySelectorAll("[data-control]")]
      .map((control) => control.getBoundingClientRect())
    return {
      left: first.left - panel.left,
      top: first.top - panel.top,
      next: second.top - first.bottom,
    }
  })
  expect(clearance.next).toBe(10)
  expect(clearance.left).toBeGreaterThan(14)
  expect(clearance.top).toBeGreaterThan(14)
  expect((await paint(control)).layer[2]).toBe("-4px")
  await page.getByRole("slider", { name: /Extensión exterior/ }).press("End")
  await control.hover()
  expect((await paint(control)).layer[2]).toBe("-14px")

  await kind.selectOption("checkbox")
  await page.getByLabel("Composición").selectOption("horizontal")
  await page.setViewportSize({ width: 320, height: 900 })
  const panel = live(page)
  const controls = panel.getByRole("checkbox")
  await controls.first().focus()
  await page.keyboard.press("Tab")
  await expect(controls.last()).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test("keeps labels and their neighboring links operable at 320px with text overrides", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.addStyleTag({ content: `
    html { font-size: 200% !important; }
    main * { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; }
    main p { margin-block-end: 2em !important; }
  ` })
  const panel = live(page)
  const checkbox = panel.getByRole("checkbox").first()
  const label = panel.locator("label").first()
  await label.click()
  await expect(checkbox).toBeChecked()
  await panel.getByRole("link").click()
  await expect(checkbox).toBeChecked()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  expect(await label.evaluate((node) => {
    const labelBounds = node.getBoundingClientRect()
    const panelBounds = node.closest("article").getBoundingClientRect()
    return labelBounds.left >= panelBounds.left && labelBounds.right <= panelBounds.right
  })).toBe(true)
})

test("supports touch without a hover layer", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, isMobile: true })
  try {
    await page.goto("/lab/selection")
    await isolated(page)
    expect(await page.evaluate(() => matchMedia("(hover: none)").matches)).toBe(true)
    const control = live(page).getByRole("checkbox")
    await control.tap()
    await expect(control).toBeChecked()
    expect((await paint(control)).layer[1]).toBe("0")
  } finally {
    await page.close()
  }
})

test("passes axe checks in each live candidate", async ({ page }) => {
  for (const kind of ["checkbox", "radio", "switch"]) {
    await page.getByRole("combobox", { name: "Control", exact: true }).selectOption(kind)
    const report = await new AxeBuilder({ page }).include('article[data-variant="layer"]').analyze()
    expect(report.violations).toEqual([])
  }
})
