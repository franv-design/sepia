import { test, expect } from "@playwright/test"
import { readFileSync } from "node:fs"
import { execFileSync } from "node:child_process"

test("Colour inventory matches the token files", () => {
  execFileSync(process.execPath, ["scripts/color-inventory.mjs", "--check"])
})

for (const width of [320, 1280])
  test("Explore colour journey " + width, async ({ page, context }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto("/doc#foundation-color")
    if (width === 320) await page.locator("main nav > button").press("Enter")
    await expect(page.locator("main nav [aria-current]")).toHaveAttribute(
      "href",
      "#foundations"
    )
    await page.locator('main nav a[href="#tokens"]').press("Enter")
    const guide = page.locator("#tokens")
    const inventory = JSON.parse(readFileSync("app/color-inventory.json", "utf8"))
    const roles = inventory.roles.flatMap((group) => group.items)
    for (const name of ["primary", "background", "ring", "destructive"]) {
      const role = roles.find((item) => item.name === name)
      const mapping = guide.locator('[data-mapping="' + name + '"]')
      await expect(mapping.locator("dt")).toHaveText([
        "Standard Light", "Standard Dark", "High Contrast Light", "High Contrast Dark",
      ])
      await expect(mapping.locator("dd code")).toHaveText(
        ["standard", "dark", "high", "darkHigh"].map(
          (key) => inventory.primitives[role[key]] ?? inventory.endpoints[role[key]]
        )
      )
    }
    await expect(
      guide.locator("#color-primitives").getByRole("radio")
    ).toHaveCount(52)
    await guide.locator("#color-primitives input:checked").press("ArrowRight")
    await expect(
      guide.locator("#color-primitives").getByText("--primitive-sea-600", { exact: true })
    ).toBeVisible()
    await context.grantPermissions(["clipboard-read", "clipboard-write"])
    await guide.getByText("Copiar valor").click()
    await expect(guide.getByRole("status")).toContainText("#00518F")
    for (const details of await guide.locator("details").all())
      if ((await details.getAttribute("open")) === null)
        await details.locator("summary").click()
    await expect(guide.getByRole("rowheader")).toHaveCount(43)
    const noOverflow = async () =>
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth)
      ).toBe(width)
    await noOverflow()
    const box = page.locator("#check-default")
    await page.locator('main nav a[href="#components"]').press("Enter")
    await page.locator('main nav a[href="#checkbox"]').press("Enter")
    await page.keyboard.press("Tab")
    await expect(box).toBeFocused()
    await box.press("Space")
    for (const to of ["tokens", "foundations", "components", "checkbox"]) {
      await page.locator('main nav a[href="#' + to + '"]').press("Enter")
      await expect(page.locator("#" + to)).toBeFocused()
      await expect(page.locator("main nav [aria-current]")).toHaveAttribute(
        "href",
        "#" + to
      )
    }
    await expect(box).toBeChecked()
    const controls = page.locator("#playground-start [data-slot=checkbox]")
    for (const control of await controls.all()) await control.press("Space")
    await expect(box).toBeChecked()
    await expect(box).toHaveCSS("background-color", "rgb(0, 60, 107)")
    await page.locator("#site-language").click()
    await page.getByRole("option", { name: "English" }).click()
    await expect(guide.getByText("Copy value")).toBeVisible()
    await expect(guide.getByText("Table colour scheme")).toBeVisible()
    await expect(box).toBeChecked()
    await noOverflow()
    expect(
      await page
        .locator('main a[href^="#"]')
        .evaluateAll((links) =>
          links
            .filter((a) => !document.getElementById(a.hash.slice(1)))
            .map((a) => a.hash)
        )
    ).toEqual([])
  })
test("Reference filters, shared settings and comparison portals at 320px", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.goto("/doc")
  await page.waitForLoadState("networkidle")
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  const roles = page.locator("#color-roles")
  const search = roles.getByRole("searchbox")
  await search.fill("--primary")
  await roles
    .getByRole("button", { name: "Copiar --primary", exact: true })
    .click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "--primary"
  )
  const value = await roles
    .getByRole("row")
    .filter({ has: page.getByText("--primary", { exact: true }) })
    .locator("td code")
    .first()
    .innerText()
  await search.fill(value)
  await expect(roles.getByText("--primary", { exact: true })).toBeVisible()
  await roles.locator("select").selectOption("surfaces")
  await search.fill("no-result")
  await expect(roles.getByText(/Sin resultados/)).toBeVisible()
  await roles.getByText("Restablecer filtros").click()
  await expect(roles.getByRole("rowheader")).toHaveCount(43)
  await roles.getByLabel("Dark").check()
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-adaptive-scheme",
    "dark"
  )
  await page.locator("#intro-title").fill("Núria")
  await page.locator("#delivery-note").fill("Entrega")
  for (const name of ["scheme", "clarity", "motion"])
    await page.locator("#explore-" + name).click()
  await expect(page.locator("#intro-title")).toHaveValue("Núria")
  await expect(page.locator("#delivery-note")).toHaveValue("Entrega")
  const high = page.locator("#foundation-surfaces figure").last()
  const trigger = high.getByRole("button", { name: "Ver contenido" })
  for (const [control, role] of [
    [high.getByRole("combobox"), "listbox"],
    [trigger, "dialog"],
  ]) {
    if (role === "dialog") {
      await control.focus()
      await expect(page.getByRole("tooltip")).toBeVisible()
      await expect(
        page.locator('[data-slot="tooltip-content"]')
      ).toHaveAttribute("data-contrast", "high")
    }
    await control.press("Enter")
    const portal = page.getByRole(role)
    await expect(portal).toHaveAttribute("data-contrast", "high")
    await expect(portal).toHaveAttribute("data-adaptive-scheme", "dark")
    await expect(portal).toHaveAttribute("data-legibility", "enhanced")
    await expect(portal).toHaveAttribute("data-motion", "reduce")
    await page.keyboard.press("Escape")
    await expect(control).toBeFocused()
  }
  await page.addStyleTag({
    content:
      "html{font-size:125%} *{letter-spacing:.12em!important;word-spacing:.16em!important;line-height:1.5!important} p{margin-bottom:2em!important}",
  })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320
  )
})
