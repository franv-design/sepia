import ts from "typescript"
import { test, expect } from "@playwright/test"
import { chooseScheme } from "./public-scheme.mjs"

test.beforeEach(async ({ page }) => {
  await page.goto("/doc")
  await page.waitForLoadState("networkidle")
})

test("Editors and selections survive all shared preferences", async ({
  page,
}) => {
  const by = (id) => page.locator("#" + id)
  await by("textarea-default").fill("Texto de prueba")
  await by("form-note").fill("Mantener")
  await by("input-invalid").fill("ana")
  await by("input-invalid").press("Tab")
  await page.keyboard.press("Shift+Tab")
  await expect(by("input-invalid")).toBeFocused()
  await expect(by("input-invalid")).toHaveAttribute("aria-invalid", "true")
  await by("input-invalid").fill("ana@example.org")
  await expect(by("input-invalid-error")).toHaveCount(0)
  const group = by("check-partial")
  await expect(group).toHaveAttribute("aria-checked", "mixed")
  await group.press("Space")
  await expect(group).toBeChecked()
  await group.press("Space")
  await expect(group).not.toBeChecked()
  await by("check-0").click()
  await by("radio-layout").click()
  await by("radio-daily").focus()
  await page.keyboard.down("ArrowRight")
  await expect(by("radio-weekly")).toBeFocused()
  await page.keyboard.up("ArrowRight")
  await expect(by("radio-weekly")).toBeChecked()
  await by("switch-default").click()
  await by("explore-clarity").click()
  await by("explore-motion").click()
  for (const dark of [false, true]) {
    if (dark) await chooseScheme(page, true)
    for (const high of [false, true]) {
      await by("explore-contrast").setChecked(high)
      await expect(group).toHaveAttribute("aria-checked", "mixed")
      await expect(by("textarea-default")).toHaveValue("Texto de prueba")
      await expect(by("form-note")).toHaveValue("Mantener")
      await expect(by("switch-default")).toBeChecked()
      await expect(by("radio-weekly")).toBeChecked()
    }
  }
})

test("Select cancels exploration, Dialog saves and restores focus", async ({
  page,
}) => {
  const channel = page.locator("#select-default")
  await channel.press("Space")
  await page.keyboard.press("ArrowDown")
  await expect(page.getByRole("option", { name: "Aplicación" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(channel).toBeFocused()
  await expect(channel).toHaveText("Correo")
  await channel.press("Space")
  await page.keyboard.press("End")
  await page.keyboard.press("Enter")
  await expect(channel).toContainText("Carta")
  await page.setViewportSize({ width: 320, height: 300 })
  await page.addStyleTag({
    content:
      "html{font-size:200%} *{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important} p{margin-block-end:2em!important}",
  })
  const trigger = page.locator("#dialog [aria-haspopup=dialog]")
  await trigger.click()
  const input = page.locator("#dialog-name")
  await expect(input).toBeFocused()
  await input.fill("Ana ".repeat(80))
  const dialog = page.getByRole("dialog")
  await expect
    .poll(() => dialog.evaluate((el) => el.scrollWidth - el.clientWidth))
    .toBeLessThanOrEqual(1)
  await dialog.getByRole("button", { name: "Guardar" }).click()
  await expect(trigger).toBeFocused()
  await expect(page.locator("#dialog output")).toContainText("Ana Ana")
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBe(320)
})

test("Tooltip persists on hover, dismisses with Escape and code copies in English", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.evaluate(() => localStorage.setItem("sepia.language", "en"))
  await page.reload()
  const copy = page
    .locator("#tooltip")
    .getByRole("button", { name: "Copy", exact: true })
  await copy.hover()
  const tip = page.locator("[data-slot=tooltip-content]")
  await expect(tip).toBeVisible()
  await tip.hover()
  await expect(tip).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(tip).toBeHidden()
  await page.locator("#action-size").click()
  await page.getByRole("option", { name: "icon", exact: true }).click()
  await page.locator("#action-name").fill('Add "A"')
  await expect(page.locator("#configured-button")).toHaveAccessibleName(
    'Add "A"'
  )
  const details = page.locator("#button details").first()
  await details.locator("summary").click()
  await details.getByRole("button", { name: "Copy code" }).click()
  await expect(details.getByRole("status")).toHaveText("Copied")
  expect(
    (await page.evaluate(() => navigator.clipboard.readText())).replaceAll(
      "\r\n",
      "\n"
    )
  ).toBe(await details.locator("code").textContent())
})

test("Examples parse as TSX and remain readable at 320 CSS px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await page.locator("#explore-clarity").check()
  await page.addStyleTag({
    content:
      "html{font-size:200%} *{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important} p{margin-block-end:2em!important}",
  })
  const details = page.locator("#components ~ section details")
  await details.evaluateAll((items) =>
    items.forEach((item) => (item.open = true))
  )
  const snippets = await details.locator("pre code").allTextContents()
  expect(snippets.length).toBeGreaterThanOrEqual(12)
  for (const snippet of snippets) {
    const result = ts.transpileModule(snippet, {
      fileName: "example.tsx",
      reportDiagnostics: true,
      compilerOptions: {
        jsx: ts.JsxEmit.ReactJSX,
        target: ts.ScriptTarget.ESNext,
      },
    })
    expect(
      result.diagnostics.map((d) => d.messageText),
      snippet
    ).toEqual([])
  }
  expect(
    await page
      .locator("#components ~ section")
      .evaluateAll((sections) =>
        sections
          .filter((el) => el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.id)
      )
  ).toEqual([])
  await expect(page.locator("html")).toHaveJSProperty("scrollWidth", 320)
})

test("Label, disabled states and local submission", async ({ page }) => {
  const by = (id) => page.locator("#" + id)
  await page.locator('label[for="label-check"]').click()
  await expect(by("label-check")).toBeChecked()
  await by("action-disable").click()
  await expect(by("configured-button")).toBeDisabled()
  await by("switch-disable").click()
  await expect(by("switch-default")).toBeDisabled()
  await by("channel-disabled").click()
  await expect(by("select-default")).toBeDisabled()
  const submit = by("formulario").getByRole("button", {
    name: "Enviar solicitud",
  })
  await submit.click()
  await expect(by("form-name")).toBeFocused()
  await expect(by("form-name-error")).toBeVisible()
  await by("form-name").fill("Ana")
  await by("form-updates").click()
  await submit.click()
  await expect(by("formulario").locator("output")).toContainText(
    "Avisos activados"
  )
  await expect(
    page.getByRole("link", { name: "Explorar la demo", exact: true })
  ).toHaveAttribute("href", "/demo")
})

test("Button variant and size specimens remain real and share activations", async ({ page }) => {
  const section = page.locator("#button")
  const variants = section.locator("[data-variants]")
  const sizes = section.locator("[data-button-sizes]")
  const count = section.locator("output").first()
  await expect(variants.getByRole("button")).toHaveCount(6)
  await expect(sizes.getByRole("button")).toHaveCount(8)
  for (const variant of ["default", "outline", "secondary", "ghost", "destructive", "link"]) {
    await expect(variants.locator('button[data-variant="' + variant + '"]')).toHaveCount(1)
  }
  for (const size of ["xs", "sm", "default", "lg", "icon-xs", "icon-sm", "icon", "icon-lg"]) {
    await expect(sizes.locator('button[data-size="' + size + '"]')).toHaveCount(1)
  }
  await variants.getByRole("button").first().click()
  await sizes.getByRole("button").last().click()
  await expect(count).toContainText("2")
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const specimen of [variants, sizes]) {
      expect(await specimen.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
    }
  }
})

test("Form specimens preserve the real validation and availability signals", async ({ page }) => {
  const example = page.locator("[data-validation-specimen]")
  const field = example.locator("#input-invalid")
  await field.fill("ana")
  await field.press("Tab")
  await page.keyboard.press("Shift+Tab")
  await expect(field).toBeFocused()
  await expect(field).toHaveAttribute("aria-invalid", "true")
  await expect(field).toHaveAttribute("aria-describedby", "input-invalid-description input-invalid-error")
  await expect(example.getByRole("alert")).toBeVisible()
  const marks = example.locator('dl span[aria-hidden="true"]')
  const border = await marks.first().evaluate((el) => getComputedStyle(el).borderTopColor)
  const ring = await marks.last().evaluate((el) => getComputedStyle(el).outlineColor)
  await expect(field).toHaveCSS("border-top-color", border)
  await expect(field).toHaveCSS("outline-color", ring)
  await field.fill("ana@example.org")
  await expect(example.getByRole("alert")).toHaveCount(0)

  const availability = page.locator("[data-input-availability]")
  const readonly = availability.locator("#input-readonly")
  const disabled = availability.locator("#input-disabled")
  await expect(readonly).toHaveValue("Ana")
  await expect(disabled).toHaveValue("Ana")
  await expect(readonly).toHaveJSProperty("readOnly", true)
  await expect(disabled).toBeDisabled()
  await readonly.focus()
  await expect(readonly).toBeFocused()
  await readonly.press("Tab")
  await expect(page.locator("#input-file")).toBeFocused()

  await page.setViewportSize({ width: 320, height: 900 })
  for (const specimen of [example, availability, page.locator('[data-editor-specimen="input"]'), page.locator('[data-editor-specimen="textarea"]')]) {
    expect(await specimen.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
  }
})

test("Selection specimens keep persistent values distinct from availability", async ({ page }) => {
  const group = page.locator("[data-checkbox-group]")
  await expect(group.getByRole("checkbox")).toHaveCount(4)
  const master = group.locator("#check-partial")
  await expect(master).toHaveAttribute("aria-checked", "mixed")
  await master.press("Space")
  await expect(master).toBeChecked()
  await group.locator("#check-0").press("Space")
  await expect(master).toHaveAttribute("aria-checked", "mixed")
  const checkboxPair = page.locator('[data-selection-availability="checkbox"]')
  await expect(checkboxPair.locator("#check-disabled")).toBeChecked()
  await expect(checkboxPair.locator("#check-off")).not.toBeChecked()
  for (const control of await checkboxPair.getByRole("checkbox").all()) {
    await expect(control).toBeDisabled()
  }

  const radio = page.locator("#radio-weekly")
  await radio.click()
  await page.locator("#radio-disable").click()
  await expect(radio).toBeChecked()
  await expect(radio).toBeDisabled()
  await page.locator("#radio-disable").click()
  await expect(radio).toBeChecked()

  const switchPair = page.locator('[data-selection-availability="switch"]')
  await expect(switchPair.locator("#switch-on-disabled")).toBeChecked()
  await expect(switchPair.locator("#switch-disabled")).not.toBeChecked()
  for (const control of await switchPair.getByRole("switch").all()) {
    await expect(control).toBeDisabled()
    await expect(control).toHaveAttribute("data-size", "default")
  }
  await expect(page.locator("#switch-small")).toHaveAttribute("data-size", "sm")

  await page.setViewportSize({ width: 320, height: 900 })
  for (const specimen of [group, checkboxPair, switchPair]) {
    expect(await specimen.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
  }
})

test("Contextual overlay specimens retain confirmed values and real interactions", async ({ page }) => {
  const select = page.locator('[data-overlay-specimen="select"]')
  const trigger = select.locator("#select-default")
  await expect(select.locator("output")).toContainText("Correo")
  await trigger.press("Space")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await expect(select.locator("output")).toContainText("Correo")

  const profile = page.locator('[data-overlay-specimen="dialog"]')
  const open = profile.locator('[aria-haspopup="dialog"]')
  await open.click()
  await expect(page.locator("#dialog-name")).toBeFocused()
  await page.locator("#dialog-name").fill("Fran")
  await page.keyboard.press("Escape")
  await expect(open).toBeFocused()
  await expect(profile.locator("output")).toContainText("Ana")

  const message = page.locator('[data-overlay-specimen="tooltip"]')
  await expect(message.getByRole("button")).toHaveCount(4)
  await message.getByRole("button", { name: "Regenerar", exact: true }).click()
  await expect(message.locator('p[aria-live="polite"]')).toContainText("Tu solicitud sigue en revisión.")

  await page.setViewportSize({ width: 320, height: 900 })
  for (const specimen of [select, profile, message]) {
    expect(await specimen.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
  }
})
