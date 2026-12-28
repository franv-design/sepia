import { test, expect } from "@playwright/test"
import { readFileSync } from "node:fs"
const data = JSON.parse(readFileSync("app/color-inventory.json", "utf8"))
for (const width of [320, 1280])
  test("Foundations · " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 820 })
    await page.goto("/doc#foundation-typography")
    if (width === 320) await page.locator("main nav > button").press("Enter")
    const nav = page.locator("main nav")
    const root = page.locator("#foundations")
    await expect(nav.locator("ul ul a")).toHaveCount(8)
    await expect(nav.locator("[data-current]")).toContainText("Tipografía")
    if (width === 1280) {
      await page
        .locator("#foundation-surfaces")
        .evaluate((el) => el.scrollIntoView())
      await expect(nav.locator("[data-current]")).toHaveAttribute(
        "href",
        "#foundation-surfaces"
      )
      await expect(page).toHaveURL(/#foundation-typography$/)
    }
    await page.locator("#type-name").fill("Núria")
    await page.locator("#measure-sm").press("Space")
    await page.locator("#form-note").fill("Draft")
    for (const [id, n] of [
      ["tokens", 2],
      ["components", 12],
      ["foundations", 8],
    ]) {
      await nav.locator('a[href="#' + id + '"]').press("Enter")
      await expect(page.locator("#" + id)).toBeFocused()
      await expect(nav.locator("ul ul a")).toHaveCount(n)
      await expect(
        nav.locator("ul").first().locator(":scope > li > a")
      ).toHaveCount(4)
    }
    for (const detail of await root.locator("details").all())
      if ((await detail.getAttribute("open")) === null)
        await detail.locator("summary").press("Enter")
    expect(
      await root.evaluate(
        (el, geometry) =>
          Object.entries(geometry).every(
            ([key, value]) =>
              getComputedStyle(el)
                .getPropertyValue("--" + key)
                .trim() === value
          ),
        data.geometry
      )
    ).toBe(true)
    const headings = await root.locator("h3").allTextContents()
    expect(headings).toHaveLength(8)
    const destinations = await root
      .locator(":scope > section")
      .evaluateAll((sections) => sections.map((section) => "#" + section.id))
    const samples = root.locator("#foundation-interaction figure button")
    const fixedFills = async () =>
      samples.evaluateAll((buttons) =>
        buttons.map((button) => getComputedStyle(button).backgroundColor)
      )
    const fills = await fixedFills()
    expect(new Set(fills).size).toBe(2)
    for (const lang of ["es", "en"]) {
      if (lang === "en") {
        await page.locator("#site-language").click()
        await page.getByRole("option", { name: "English" }).click()
        await expect(page.locator("#site-language")).toBeFocused()
        const translated = await root.locator("h3").allTextContents()
        expect(translated.filter((name, i) => name === headings[i])).toEqual([
          "Color",
        ])
      }
      await nav.locator('a[href="#foundations"]').press("Enter")
      expect(
        await nav
          .locator("ul ul a")
          .evaluateAll((links) => links.map((a) => a.hash))
      ).toEqual(destinations)
      for (const hash of destinations) {
        await nav.locator(`a[href="${hash}"]`).press("Enter")
        await expect(page.locator(hash)).toBeFocused()
        await expect(nav.locator("[data-current]")).toHaveAttribute(
          "href",
          hash
        )
      }
      const roles = await page.locator("#tokens th[scope=row] span").allTextContents()
      expect(roles.sort()).toEqual(
        data.roles
          .flatMap((g) => g.items.map((r) => r.usage[lang === "es" ? 0 : 1]))
          .sort()
      )
      for (const mask of [0, 1, 3, 2, 6, 7, 5, 4, 0]) {
        for (const [i, id] of ["contrast", "clarity", "motion"].entries()) {
          const control = page.locator("#explore-" + id)
          if ((await control.isChecked()) !== Boolean(mask & (1 << i)))
            await control.press("Space")
        }
        const expected = [
          mask & 1 ? "high" : "standard",
          mask & 2 ? "enhanced" : "standard",
          mask & 4 ? "reduce" : "standard",
        ]
        expect(
          await page
            .locator("#foundation-preferences dl > div:last-child dd")
            .allTextContents()
        ).toEqual([
          expected[0],
          expected[1] + " + " + (mask & 2 ? "explicit" : "standard"),
          expected[2],
          "light",
        ])
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth)
        ).toBe(width)
        await expect(page.locator("#type-name")).toHaveValue("Núria")
        await expect(page.locator("#measure-sm")).toBeChecked()
        await expect(page.locator("#form-note")).toHaveValue("Draft")
        expect(await fixedFills()).toEqual(fills)
      }
    }
    await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" })
    await expect(page.locator("#explore-motion")).toBeDisabled()
    await expect(page.locator("#foundation-preferences dl > div:last-child dd").nth(2)).toHaveText(
      "reduce"
    )
    await expect(
      page.locator("#foundation-interaction figure button").first()
    ).toHaveCSS("transition-duration", "0s")
  })

test("Geometry fits at 320px with double root text size", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 })
  await page.goto("/doc#foundation-spacing")
  await page.addStyleTag({ content: "html { font-size: 200% }" })
  await page.evaluate(() => document.fonts.ready)
  const geometry = page.locator("#foundation-spacing")
  expect(await geometry.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
  await expect(page.locator("html")).toHaveJSProperty("scrollWidth", 320)
})
