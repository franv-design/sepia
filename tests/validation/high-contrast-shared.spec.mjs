import { chooseScheme } from "./public-scheme.mjs"
import { expect, test } from "@playwright/test"
import { readGeometry } from "./browser-measurements.mjs"

test("the shared mapping follows contrast and scheme boundaries on the Playground", async ({ page }) => {
  await page.goto("/doc")
  const buttons = page.locator("section#button")
  const primary = buttons.locator('#configured-button')
  const badge = page.locator("section#badge [data-slot=badge]").first()
  await expect(primary).toHaveCSS("background-color", "rgb(0, 81, 143)")
  await page.getByLabel("High Contrast", { exact: true }).check()
  await expect(primary).toHaveCSS("background-color", "rgb(0, 60, 107)")
  await expect(badge).toHaveCSS("background-color", "rgb(0, 60, 107)")
  await expect(primary).toHaveCSS("--primary-active-inset", "#003c6b")

  await buttons.evaluate(node => node.setAttribute("data-contrast", "standard"))
  await expect(primary).toHaveCSS("background-color", "rgb(0, 81, 143)")
  await expect(badge).toHaveCSS("background-color", "rgb(0, 60, 107)")
  await buttons.evaluate(node => node.removeAttribute("data-contrast"))
  await expect(primary).toHaveCSS("background-color", "rgb(0, 60, 107)")

  await page.emulateMedia({ colorScheme: "dark" })
  await expect(page.locator("html")).not.toHaveClass(/\bdark\b/)
  await page.getByLabel("High Contrast", { exact: true }).uncheck()
  await expect(primary).toHaveCSS("background-color","rgb(0, 81, 143)")
  await page.getByLabel("High Contrast", { exact: true }).check()
  await expect(primary).toHaveCSS("background-color","rgb(0, 60, 107)")
  await expect(page.locator("#input-default")).toHaveCSS("border-top-width","2px")
  await page.getByLabel("High Contrast", { exact: true }).uncheck()
  await chooseScheme(page, true)
  const dark = await primary.evaluate(node => getComputedStyle(node).backgroundColor)
  expect(dark).toBe("rgb(19, 139, 231)")
  await page.getByLabel("High Contrast", { exact: true }).check()
  await expect(primary).toHaveCSS("background-color", "rgb(144, 203, 249)")
  await expect(page.locator("#input-default")).toHaveCSS("border-top-width", "2px")
  await chooseScheme(page, false)
  await page.emulateMedia({ colorScheme: "light" })
  await expect(primary).toHaveCSS("background-color", "rgb(0, 60, 107)")
  await page.getByLabel("High Contrast", { exact: true }).uncheck()
  await expect(primary).toHaveCSS("background-color", "rgb(0, 81, 143)")
})

test("direct text and a slotted trigger retain their target, focus, and click behavior", async ({ page }) => {
  await page.goto("/doc")
  await page.getByLabel("High Contrast", { exact: true }).check()
  await page.keyboard.press("Tab")
  const primary = page.locator("section#button").locator('#configured-button')
  const trigger = page.getByRole("button", { name: "Abrir diálogo" })

  for (const button of [primary, trigger]) {
    expect(await button.evaluate(node => [...node.childNodes].some(child => child.nodeType === Node.TEXT_NODE))).toBe(true)
    await button.focus()
    const before = await button.evaluate(readGeometry)
    await page.keyboard.down("Space")
    try {
      await expect.poll(() => button.evaluate(node => getComputedStyle(node, "::before").scale)).toBe("0.96")
      const during = await button.evaluate(readGeometry)
      expect(during.rect).toEqual(before.rect)
      expect(during.hits).toEqual(before.hits)
      expect(during.outline).toEqual(before.outline)
    } finally {
      await page.keyboard.up("Space")
    }
  }
  await expect(page.locator("section#button output")).toHaveText("Pulsaciones: 1")
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
})

test("portals receive the effective preference and retain their geometry", async ({ page }) => {
  await page.goto("/doc")
  await page.getByLabel("High Contrast", { exact: true }).check()
  await page.getByLabel("Reducir movimiento").check()
  const select = page.locator("#select-default")
  await select.click()
  const menu = page.getByRole("listbox")
  await expect(menu).toHaveAttribute("data-contrast", "high")
  await expect(menu).toHaveCSS("animation-name", "none")
  await expect(menu).toHaveCSS("outline-width", "1px")
  await expect(menu).toHaveCSS("outline-offset", "0px")
  await expect(menu.getByRole("option", { selected: true }).locator("[data-slot=select-check-container]")).toHaveCSS("width", "20px")
  await page.keyboard.press("Escape")
  await expect(select).toBeFocused()

  await page.getByRole("button", { name: "Abrir diálogo" }).click()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toHaveAttribute("data-contrast", "high")
  await expect(dialog).toHaveCSS("animation-name", "none")
  await expect(dialog.getByRole("textbox")).toHaveCSS("border-top-width", "2px")
  await expect(page.locator("[data-slot=dialog-overlay]")).toHaveCSS("animation-name", "none")
  await page.keyboard.press("Escape")
  await page.getByRole("button", { name: "Copiar", exact: true }).hover()
  const tooltip = page.locator("[data-slot=tooltip-content]")
  await expect(tooltip).toBeVisible()
  await expect(tooltip).toHaveAttribute("data-contrast", "high")
  await expect(tooltip).toHaveCSS("animation-name", "none")
})

test("Balanced selection has stable dimensions and operable targets at 320 CSS px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto("/doc")
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  for (const mode of ["standard", "high"]) {
    if (mode === "high") await page.getByLabel("High Contrast", { exact: true }).check()
    for (const [id, width, height, mark, size] of [
      ["check-partial", 20, 20, '[data-mark="mixed"]', 16],
      ["radio-daily", 20, 20, "[data-slot=radio-group-indicator] span", 10],
      ["switch-default", 40, 24, "[data-slot=switch-thumb]", 18],
      ["switch-small", 32, 20, "[data-slot=switch-thumb]", 14],
    ]) {
      const control = page.locator("#" + id)
      await control.evaluate(node => node.scrollIntoView({ block: "center", behavior: "instant" }))
      expect(await control.evaluate(readGeometry)).toMatchObject({ rect: { width, height }, centered24: true })
      await expect(control.locator(mark)).toHaveCSS("width", size + "px")
    }
  }
  const check = page.getByRole("checkbox", { name: "Recibir novedades", exact: true })
  await check.evaluate(node => node.scrollIntoView({ block: "center", behavior: "instant" }))
  const box = await check.boundingBox()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await expect(check).not.toBeChecked()
  await page.mouse.move(2, 2)
  await page.mouse.up()
  await expect(check).not.toBeChecked()
  await page.locator('label[for="check-default"]').click()
  await expect(check).toBeChecked()

  const partial = page.locator("#check-partial")
  await partial.evaluate(node => node.setAttribute("aria-invalid", "true"))
  await page.keyboard.press("Tab")
  await expect(partial).toBeFocused()
  await expect(partial).toHaveAttribute("aria-checked", "mixed")
  await expect(partial).toHaveCSS("border-top-color", "rgb(187, 70, 47)")
  await expect(partial).toHaveCSS("outline-color", "rgb(0, 60, 107)")
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" })
  await expect(partial).toHaveCSS("border-top-style", "dotted")
  await expect(partial).toHaveCSS("outline-style", "solid")
})

test("the three Active scales keep compound ink on the painted face", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto("/lab/high-contrast")
  const panel = page.locator('article[data-contrast="hc-b"]')
  const control = page.getByLabel("Escala Active en High Contrast")
  const button = panel.locator("[data-button-composition] button")
  const regular = panel.locator('[data-live-button][data-variant="default"]')
  await expect(control).toHaveValue("0.96")
  await regular.focus()
  await page.keyboard.down("Space")
  try {
    await expect.poll(() => regular.evaluate(node => getComputedStyle(node, "::before").scale)).toBe("0.96")
    expect(await regular.evaluate(node => getComputedStyle(node, "::before").transitionDuration.split(", ").every(duration => duration === "0.12s"))).toBe(true)
  } finally {
    await page.keyboard.up("Space")
  }

  for (const width of [320, 1600]) {
    await page.setViewportSize({ width, height: 900 })
    await button.evaluate(node => {
      node.style.width = "100%"
      node.querySelector("span").style.flex = "1"
    })
    for (const scale of ["0.98", "0.96", "0.94"]) {
      await control.selectOption(scale)
      await button.focus()
      const before = await button.evaluate(readGeometry)
      await page.keyboard.down("Space")
      try {
        await expect.poll(() => button.evaluate(node => getComputedStyle(node, "::before").scale)).toBe(scale)
        const during = await button.evaluate(readGeometry)
        expect(during.rect).toEqual(before.rect)
        expect(during.icons).toEqual(before.icons)
        expect(during.hits).toEqual(before.hits)
        const painted = await button.screenshot()
        await button.evaluate(node => node.style.setProperty("color", "transparent", "important"))
        const surface = await button.screenshot()
        const coverage = await page.evaluate(async ({ painted, surface }) => {
          async function pixels(encoded) {
            const image = new Image()
            image.src = "data:image/png;base64," + encoded
            await image.decode()
            const canvas = document.createElement("canvas")
            canvas.width = image.width
            canvas.height = image.height
            const ctx = canvas.getContext("2d")
            ctx.drawImage(image, 0, 0)
            return ctx.getImageData(0, 0, image.width, image.height).data
          }
          const [withInk, withoutInk] = await Promise.all([pixels(painted), pixels(surface)])
          let ink = 0
          let unbacked = 0
          for (let i = 0; i < withInk.length; i += 4) {
            const delta = Math.abs(withInk[i] - withoutInk[i]) +
              Math.abs(withInk[i + 1] - withoutInk[i + 1]) +
              Math.abs(withInk[i + 2] - withoutInk[i + 2])
            if (delta < 18) continue
            ink++
            // Outline Active uses Sand/600 (#61411f) under the ink.
            if (withoutInk[i] !== 97 || withoutInk[i + 1] !== 65 || withoutInk[i + 2] !== 31) unbacked++
          }
          return { ink, unbacked }
        }, { painted: painted.toString("base64"), surface: surface.toString("base64") })
        expect(coverage.ink).toBeGreaterThan(30)
        expect(coverage.unbacked, "unbacked pixels at scale " + scale).toBe(0)
      } finally {
        await button.evaluate(node => node.style.removeProperty("color"))
        await page.keyboard.up("Space")
      }
    }
  }
})

test("Select exterior outline stays inside the viewport through the body portal", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 420 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/lab/high-contrast")
  const panel = page.locator('article[data-contrast="hc-b"]')
  const trigger = panel.getByRole("combobox", { name: "Canal", exact: true })
  await trigger.evaluate(node => {
    Object.assign(node.style, { position: "fixed", right: "0", bottom: "0", zIndex: "2" })
    node.parentElement.style.clipPath = "inset(0)"
  })
  // Open by keyboard so the owner's paint clipping cannot affect pointer targeting.
  await trigger.focus()
  await page.keyboard.press("Space")
  const menu = page.getByRole("listbox")
  await expect(menu).toHaveCSS("border-top-width", "1px")
  await expect(menu).toHaveCSS("outline-width", "1px")
  await expect(menu).toHaveCSS("outline-style", "solid")
  await expect(menu).toHaveCSS("outline-offset", "0px")
  await expect(menu).toHaveCSS("outline-color", "rgb(97, 65, 31)")
  await expect(menu).toHaveAttribute("data-side", "top")
  const geometry = await menu.evaluate(node => {
    const wrapper = node.closest("[data-radix-popper-content-wrapper]")
    const measure = () => [node.getBoundingClientRect().toJSON(), wrapper.getBoundingClientRect().toJSON(), node.clientHeight]
    const before = measure()
    node.style.setProperty("outline", "none", "important")
    const after = measure()
    node.style.removeProperty("outline")
    return { before, after, bodyPortal: wrapper.parentElement === document.body }
  })
  expect(geometry.bodyPortal).toBe(true)
  expect(geometry.before).toEqual(geometry.after)
  const [box] = geometry.before
  expect(box.top).toBeGreaterThanOrEqual(1)
  expect(box.left).toBeGreaterThanOrEqual(1)
  expect(box.right).toBeLessThanOrEqual(319)
  expect(box.bottom).toBeLessThanOrEqual(419)
  await page.keyboard.press("ArrowDown")
  const highlighted = menu.locator("[data-highlighted]")
  await expect(highlighted).toBeFocused()
  await expect(highlighted).toHaveCSS("outline-offset", "-2px")
  await page.emulateMedia({ forcedColors: "active" })
  await expect(menu).toHaveCSS("outline-style", "solid")
  await expect(menu).toHaveCSS("outline-offset", "0px")
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
})
