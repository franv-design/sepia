import { test, expect } from "@playwright/test"
import { site } from "../../app/site.ts"
import AxeBuilder from "@axe-core/playwright"
import { readFileSync } from "node:fs"
import { chooseScheme } from "./public-scheme.mjs"
const inventory = JSON.parse(readFileSync("app/color-inventory.json", "utf8"))
const values = { ...inventory.primitives, ...inventory.endpoints }
for (const path of ["/doc", "/research", "/", "/demo"]) {
  test("Public route " + path, async ({ page }) => {
    await page.goto(path)
    await page.waitForLoadState("networkidle")
    const canonical = new URL(path, site.url)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href", path === "/" ? canonical.origin : canonical.href
    )
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content", site.indexing ? /^index(,|$)/ : /^noindex(,|$)/
    )
    for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
      await expect(page.locator(selector)).toHaveAttribute(
        "content", site.url + "/opengraph-image.png"
      )
    }
    await expect(page.locator("main")).toHaveCount(1)
    await expect(
      page.locator(path === "/demo" ? "h1" : "main h1")
    ).toHaveCount(1)
    await expect(page.locator("header [aria-current]")).toHaveAttribute(
      "href",
      path
    )
    expect(
      await page.evaluate(() =>
        Array.from(document.links)
          .filter(
            (a) =>
              a.origin === location.origin &&
              a.pathname === location.pathname &&
              a.hash &&
              !document.getElementById(a.hash.slice(1))
          )
          .map((a) => a.hash)
      )
    ).toEqual([])
    console.log(
      path,
      await page.evaluate(() => {
        const links = Array.from(document.links)
          .filter((a) => a.origin === location.origin)
          .map((a) => a.href)
        return [links.length, new Set(links).size]
      })
    )
    await page.keyboard.press("Tab")
    await expect(page.locator('header a[href="#main"]')).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(page.locator("main")).toBeFocused()
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 840 })
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBe(width)
    }
    await page.evaluate(() => {
      document.body.style.zoom = "2"
    })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(1440)
    await page.evaluate(() => {
      document.body.style.zoom = ""
    })
    const audit = await new AxeBuilder({ page }).analyze()
    expect(
      audit.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])
    ).toEqual([])
  })
}
test("Role sources match all four scopes independently of the table", async ({
  page,
}) => {
  await page.goto("/doc")
  await page.waitForLoadState("networkidle")
  for (const [index, keys] of [
    ["standard", "high"],
    ["dark", "darkHigh"],
  ].entries()) {
    await page.locator("#color-roles input").nth(index).check()
    const rows = await page
      .locator("#color-roles tbody tr")
      .evaluateAll((rows) =>
        Object.fromEntries(
          rows.map((row) => [
            row.querySelector("th code").textContent.slice(2),
            Array.from(
              row.querySelectorAll("td code"),
              (code) => code.textContent
            ),
          ])
        )
      )
    expect(rows).toEqual(
      Object.fromEntries(
        inventory.roles.flatMap((group) =>
          group.items.map((role) => [
            role.name,
            keys.map((key) => values[role[key]] ?? role[key]),
          ])
        )
      )
    )
  }
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-adaptive-scheme",
    "dark"
  )
  const main = page.locator("main")
  for (const dark of [false, true]) {
    await chooseScheme(page, dark)
    for (const high of [false, true]) {
      await page.locator("#explore-contrast").setChecked(high)
      const mode = dark
        ? high
          ? "darkHigh"
          : "dark"
        : high
          ? "high"
          : "standard"
      const expected = Object.fromEntries(
        inventory.roles.flatMap((g) =>
          g.items.map((r) => [r.name, values[r[mode]] ?? r[mode]])
        )
      )
      for (const clarity of [false, true])
        for (const motion of [false, true]) {
          await page.locator("#explore-clarity").setChecked(clarity)
          await page.locator("#explore-motion").setChecked(motion)
          await expect(main).toHaveAttribute(
            "data-legibility",
            clarity ? "enhanced" : "standard"
          )
          await expect(main).toHaveAttribute(
            "data-motion",
            motion ? "reduce" : "standard"
          )
          expect(
            await main.evaluate((el, keys) => {
              const css = getComputedStyle(el)
              return Object.fromEntries(
                keys.map((k) => [
                  k,
                  css
                    .getPropertyValue("--" + k)
                    .trim()
                    .replace(/^#(.)(.)(.)$/, "#$1$1$2$2$3$3")
                    .toUpperCase(),
                ])
              )
            }, Object.keys(expected))
          ).toEqual(expected)
        }
    }
  }
})
test("Legacy article, history and global session", async ({ page }) => {
  await page.goto("/#research-disabled")
  await expect(page).toHaveURL(/\/research#research-disabled$/)
  await expect(page.locator("#research-disabled")).toBeFocused()
  await chooseScheme(page, true)
  await page.locator('header a[href="/doc"]').click()
  await expect(page.locator("#form-name")).toBeVisible()
  await expect(page.locator("#top")).toHaveCSS("color-scheme", "dark")
  await page.goBack()
  await expect(page).toHaveURL(/\/research#research-disabled$/)
  await expect(page.locator("#top")).toHaveCSS("color-scheme", "dark")
  await page.goForward()
  await expect(page.locator("#form-name")).toBeVisible()
})

test("Legacy paths, article links and Home anchors", async ({ page }) => {
  for (const [from, to] of [
    ["/sepia?ref=old#feedback", "/?ref=old#feedback"],
    ["/demo/chat?ref=old", "/demo?ref=old"],
    ["/?ref=old#checkbox", "/doc?ref=old#checkbox"],
    ["/#research", "/#research"],
    ["/doc#research", "/research#research"],
  ]) {
    await page.goto(from)
    await expect(page).toHaveURL(to)
    const hash = new URL(page.url()).hash
    if (hash) await expect(page.locator(hash)).toBeVisible()
  }
})
