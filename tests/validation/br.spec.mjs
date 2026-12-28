import AxeBuilder from "@axe-core/playwright"
import { test, expect } from "@playwright/test"

for (const high of [false, true]) for (const lcl of [false, true]) {
  test(`Light contrast high=${high} LCL=${lcl}`, async ({ page }, info) => {
    const audit = async (state) => {
      const result = await new AxeBuilder({ page }).analyze()
      const contrast = rules => rules.filter(rule => rule.id === "color-contrast")
      await info.attach(state, { body: JSON.stringify({
        violations: result.violations, incomplete: result.incomplete,
      }), contentType: "application/json" })
      if (state === "Playground") {
        const badge = contrast(result.passes).flatMap(rule => rule.nodes)
          .find(node => node.html.includes('data-variant="destructive"') && node.html.includes('data-slot="badge"'))
        const pair = badge?.any.find(check => check.id === "color-contrast")?.data
        console.log("Badge", pair)
        expect(pair?.contrastRatio).toBeGreaterThanOrEqual(high ? 7 : 4.5)
      }
      expect.soft(contrast(result.violations).flatMap(r => r.nodes.map(n => n.target))).toEqual([])
    }
    await page.goto("/doc")
    if (high) await page.getByLabel("High Contrast", { exact: true }).check()
    if (lcl) await page.getByLabel("Structured Clarity", { exact: true }).check()
    const styles = node => {
      const css = getComputedStyle(node)
      return [css.color, css.backgroundColor, css.border, css.borderRadius, css.fontFamily,
        css.fontSize, css.fontWeight, css.paddingInline]
    }
    const badges = page.locator("#badge [data-variants] span[data-slot=badge]")
    await expect(badges).toHaveCount(6)
    for (const [index, badge] of (await badges.all()).entries()) {
      const button = page.locator("#button [data-variants] button[data-variant]:enabled").nth(index)
      await expect(badge).toHaveCSS("height", "20px")
      await expect(button).toHaveCSS("height", "36px")
      expect(await badge.getAttribute("data-variant")).toBe(await button.getAttribute("data-variant"))
      expect(await badge.evaluate(styles)).toEqual(await button.evaluate(styles))
    }
    await audit("Playground")
    const link = page.locator("a[data-slot=badge]")
    await expect(link).toHaveCSS("height", "20px")
    await page.keyboard.press("Tab")
    await link.focus()
    await expect(link).toHaveCSS("outline-style", "solid")
    await expect(link).toHaveCSS("outline-width", "2px")
    await expect(link).toHaveCSS("outline-offset", "2px")
    await expect(link).toHaveCSS("outline-color", high ? "rgb(0, 60, 107)" : "rgb(0, 101, 179)")
    await expect(link).toBeInViewport({ ratio: 1 })
    await link.hover()
    await expect(link).toHaveCSS("background-color", "rgb(240, 225, 208)")
    await audit("Badge hover and focus")
    await page.goto("/demo")
    const trigger = page.getByRole("button", { name: "Preferencias", exact: true })
    await trigger.click()
    const dialog = page.getByRole("dialog")
    if (high) await dialog.getByRole("radio", { name: "High Contrast" }).click()
    if (lcl) await dialog.getByRole("radiogroup", { name: "Structured Clarity" })
      .getByRole("radio", { name: "Activada" }).click()
    await audit("Portal")
    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
    await audit("Chat")
    await trigger.click()
    await dialog.getByRole("button", { name: "Cerrar preferencias" }).click()
    await expect(trigger).toBeFocused()
    await audit("Chat tras cierre explícito")
  })
}
