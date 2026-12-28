import { test, expect } from "@playwright/test"
import { readFileSync } from "node:fs"

test("Light mappings match the Explore scope", async ({ page }) => {
  const inventory = JSON.parse(
    readFileSync(
      new URL("../../app/color-inventory.json", import.meta.url),
      "utf8"
    )
  )
  await page.goto("/doc#color-roles")
  await expect(page.locator("main nav [aria-current]")).toHaveAttribute(
    "href",
    "#tokens"
  )
  for (const mode of ["standard", "high"]) {
    if (mode === "high")
      await page
        .locator("#playground-start [data-slot=checkbox]")
        .first()
        .press("Space")
    await expect(page.locator("main")).toHaveAttribute("data-contrast", mode)
    const mismatch = await page.locator("main").evaluate(
      (root, { inventory, mode }) => {
        const sample = document.createElement("span")
        root.append(sample)
        const color = (value) => {
          sample.style.color = value
          // The CSS build serializes the OKLCH white literal as Lab.
          const css = getComputedStyle(sample).color
          return ["lab(100 0 0)", "oklch(1 0 0)"].includes(css)
            ? "rgb(255, 255, 255)"
            : css
        }
        const result = inventory.roles
          .flatMap((group) => group.items)
          .filter((item) => {
            const source = item[mode]
            return (
              color("var(--" + item.name + ")") !==
              color(inventory.primitives[source] ?? inventory.endpoints[source] ?? source)
            )
          })
        sample.remove()
        return result
      },
      { inventory, mode }
    )
    expect(mismatch).toEqual([])
  }
})

test("Checkbox · keyboard focus and mark on a white Card", async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/doc#checkbox")
  await expect(page.locator("main nav [aria-current]")).toHaveText("Checkbox")
  const box = page.locator("#check-default")
  await box.press("Space")
  await expect(box).toBeChecked()
  for (const high of [false, true]) {
    if (high)
      await page
        .locator("#playground-start [data-slot=checkbox]")
        .first()
        .press("Space")
    await page.locator('main nav a[href="#components"]').press("Enter")
    await page.locator('main nav a[href="#checkbox"]').press("Enter")
    await page.keyboard.press("Tab")
    await expect(box).toBeFocused()
    const blue = high ? "rgb(0, 60, 107)" : "rgb(0, 101, 179)"
    await expect(box).toHaveCSS("background-color", blue)
    await expect(box).toHaveCSS("outline-color", blue)
    await expect(box).toHaveCSS("outline-style", "solid")
    await expect(box.locator('[data-mark="check"]')).toHaveCSS(
      "stroke",
      "rgb(255, 255, 255)"
    )
    const card = page.locator('#checkbox [data-slot="card"]')
    const white = await card.evaluate(
      (node) => getComputedStyle(node).backgroundColor
    )
    expect(["lab(100 0 0)", "oklch(1 0 0)", "rgb(255, 255, 255)"]).toContain(
      white
    )
    const [r, g, b] = blue
      .match(/\d+/g)
      .map(Number)
      .map((n) => n / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    const ratio = 1.05 / (0.05 + 0.2126 * r + 0.7152 * g + 0.0722 * b)
    expect(ratio.toFixed(2)).toBe(high ? "11.30" : "5.98")
    await info.attach("pair", {
      body: JSON.stringify({ high, blue, white, ratio }),
      contentType: "application/json",
    })
  }
})
