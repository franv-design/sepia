import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { readGeometry } from "./browser-measurements.mjs"

const route = "/demo"
const composer = (page) => page.getByRole("form", { name: "Escribir mensaje" })
const message = (page) => page.getByRole("textbox", { name: "Mensaje" })
const transcript = (page) => page.getByRole("region", { name: "Mensajes" })
const preferences = (page) =>
  page.getByRole("button", { name: "Preferencias", exact: true })
const dialog = (page) =>
  page.getByRole("dialog", { name: "Preferencias globales" })

async function send(page, text) {
  await message(page).fill(text)
  await message(page).press("Enter")
}

test.beforeEach(async ({ page }) => {
  await page.goto(route)
})

test("history wraps the current title and preserves selection through interaction", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 })
  const history = page.getByRole("navigation", { name: "Conversaciones" })
  const title = "Preparar materiales accesibles para el taller de la biblioteca"
  await history.getByRole("button", { name: "Nueva conversación" }).click()
  await send(page, title)
  const selected = history.getByRole("button", { name: title, exact: true })
  const other = history.getByRole("button", { name: "Taller en la biblioteca" })
  const check = selected.locator("svg").last()

  for (const mode of ["standard", "high", "forced"]) {
    if (mode === "high") {
      await preferences(page).click()
      await dialog(page).getByRole("radio", { name: "High Contrast" }).click()
      await dialog(page)
        .getByRole("button", { name: "Cerrar preferencias" })
        .click()
    }
    if (mode === "forced") await page.emulateMedia({ forcedColors: "active" })

    await page.mouse.move(0, 0)
    await expect(selected).toHaveAttribute("aria-current", "true")
    await expect(selected).toHaveCSS("font-weight", "700")
    await expect(check).toBeVisible()
    await expect(other.locator("svg").last()).toBeHidden()
    if (mode === "forced") {
      await expect(selected).toHaveCSS("forced-color-adjust", "none")
      await expect(other).toHaveCSS("forced-color-adjust", "auto")
    }
    expect(
      await selected.evaluate((node) => {
        const label = node.querySelector("span")
        return (
          label.offsetHeight > parseFloat(getComputedStyle(label).lineHeight)
        )
      })
    ).toBe(true)
    for (const icon of await selected.locator("svg").all()) {
      await expect(icon).toHaveCSS("width", "16px")
      await expect(icon).toHaveCSS("flex-shrink", "0")
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(320)
    const restBackground = await selected.evaluate(
      (node) => getComputedStyle(node).backgroundColor
    )
    await expect(other).not.toHaveCSS("background-color", restBackground)

    await selected.hover()
    await expect(check).toBeVisible()
    if (mode === "forced")
      await expect(selected).toHaveCSS("border-top-style", "dotted")
    else
      await expect(selected).not.toHaveCSS("background-color", restBackground)
    await page.mouse.move(0, 0)

    await selected.focus()
    await page.keyboard.press("Tab")
    await page.keyboard.press("Shift+Tab")
    await expect(selected).toBeFocused()
    const before = await selected.evaluate(readGeometry)
    expect(before.focus).toBe(true)
    await page.keyboard.down("Space")
    try {
      await expect(check).toBeVisible()
      if (mode === "high") {
        expect(await selected.evaluate((node) => {
          const face = getComputedStyle(node, "::before")
          return {
            scale: face.scale,
            inset: face.inset,
            opacity: face.opacity,
          }
        })).toMatchObject({ scale: "1", inset: "0px", opacity: "1" })
        const paint = await selected.evaluate((node) => {
          const style = getComputedStyle(node)
          const face = getComputedStyle(node, "::before")
          const sample = document.createElement("span")
          node.append(sample)
          sample.style.color = "var(--_button-active-ink)"
          sample.style.backgroundColor = "var(--_button-active-fill)"
          const expected = getComputedStyle(sample)
          const matches = [
            face.backgroundColor === expected.backgroundColor,
            style.color === expected.color,
            getComputedStyle(node.querySelector("svg:last-of-type")).color === expected.color,
          ]
          sample.remove()
          return matches
        })
        expect(paint).toEqual([true, true, true])
      } else {
        await expect
          .poll(() =>
            selected.evaluate(
              (node) => getComputedStyle(node, "::before").content
            )
          )
          .toBe("none")
      }
      if (mode === "forced")
        await expect(selected).toHaveCSS("border-top-style", "dashed")
      const during = await selected.evaluate(readGeometry)
      expect(during.rect).toEqual(before.rect)
      expect(during.outline).toEqual(before.outline)
      if (mode === "high") {
        expect(during.icons).toEqual(before.icons)
        expect(during.hits).toEqual(before.hits)
      }
    } finally {
      await page.keyboard.up("Space")
    }
    if (mode === "high") {
      const conventional = history.getByRole("button", { name: /Nueva/ })
      await conventional.focus()
      await page.keyboard.down("Space")
      try {
        await expect.poll(() => conventional.evaluate(
          (node) => getComputedStyle(node, "::before").scale
        )).toBe("0.96")
      } finally {
        await selected.focus()
        await page.keyboard.up("Space")
      }
    }
  }
})

test("HC-CS01 · editing, keyboard submission, line breaks and composition", async ({
  page,
}) => {
  const input = message(page)
  const submit = composer(page).getByRole("button", { name: "Enviar" })
  await expect(submit).toBeDisabled()
  await input.fill("Primera línea")
  await input.press("Shift+Enter")
  await input.press("End")
  await page.keyboard.insertText("Segunda línea")
  await expect(input).toHaveValue("Primera línea\nSegunda línea")

  await input.dispatchEvent("compositionstart")
  await input.press("Enter")
  await expect(submit).toBeEnabled()
  await expect(transcript(page).getByText("Segunda línea")).toHaveCount(0)
  await input.dispatchEvent("compositionend")
  const composedDraft = await input.inputValue()
  const bounds = await submit.boundingBox()
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2
  )
  await page.mouse.down()
  await page.mouse.move(1, 1)
  await page.mouse.up()
  await expect(input).toHaveValue(composedDraft)
  await input.focus()
  await input.press("Enter")

  await expect(
    transcript(page).getByText("Primera línea Segunda línea")
  ).toBeVisible()
  await expect(input).toHaveValue("")
  await expect(input).toBeFocused()
  await expect(composer(page).getByText("Respuesta lista.")).toBeVisible()
})

test("HC-CS02 · structured response, scrolling, copying and feedback", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await send(page, "Prepara un plan detallado")
  const region = transcript(page)
  await expect(
    region.getByRole("heading", { name: "Una semana antes" })
  ).toBeVisible()
  await region.evaluate((element) => {
    element.scrollTop = 0
  })
  await expect
    .poll(() => region.evaluate((element) => element.scrollTop))
    .toBe(0)
  await expect(composer(page).getByText("Respuesta lista.")).toBeVisible()
  await expect
    .poll(() => region.evaluate((element) => element.scrollTop))
    .toBe(0)
  await expect(
    region.getByRole("link", { name: "Consultar recursos de IFLA" })
  ).toBeAttached()

  const recent = page.getByRole("button", { name: "Ir al final" })
  await recent.focus()
  await recent.press("Enter")
  await expect(recent).toBeFocused()
  await expect
    .poll(() =>
      region.evaluate(
        (element) =>
          element.scrollHeight - element.scrollTop - element.clientHeight
      )
    )
    .toBeLessThan(2)

  const actions = region
    .getByRole("group", { name: "Acciones de respuesta" })
    .last()
  await actions.getByRole("button", { name: "Copiar respuesta" }).click()
  await expect(composer(page).getByText("Respuesta copiada.")).toBeVisible()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain("Después del taller")
  const useful = actions.getByRole("button", {
    name: "Respuesta útil",
    exact: true,
  })
  await useful.press("Enter")
  await expect(useful).toHaveAttribute("aria-pressed", "true")
  await useful.press("Enter")
  await expect(useful).toHaveAttribute("aria-pressed", "false")
})

test("HC-CS03 · recoverable error, retry, regenerate and cancel", async ({
  page,
}) => {
  await send(page, "Simula un error recuperable")
  await expect(composer(page).getByText("Generando respuesta…")).toBeVisible()
  const retry = transcript(page).getByRole("button", { name: "Reintentar" })
  await expect(
    composer(page).getByText(
      "No se pudo generar la respuesta. Puedes reintentar."
    )
  ).toBeVisible()
  await retry.press("Enter")
  await expect(message(page)).toBeFocused()
  await expect(message(page)).toBeInViewport()
  await expect(composer(page).getByText("Respuesta lista.")).toBeVisible()
  const regenerate = transcript(page)
    .getByRole("button", { name: "Regenerar respuesta" })
    .last()
  await regenerate.press("Enter")
  await expect(composer(page).getByText("Respuesta lista.")).toBeVisible()

  await send(page, "Prepara un plan detallado")
  const reply = transcript(page).getByRole("article").last()
  await expect(
    reply.getByRole("heading", { name: "Una semana antes" })
  ).toBeVisible()
  const stop = composer(page).getByRole("button", {
    name: "Detener generación",
  })
  await stop.press("Enter")
  await expect(composer(page).getByText("Generación detenida.")).toBeVisible()
  await expect(
    composer(page).getByRole("button", { name: "Enviar" })
  ).toBeFocused()
  await expect(
    reply.getByRole("heading", { name: "Una semana antes" })
  ).toBeVisible()
  const headings = await reply.getByRole("heading").count()
  await page.clock.install()
  await page.clock.fastForward(10_000)
  await expect(reply.getByRole("heading")).toHaveCount(headings)
})

test("HC-CS04 · new conversation, drafts, history and cancellation on switch", async ({
  page,
}) => {
  const history = page.getByRole("navigation", { name: "Conversaciones" })
  await history
    .getByRole("button", { name: "Nueva conversación" })
    .press("Enter")
  await expect(message(page)).toBeFocused()
  await expect(
    history.getByRole("button", { name: "Conversación sin título" })
  ).toHaveAttribute("aria-current", "true")
  await transcript(page)
    .getByRole("button", { name: "Prepara un plan detallado" })
    .click()
  await expect(message(page)).toHaveValue("Prepara un plan detallado")
  await message(page).press("Enter")
  await message(page).fill("Borrador por conversación")
  const original = history.getByRole("button", {
    name: "Taller en la biblioteca",
  })
  await original.press("Enter")
  await expect(original).toBeFocused()
  await expect(message(page)).toHaveValue("")
  await expect(original).toHaveAttribute("aria-current", "true")
  await history
    .getByRole("button", { name: "Prepara un plan detallado" })
    .press("Enter")
  await expect(message(page)).toHaveValue("Borrador por conversación")
  await expect(composer(page).getByText("Generación detenida.")).toBeVisible()
  await expect(
    transcript(page).getByText("Prepara un plan detallado", { exact: true })
  ).toBeVisible()
})

test("HC-CS05 · keyboard, model, Selection, Dialog and Tooltip portals", async ({
  page,
}) => {
  const trigger = composer(page).getByRole("combobox", { name: "Modelo" })
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await trigger.press("ArrowDown")
  const listbox = page.getByRole("listbox")
  await expect(listbox).toBeVisible()
  await expect(listbox).toHaveAttribute("data-contrast", "standard")
  const confirmed = listbox.getByRole("option", { name: "Guía", exact: true })
  const candidate = listbox.getByRole("option", { name: "Guía detallada" })
  await expect(confirmed).toBeFocused()
  await expect(confirmed).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("ArrowDown")
  await expect(candidate).toBeFocused()
  await expect(candidate).toHaveAttribute("data-highlighted", "")
  await expect(confirmed).toHaveAttribute("data-state", "checked")
  await expect(confirmed).toHaveAttribute("aria-selected", "false")
  await expect(listbox).toMatchAriaSnapshot(`
    - listbox:
      - option "Guía"
      - option "Guía detallada"
  `)
  await page.keyboard.press("Tab")
  await expect(candidate).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveText("Guía")
  await trigger.press("Space")
  await expect(confirmed).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(candidate).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(trigger).toHaveText("Guía detallada")
  await expect(trigger).toBeFocused()
  await trigger.press("Enter")
  await expect(listbox.locator("[data-state=checked]")).toHaveText(
    "Guía detallada"
  )
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()

  await composer(page).locator("select").selectOption("Guía", { force: true })
  await expect(trigger).toHaveText("Guía")
  await trigger.press("Space")
  await expect(confirmed).toBeFocused()
  await expect(confirmed).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()

  await preferences(page).press("Enter")
  await expect(dialog(page)).toBeVisible()
  await expect(
    dialog(page).getByRole("radio", { name: "Standard", exact: true })
  ).toBeFocused()
  expect(
    await dialog(page).evaluate(
      (element) => element.parentElement === document.body
    )
  ).toBe(true)
  await page.keyboard.press("Escape")
  await expect(preferences(page)).toBeFocused()
  const action = transcript(page).getByRole("button", {
    name: "Copiar respuesta",
  })
  await action.focus()
  await page.keyboard.press("Tab")
  const tooltip = page.getByRole("tooltip", { name: "Regenerar respuesta" })
  await expect(tooltip).toHaveText("Regenerar respuesta")
  await expect(tooltip).toHaveAttribute("data-contrast", "standard")
})

test("axe records conversational states and the Select modalization finding", async ({
  page,
}, testInfo) => {
  const audit = async (state, expectedViolations = []) => {
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze()
    const details = (rules) => rules.map(({ id, nodes }) => ({
      id,
      targets: nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
    }))
    const evidence = {
      state,
      violations: details(result.violations),
      incomplete: details(result.incomplete),
      evaluated: [...result.passes, ...result.violations, ...result.incomplete].map(({ id }) => id),
      inapplicable: result.inapplicable.map(({ id }) => id),
    }
    await testInfo.attach(state, { body: JSON.stringify(evidence, null, 2), contentType: "application/json" })
    expect(result.violations.map(({ id }) => id)).toEqual(expectedViolations)
  }
  await audit("Standard Light")
  await preferences(page).press("Enter")
  await dialog(page).getByRole("radio", { name: "High Contrast" }).press("Space")
  await expect(dialog(page)).toHaveAttribute("data-contrast", "high")
  await audit("Preferencias en High Contrast")
  await page.keyboard.press("Escape")
  await expect(dialog(page)).toBeHidden()
  await audit("High Contrast Light")
  await page.setViewportSize({ width: 320, height: 800 })
  await page.getByRole("button", { name: "Nueva conversación" }).press("Enter")
  await audit("Conversación vacía a 320 px")
  await send(page, "Prepara un plan detallado")
  const status = composer(page).getByRole("status").first()
  await expect(status).toHaveText("Generando respuesta…")
  await audit("Generación activa")
  await expect(status).toHaveText("Respuesta lista.")
  await audit("Conversación extensa")
  await send(page, "Simula un error recuperable")
  await expect(status).toContainText("Puedes reintentar")
  await audit("Error recuperable")
  await composer(page).getByRole("combobox").press("Space")
  const listbox = page.getByRole("listbox")
  await expect(listbox.getByRole("option", { name: "Guía", exact: true })).toBeFocused()
  expect(await listbox.evaluate((node) => ({
    portaled: !node.closest("main"),
    hidden: !!node.closest('[aria-hidden="true"]'),
    guards: document.querySelectorAll("[data-radix-focus-guard]").length,
  }))).toEqual({ portaled: true, hidden: false, guards: 2 })
  await audit("Modelo abierto", ["aria-hidden-focus"])
  await page.keyboard.press("Escape")
  await expect(composer(page).getByRole("combobox")).toBeFocused()
})

for (const high of [false, true]) {
  test(`HC-CS01–06 · keyboard at 320 px (${high ? "High Contrast" : "Standard"} Light)`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 })
    await page.getByRole("navigation",{name:"Principal"}).getByRole("link",{name:"Demo"}).focus()
    await page.keyboard.press("Tab")
    await expect(preferences(page)).toBeFocused()
    await page.keyboard.press("Enter")
    if (high) {
      const standard = dialog(page).getByRole("radio", { name: "Standard", exact: true })
      await expect(standard).toBeFocused()
      await page.keyboard.down("ArrowRight")
      try {
        await expect(dialog(page)).toHaveAttribute("data-contrast", "high")
      } finally {
        await page.keyboard.up("ArrowRight")
      }
    }
    await page.keyboard.press("Escape")
    await expect(preferences(page)).toBeFocused()

    await page.keyboard.press("Tab")
    await expect(page.getByRole("button",{name:"Ocultar historial"})).toBeFocused()
    await page.keyboard.press("Tab")
    const newThread = page.getByRole("button", { name: "Nueva conversación" })
    await expect(newThread).toBeFocused()
    await page.keyboard.press("Enter")
    const input = message(page)
    await expect(input).toBeFocused()
    await page.keyboard.insertText("Prepara un plan detallado")
    await page.keyboard.press("Shift+Enter")
    await page.keyboard.insertText("Incluye materiales")
    await expect(input).toHaveValue("Prepara un plan detallado\nIncluye materiales")
    await page.keyboard.press("Enter")
    const status = composer(page).getByRole("status").first()
    await expect(status).toHaveText("Generando respuesta…")
    await page.keyboard.press("Tab")
    const model = composer(page).getByRole("combobox")
    await expect(model).toBeFocused()
    expect(await model.evaluate(readGeometry)).toMatchObject({ focus: true, centered24: true })
    await page.keyboard.press("Enter")
    const listbox = page.getByRole("listbox")
    const guide = listbox.getByRole("option", { name: "Guía", exact: true })
    const detailed = listbox.getByRole("option", { name: "Guía detallada" })
    await expect(guide).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(detailed).toBeFocused()
    await page.keyboard.press("Space")
    await expect(model).toBeFocused()
    await expect(model).toHaveText("Guía detallada")

    await expect(status).toHaveText("Respuesta lista.", { timeout: 10_000 })
    const region = transcript(page)
    await region.press("Home")
    await expect(region).toBeFocused()
    await expect.poll(() => region.evaluate((node) => node.scrollTop)).toBe(0)
    await region.press("End")
    await expect.poll(() => region.evaluate(
      (node) => node.scrollHeight - node.clientHeight - node.scrollTop
    )).toBeLessThan(2)
    const useful = region.getByRole("button", { name: "Respuesta útil", exact: true })
    const unhelpful = region.getByRole("button", { name: "Respuesta poco útil", exact: true })
    await useful.press("Enter")
    await expect(useful).toBeFocused()
    await expect(useful).toHaveAttribute("aria-pressed", "true")
    expect(await useful.evaluate(readGeometry)).toMatchObject({ focus: true, centered24: true })
    await page.keyboard.press("Tab")
    await expect(unhelpful).toBeFocused()
    await page.keyboard.press("Space")
    await expect(unhelpful).toHaveAttribute("aria-pressed", "true")
    await expect(useful).toHaveAttribute("aria-pressed", "false")

    await input.press("End")
    await page.keyboard.insertText("Simula un error recuperable")
    await page.keyboard.press("Enter")
    await expect(status).toContainText("Puedes reintentar")
    await region.getByRole("button", { name: "Reintentar" }).press("Enter")
    await expect(input).toBeFocused()
    await expect(input).toBeInViewport()
    await expect(status).toHaveText("Respuesta lista.")

    await page.keyboard.insertText("Prepara un plan detallado")
    await page.keyboard.press("Enter")
    await composer(page).getByRole("button", { name: "Detener generación" }).press("Space")
    await expect(status).toHaveText("Generación detenida.")
    await page.keyboard.press("Shift+Tab")
    await page.keyboard.press("Shift+Tab")
    await expect(input).toBeFocused()
    await page.keyboard.insertText("Borrador conservado")
    const current = page.locator("nav [aria-current=true]")
    const title = await current.innerText()
    const oldThread = page.getByRole("button", { name: "Taller en la biblioteca" })
    await oldThread.press("Enter")
    await expect(oldThread).toBeFocused()
    await page.getByRole("button", { name: title, exact: true }).press("Enter")
    await expect(current).toBeFocused()
    await expect(input).toHaveValue("Borrador conservado")
    await preferences(page).press("Enter")
    const motion = dialog(page).getByRole("radio", { name: "Reducido", exact: true })
    await motion.press("Space")
    await expect(dialog(page)).toHaveAttribute("data-motion", "reduce")
    await page.keyboard.press("Escape")
    await expect(preferences(page)).toBeFocused()
    await expect(input).toHaveValue("Borrador conservado")
    await expect(model).toHaveText("Guía detallada")
  })
}

test("HC-CS06 · independent preferences, retained draft and scroll, system motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.getByRole("button", { name: "Programa de la sesión" }).click()
  const region = transcript(page)
  await region.evaluate((element) => {
    element.scrollTop = 80
  })
  await expect
    .poll(() => region.evaluate((element) => element.scrollTop))
    .toBe(80)
  await message(page).fill("Un borrador sin enviar")

  await preferences(page).click()
  await expect(dialog(page)).toHaveAttribute("data-motion", "reduce")
  await expect(dialog(page)).toHaveCSS("animation-name", "none")
  await dialog(page).getByRole("radio", { name: "High Contrast" }).click()
  await expect(dialog(page)).toHaveAttribute("data-contrast", "high")
  await expect(dialog(page)).toHaveAttribute("data-standard-light","")
  await dialog(page)
    .getByRole("radio", { name: "Oscuro" })
    .click()
  await expect(page.locator("html")).toHaveAttribute("data-adaptive-scheme", "dark")
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(55, 46, 37)")
  await expect(dialog(page)).toHaveCSS("color", "rgb(251, 250, 249)")
  await expect(dialog(page)).toHaveAttribute("data-contrast", "high")
  await dialog(page).getByRole("radio", { name: "Claro", exact: true }).click()
  await expect(page.locator("html")).not.toHaveAttribute("data-adaptive-scheme", "dark")
  await dialog(page)
    .getByRole("radiogroup", { name: "Structured Clarity" })
    .getByRole("radio", { name: "Activada" })
    .click()
  await dialog(page)
    .getByRole("button", { name: "Cerrar preferencias" })
    .click()
  await expect(preferences(page)).toBeFocused()
  await expect(message(page)).toHaveValue("Un borrador sin enviar")
  await expect
    .poll(() => region.evaluate((element) => element.scrollTop))
    .toBe(80)
  const trigger = composer(page).getByRole("combobox")
  await trigger.press("ArrowDown")
  await expect(page.getByRole("listbox")).toHaveAttribute(
    "data-contrast",
    "high"
  )
  await expect(page.getByRole("listbox")).toHaveCSS("animation-name", "none")
  await expect(page.getByRole("listbox")).toHaveAttribute("data-legibility", "enhanced")
  await page.keyboard.press("Escape")

  await page.emulateMedia({ reducedMotion: "no-preference" })
  await preferences(page).press("Enter")
  await expect(dialog(page)).toHaveAttribute("data-motion", "standard")
  await dialog(page)
    .getByRole("radio", { name: "Reducido", exact: true })
    .click()
  await expect(dialog(page)).toHaveAttribute("data-motion", "reduce")
  await expect(dialog(page)).toHaveAttribute("data-contrast", "high")
})

test("reflow, text spacing, focus visibility and axe across the Light configurations", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Programa de la sesión" }).click()
  for (const width of [1280, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 800 })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBeLessThanOrEqual(width)
  }
  await page.addStyleTag({
    content: `
    * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
    p { margin-block-end: 2em !important; }
  `,
  })
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(320)

  await message(page).focus()
  await page.keyboard.press("Tab")
  const model = composer(page).getByRole("combobox")
  await expect(model).toBeFocused()
  const control = await model.boundingBox()
  expect(control.height).toBeGreaterThanOrEqual(24)
  expect(control.y).toBeGreaterThanOrEqual(0)
  expect(control.y + control.height).toBeLessThanOrEqual(800)
  await expect(model).toHaveCSS("outline-style", "solid")

  const audit = async () => {
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze()
    expect(
      violations.map(({ id, nodes }) => ({
        id,
        targets: nodes.map((node) => node.target),
      }))
    ).toEqual([])
  }
  await audit()
  await preferences(page).click()
  await dialog(page).getByRole("radio", { name: "High Contrast" }).click()
  await audit()
  await page.keyboard.press("Escape")
  await expect(dialog(page)).toBeHidden()
  await audit()

  const section = transcript(page).getByRole("heading", { name: "Antes del taller" })
  const standardHeadingSize = await section.evaluate((node) => getComputedStyle(node).fontSize)
  await preferences(page).click()
  await dialog(page)
    .getByRole("radiogroup", { name: "Structured Clarity" })
    .getByRole("radio", { name: "Activada" })
    .click()
  await audit()
  await page.keyboard.press("Escape")
  await expect(dialog(page)).toBeHidden()
  await expect(section).toHaveCSS("font-size", "18px")
  expect(standardHeadingSize).not.toBe("18px")
  await audit()
  await preferences(page).click()
  await dialog(page)
    .getByRole("radiogroup", { name: "Contraste" })
    .getByRole("radio", { name: "Standard", exact: true })
    .click()
  await page.keyboard.press("Escape")
  await expect(dialog(page)).toBeHidden()
  await audit()

  await page.getByRole("button", { name: "Nueva conversación" }).click()
  await send(page, "Consulta".repeat(90) + "\nSegunda línea")
  await expect(
    transcript(page).getByText("Segunda línea", { exact: false })
  ).toBeVisible()
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(320)
})
