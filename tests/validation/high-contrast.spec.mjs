import { expect, test } from "@playwright/test"
import { readContrast, readGeometry } from "./browser-measurements.mjs"

const activeRatios = {
  default: 17.88,
  secondary: 8.29,
  destructive: 12.69,
  outline: 8.29,
  ghost: 11.99,
}

function panel(page, contrast = "hc-b") {
  return page.locator(`article[data-contrast="${contrast}"]`)
}

function live(page, variant, contrast) {
  return panel(page, contrast).locator(`[data-live-button][data-variant="${variant}"]`)
}

test.beforeEach(async ({ page }) => {
  await page.goto("/lab/high-contrast")
})

test("active pairs have the expected effective contrast and preserve geometry", async ({ page }) => {
  for (const [variant, expected] of Object.entries(activeRatios)) {
    const button = live(page, variant)
    await button.scrollIntoViewIfNeeded()
    await button.hover()
    const before = await button.evaluate(readGeometry)
    const neighbor = panel(page).locator(`[data-variant="${variant}"][data-preview="default"]`)
    const neighborBefore = await neighbor.boundingBox()
    await page.mouse.down()
    try {
      const during = await button.evaluate(readGeometry)
      const measurement = await button.evaluate(readContrast)
      expect(during.active).toBe(true)
      expect(during.rect).toEqual(before.rect)
      expect(await neighbor.boundingBox()).toEqual(neighborBefore)
      expect(during.hits).toEqual(before.hits)
      expect(during.hits[4]).toBe(true)
      await expect(button).toHaveCSS("--_button-shift", "0px")
      expect(during.label.y + during.label.height / 2 - before.label.y - before.label.height / 2).toBeCloseTo(0, 1)
      expect(measurement.ratios.text).toBeCloseTo(expected, 1)
      await expect.poll(() => button.evaluate((node) => getComputedStyle(node, "::before").scale)).toBe("0.96")
    } finally {
      await page.mouse.up()
    }
  }
})

test("all sizes preserve button boxes during keyboard active, with visible focus", async ({ page }) => {
  for (const size of ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"]) {
    await page.getByLabel("Tamaño de Button").selectOption(size)
    const button = live(page, "outline")
    await button.focus()
    const before = await button.evaluate(readGeometry)
    await page.keyboard.down("Space")
    try {
      const during = await button.evaluate(readGeometry)
      expect(during.active).toBe(true)
      expect(during.focus).toBe(true)
      expect(during.rect).toEqual(before.rect)
      expect(during.outline).toEqual(["solid", "2px", "rgb(0, 60, 107)", "2px"])
      expect(during.hits).toEqual(before.hits)
      const contentBefore = before.label ?? before.icons[0]
      const contentDuring = during.label ?? during.icons[0]
      expect(contentDuring.y + contentDuring.height / 2 - contentBefore.y - contentBefore.height / 2).toBeCloseTo(0, 1)
    } finally {
      await page.keyboard.up("Space")
    }
  }
  await panel(page).getByLabel("Combinar Outline con Invalid").check()
  const invalid = live(page, "outline")
  await invalid.focus()
  await page.keyboard.down("Space")
  try {
    await expect(invalid).toHaveAttribute("aria-expanded", "false")
    await expect(invalid).toHaveCSS("border-top-color", "rgb(187, 70, 47)")
    await expect(invalid).toHaveCSS("outline-color", "rgb(0, 60, 107)")
  } finally {
    await page.keyboard.up("Space")
  }
  await expect(invalid).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.down("Space")
  try {
    await expect(invalid).toHaveAttribute("aria-expanded", "true")
    await expect(invalid).toHaveCSS("color", "rgb(249, 242, 236)")
  } finally {
    await page.keyboard.up("Space")
  }
})

test("local and system reduced motion retain color and remove press motion", async ({ page }) => {
  const control = panel(page).getByRole("textbox", { name: "Notas" })
  await expect(control).toHaveCSS("transition-property", "background-color, border-color, box-shadow, color")
  await expect(control).toHaveCSS("transition-duration", "0.12s, 0.12s, 0.12s, 0.12s")
  await expect(panel(page, "standard").getByRole("textbox", { name: "Notas" })).toHaveCSS("transition-duration", "0s")
  await page.getByLabel("Reducir movimiento").check()
  for (const system of [false, true]) {
    if (system) {
      await page.getByLabel("Reducir movimiento").uncheck()
      await page.emulateMedia({ reducedMotion: "reduce" })
    }
    await expect(panel(page)).toHaveAttribute("data-motion", "reduce")
    await expect(panel(page)).toHaveAttribute("data-legibility", "standard")
    await expect(control).toHaveCSS("transition-duration", "0s")
    const secondary = live(page, "secondary")
    await secondary.hover()
    await expect(secondary).toHaveCSS("background-color", "rgb(223, 190, 154)")
    await expect(secondary).toHaveCSS("color", "rgb(16, 10, 5)")
    await page.mouse.down()
    try {
      await expect(secondary).toHaveCSS("background-color", "rgb(97, 65, 31)")
      await expect(secondary).toHaveCSS("color", "rgb(249, 242, 236)")
    } finally {
      await page.mouse.up()
    }
    const button = live(page, "default")
    await button.focus()
    await page.keyboard.down("Space")
    try {
      await expect(button).toHaveCSS("background-color", "rgb(0, 20, 36)")
      await expect(button).toHaveCSS("--_button-shift", "0px")
      expect(await button.evaluate((node) => getComputedStyle(node, "::before").content)).toBe("none")
    } finally {
      await page.keyboard.up("Space")
    }
  }
})

test("forced colors preserve focus and use the system button border for active", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" })
  const button = live(page, "default")
  await button.focus()
  const before = await button.evaluate(readGeometry)
  await page.keyboard.down("Space")
  try {
    const during = await button.evaluate(readGeometry)
    expect(during.rect).toEqual(before.rect)
    expect(during.focus).toBe(true)
    expect(during.outline).toEqual(before.outline)
    await expect(button).toHaveCSS("border-top-style", "dashed")
    await expect(button).toHaveCSS("--_button-shift", "0px")
  } finally {
    await page.keyboard.up("Space")
  }
})

test("the HC-B mapping and focused Select options stay local to their owner", async ({ page }) => {
  const standard = panel(page, "standard")
  const high = panel(page)
  await expect(live(page, "default", "standard")).toHaveCSS("background-color", "rgb(0, 81, 143)")
  await expect(live(page, "default")).toHaveCSS("background-color", "rgb(0, 60, 107)")
  await expect(live(page, "outline", "standard")).toHaveCSS("border-top-width", "1px")
  await expect(live(page, "outline")).toHaveCSS("border-top-width", "2px")
  await expect(standard.locator('[data-variant="default"][data-preview="active"]')).toHaveCSS("--_button-shift", "1px")
  await expect(high.locator('[data-variant="default"][data-preview="active"]')).toHaveCSS("--_button-shift", "0px")
  const invalid = high.getByRole("textbox", { name: "Nombre" })
  await invalid.focus()
  await expect(invalid).toHaveCSS("border-top-color", "rgb(187, 70, 47)")
  await expect(high.getByText("Introduce un nombre.", { exact: true })).toHaveCSS("color", "rgb(131, 49, 33)")
  await expect(standard.getByText("Introduce un nombre.", { exact: true })).toHaveCSS("color", "rgb(187, 70, 47)")
  await expect(invalid).toHaveCSS("outline-color", "rgb(0, 60, 107)")
  const trigger = high.getByRole("combobox", { name: "Canal", exact: true })
  await trigger.focus()
  await page.keyboard.press("Space")
  const menu = page.getByRole("listbox")
  const selected = menu.getByRole("option", { name: "Correo", exact: true })
  await expect(menu).toHaveAttribute("data-contrast", "hc-b")
  await expect(menu).toHaveCSS("border-top-color", "rgb(97, 65, 31)")
  await expect(selected).toBeFocused()
  await expect(selected).toHaveCSS("outline-offset", "-2px")
  const withinViewport = await selected.evaluate((node) => {
    const viewport = node.closest('[data-slot="select-viewport"]').getBoundingClientRect()
    const item = node.getBoundingClientRect()
    return item.top >= viewport.top && item.bottom <= viewport.bottom
  })
  expect(withinViewport).toBe(true)
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await expect(standard.getByRole("textbox", { name: "Nombre" })).toHaveCSS("border-top-width", "1px")
})

test("Destructive and Ghost use the HC-B hover colors", async ({ page }) => {
  await page.getByLabel("Superficie").selectOption("primitive-sand-200")
  await expect(live(page, "destructive")).toHaveCSS("background-color", "rgb(243, 212, 206)")
  await expect(live(page, "destructive")).toHaveCSS("color", "rgb(102, 38, 26)")
  for (const [variant, fill, ink, row, ratio] of [
    ["destructive", "rgb(131, 49, 33)", "rgb(250, 237, 235)", "Destructive hover", "7.57:1"],
    ["ghost", "rgb(216, 207, 197)", "rgb(16, 10, 5)", "Ghost hover", "12.78:1"],
  ]) {
    const button = live(page, variant)
    const rest = await button.evaluate((node) => getComputedStyle(node).backgroundColor)
    await button.hover()
    expect(fill).not.toBe(rest)
    await expect(button).toHaveCSS("background-color", fill)
    await expect(button).toHaveCSS("color", ink)
    const preview = panel(page).locator(`[data-variant="${variant}"][data-preview="hover"]`)
    await expect(preview).toHaveCSS("background-color", fill)
    await expect(preview).toHaveCSS("color", ink)
    await expect(panel(page).getByRole("rowheader", { name: row, exact: true }).locator("..")).toContainText(ratio)
  }
  await live(page, "destructive", "standard").hover()
  await expect(live(page, "destructive", "standard")).toHaveCSS("background-color", "rgb(187, 70, 47)")
  await live(page, "ghost", "standard").hover()
  await expect(live(page, "ghost", "standard")).toHaveCSS("background-color", "rgb(231, 225, 218)")
})

test("Link keeps its underline during Active", async ({ page }) => {
  const link = live(page, "link")
  await link.focus()
  await page.keyboard.down("Space")
  try {
    await expect(link).toHaveCSS("text-decoration-thickness", "2px")
    await expect(link).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
  } finally {
    await page.keyboard.up("Space")
  }
})

test("functional borders are reinforced without growing representative controls", async ({ page }) => {
  for (const experience of ["standard", "hc-b"]) {
    await expect(panel(page, experience).getByRole("combobox", { name: "Canal", exact: true })).toContainText("Correo")
  }
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  const controlNames = ["input", "textarea", "select-trigger", "checkbox", "radio-group-item"]
  for (const name of controlNames) {
    const selector = `[data-adaptive="${name}"]`
    const standard = panel(page, "standard").locator(selector).first()
    const high = panel(page).locator(selector).first()
    const dimensions = (node) => [node.offsetWidth, node.offsetHeight]
    expect(await high.evaluate(dimensions)).toEqual(await standard.evaluate(dimensions))
    await expect(high).toHaveCSS("border-top-width", "2px")
  }
  const disabled = panel(page).locator('[data-variant="default"][data-preview="disabled"]')
  await expect(disabled).toBeDisabled()
  await expect(disabled).toHaveCSS("border-top-style", "dashed")
  await expect(disabled).toHaveCSS("color", "rgb(55, 46, 37)")
  await page.getByLabel("Superficie").selectOption("primitive-sand-200")
  await expect(panel(page).getByRole("row", { name: /Texto Disabled/ })).toContainText("7.57:1")
  await expect(panel(page).getByRole("row", { name: /Enlace hover/ })).toContainText("4.65:1")
})

test.describe("touch emulation", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

  test("a touch holds, releases and cancels the smallest icon sample", async ({ page }) => {
    await page.getByLabel("Tamaño de Button").selectOption("icon-xs")
    const button = live(page, "default")
    await expect(button).toHaveAttribute("data-size", "icon-xs")
    await button.scrollIntoViewIfNeeded()
    const before = await button.evaluate(readGeometry)
    const { x, y, width, height } = before.rect
    const touchPoints = [{ x: x + width / 2, y: y + height / 2 }]
    const session = await page.context().newCDPSession(page)

    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints })
    await expect(button).toHaveAttribute("data-touch-active", "")
    await expect(button).toHaveCSS("--_button-shift", "0px")
    expect((await button.evaluate(readGeometry)).rect).toEqual(before.rect)
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
    await expect(button).not.toHaveAttribute("data-touch-active")
    await expect(panel(page).getByRole("status").first()).toHaveText("Activación registrada · default")
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints })
    await expect(button).toHaveAttribute("data-touch-active", "")
    await session.send("Input.dispatchTouchEvent", { type: "touchCancel", touchPoints: [] })
    await expect(button).not.toHaveAttribute("data-touch-active")
    await expect(panel(page).getByRole("status").first()).toHaveText("Activación registrada · default")
  })
})

test("Standard applies the Destructive pair immediately and keeps its press geometry", async ({ page }) => {
  const button = live(page, "destructive", "standard")
  const colors = () => button.evaluate((node) => {
    const css = getComputedStyle(node)
    return [css.backgroundColor, css.color]
  })
  const rest = ["rgb(243, 212, 206)", "rgb(102, 38, 26)"]
  const interaction = ["rgb(187, 70, 47)", "rgb(250, 237, 235)"]
  expect(await colors()).toEqual(rest)
  expect((await button.evaluate(readContrast)).ratios.text).toBeCloseTo(8.141421132452702, 4)
  await expect(button).toHaveCSS("transition-duration", "0s")
  await button.focus()
  const before = await button.evaluate(readGeometry)
  await button.hover()
  expect(await colors()).toEqual(interaction)
  await page.mouse.down()
  try {
    expect(await colors()).toEqual(interaction)
    expect((await button.evaluate(readContrast)).ratios.text).toBeCloseTo(4.560244800043018, 4)
    const during = await button.evaluate(readGeometry)
    expect(during.rect).toEqual(before.rect)
    expect(during.hits).toEqual(before.hits)
    expect(during.label.y - before.label.y).toBe(1)
    await expect(button).toHaveCSS("box-shadow", "color(srgb 0 0 0 / 0.28) 0px 2px 0px 0px inset")
    await expect(button).toHaveCSS("scale", "none")
  } finally {
    await page.mouse.up()
  }
  expect(await colors()).toEqual(interaction)
  await page.mouse.move(0, 0)
  expect(await colors()).toEqual(rest)
  await page.keyboard.down("Space")
  try {
    expect(await colors()).toEqual(interaction)
    await expect(button).toHaveCSS("outline-width", "2px")
    await expect(button).toHaveCSS("outline-offset", "2px")
  } finally {
    await page.keyboard.up("Space")
  }
  expect(await colors()).toEqual(rest)
})

test("Standard Ghost shares the new fill across Hover, Active and Expanded", async ({ page }) => {
  const button = live(page, "ghost", "standard")
  const fill = "rgb(231, 225, 218)"
  await button.focus()
  await button.hover()
  await expect(button).toHaveCSS("background-color", fill)
  await expect(button).toHaveCSS("color", "rgb(16, 10, 5)")
  await expect(button).toHaveCSS("outline-width", "2px")
  await page.keyboard.down("Space")
  try {
    await expect(button).toHaveCSS("background-color", fill)
    await expect(button).toHaveCSS("--_button-shift", "1px")
    await expect(button).toHaveCSS("outline-width", "2px")
  } finally {
    await page.keyboard.up("Space")
  }
  await page.mouse.move(0, 0)
  await expect(button).toHaveAttribute("aria-expanded", "true")
  await expect(button).toHaveCSS("background-color", fill)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.keyboard.down("Space")
  try {
    await expect(button).toHaveCSS("--_button-shift", "0px")
    await expect(button).toHaveCSS("background-color", fill)
  } finally {
    await page.keyboard.up("Space")
  }
  await expect(button).toHaveAttribute("aria-expanded", "false")
  await expect(button).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
  const disabled = panel(page, "standard").locator('[data-variant="ghost"][data-preview="disabled"]')
  await expect(disabled).toBeDisabled()
  await expect(disabled).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
  await page.emulateMedia({ forcedColors: "active" })
  await expect(button).toHaveCSS("outline-width", "2px")
  await page.keyboard.down("Space")
  try {
    await expect(button).toHaveCSS("border-top-style", "double")
  } finally {
    await page.keyboard.up("Space")
  }
})

test("Standard Dark D uses shared Destructive and Ghost states", async ({ page }) => {
  await panel(page, "standard").evaluate((node) => {
    node.removeAttribute("data-standard-light")
    node.classList.add("dark")
  })
  const destructive = live(page, "destructive", "standard")
  async function expectColor(button, property, expected) {
    const difference = await button.evaluate((node, { property, expected }) => {
      const canvas = document.createElement("canvas")
      canvas.width = canvas.height = 1
      const context = canvas.getContext("2d", { willReadFrequently: true })
      const pixels = (color) => {
        context.fillStyle = color
        context.fillRect(0, 0, 1, 1)
        return context.getImageData(0, 0, 1, 1).data
      }
      const actual = pixels(getComputedStyle(node).getPropertyValue(property))
      return Math.max(...pixels(expected).map((value, index) => Math.abs(value - actual[index])))
    }, { property, expected })
    expect(difference, property + " " + expected).toBeLessThanOrEqual(1)
  }

  const ink = "#FAEDEB"
  await expectColor(destructive, "color", "#FAEDEB")
  await destructive.hover()
  await expectColor(destructive, "color", ink)
  await expectColor(destructive, "background-color", "#66261A")
  await page.mouse.down()
  try {
    await expectColor(destructive, "color", ink)
  } finally {
    await page.mouse.up()
  }
  const ghost = live(page, "ghost", "standard")
  await ghost.hover()
  await expectColor(ghost, "background-color", "#625241")
  await expectColor(ghost, "color", "#FBFAF9")
})
