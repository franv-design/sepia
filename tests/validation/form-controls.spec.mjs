import { expect, test } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"
import { readGeometry } from "./browser-measurements.mjs"

const route = "/lab/form-controls"
const candidateForm = (page) =>
  page.getByRole("form", { name: "Formulario Adaptive Candidate" })

test("compara alternativas locales y mide geometría y contraste", async ({
  page,
}) => {
  await page.goto("/lab/integration")
  await page.getByRole("link", { name: /Form Controls/ }).click()
  await expect(page.getByRole("heading", { name: "Form Controls Lab" })).toBeVisible()
  const comparison = page.getByRole("region", { name: "Comparador de estados" })
  const control = comparison.locator(
    '[data-model="candidate"] [data-form-control]'
  )
  await expect(async () => {
    await comparison
      .getByRole("button", { name: "Medir estilos y contraste" })
      .click()
    await expect(
      comparison.locator("dd").filter({ hasText: /:1$/ }).first()
    ).toBeVisible({ timeout: 500 })
  }).toPass({ timeout: 8000 })
  await comparison.getByLabel("Interacción simulada").selectOption("Hover")
  await expect(control).toHaveCSS("border-top-color", "rgb(0, 101, 179)")
  await comparison
    .getByLabel("Hover", { exact: true })
    .selectOption("B · Contorno")
  await expect(control).toHaveCSS("border-top-color", "rgb(97, 65, 31)")
  await comparison
    .getByLabel("Hover", { exact: true })
    .selectOption("C · Superficie")
  await expect(control).toHaveCSS("background-color", "rgb(245, 242, 240)")
  await comparison
    .getByLabel("Interacción simulada")
    .selectOption("Focus-visible")
  await comparison.getByLabel("Validación").selectOption("Invalid")
  await expect(control).toHaveCSS("outline-width", "2px")
  await expect(control).toHaveCSS("border-top-color", "rgb(187, 70, 47)")
  await comparison.getByLabel("Borde de error").selectOption("Terracota/500")
  await expect(control).toHaveCSS("border-top-color", "rgb(131, 49, 33)")
  await comparison
    .getByRole("button", { name: "Medir estilos y contraste" })
    .click()
  await expect(
    comparison.locator("dd").filter({ hasText: /:1$/ }).first()
  ).toBeVisible()
  await comparison.getByLabel("Disponibilidad").selectOption("Read-only")
  await comparison
    .getByLabel("Read-only", { exact: true })
    .selectOption("B · Muted")
  await expect(control).toHaveAttribute("readonly", "")
  await expect(control).toHaveCSS("background-color", "rgb(245, 242, 240)")
  await comparison.getByLabel("Contenido").selectOption("Filled")
  await comparison.getByLabel("Disponibilidad").selectOption("Disabled")
  await expect(control).toHaveValue("Referencia 0042")
  await expect(control).toHaveCSS("border-top-style", "dashed")
  await expect(control).toHaveCSS("opacity", "1")
  await comparison.getByRole("button", { name: "Restablecer ajustes" }).click()
  await expect(control).toHaveCSS("border-top-color", "rgb(124, 83, 39)")
  await expect(comparison.getByLabel("Read-only", { exact: true })).toHaveValue("B · Muted")
})

test("mide los contornos y el mensaje sobre las superficies efectivas", async ({ page }) => {
  await page.goto(route)
  const comparison = page.getByRole("region", { name: "Comparador de estados" })
  const candidate = comparison.locator('[data-model="candidate"]')
  const control = candidate.locator("[data-form-control]")
  const error = candidate.locator('[data-slot="field-error"]')
  const simulation = comparison.getByLabel("Interacción simulada")
  const host = comparison.getByLabel("Superficie anfitriona")
  await comparison.getByLabel("Validación").selectOption("Invalid")
  for (const [surface, text, border] of [
    ["Blanco", "187, 70, 47", "187, 70, 47"],
    ["Neutral/50", "187, 70, 47", "187, 70, 47"],
    ["Muted", "187, 70, 47", "187, 70, 47"],
    ["Sand/50", "187, 70, 47", "187, 70, 47"],
    ["Sand/100", "102, 38, 26", "187, 70, 47"],
    ["Sand/200", "102, 38, 26", "131, 49, 33"],
  ]) {
    await host.selectOption(surface)
    await expect(error).toHaveCSS("color", `rgb(${text})`)
    for (const interaction of ["Default", "Hover", "Active", "Focus", "Focus-visible"]) {
      await simulation.selectOption(interaction)
      await expect(control).toHaveCSS("border-top-color", `rgb(${border})`)
      await expect(control).toHaveCSS("outline-color", interaction === "Focus-visible"
        ? "rgb(0, 101, 179)"
        : `rgb(${border})`)
      await expect(control).toHaveCSS("outline-offset", "2px")
    }
    await comparison.getByRole("button", { name: "Medir estilos y contraste" }).click()
    for (const [label, threshold] of [
      ["Contraste de mensaje / anfitrión", 4.5],
      ["Contraste de borde / anfitrión", 3],
      ["Contraste de borde / interior", 3],
      ["Contraste de outline / anfitrión", 3],
    ]) {
      const ratio = comparison.getByText(label, { exact: true })
        .last().locator("xpath=following-sibling::dd")
      await expect(ratio).toHaveText(/:1$/)
      expect(parseFloat(await ratio.innerText())).toBeGreaterThanOrEqual(threshold)
    }
  }
})

test("mantiene la geometría durante hover, pulsación y edición", async ({ page }) => {
  await page.goto(route)
  const form = candidateForm(page)
  const blue = "rgb(0, 101, 179)"
  await expect(form.getByLabel("Canal anterior")).toContainText("Correo electrónico")
  await page.evaluate(() => document.fonts.ready)
  for (const name of ["Correo electrónico", /Instrucciones adicionales/]) {
    const control = form.getByRole("textbox", { name, exact: true })
    await control.scrollIntoViewIfNeeded()
    const idle = await control.evaluate(readGeometry)
    await control.hover()
    const before = await control.evaluate(readGeometry)
    expect(before.rect).toEqual(idle.rect)
    expect(before.hits).toEqual(idle.hits)
    const scrollBefore = await page.evaluate(() => scrollY)
    await expect(control).toHaveCSS("border-top-color", blue)
    await expect(control).toHaveCSS("outline-style", "none")
    await page.mouse.down()
    expect(await control.evaluate((node) => node.matches(":active"))).toBe(true)
    await expect(control).toHaveCSS("outline-color", blue)
    await expect(control).toHaveCSS("outline-width", "2px")
    await expect(control).toHaveCSS("outline-offset", "2px")
    await expect(control).toHaveCSS("box-shadow", "none")
    const pressed = await control.evaluate(readGeometry)
    const scrollDelta = await page.evaluate(() => scrollY) - scrollBefore
    expect(pressed).toMatchObject({
      rect: { ...before.rect, y: before.rect.y - scrollDelta },
      neighbor: { ...before.neighbor, y: before.neighbor.y - scrollDelta },
      hits: before.hits,
      centered24: true,
      gapAndPadding: before.gapAndPadding,
    })
    await page.mouse.up()
    await control.pressSequentially("a")
    await expect(control).toBeFocused()
    await expect(control).toHaveCSS("outline-color", blue)
    const spacing = await control.evaluate((node) => {
      const { top, bottom, left, right } = node.getBoundingClientRect()
      const panel = node.closest("article").getBoundingClientRect()
      const label = node.labels[0].getBoundingClientRect()
      const description = node.nextElementSibling.getBoundingClientRect()
      return Math.min(top - label.bottom, description.top - bottom, left - panel.left, panel.right - right)
    })
    expect(spacing).toBeGreaterThanOrEqual(4)
  }
  const reference = form.getByLabel("Referencia de entrega")
  await reference.hover()
  await expect(reference).toHaveCSS("border-top-color", blue)
  await reference.focus()
  await expect(reference).toHaveCSS("background-color", "rgb(245, 242, 240)")
  await expect(reference).toHaveCSS("outline-color", blue)
  await reference.press("Home")
  await reference.press("Shift+End")
  await reference.press("ControlOrMeta+c")
  const email = form.getByRole("textbox", { name: "Correo electrónico", exact: true })
  await email.fill("")
  await email.press("ControlOrMeta+v")
  await expect(email).toHaveValue("Referencia 0042")
  const disabled = form.getByLabel("Nota archivada")
  await disabled.scrollIntoViewIfNeeded()
  await page.mouse.move(...await disabled.evaluate((node) => {
    const rect = node.getBoundingClientRect()
    return [rect.left + rect.width / 2, rect.top + rect.height / 2]
  }))
  await expect(disabled).toHaveCSS("border-top-style", "dashed")
  await expect(disabled).toHaveCSS("outline-style", "none")
})

test.describe("puntero táctil sin hover", () => {
  test.use({ hasTouch: true })

  test("el hover emulado no cambia el borde de un trigger cerrado", async ({ page }) => {
    await page.goto(route)
    const trigger = candidateForm(page).getByRole("combobox", { name: "Canal de entrega" })
    expect(await page.evaluate(() => matchMedia("(hover: none)").matches)).toBe(true)
    await trigger.hover()
    await expect(trigger).toHaveCSS("border-top-color", "rgb(124, 83, 39)")
    await trigger.tap()
    const menu = page.getByRole("listbox")
    await expect(menu).toBeVisible()
    await menu.getByRole("option", { name: "Chat" }).tap()
    await expect(menu).toBeHidden()
    await expect(trigger).toContainText("Chat")
  })
})

test("valida, conserva valores y distingue disabled de read-only durante el envío", async ({
  page,
}) => {
  await page.goto(route)
  const form = candidateForm(page)
  const email = form.getByRole("textbox", {
    name: "Correo electrónico",
    exact: true,
  })
  const password = form.getByLabel("Contraseña de prueba")
  const note = form.getByLabel(/Instrucciones adicionales/)
  const trigger = form.getByRole("combobox", { name: "Canal de entrega" })
  const submit = form.getByRole("button", { name: "Probar envío" })
  await expect(email).not.toHaveAttribute("aria-invalid")
  await email.fill("incorrecto")
  await password.pressSequentially("12345")
  await submit.click()
  await expect(email).toBeFocused()
  await expect(email).toHaveAccessibleDescription(/Usa un formato/)
  await expect(email).toHaveValue("incorrecto")
  await expect(email).toHaveAttribute("aria-invalid", "true")
  await expect(email).toHaveCSS("border-top-color", "rgb(187, 70, 47)")
  await email.press("End")
  await email.pressSequentially("x")
  await expect(email).toHaveValue("incorrectox")
  await expect(email).toHaveAccessibleDescription(/Usa un formato/)
  await expect(email).toHaveCSS("outline-color", "rgb(0, 101, 179)")
  const errorGap = await email.evaluate((node) =>
    node.parentElement.querySelector('[data-slot="field-error"]').getBoundingClientRect().top -
    node.getBoundingClientRect().bottom
  )
  expect(errorGap).toBeGreaterThanOrEqual(4)
  await expect(password).toHaveAccessibleDescription(/al menos 8 caracteres/)
  await expect(trigger).toHaveAccessibleDescription(
    /Elige un canal de entrega disponible/
  )
  expect(
    (await new AxeBuilder({ page }).exclude('[data-model="maia"]').analyze())
      .violations
  ).toEqual([])
  const baselineAxe = await new AxeBuilder({ page })
    .include('[data-model="maia"]')
    .analyze()
  expect(baselineAxe.violations.map((violation) => violation.id)).toEqual([
    "color-contrast",
  ])
  await email.fill("nombre@ejemplo.com")
  await password.press("End")
  await password.pressSequentially("678")
  await note.fill("Primera línea\nSegunda línea")
  await trigger.press("ArrowDown")
  await page.getByRole("option", { name: "Correo electrónico" }).press("Enter")
  await submit.click()
  await expect(form.locator("output")).toHaveText(
    "Envío local preparado. Campos incluidos: email, note, channel, reference, history."
  )
  const reference = form.getByLabel("Referencia de entrega")
  await reference.focus()
  await reference.press("Home")
  await reference.press("Shift+End")
  expect(
    await reference.evaluate((node) => node.selectionEnd - node.selectionStart)
  ).toBe("Referencia 0042".length)
  await expect(email).not.toHaveAttribute("aria-invalid")
  const baseline = page.getByRole("form", { name: "Formulario Baseline Maia" })
  await baseline.getByRole("button", { name: "Probar envío" }).click()
  await expect(
    baseline.getByRole("textbox", { name: "Correo electrónico", exact: true })
  ).toBeFocused()
  await expect(baseline.locator("output")).toBeEmpty()
})

test("Radix conserva teclado, selección persistente y portal con tokens locales", async ({
  page,
}) => {
  await page.goto(route)
  const trigger = page
    .getByRole("form", {
      name: "Formulario Adaptive Candidate",
      includeHidden: true,
    })
    .locator('[data-slot="select-trigger"]')
    .first()
  await candidateForm(page).getByLabel(/Instrucciones adicionales/).press("Tab")
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(trigger).toHaveCSS("outline-color", "rgb(0, 101, 179)")
  await trigger.press("Space")
  const menu = page.getByRole("listbox")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(menu).toHaveCSS("background-color", "rgb(251, 250, 249)")
  expect(await menu.evaluate((node) => !node.closest("[data-model]"))).toBe(
    true
  )
  const email = menu.getByRole("option", { name: "Correo electrónico" })
  const disabled = menu.getByRole("option", { name: /Teléfono/ })
  const post = menu.getByRole("option", { name: /Correo postal/ })
  await expect(email).toBeFocused()
  expect(await trigger.evaluate((node) => node.matches(":focus-visible"))).toBe(false)
  await expect(trigger).toHaveCSS("outline-style", "none")
  await expect(email).toHaveCSS("outline-width", "2px")
  await expect(email).toHaveCSS("outline-style", "solid")
  await expect(disabled).toHaveAttribute("aria-disabled", "true")
  await email.press("ArrowDown")
  await expect(post).toBeFocused()
  await post.press("Space")
  await expect(trigger).toBeFocused()
  await expect(trigger).toContainText("Correo postal")
  await trigger.press("Enter")
  await expect(post).toHaveAttribute("data-state", "checked")
  await expect(post).toHaveAttribute("data-highlighted", "")
  await post.press("c")
  await expect(menu.getByRole("option", { name: "Chat" })).toBeFocused()
  await expect(post).toHaveAttribute("data-state", "checked")
  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("candidato a 320 CSS px con escalado, espaciado y preferencias de usuario", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" })
  await page.goto(route)
  const form = candidateForm(page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320
  )
  const email = form.getByRole("textbox", {
    name: "Correo electrónico",
    exact: true,
  })
  await email.focus()
  await expect(email).toHaveCSS("outline-width", "2px")
  await expect(email).toHaveCSS("outline-offset", "2px")
  const note = form.getByLabel(/Instrucciones adicionales/)
  await page.addStyleTag({
    content: `
    html { font-size: 200% !important; }
    * { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; }
    p { margin-block-end: 2em !important; }
  `,
  })
  await note.fill("A".repeat(120) + "\nSegunda línea")
  expect(
    await note.evaluate((node) => node.scrollWidth <= node.clientWidth)
  ).toBe(true)
  expect(
    await form.evaluate((node) => node.scrollWidth <= node.clientWidth)
  ).toBe(true)
  const trigger = form.getByRole("combobox", { name: "Canal de entrega" })
  await trigger.press("ArrowDown")
  const menu = page.getByRole("listbox")
  await expect(menu).toHaveCSS("animation-name", "none")
  const focusedOption = menu.locator("[data-highlighted]")
  await expect(focusedOption).toHaveCSS("outline-style", "solid")
  await expect(focusedOption).toHaveCSS("outline-offset", "-2px")
  const forcedColors = await focusedOption.evaluate((node) => {
    const css = getComputedStyle(node)
    return { fill: css.backgroundColor, focus: css.outlineColor, text: css.color }
  })
  expect(forcedColors.focus).toBe(forcedColors.text)
  expect(forcedColors.focus).not.toBe(forcedColors.fill)
  const box = await menu.boundingBox()
  expect(box.x).toBeGreaterThanOrEqual(0)
  expect(box.x + box.width).toBeLessThanOrEqual(321)
})

test("Textarea crece con contenido y permite probar resize con scroll", async ({
  page,
}) => {
  await page.goto(route)
  const form = candidateForm(page)
  const note = form.getByLabel(/Instrucciones adicionales/)
  const content = Array.from(
    { length: 10 },
    (_, index) => "Línea " + (index + 1)
  ).join("\n")
  const initial = await note.evaluate(readGeometry)
  expect(initial.rect.height).toBeGreaterThanOrEqual(64)
  expect(initial.rect.width).toBeGreaterThanOrEqual(24)
  const trigger = form.getByRole("combobox", { name: "Canal de entrega" })
  expect(
    (await trigger.evaluate(readGeometry)).rect.height
  ).toBeGreaterThanOrEqual(36)
  await note.fill(content)
  expect((await note.evaluate(readGeometry)).rect.height).toBeGreaterThan(
    initial.rect.height
  )
  await page.getByLabel("Altura de Textarea").selectOption("Resize vertical")
  await expect(note).toHaveValue(content)
  await expect(note).toHaveCSS("resize", "vertical")
  expect(
    await note.evaluate((node) => node.scrollHeight > node.clientHeight)
  ).toBe(true)
})

test("SelectItem conserva selección, geometría y foco durante Highlighted y Active", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(route)
  const trigger = page.getByRole("combobox", { name: "Opción seleccionada", exact: true })
  const menu = page.getByRole("listbox")
  const email = menu.getByRole("option", { name: "Correo electrónico" })
  const text = menu.getByRole("option", { name: "Mensaje de texto" })
  const disabled = menu.getByRole("option", { name: /Teléfono/ })
  const foreground = "rgb(12, 10, 8)"
  const sea = "rgb(0, 101, 179)"
  await trigger.press("ArrowDown")
  await expect(email).toBeFocused()
  await expect(email).toHaveCSS("background-color", "rgb(245, 242, 240)")
  await expect(email).toHaveCSS("outline-color", sea)
  await expect(email).toHaveCSS("outline-style", "solid")
  await expect(email).toHaveCSS("outline-width", "2px")
  await expect(email).toHaveCSS("outline-offset", "-2px")
  await expect(email.locator("svg")).toHaveCSS("color", sea)
  const geometry = (item) => item.evaluate((node) => [node, node.lastElementChild].map(
    (element) => element.getBoundingClientRect().toJSON()
  ))
  const before = await geometry(email)
  const menuBox = await menu.boundingBox()
  const nextBox = await disabled.boundingBox()
  expect(before[0].top).toBeGreaterThanOrEqual(menuBox.y)
  expect(before[0].left).toBeGreaterThanOrEqual(menuBox.x)
  expect(before[0].right).toBeLessThanOrEqual(menuBox.x + menuBox.width)
  expect(before[0].bottom).toBeLessThanOrEqual(nextBox.y)
  await page.keyboard.press("ArrowDown")
  await text.hover()
  await expect(email).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
  await expect(email).toHaveCSS("color", foreground)
  await expect(email.locator("svg")).toHaveCSS("color", sea)
  await expect(email).toHaveCSS("font-weight", await text.evaluate((node) => getComputedStyle(node).fontWeight))
  await email.hover()
  await page.mouse.down()
  await expect(email).toHaveCSS("background-color", "rgb(231, 225, 218)")
  await expect(email).toHaveCSS("color", foreground)
  await expect(email.locator("svg")).toHaveCSS("color", sea)
  expect(await geometry(email)).toEqual(before)
  await page.mouse.up()
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()

  const disabledTrigger = page.getByRole("combobox", { name: "Opción inicial seleccionada y deshabilitada" })
  await disabledTrigger.press("Enter")
  await expect(disabled).toHaveAttribute("data-state", "checked")
  await expect(disabled).toHaveAttribute("aria-disabled", "true")
  await expect(disabled).toHaveCSS("color", "rgb(98, 82, 65)")
  await expect(disabled.locator("svg")).toHaveCSS("color", "rgb(98, 82, 65)")
  await expect(disabled).toHaveCSS("opacity", "1")
  await expect(disabled).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
  await expect(disabled).toHaveCSS("outline-style", "none")
  await page.keyboard.press("Escape")
  await expect(disabledTrigger).toBeFocused()
})

test("SelectItem mide contraste sobre las superficies de la matriz", async ({ page }, testInfo) => {
  await page.goto(route)
  const matrix = page.getByRole("region", { name: /Matriz de SelectItem/ })
  const row = (label) => matrix.getByRole("listitem").filter({ has: page.getByText(label, { exact: true }) })
  const surface = matrix.getByLabel("Superficie de opciones simulada")
  for (const [host, ring, disabled] of [
    ["Background", "5.73", "7.18"], ["Blanco", "5.97", "7.49"],
    ["Muted", "5.36", "6.72"], ["Sand/50", "5.39", "6.75"],
    ["Sand/100", "4.66", "5.84"], ["Sand/200", "3.40", "7.57"],
  ]) {
    await surface.selectOption(host)
    await matrix.getByRole("button", { name: "Medir contraste de SelectItem" }).click()
    await expect(row("Selected + Highlighted + Focus-visible")).toContainText(`Texto 17.73:1 · Check 5.36:1 · Foco 5.36:1 interior / ${ring}:1 exterior`)
    await expect(row("Selected + Active + Focus-visible")).toContainText(`Texto 15.22:1 · Check 4.60:1 · Foco 4.60:1 interior / ${ring}:1 exterior`)
    await expect(row("Selected + Disabled")).toContainText(`Texto ${disabled}:1 · Check ${disabled}:1`)
    await expect(row("Selected + Focus-visible")).toContainText(`Check ${ring}:1 · Foco ${ring}:1 interior / ${ring}:1 exterior`)
    if (host === "Muted") await matrix.screenshot({ path: testInfo.outputPath("select-item-muted.png") })
  }
  await matrix.getByRole("button", { name: "Restablecer matriz" }).click()
  await expect(surface).toHaveValue("Background")
})
