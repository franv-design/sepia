import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"
import { readContrast } from "./browser-measurements.mjs"

const route = "/lab/integration"
const screenshotStyle = "nextjs-portal { display: none; }"
const firstForm = (page) => page.locator("form").first()

test("action controls signal availability with their cursor", async ({ page }) => {
  await page.goto(route)
  const form = firstForm(page)
  const trigger = form.getByRole("combobox")
  const submit = form.getByRole("button", { name: "Guardar cambios" })
  await expect(submit).toHaveCSS("cursor", "pointer")
  await expect(trigger).toHaveCSS("cursor", "pointer")
  await expect(page.getByRole("switch", { name: "Activar recordatorios" }))
    .toHaveCSS("cursor", "pointer")
  await expect(page.getByRole("checkbox", { name: "Recibir novedades por correo" }))
    .toHaveCSS("cursor", "pointer")
  await expect(page.getByRole("radio").first()).toHaveCSS("cursor", "pointer")
  await expect(page.getByLabel("Variar una superficie del fixture"))
    .toHaveCSS("cursor", "pointer")
  await expect(form.getByLabel("Nombre completo")).toHaveCSS("cursor", "text")

  await trigger.click()
  await expect(page.getByRole("option", { name: "Correo electrónico" }))
    .toHaveCSS("cursor", "pointer")
  await expect(page.getByRole("option", { name: "Teléfono (no disponible)" }))
    .toHaveCSS("cursor", "not-allowed")
  await page.keyboard.press("Escape")
  await page.getByLabel("Deshabilitar controles").click()
  await expect(submit).toHaveCSS("cursor", "not-allowed")
  await expect(trigger).toHaveCSS("cursor", "not-allowed")
})

test("global foundations, contrast, keyboard focus and validation", async ({
  page,
}) => {
  await page.goto(route)
  const foundations = page.locator("#foundations")
  await expect(foundations.locator('[aria-label="sea"] li')).toHaveCount(10)
  await expect(foundations.locator("li")).toHaveCount(50)
  await expect(foundations.getByText("#001424")).toBeVisible()
  await expect(foundations.getByText("#372E25")).toBeVisible()
  await expect(
    foundations
      .getByText("Primary hover", { exact: true })
      .locator("..")
      .locator("dd")
  ).toHaveText(/:1$/)
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready
    return Array.from(document.fonts)
      .filter((font) => font.status === "loaded")
      .map((font) => [font.family, font.weight])
  })
  expect(fonts).toEqual(
    expect.arrayContaining([
      [expect.stringMatching(/fontSans/), "200 800"],
      [expect.stringMatching(/fontMono/), "200 800"],
    ])
  )

  const form = firstForm(page)
  const email = form.getByLabel("Correo electrónico", { exact: false })
  await form.getByLabel("Nombre completo").focus()
  await page.keyboard.press("Tab")
  await expect(email).toBeFocused()
  await expect(email).toHaveCSS("outline-width", "2px")
  await expect(email).toHaveCSS("outline-offset", "2px")
  await form.getByRole("button", { name: "Guardar cambios" }).click()
  await expect(email).toHaveAttribute("aria-invalid", "true")
  await expect(email).toHaveAccessibleDescription(
    /dirección de correo electrónico válida/
  )
  await expect(email).toHaveCSS("border-top-color", "rgb(187, 70, 47)")
  await expect(email).toHaveCSS("background-color", "rgb(251, 250, 249)")
  for (const surface of ["White", "Neutral/50", "Neutral/100"]) {
    await page.getByLabel("Superficie de referencia").selectOption({ label: surface })
    await email.press("Tab")
    await page.keyboard.press("Shift+Tab")
    await expect(email).toBeFocused()
    await expect(email).toHaveCSS("outline-width", "2px")
    await expect(email).toHaveCSS("outline-offset", "2px")
    await expect(email).toHaveCSS("outline-color", "rgb(0, 101, 179)")
    await expect(email).toHaveCSS("border-top-color", "rgb(187, 70, 47)")
    const { ratios } = await email.evaluate(readContrast)
    expect(ratios.text, surface).toBeGreaterThanOrEqual(4.5)
    expect(ratios.borderOutside, surface).toBeGreaterThanOrEqual(3)
    expect(ratios.borderInside, surface).toBeGreaterThanOrEqual(3)
    expect(ratios.focusOutside, surface).toBeGreaterThanOrEqual(3)
    const error = form.getByText("Introduce una dirección de correo electrónico válida.", { exact: true })
    expect((await error.evaluate(readContrast)).ratios.text, surface)
      .toBeGreaterThanOrEqual(4.5)
  }
  await email.fill("valeria@example.com")
  await form.getByRole("button", { name: "Guardar cambios" }).click()
  await expect(email).not.toHaveAttribute("aria-invalid")
  await expect(form.getByRole("status")).toHaveText(
    "Datos validados en el laboratorio."
  )
  await page.getByLabel("Activar solo lectura").click()
  await expect(email).toHaveAttribute("readonly", "")
  await expect(email).toHaveValue("valeria@example.com")
  await expect(email).toHaveCSS("background-color", "rgb(245, 242, 240)")
  await page.getByLabel("Deshabilitar controles").click()
  await expect(email).toBeDisabled()
  await expect(email).toHaveCSS("opacity", "1")
  await expect(email).toHaveCSS("border-top-style", "dashed")
  await expect(email).toHaveCSS("background-color", "rgba(0, 0, 0, 0)")
})

test("Switch keeps the thumb centred with an inset at both ends", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(route)
  for (const [label, thumbSize] of [
    ["Activar recordatorios", 18],
    ["Switch pequeño", 14],
  ]) {
    const control = page.getByRole("switch", { name: label })
    for (const direction of ["ltr", "rtl"]) {
      await control.evaluate((node, dir) => node.setAttribute("dir", dir), direction)
      for (const checked of [false, true]) {
        if ((await control.getAttribute("aria-checked")) !== String(checked)) {
          await control.click()
        }
        await expect(control).toHaveAttribute("aria-checked", String(checked))
        const track = await control.boundingBox()
        const thumb = await control.locator('[data-slot="switch-thumb"]').boundingBox()
        expect(thumb.width).toBe(thumbSize)
        expect(thumb.height).toBe(thumbSize)
        expect(thumb.y - track.y).toBeCloseTo((track.height - thumb.height) / 2, 1)
        const atRight = checked === (direction === "ltr")
        expect(atRight ? track.x + track.width - thumb.x - thumb.width : thumb.x - track.x)
          .toBeCloseTo(2, 1)
      }
    }
  }
})

test("stable pressed geometry and persistent selection with forced colors and reduced motion", async ({
  page,
}) => {
  await page.goto(route)
  const form = firstForm(page)
  const button = form.getByRole("button", { name: "Guardar cambios" })
  await button.scrollIntoViewIfNeeded()
  const box = await button.boundingBox()
  const icon = await button.locator("svg").boundingBox()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await expect(button).toHaveCSS("background-color", "rgb(0, 101, 179)")
  await page.mouse.down()
  expect(await button.boundingBox()).toEqual(box)
  expect((await button.locator("svg").boundingBox()).y).toBeCloseTo(
    icon.y + 1,
    0
  )
  await expect(button).toHaveCSS(
    "box-shadow",
    "rgb(0, 60, 107) 0px 2px 0px 0px inset"
  )
  await page.mouse.up()

  const checkbox = page.getByRole("checkbox", {
    name: "Recibir novedades por correo",
  })
  await checkbox.hover()
  await expect(checkbox).toHaveCSS("box-shadow", /rgb\(240, 225, 208\).*4px/)
  const hit = await checkbox.boundingBox()
  await page.mouse.click(hit.x + hit.width + 3, hit.y + hit.height / 2)
  await expect(checkbox).not.toBeChecked()

  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" })
  const toggle = page.getByRole("switch", { name: "Activar recordatorios" })
  const thumb = toggle.locator('[data-slot="switch-thumb"]')
  const on = await thumb.boundingBox()
  await toggle.focus()
  await page.keyboard.press("Space")
  await expect(toggle).not.toBeChecked()
  await expect(thumb).toHaveCSS("transition-duration", "0s")
  expect((await thumb.boundingBox()).x).toBeLessThan(on.x)
  await expect(toggle).toHaveCSS("outline-style", "solid")
  await expect(
    page.getByRole("checkbox", {
      name: "Checkbox seleccionado · deshabilitado",
    })
  ).toHaveCSS("border-top-style", "dashed")
})

test("pressed Button faces, geometry and hit targets across sizes and zoom", async ({
  page,
}) => {
  await page.goto(route)
  const group = page.getByRole("group", { name: "Tamaños de Button" })
  const sizes = group.getByRole("button")
  await expect(sizes).toHaveCount(8)
  await expect(page.locator("#foundations").getByText("#001424")).toBeVisible()
  await sizes.evaluateAll((buttons) => {
    for (const button of buttons) {
      button.classList.replace(
        "adaptive-button-outline",
        "adaptive-button-default"
      )
      button.dataset.variant = "default"
    }
  })

  const geometry = (button) =>
    button.evaluate((node) => {
      const text = document.createRange()
      text.selectNodeContents(node)
      const content = node.querySelector("svg") ?? text
      return {
        box: node.getBoundingClientRect().toJSON(),
        contentY: content.getBoundingClientRect().y,
        radius: getComputedStyle(node).borderTopLeftRadius,
      }
    })

  for (const zoom of [1, 1.25, 2]) {
    await group.evaluate((node, value) => (node.style.zoom = value), zoom)
    for (const button of await sizes.all()) {
      await button.scrollIntoViewIfNeeded()
      const before = await geometry(button)
      const { x, y, width, height } = before.box
      await page.mouse.move(x + width / 2, y + height / 2)
      await page.mouse.down()
      try {
        await expect(button).toHaveCSS("background-color", "rgb(0, 101, 179)")
        await expect(button).toHaveCSS("border-top-width", "0px")
        await expect(button).toHaveCSS(
          "box-shadow",
          "rgb(0, 60, 107) 0px 2px 0px 0px inset"
        )
        const pressed = await geometry(button)
        expect(pressed.box).toEqual(before.box)
        expect(pressed.radius).toBe(before.radius)
        expect(pressed.contentY - before.contentY).toBeCloseTo(zoom, 1)
      } finally {
        await page.mouse.up()
      }
    }
  }

  const small = group.getByRole("button", { name: "Tamaño icon-xs" })
  await small.scrollIntoViewIfNeeded()
  await small.evaluate((node) => {
    node.dataset.hit = "no"
    node.addEventListener("click", () => (node.dataset.hit = "yes"), {
      once: true,
    })
  })
  const { x, y, width, height } = await small.boundingBox()
  await page.mouse.click(x + width / 2, y + height + 3)
  await expect(small).toHaveAttribute("data-hit", "yes")
})

test("pressed Button variants retain focus and respect motion and system colors", async ({
  page,
}) => {
  await page.goto(route)
  for (const [name, shadow, border] of [
    ["Primary", "rgb(0, 60, 107)", "0px"],
    ["secondary", "color(srgb 0 0 0 / 0.28)", "0px"],
    ["destructive", "color(srgb 0 0 0 / 0.28)", "0px"],
    ["ghost", "color(srgb 0 0 0 / 0.28)", "0px"],
    ["outline", "rgb(178, 119, 56)", "1px"],
  ]) {
    const button = page.getByRole("button", { name, exact: true }).first()
    await button.focus()
    await page.keyboard.down("Space")
    try {
      await expect(button).toHaveCSS(
        "box-shadow",
        `${shadow} 0px 2px 0px 0px inset`
      )
      await expect(button).toHaveCSS("border-top-width", border)
      await expect(button).toHaveCSS("outline-width", "2px")
      await expect(button).toHaveCSS("outline-offset", "2px")
    } finally {
      await page.keyboard.up("Space")
    }
  }

  const button = firstForm(page).getByRole("button", {
    name: "Guardar cambios",
  })
  for (const forcedColors of ["none", "active"]) {
    await page.emulateMedia({ reducedMotion: "reduce", forcedColors })
    await button.focus()
    const box = await button.boundingBox()
    const icon = await button.locator("svg").boundingBox()
    await page.keyboard.down("Space")
    try {
      expect(await button.boundingBox()).toEqual(box)
      expect(await button.locator("svg").boundingBox()).toEqual(icon)
      await expect(button).toHaveCSS("outline-style", "solid")
      await expect(button).toHaveCSS(
        "box-shadow",
        forcedColors === "active"
          ? "none"
          : "rgb(0, 60, 107) 0px 2px 0px 0px inset"
      )
      if (forcedColors === "active") {
        await expect(button).toHaveCSS("border-top-style", "double")
      }
    } finally {
      await page.keyboard.up("Space")
    }
  }
})

test("Select in Dialog keeps its value, check, focus and global portal theme", async ({
  page,
}, testInfo) => {
  await page.goto(route)
  await page.getByRole("button", { name: "Editar contacto" }).click()
  const dialog = page.getByRole("dialog", { name: "Editar contacto" })
  const trigger = dialog.getByRole("combobox", { name: "Canal de contacto" })
  await trigger.focus()
  await page.keyboard.press("Space")
  const list = page.getByRole("listbox", { name: "Canales de contacto" })
  await expect(list).toBeVisible()
  await expect(list).toHaveCSS("background-color", "rgb(251, 250, 249)")
  await expect(
    list
      .getByRole("option", { name: "Correo electrónico" })
      .locator('[data-slot="selection-check"]')
  ).toBeVisible()
  await page.keyboard.press("ArrowDown")
  const sms = list.getByRole("option", { name: "Mensaje de texto" })
  await expect(sms).toBeFocused()
  await expect(sms).toHaveCSS("outline-offset", "-2px")
  await expect(sms).toHaveCSS("background-color", "rgb(245, 242, 240)")
  await page.screenshot({
    style: screenshotStyle,
    path: testInfo.outputPath("integration-select-dialog.png"),
  })
  await page.keyboard.press("Enter")
  await expect(trigger).toHaveText("Mensaje de texto")
  await expect(trigger).toBeFocused()
  await page.keyboard.press("Space")
  await expect(sms.locator('[data-slot="selection-check"]')).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(
    page.getByRole("button", { name: "Editar contacto" })
  ).toBeFocused()
})

test("reflow, enlarged text, contextual validation and axe-core", async ({
  page,
}, testInfo) => {
  await page.goto(route)
  const axe = await new AxeBuilder({ page }).analyze()
  expect(
    axe.violations.map(({ id, nodes }) => ({
      id,
      targets: nodes.map(({ target }) => target),
    }))
  ).toEqual([])
  await page.screenshot({
    style: screenshotStyle,
    path: testInfo.outputPath("integration-desktop.png"),
    fullPage: true,
  })
  await page.setViewportSize({ width: 320, height: 900 })
  await page
    .getByLabel("Superficie de referencia")
    .selectOption({ label: "Sand/200" })
  for (const setting of [
    "Contenido largo",
    "Mostrar error",
    "Simular espaciado de texto",
    "Simular texto al 200 %",
  ]) {
    await page.getByRole("checkbox", { name: setting }).click()
  }
  const form = firstForm(page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320
  )
  const button = form.getByRole("button", { name: /Guardar las preferencias/ })
  expect((await button.boundingBox()).height).toBeGreaterThan(36)
  const message = form.getByText(
    "Introduce una dirección de correo electrónico válida."
  )
  await expect(message).toHaveCSS("color", "rgb(102, 38, 26)")
  const email = form.getByRole("textbox", { name: /Correo electrónico/ })
  await expect(email).toHaveCSS("border-top-color", "rgb(131, 49, 33)")
  await form.screenshot({
    style: screenshotStyle,
    path: testInfo.outputPath("integration-narrow-form.png"),
  })
})

async function themeColor(page, token) {
  return page.evaluate((name) => {
    const probe = document.createElement("span")
    probe.style.backgroundColor = "var(" + name + ")"
    document.body.append(probe)
    const color = getComputedStyle(probe).backgroundColor
    probe.remove()
    return color
  }, token)
}

test("Dark follows the system and keeps independently themed fixture controls readable", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" })
  await page.goto(route)
  await expect(page.locator("html")).toHaveClass(/dark/)
  const darkControl = await themeColor(page, "--control-background")
  // Standard Dark Form Controls use the ratified Neutral/800, independently of the Select portal.
  expect(darkControl).toBe("rgb(55, 46, 37)")
  expect(await themeColor(page, "--background")).toBe("rgb(55, 46, 37)")
  for (const control of await firstForm(page)
    .locator("input, textarea, [role=combobox]")
    .all()) {
    await expect(control).toHaveCSS("background-color", darkControl)
  }
  const button = firstForm(page).getByRole("button", {
    name: "Guardar cambios",
  })
  await expect(button).toHaveCSS(
    "background-color",
    await themeColor(page, "--primary")
  )
  await page
    .getByLabel("Superficie de referencia")
    .selectOption({ label: "White" })
  await expect(button).toHaveCSS("background-color", "rgb(0, 81, 143)")
  await expect(firstForm(page).getByLabel("Nombre completo")).toHaveCSS(
    "background-color",
    "rgb(251, 250, 249)"
  )
  await firstForm(page).getByRole("combobox").click()
  await expect(page.getByRole("listbox")).toHaveCSS(
    "background-color",
    await themeColor(page, "--popover")
  )
})

test("surface roles can vary individually without changing other surfaces", async ({
  page,
}) => {
  await page.goto(route)
  const fixture = page.locator("#surface-role-fixture")
  const override = page.getByLabel("Variar una superficie del fixture")
  const trigger = fixture.locator("#surface-role-select")
  const menu = page.getByRole("listbox", {
    name: "Opciones del fixture de superficies",
  })
  const neutral50 = "rgb(251, 250, 249)"
  const neutral200 = "rgb(231, 225, 218)"
  const cases = [
    ["--background", fixture, neutral50],
    [
      "--card",
      fixture.locator('[data-slot="card"]'),
      await themeColor(page, "--card"),
    ],
    [
      "--muted",
      fixture.getByLabel("Campo de solo lectura del fixture"),
      "rgb(245, 242, 240)",
    ],
    [
      "--control-background",
      fixture.getByLabel("Input del fixture"),
      neutral50,
    ],
    [
      "--control-background",
      fixture.getByLabel("Textarea del fixture"),
      neutral50,
    ],
    ["--control-background", trigger, neutral50],
    ["--popover", menu, neutral50],
  ]
  for (const role of ["", ...new Set(cases.map(([name]) => name))]) {
    await override.selectOption(role)
    await trigger.focus()
    await page.keyboard.press("Space")
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    for (const [name, element, original] of cases) {
      await expect(element).toHaveCSS(
        "background-color",
        name === role ? neutral200 : original
      )
    }
    if (role === "--popover") {
      const { violations } = await new AxeBuilder({ page })
        .include('[aria-label="Opciones del fixture de superficies"]')
        .analyze()
      expect(violations.map(({ id, nodes }) => ({
        id,
        targets: nodes.map(({ target }) => target),
      }))).toEqual([])
    }
    await page.keyboard.press("Escape")
  }
})

for (const colorScheme of ["light", "dark"]) {
  test(`semantic roles vary independently in ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto(route)
    await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme))
    const form = firstForm(page)
    const input = form.getByLabel("Nombre completo")
    // Radix hides the trigger from the accessibility tree while the menu is open.
    const trigger = form.locator("#personal-channel")
    const menu = page.getByRole("listbox")
    const primary = form.getByRole("button", { name: "Guardar cambios" })
    const link = page.getByRole("link", { name: "Ver catálogo de acciones" })
    const checkbox = page.getByRole("checkbox", { name: "Recibir novedades por correo" })
    const override = (role, value) => page.locator("html").evaluate(
      (root, [name, color]) => root.style.setProperty(name, color),
      [role, value]
    )
    const sample = "rgb(16, 96, 128)"
    const inputColor = await themeColor(page, "--input")
    const overlayColor = await themeColor(page, "--overlay-border")
    expect(inputColor).toBe(overlayColor)
    if (colorScheme === "light") {
      const fixture = page.locator("#surface-role-fixture")
      await expect(fixture).toHaveCSS("border-top-color", "rgb(231, 225, 218)")
    }
    await input.evaluate((element) => element.style.setProperty("--input", "rgb(96, 16, 128)"))
    await expect(input).toHaveCSS("border-top-color", "rgb(96, 16, 128)")
    await trigger.press("Space")
    await expect(menu).toHaveCSS("border-top-color", overlayColor)
    await override("--input", sample)
    await expect(trigger).toHaveCSS("border-top-color", sample)
    await expect(menu).toHaveCSS("border-top-color", overlayColor)
    await override("--overlay-border", "rgb(128, 16, 96)")
    await expect(menu).toHaveCSS("border-top-color", "rgb(128, 16, 96)")
    await expect(trigger).toHaveCSS("border-top-color", sample)
    await page.keyboard.press("Escape")

    const primaryColor = await themeColor(page, "--primary")
    const linkColor = await themeColor(page, "--link-foreground")
    await expect(link).toHaveAttribute("href", "#components")
    await override("--primary", sample)
    await expect(primary).toHaveCSS("background-color", sample)
    await expect(link).toHaveCSS("color", linkColor)
    await override("--primary", primaryColor)
    await override("--link-foreground", sample)
    await expect(link).toHaveCSS("color", sample)
    await expect(primary).toHaveCSS("background-color", primaryColor)

    const focus = await themeColor(page, "--ring")
    const hover = await themeColor(page, "--control-hover-border")
    await expect(checkbox).toBeChecked()
    await input.focus()
    await expect(input).toHaveCSS("outline-color", focus)
    await trigger.hover()
    await expect(trigger).toHaveCSS("border-top-color", hover)
    await override("--selection", sample)
    await expect(checkbox).toHaveCSS("background-color", sample)
    await expect(input).toHaveCSS("outline-color", focus)
    await expect(trigger).toHaveCSS("border-top-color", hover)
    await override("--ring", "rgb(96, 16, 128)")
    await expect(input).toHaveCSS("outline-color", "rgb(96, 16, 128)")
    await expect(trigger).toHaveCSS("border-top-color", hover)
    await override("--control-hover-border", "rgb(128, 16, 96)")
    await expect(trigger).toHaveCSS("border-top-color", "rgb(128, 16, 96)")
    await expect(checkbox).toHaveCSS("background-color", sample)
    await expect(input).toHaveCSS("outline-color", "rgb(96, 16, 128)")
  })
}

test("content contrast uses painted surfaces and unrounded ratios", async ({
  page,
}) => {
  await page.goto(route)
  const fixture = page.locator("#surface-role-fixture")
  await fixture.getByRole("combobox").click()
  await expect(
    page.getByRole("listbox", { name: "Opciones del fixture de superficies" })
  ).toBeVisible()
  const results = await page.evaluate(() => {
    const root = "#surface-role-fixture"
    const card = root + ' [data-slot="card"]'
    const menu = '[aria-label="Opciones del fixture de superficies"]'
    const trigger = "#surface-role-select"
    const rows = [
      [root, root, null, 4.5],
      [card + ' [data-slot="card-title"]', card, null, 4.5],
      [card + ' [data-slot="card-description"]', card, null, 4.5],
      [root + ' [data-slot="field-description"]', root, null, 4.5],
      [menu, menu, null, 4.5],
      [menu + ' [data-slot="select-label"]', menu, null, 4.5],
      ["#surface-role-input", "#surface-role-input", null, 4.5],
      ["#surface-role-input", "#surface-role-input", "::placeholder", 4.5],
      [
        "#surface-role-textarea",
        "#surface-role-textarea",
        "::placeholder",
        4.5,
      ],
      ["#surface-role-readonly", "#surface-role-readonly", null, 4.5],
      [trigger, trigger, null, 4.5],
      [trigger + " svg", trigger, null, 3],
    ]
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 1
    const context = canvas.getContext("2d", { willReadFrequently: true })
    function luminance(color) {
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
      const rgb = Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3)
      return rgb
        .map((byte) => {
          const channel = byte / 255
          return channel <= 0.04045
            ? channel / 12.92
            : ((channel + 0.055) / 1.055) ** 2.4
        })
        .reduce(
          (sum, channel, index) =>
            sum + channel * [0.2126, 0.7152, 0.0722][index],
          0
        )
    }
    return rows.map(([ink, surface, pseudo, threshold]) => {
      const foreground = luminance(
        getComputedStyle(document.querySelector(ink), pseudo).color
      )
      const background = luminance(
        getComputedStyle(document.querySelector(surface)).backgroundColor
      )
      return {
        ink,
        pseudo,
        threshold,
        ratio:
          (Math.max(foreground, background) + 0.05) /
          (Math.min(foreground, background) + 0.05),
      }
    })
  })
  for (const { ink, pseudo, threshold, ratio } of results) {
    expect(
      ratio,
      [ink, pseudo].filter(Boolean).join(" ")
    ).toBeGreaterThanOrEqual(threshold)
  }
})

test("semantic geometry changes independently and preserves checked control boxes", async ({ page }) => {
  await page.goto(route)
  const fixture = page.locator("#semantic-geometry")
  const overrides = fixture.getByLabel("Variar una medida del fixture")
  const trigger = fixture.locator("#geometry-select")
  const name = "Primera opción guardada"
  const option = page.getByRole("option", { name })
  for (const [token, width, offset, extent] of [
    ["", 2, 2, 4],
    ["--focus-width", 3, 2, 4],
    ["--focus-offset", 2, 5, 4],
    ["--selection-layer-extent", 2, 2, 6],
  ]) {
    await overrides.selectOption(token)
    for (const id of ["checkbox", "radio", "switch"]) {
      const control = fixture.locator("#geometry-" + id)
      await control.scrollIntoViewIfNeeded()
      await control.focus()
      const box = await control.boundingBox()
      await control.hover()
      await expect(control).toBeChecked()
      await expect(control).toHaveCSS("outline-width", width + "px")
      await expect(control).toHaveCSS("outline-offset", offset + "px")
      await expect(control).toHaveCSS("box-shadow", new RegExp("0px 0px 0px " + extent + "px$"))
      expect(await control.boundingBox()).toEqual(box)
    }
    await trigger.press("Space")
    await expect(option).toBeFocused()
    await expect(option).toHaveAttribute("data-highlighted", "")
    await expect(option.locator('[data-slot="selection-check"]')).toBeVisible()
    await expect(option).toHaveCSS("outline-width", width + "px")
    await expect(option).toHaveCSS("outline-offset", -width + "px")
    const insideViewport = await option.evaluate((item) => {
      const box = item.getBoundingClientRect()
      const viewport = item.closest('[data-slot="select-viewport"]')
      const clip = viewport.getBoundingClientRect()
      return box.left >= clip.left && box.top >= clip.top &&
        box.right <= clip.right && box.bottom <= clip.bottom
    })
    expect(insideViewport).toBe(true)
    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
  }
})

test("disabled preserves checked marks and read-only keeps value and focus", async ({ page }) => {
  await page.goto(route)
  const disabled = page.locator("#demo-checked")
  await expect(disabled).toBeDisabled()
  await expect(disabled).toBeChecked()
  await expect(disabled.locator('[data-mark="check"]')).toBeVisible()
  await disabled.hover({ force: true })
  await page.mouse.down()
  await expect(disabled).toHaveCSS("box-shadow", "none")
  await page.mouse.up()
  await expect(disabled).toBeChecked()

  const code = page.locator("#account-code")
  const notes = page.locator("#saved-notes")
  await expect(code).toHaveAttribute("readonly", "")
  await expect(code).toHaveCSS("background-color", await themeColor(page, "--muted"))
  await code.focus()
  await expect(code).toBeFocused()
  await page.keyboard.type("X")
  await expect(code).toHaveValue("ADS-006A")
  await expect(notes).toBeDisabled()
  await expect(notes).toHaveValue("Recogida en oficina.")
  await notes.focus()
  await expect(code).toBeFocused()
})
