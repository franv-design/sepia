import { expect, test } from "@playwright/test"
import { readGeometry } from "./browser-measurements.mjs"

async function standard(page, dark) {
  await page.goto("/lab/high-contrast")
  const panel = page.locator('article[data-contrast="standard"]')
  if (dark) await panel.evaluate(el => {
    el.removeAttribute("data-standard-light")
    el.classList.add("dark")
  })
  await page.evaluate(() => document.fonts.ready.then(() => true))
  return panel
}

for (const dark of [false, true]) {
  test(`Standard ${dark ? "Dark" : "Light"} · content and target`, async ({ page }) => {
    const panel = await standard(page, dark)
    const direction = dark ? -1 : 1
    for (const size of ["default", "icon"]) {
      await page.getByLabel("Tamaño de Button").selectOption(size)
      const buttons = panel.locator('[data-live-button]:not(.adaptive-button-link)')
      await expect(buttons).toHaveCount(5)
      for (const button of await buttons.all()) {
        await button.hover()
        const before = await button.evaluate(readGeometry)
        await page.mouse.down()
        try {
          const pressed = await button.evaluate(readGeometry)
          expect(pressed.rect).toEqual(before.rect)
          expect(pressed.hits).toEqual(before.hits)
          expect(pressed.hits[4]).toBe(true)
          const content = g => size === "icon" ? g.icons[0] : g.label
          expect(content(pressed).y - content(before).y).toBeCloseTo(direction, 2)
          await expect(button).toHaveCSS("box-shadow", new RegExp("0px " + direction * 2 + "px .*inset"))
        } finally {
          await page.mouse.up()
        }
      }
    }
    const link = panel.locator("a.adaptive-button-link").first()
    await link.hover()
    await page.mouse.down()
    await expect(link).toHaveCSS("text-decoration-thickness", "2px")
    await expect(link).toHaveCSS("box-shadow", "none")
    await page.mouse.move(0, 0)
    await page.mouse.up()
  })
}

test("Dark · keyboard, reduced motion and forced colors", async ({ page }) => {
  await page.goto("/lab/dark")
  const button = page.locator('[data-row="default"] button:enabled')
  await page.keyboard.press("Tab")
  await button.focus()
  for (const forcedColors of ["none", "active"]) {
    await page.emulateMedia({ reducedMotion: "reduce", forcedColors })
    await page.keyboard.down("Space")
    await expect(button).toHaveCSS("--_button-shift", "0px")
    await expect(button).toHaveCSS("outline-style", "solid")
    if (forcedColors === "active") {
      await expect(button).toHaveCSS("border-top-style", "double")
      await expect(button).toHaveCSS("box-shadow", "none")
    } else {
      await expect(button).toHaveCSS("box-shadow", /0px -2px .*inset/)
    }
    await page.keyboard.up("Space")
  }
})

test.describe("Secondary", () => {
  test.use({ hasTouch: true })
  test("HC keyboard and touch across schemes", async ({ page }) => {
    const panel = await standard(page, true)
    const selector = '[data-live-button][data-variant="secondary"]'
    const hc = page.locator('article[data-contrast="hc-b"]').locator(selector)
    const session = await page.context().newCDPSession(page)
    await hc.focus()
    await page.keyboard.down("Space")
    await expect(hc).toHaveCSS("color", "rgb(249, 242, 236)")
    await page.keyboard.up("Space")
    for (const button of [hc, panel.locator(selector)]) {
      await button.scrollIntoViewIfNeeded()
      const { x, y, width, height } = await button.boundingBox()
      const touchPoints = [{ x: x + width / 2, y: y + height / 2 }]
      await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints })
      try {
        await expect(button).toHaveCSS("color", "rgb(249, 242, 236)")
        await expect(button).toHaveCSS("--_button-shift", button === hc ? "0px" : "-1px")
        if (button === hc) {
          expect(await hc.evaluate(el => getComputedStyle(el, "::before").backgroundColor)).toBe("rgb(97, 65, 31)")
        } else await expect(button).toHaveCSS("box-shadow", /0px -2px .*inset/)
      } finally {
        await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
      }
    }
  })
})
