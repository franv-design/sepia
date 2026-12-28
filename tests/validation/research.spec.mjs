import { chooseScheme } from "./public-scheme.mjs"
import AxeBuilder from "@axe-core/playwright"
import { test, expect } from "@playwright/test"

for (const width of [320, 1280])
  test("Research journey " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 820 })
    await page.goto("/#research-state-composition")
    await expect(page).toHaveURL(/\/research#research-state-composition$/)
    const nav = page.locator("main nav")
    const root = page.locator("#research")
    const articles = root.locator("article")
    const box = page.locator("#study-choice")
    await expect(nav.locator("ul ul a")).toHaveCount(13)
    const toggle = nav.locator("button")
    if (width === 320) {
      await expect(toggle).toHaveAttribute("aria-expanded", "false")
      await expect(nav.locator("#journal-index")).toBeHidden()
      await toggle.press("Enter")
      await expect(nav.locator("#journal-index")).toBeVisible()
      await toggle.press("Space")
      await expect(nav.locator("#journal-index")).toBeHidden()
      await toggle.press("Enter")
      await page.keyboard.press("Tab")
      await expect(nav.locator("a").first()).toBeFocused()
    } else {
      await expect(toggle).toBeHidden()
      await expect(nav.locator("#journal-index")).toBeVisible()
    }
    await expect(
      root.locator(":scope > div > div > div:has(article)")
    ).toHaveCount(6)
    await expect(articles).toHaveCount(13)
    await expect(box).toHaveAttribute("aria-checked", "mixed")
    await box.press("Space")
    await expect(box).toBeChecked()
    await page.keyboard.press("Tab")
    await page.keyboard.press("Enter")
    await expect(box).toHaveAttribute("aria-invalid", "false")
    const reading = page.locator("#reading-0")
    await expect(reading).toBeChecked()
    await reading.press("Space")
    await expect(reading).not.toBeChecked()
    await reading.press("Space")
    await page.locator("#study-high").fill("Draft")
    await page.locator("#locked-false").press("Tab")
    await expect(
      page.locator("#research-contextual-contrast a").first()
    ).toBeFocused()
    await expect(page.locator("#locked-choice")).toBeDisabled()
    await expect(page.locator("#locked-choice")).toBeChecked()
    const ids = await articles.evaluateAll((nodes) => nodes.map((el) => el.id))
    const titles = await root.locator("h3").allTextContents()
    for (const en of [false, true]) {
      if (en) {
        await page.locator("header button").click()
        for (const name of ["High Contrast", "Activada", "Reducido"])
          await page
            .getByRole("dialog")
            .getByRole("radio", { name, exact: true })
            .click()
        await page.keyboard.press("Escape")
        await page.locator("#site-language").click()
        await page.getByRole("option", { name: "English" }).click()
        await expect(root.locator("h1")).toHaveText("Research")
        const next = await root.locator("h3").allTextContents()
        expect(next.filter((title, i) => title === titles[i])).toEqual([])
      }
      const numbers = root.locator("h2 > span[aria-hidden]")
      await expect(numbers).toHaveCount(6)
      expect(
        await numbers.evaluateAll((elements) =>
          elements
            .filter((number) => {
              const range = document.createRange()
              range.selectNodeContents(number)
              return range.getClientRects().length !== 1
            })
            .map((number) => number.textContent)
        )
      ).toEqual([])
      await nav.locator('a[href="#research-overview"]').press("Enter")
      await expect(nav.locator("ul ul a")).toHaveCount(13)
      for (const id of ids) {
        await nav.locator('a[href="#' + id + '"]').press("Enter")
        await expect(page.locator("#" + id)).toBeFocused()
        if (id === "research-geometry") {
          const images = page.locator("#research-geometry img")
          await expect(images).toHaveCount(2)
          for (const shot of await images.all()) {
            await shot.scrollIntoViewIfNeeded()
            await shot.evaluate((img) => img.decode())
            await expect(shot).toHaveAttribute("alt", /.+/)
          }
        }
        if (width === 1280)
          await expect(nav.locator("[data-current]")).toBeInViewport()
        await expect(nav.locator("[data-current]")).toHaveAttribute(
          "href",
          "#" + id
        )
        await expect(page.locator("#" + id + " footer")).toContainText(
          en ? "Sources" : "Fuentes"
        )
      }
      expect(
        await root
          .locator('a[href^="#"]')
          .evaluateAll((links) =>
            links
              .filter((a) => document.querySelectorAll(a.hash).length !== 1)
              .map((a) => a.hash)
          )
      ).toEqual([])
      await expect(root.locator('a[href*="/lab/"]')).toHaveCount(0)
      await expect(root.locator('a[href="/demo"]')).toHaveCount(1)
      await expect(box).toBeChecked()
      await expect(page.locator("#reading-0")).toBeChecked()
      await expect(box).toHaveAttribute("aria-invalid", "false")
      await expect(page.locator("#study-high")).toHaveValue("Draft")
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth)
      ).toBe(width)
    }
  })

test("Research legacy links and keyboard focus", async ({ page }) => {
  await page.goto("/research")
  const root = page.locator("#research")
  const hashes = await root
    .locator("nav a")
    .evaluateAll((links) => links.map((a) => a.hash))
  for (const hash of hashes) {
    await page.goto("/" + hash)
    await expect(page.locator(hash)).toBeFocused()
    await expect(page).toHaveURL(new RegExp("/research" + hash + "$"))
  }
  await page.setViewportSize({ width: 320, height: 820 })
  await page.keyboard.press("Tab")
  for (const el of await root
    .locator(
      "article button:enabled, article input:enabled, article a, article summary"
    )
    .all()) {
    await el.focus()
    await expect(el).toBeFocused()
    await expect(el).toBeInViewport()
    expect(
      await el.evaluate((e) => {
        const style = getComputedStyle(e)
        return (
          (style.outlineStyle !== "none" || style.boxShadow !== "none") &&
          Array.from(e.getClientRects()).some((r) =>
            e.contains(
              document.elementFromPoint(
                r.left + r.width / 2,
                r.top + r.height / 2
              )
            )
          )
        )
      }),
      await el.innerText()
    ).toBe(true)
  }
  expect(
    (await new AxeBuilder({ page }).include("#research").analyze()).violations
  ).toEqual([])
})

test("Research local comparisons and preference continuity at 320", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 820 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/research")
  const root = page.locator("#research")
  const role = root.locator("#research-semantic-architecture button")
  await role.press("Enter")
  await expect(role).toHaveAttribute("aria-pressed", "true")
  await expect(root.locator("#research-semantic-architecture")).toContainText(
    "Sea/500"
  )
  const scale = root.getByRole("button", { name: "0.94", exact: true })
  await scale.press("Enter")
  const explicit = page.locator("#reading-1")
  await expect(explicit).toBeChecked()
  const baseline = root.locator('[data-research-clarity="standard"]')
  const comparison = root.locator('[data-research-clarity="comparison"]')
  await expect(baseline.locator('[data-slot="button"]')).toHaveCount(4)
  await expect(comparison.locator('[data-slot="button"]')).toHaveCount(4)
  await expect(baseline.locator('[data-size="icon"]')).toHaveCount(4)
  await expect(comparison.locator('[data-size="default"]')).toHaveCount(4)
  await explicit.press("Space")
  await expect(comparison.locator('[data-size="icon"]')).toHaveCount(4)
  await explicit.press("Space")
  await expect(comparison.locator('[data-size="default"]')).toHaveCount(4)
  await expect(comparison.locator('button, [tabindex]')).toHaveCount(0)
  await page.addStyleTag({
    content:
      "#research * {letter-spacing:.12em!important;word-spacing:.16em!important;line-height:1.5!important} #research p {margin-bottom:2em!important}",
  })
  await root
    .locator("details")
    .evaluateAll((ds) => ds.forEach((d) => (d.open = true)))
  for (const dark of [false, true]) {
    await chooseScheme(page, dark)
    for (const name of ["Standard", "High Contrast"]) {
      await page.locator("header button").click()
      const dialog = page.getByRole("dialog")
      for (const choice of [name, "Activada"])
        await dialog.getByRole("radio", { name: choice, exact: true }).click()
      await page.keyboard.press("Escape")
      await expect(scale).toHaveAttribute("aria-pressed", "true")
      await expect(page.locator("#reading-1")).toBeChecked()
      await expect(root.locator("#study-high")).toHaveCSS(
        "color-scheme",
        "light"
      )
      if (dark && name === "Standard") {
        const audit = await new AxeBuilder({ page })
          .include("#research")
          .analyze()
        expect(
          audit.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])
        ).toEqual([])
      }
      const enlarged = await page.addStyleTag({
        content: "html{font-size:200%}",
      })
      for (const width of [1024, 320]) {
        await page.setViewportSize({ width, height: 820 })
        expect(
          await root
            .locator("article")
            .evaluateAll((nodes) =>
              nodes
                .filter((el) => el.scrollWidth > el.clientWidth + 1)
                .map((el) => el.id)
            )
        ).toEqual([])
      }
      await enlarged.evaluate((el) => el.remove())
      expect(
        await root
          .locator("article")
          .evaluateAll((nodes) =>
            nodes
              .filter((el) => el.scrollWidth > el.clientWidth + 1)
              .map((el) => el.id)
          )
      ).toEqual([])
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth)
      ).toBe(320)
    }
  }
  await root.locator('a[href="/demo"]').press("Enter")
  await expect(page).toHaveURL(/\/demo$/)
  await expect(page.locator("#top")).toHaveCSS("color-scheme", "dark")
})
