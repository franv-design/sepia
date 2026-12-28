import { expect, test } from "@playwright/test"

const route = "/lab/form-controls"
const form = (page, model = "Adaptive Candidate") =>
  page.getByRole("form", { name: "Formulario " + model, includeHidden: true })

async function readStyles(locator) {
  return locator.evaluate((node) => {
    const css = getComputedStyle(node)
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 1
    const context = canvas.getContext("2d", { willReadFrequently: true })
    const backgrounds = []
    for (let parent = node; parent; parent = parent.parentElement) {
      backgrounds.unshift(getComputedStyle(parent).backgroundColor)
    }
    const luma = (colors) => {
      context.clearRect(0, 0, 1, 1)
      for (const color of ["white", ...colors]) {
        context.fillStyle = color
        context.fillRect(0, 0, 1, 1)
      }
      return [0.2126, 0.7152, 0.0722].reduce((sum, weight, index) => {
        const channel = context.getImageData(0, 0, 1, 1).data[index] / 255
        return sum + weight * (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
      }, 0)
    }
    const ratio = (ink, layers = backgrounds) => {
      const surface = luma(layers)
      const paint = luma([...layers, ink])
      return (Math.max(surface, paint) + 0.05) / (Math.min(surface, paint) + 0.05)
    }
    const placeholder = getComputedStyle(node, "::placeholder")
    return {
      rect: node.getBoundingClientRect().toJSON(),
      font: [css.fontFamily, css.fontSize, css.lineHeight],
      opacity: css.opacity,
      background: css.backgroundColor,
      color: css.color,
      border: css.borderTop,
      radius: css.borderRadius,
      outline: css.outline,
      outlineOffset: css.outlineOffset,
      textRatio: node instanceof SVGElement
        ? ratio(css.stroke) : ratio(css.color),
      placeholderRatio: node.matches(":placeholder-shown") ? ratio(placeholder.color) : null,
      borderInsideRatio: ratio(css.borderTopColor),
      borderOutsideRatio: ratio(css.borderTopColor, backgrounds.slice(0, -1)),
      outlineOutsideRatio: css.outlineStyle === "none" ? null : ratio(css.outlineColor, backgrounds.slice(0, -1)),
      opacityNote: "Ratios include color alpha. Element opacity and antialiasing are reported separately.",
    }
  })
}

test("005B.5 documenta Required, Invalid, foco real y portal Maia/candidato", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(route)
  await page.evaluate(() => document.fonts.ready)
  const candidate = form(page)
  const email = candidate.locator('[name="email"]')
  const note = candidate.locator('[name="note"]')
  const trigger = candidate.locator('[data-slot="select-trigger"]').first()
  const submit = candidate.getByRole("button", { name: "Probar envío" })
  const evidence = { before: {}, errors: {}, portals: {} }
  for (const [label, target] of [
    ["input", email], ["textarea", note], ["trigger", trigger], ["chevron", trigger.locator("svg")],
    ["label", candidate.locator('[data-slot="field-label"]').first()],
    ["description", candidate.locator('[data-slot="field-description"]').first()],
    ["readOnly", candidate.locator('[name="reference"]')],
    ["disabled", candidate.locator('[name="archive"]')],
  ]) {
    evidence.before[label] = await readStyles(target)
    expect(evidence.before[label].textRatio).toBeGreaterThanOrEqual(label === "chevron" ? 3 : 4.5)
  }
  await expect(email).toHaveAttribute("autocomplete", "email")
  await expect(candidate.locator('[name="password"]')).toHaveAttribute("type", "password")
  await submit.click()
  await expect(email).toBeFocused()
  await expect(email).toHaveAccessibleDescription(/Introduce tu correo/)
  await expect(note).toHaveAccessibleDescription(/Describe brevemente/)
  await expect(trigger).toHaveAttribute("aria-required", "true")
  await expect(trigger).toHaveAccessibleDescription(/Elige un canal/)
  await expect(candidate.locator('[data-slot="field-error"]')).toHaveCount(4)
  evidence.errors.focused = await readStyles(email)
  await email.press("Tab")
  await email.hover()
  evidence.errors.hover = await readStyles(email)
  expect(evidence.errors.hover.border).toBe(evidence.errors.focused.border)
  expect(evidence.errors.hover.outline).not.toBe(evidence.errors.focused.outline)
  evidence.errors.message = await readStyles(candidate.locator('[data-slot="field-error"]').first())
  expect(evidence.errors.message.textRatio).toBeGreaterThanOrEqual(4.5)
  await trigger.press("ArrowDown")
  const menu = page.getByRole("listbox")
  await expect(menu.getByRole("option", { name: "Correo electrónico" })).toBeFocused()
  await expect(trigger).toHaveAttribute("aria-invalid", "true")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  evidence.errors.expanded = await readStyles(trigger)
  evidence.portals.candidate = {
    menu: await readStyles(menu),
    option: await readStyles(menu.locator("[data-highlighted]")),
    tree: await menu.ariaSnapshot(),
    location: await menu.evaluate((node) => ({
      body: node.closest("[data-radix-popper-content-wrapper]")?.parentElement === document.body,
      tokens: ["--input", "--popover", "--interaction-hover", "--interaction-active", "--ring"].map(
        (token) => [token, getComputedStyle(node).getPropertyValue(token).trim()]
      ),
    })),
  }
  expect(evidence.portals.candidate.location.body).toBe(true)
  await page.screenshot({ path: info.outputPath("invalid-expanded.png") })
  await page.keyboard.press("Enter")
  await expect(trigger).toBeFocused()
  await trigger.press("Space")
  const selected = menu.getByRole("option", { name: "Correo electrónico" })
  await expect(selected).toHaveAttribute("aria-selected", "true")
  evidence.portals.candidate.selectedCheck = await readStyles(selected.locator("svg"))
  evidence.portals.candidate.disabled = await readStyles(menu.getByRole("option", { name: /Teléfono/ }))
  await page.keyboard.press("ArrowDown")
  await expect(menu.getByRole("option", { name: /Correo postal/ })).toBeFocused()
  await expect(selected).toHaveAttribute("data-state", "checked")
  evidence.portals.candidate.selectedWhileNavigating = {
    ariaSelected: await selected.getAttribute("aria-selected"),
    hasCheck: await selected.locator("svg").isVisible(),
  }
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  const baseline = form(page, "Baseline Maia").locator('[data-slot="select-trigger"]').first()
  await baseline.press("Space")
  await expect(menu).toBeVisible()
  evidence.portals.maia = {
    menu: await readStyles(menu),
    option: await readStyles(menu.locator("[data-highlighted]")),
    tree: await menu.ariaSnapshot(),
  }
  await page.keyboard.press("Escape")
  await expect(baseline).toBeFocused()
  evidence.fieldTree = await candidate.ariaSnapshot()
  const ids = await page.locator("[id]").evaluateAll((nodes) => nodes.map((node) => node.id))
  expect(new Set(ids).size).toBe(ids.length)
  for (const [role, name, description] of [
    ["checkbox", "Incluir justificante", /Incluye un justificante/],
    ["radiogroup", "Frecuencia del resumen", /Selecciona una frecuencia/],
    ["switch", "Avisos de entrega", /Activa las notificaciones/],
  ]) {
    await expect(page.getByRole(role, { name, exact: true }).last()).toHaveAccessibleDescription(description)
  }
  await info.attach("computed-styles-and-accessibility.json", {
    body: JSON.stringify(evidence, null, 2),
    contentType: "application/json",
  })
})

test("005B.6 mide el ancho Maia antes y después de hidratar", async ({ page }, info) => {
  await page.setViewportSize({ width: 320, height: 480 })
  let releaseScripts
  const scriptGate = new Promise((resolve) => { releaseScripts = resolve })
  await page.route("**/_next/**", async (route) => {
    if (route.request().resourceType() === "script") await scriptGate
    await route.continue()
  })

  const matrix = page.locator('section[aria-labelledby="matrix-heading"] [data-model="maia"]')
  const triggers = matrix.locator('[data-slot="select-trigger"]')
  const measure = () => triggers.evaluateAll((nodes) => ({
    viewport: document.documentElement.clientWidth,
    scroll: document.documentElement.scrollWidth,
    triggers: nodes.map((node) => {
      const value = node.querySelector('[data-slot="select-value"]')
      const text = document.createRange()
      text.selectNodeContents(value)
      return {
        value: value.textContent,
        width: node.getBoundingClientRect().width,
        right: node.getBoundingClientRect().right,
        height: node.getBoundingClientRect().height,
        valueHeight: value.clientHeight,
        textHeight: text.getBoundingClientRect().height,
        lineClamp: getComputedStyle(value).webkitLineClamp,
        ancestors: [node.parentElement, node.closest("article")].map((parent) => ({
          width: parent.getBoundingClientRect().width,
          columns: getComputedStyle(parent).gridTemplateColumns,
          minWidth: getComputedStyle(parent).minWidth,
        })),
      }
    }),
  }))

  let before
  try {
    await page.goto(route, { waitUntil: "commit" })
    await expect(triggers).toHaveCount(3)
    await expect(matrix).toHaveCSS("display", "grid")
    await page.evaluate(() => document.fonts.ready)
    before = await measure()
  } finally {
    releaseScripts()
  }
  await expect(triggers.nth(1)).toContainText("direcciones internacionales")
  await expect(triggers.nth(2)).toContainText("direcciones internacionales")
  await page.evaluate(() => document.fonts.ready)
  const after = await measure()
  await info.attach("maia-hydration.json", {
    body: JSON.stringify({ before, after }, null, 2),
    contentType: "application/json",
  })
  for (const phase of [before, after]) {
    expect(phase.viewport).toBe(320)
    expect(phase.scroll).toBe(phase.viewport)
    for (const trigger of phase.triggers) {
      expect(trigger.right).toBeLessThanOrEqual(phase.viewport)
    }
  }
  for (const trigger of after.triggers.slice(1)) {
    expect(trigger.lineClamp).toBe("none")
    expect(trigger.valueHeight).toBeGreaterThanOrEqual(trigger.textHeight)
    expect(trigger.height).toBeGreaterThan(trigger.valueHeight)
  }
})

test("005B.6 distingue la selección confirmada de la exploración en Radix", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(route)
  const candidate = form(page)
  const trigger = candidate.locator('[data-slot="select-trigger"]').first()
  const menu = page.getByRole("listbox")
  const email = "Correo electrónico"
  const postal = /Correo postal/
  const evidence = []

  async function record(step, committed, triggerText, focused) {
    await expect(trigger).toContainText(triggerText)
    const formValue = await candidate.evaluate((node) => new FormData(node).get("channel"))
    expect(formValue).toBe(committed)
    const row = {
      step,
      committed,
      formValue,
      triggerText: await trigger.locator('[data-slot="select-value"]').textContent(),
      triggerTree: await trigger.ariaSnapshot(),
      menuTree: null,
      options: [],
    }
    if (focused) {
      const option = menu.getByRole("option", { name: focused })
      await expect(option).toBeFocused()
      await expect(option).toHaveAttribute("data-highlighted", "")
      const selectedName = committed === "email" ? email : postal
      const selected = menu.getByRole("option", { name: selectedName })
      await expect(selected).toHaveAttribute("data-state", "checked")
      await expect(selected.locator("svg")).toBeVisible()
      // Characterization of installed Radix, pending real screen-reader validation.
      await expect(selected).toHaveAttribute("aria-selected", String(focused === selectedName))
      row.menuTree = await menu.ariaSnapshot()
      row.options = await menu.getByRole("option").evaluateAll((nodes) => nodes.map((node) => ({
        name: node.textContent,
        focused: node === document.activeElement,
        highlighted: node.hasAttribute("data-highlighted"),
        state: node.getAttribute("data-state"),
        ariaSelected: node.getAttribute("aria-selected"),
        check: Boolean(node.querySelector("svg")?.getClientRects().length),
      })))
    } else {
      await expect(menu).toBeHidden()
      await expect(trigger).toBeFocused()
    }
    evidence.push(row)
  }

  await trigger.press("ArrowDown")
  await expect(menu.getByRole("option", { name: email })).toBeFocused()
  await page.keyboard.press("Enter")
  await record("confirmar email y cerrar", "email", email)
  await trigger.press("Space")
  await record("reabrir", "email", email, email)
  await page.keyboard.press("ArrowDown")
  await record("ArrowDown salta Disabled", "email", email, postal)
  await page.keyboard.press("ArrowUp")
  await record("ArrowUp vuelve al confirmado", "email", email, email)
  await page.keyboard.press("ArrowDown")
  await record("explorar antes de cancelar", "email", email, postal)
  await page.keyboard.press("Escape")
  await record("Escape conserva email", "email", email)
  await trigger.press("Space")
  await record("reabrir tras Escape", "email", email, email)
  await page.keyboard.press("ArrowDown")
  await expect(menu.getByRole("option", { name: postal })).toBeFocused()
  await page.keyboard.press("Enter")
  await record("confirmar postal y cerrar", "post", postal)
  await trigger.press("Space")
  await record("reabrir con postal confirmado", "post", postal, postal)
  await page.keyboard.press("Escape")
  await candidate.locator('[name="email"]').fill("persona@ejemplo.com")
  await candidate.locator('[name="password"]').fill("ejemplo-local")
  await candidate.locator('[name="note"]').fill("Entregar por la tarde.")
  await candidate.evaluate((node) => {
    node.addEventListener("submit", () => {
      node.dataset.submittedChannel = new FormData(node).get("channel")
    }, { once: true })
  })
  await candidate.getByRole("button", { name: "Probar envío" }).click()
  await expect(candidate).toHaveAttribute("data-submitted-channel", "post")
  await expect(candidate.locator("output")).toContainText("Envío local preparado")
  evidence.push({ step: "enviar formulario", formValue: "post", output: await candidate.locator("output").textContent() })
  await info.attach("radix-select-semantics.json", {
    body: JSON.stringify(evidence, null, 2),
    contentType: "application/json",
  })
})

for (const preference of ["reflow", "text-size", "text-spacing", "forced-colors", "reduced-motion"]) {
  test("005B.5 verifica por separado " + preference, async ({ page }, info) => {
    if (preference === "reflow") await page.setViewportSize({ width: 320, height: 480 })
    if (preference === "forced-colors") await page.emulateMedia({ forcedColors: "active" })
    if (preference === "reduced-motion") await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto(route)
    if (preference === "text-size") {
      await page.addStyleTag({ content: "html { font-size: 200% !important; }" })
    }
    if (preference === "text-spacing") {
      await page.addStyleTag({ content: "* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-block-end: 2em !important; }" })
    }
    const candidate = form(page)
    const note = candidate.locator('[name="note"]')
    const email = candidate.locator('[name="email"]')
    const trigger = candidate.locator('[data-slot="select-trigger"]').first()
    await candidate.getByRole("button", { name: "Probar envío" }).click()
    await expect(email).toBeFocused()
    await note.fill("A".repeat(120) + "\nSegunda línea")
    await email.fill("nombre" + "a".repeat(90) + "@ejemplo.com")
    await expect(note).toHaveJSProperty("scrollWidth", await note.evaluate((node) => node.clientWidth))
    const pageWidth = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      scroll: document.documentElement.scrollWidth,
    }))
    if (pageWidth.scroll > pageWidth.viewport) {
      const overflow = await page.evaluate(() => [...document.querySelectorAll("main *")]
        .filter((node) => node.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
        .slice(0, 15).map((node) => ({
          tag: node.tagName,
          slot: node.getAttribute("data-slot"),
          text: node.textContent.trim().slice(0, 120),
          right: node.getBoundingClientRect().right,
        })))
      await info.attach("reflow-overflow.json", { body: JSON.stringify({ pageWidth, overflow }, null, 2), contentType: "application/json" })
      await page.screenshot({ path: info.outputPath("reflow-overflow.png") })
    }
    expect.soft(pageWidth.scroll).toBe(pageWidth.viewport)
    await trigger.press("ArrowDown")
    const menu = page.getByRole("listbox")
    const long = menu.getByRole("option", { name: /Correo postal/ })
    await expect(menu.getByRole("option")).toHaveCount(8)
    await expect(menu.getByRole("option").first()).toBeFocused()
    await page.keyboard.press("End")
    await expect(menu.getByRole("option", { name: "Otro canal" })).toBeFocused()
    if (preference === "reduced-motion") await expect(menu).toHaveCSS("animation-name", "none")
    const box = await menu.boundingBox()
    expect(box.x).toBeGreaterThanOrEqual(-1)
    expect(box.x + box.width).toBeLessThanOrEqual(pageWidth.viewport + 1)
    await page.keyboard.press("Home")
    await expect(menu.getByRole("option").first()).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(long).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(trigger).toBeFocused()
    await expect(trigger).toContainText(/Correo postal con instrucciones/)
    if (preference === "forced-colors") {
      await expect(candidate.locator('[name="archive"]')).toHaveCSS("border-top-style", "dashed")
      await expect(email.locator('xpath=..').locator('[data-slot="field-error"]')).toBeVisible()
      await trigger.press("Space")
      const selected = menu.getByRole("option", { name: /Correo postal/ })
      await expect(selected.locator("svg")).toBeVisible()
      await expect(selected).toHaveCSS("outline-style", "solid")
      await page.screenshot({ path: info.outputPath("forced-colors.png") })
    }
  })
}
