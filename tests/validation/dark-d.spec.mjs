import { chooseScheme } from "./public-scheme.mjs"
import { expect, test } from "@playwright/test"

test("D · seis variantes, interacción real y referencias", async ({ page }) => {
  await page.goto("/lab/dark")
  const rows = page.locator("[data-row]")
  await expect(rows).toHaveCount(6)
  await expect(page.locator("main")).toHaveCSS("background-color", "rgb(55, 46, 37)")
  for (const row of await rows.all()) {
    const button = row.locator("button:enabled")
    await expect(row.locator("button:disabled")).toHaveCount(1)
    await button.hover()
    const variant = await row.getAttribute("data-row")
    const property = variant === "link" ? "color" : "background-color"
    for (const state of ["hover", "active"]) {
      const expected = await row.locator('[data-sample="' + state + '"]').evaluate(
        (el, key) => getComputedStyle(el).getPropertyValue(key), property)
      if (state === "active") await page.mouse.down()
      try {
        await expect(button).toHaveCSS(property, expected)
        if (state === "active" && variant !== "link") {
          const insetColors = { default: "rgb(144, 203, 249)", secondary: "rgb(206, 155, 100)", destructive: "rgb(214, 112, 92)", outline: "rgb(206, 155, 100)", ghost: "rgb(216, 207, 197)" }
          const shadow = await row.locator('[data-sample="active"]').evaluate(el => getComputedStyle(el).boxShadow)
          expect(shadow).toContain(insetColors[variant])
          expect(shadow).toContain("inset")
          expect(shadow).toContain("0px -2px")
          await expect(button).toHaveCSS("box-shadow", shadow)
        }
        const sample = row.locator(`[data-sample="${state}"]`)
        for (const key of ["color", "padding-top", "padding-bottom", "text-decoration-thickness"]) {
          await expect(button).toHaveCSS(key, await sample.evaluate((el, k) => getComputedStyle(el).getPropertyValue(k), key))
        }
        if (variant === "secondary") {
          await expect(button).toHaveCSS("background-color", "rgb(97, 65, 31)")
          await expect(button).toHaveCSS("color", "rgb(249, 242, 236)")
          await expect(row.locator(`[data-sample="${state}"]`)).toHaveCSS("color", "rgb(249, 242, 236)")
        }
      } finally {
        if (state === "active") await page.mouse.up()
      }
    }
  }
})

test("D · borrador, lectura, portal y retorno de foco", async ({ page }) => {
  await page.goto("/lab/dark")
  const draft = page.getByLabel("Mensaje", { exact: true })
  await draft.fill("Prueba D")
  await page.getByRole("checkbox", { name: "Low Cognitive Load" }).click()
  await expect(draft).toHaveValue("Prueba D")
  const model = page.getByRole("combobox")
  await model.press("Space")
  const list = page.getByRole("listbox")
  await expect(list).toHaveAttribute("data-dark-d", "")
  // RR-02: Standard Dark popover maps to Neutral/900; visually approved by the author.
  await expect(list).toHaveCSS("background-color", "rgb(12, 10, 8)")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Escape")
  await expect(model).toBeFocused()
  await expect(model).toHaveText("Guía")
  await page.getByRole("button", { name: "Enviar mensaje" }).click()
  await expect(page.getByText("Envío simulado · Guía · Prueba D")).toBeVisible()
  await page.goto("/doc")
  await expect(page.locator("[data-dark-d]")).toHaveCount(0)
})

test("D · cambiar el esquema global conserva la geometría Standard", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" })
  await page.goto("/doc")
  const html = page.locator("html")
  await expect(html).not.toHaveAttribute("data-adaptive-scheme", "dark")
  await page.evaluate(() => document.fonts.ready.then(() => true))
  const controls = page.locator("main :is(.adaptive-button, .adaptive-badge, [data-adaptive]):visible")
  const geometry = () => controls.evaluateAll(nodes => nodes.map(node => {
    const css = getComputedStyle(node)
    return [node.dataset.slot, node.dataset.variant, css.width, css.height, css.padding,
      css.borderWidth, css.borderRadius, css.fontSize, css.lineHeight, css.transitionDuration,
      css.getPropertyValue("--focus-width"), css.getPropertyValue("--focus-offset")]
  }))
  const triggers = page.locator('main [data-adaptive="select-trigger"]:visible')
  await expect(page.locator('main [data-adaptive="select-value"]:visible')).toHaveCount(await triggers.count())
  const baseline = await geometry()
  expect(baseline.length).toBeGreaterThan(0)
  await page.emulateMedia({ colorScheme: "dark" })
  await chooseScheme(page, true)
  await expect(html).toHaveAttribute("data-adaptive-scheme", "dark")
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(55, 46, 37)")
  expect(await geometry()).toEqual(baseline)
  await page.emulateMedia({ colorScheme: "light" })
  await chooseScheme(page, false)
  await expect(html).not.toHaveAttribute("data-adaptive-scheme", "dark")
  expect(await geometry()).toEqual(baseline)
})
