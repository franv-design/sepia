import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { chooseScheme } from "./public-scheme.mjs"

test("Home keeps local examples independent across global preferences", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await page.waitForLoadState("networkidle")
  const form = page.locator("#sample form").first()
  const excerpt = page.locator("main [data-structured]")
  const reading = excerpt.locator("h4").locator("../..")
  const initial = await reading.innerText()
  const gap = await reading.evaluate((el) => getComputedStyle(el).gap)
  await page.locator("#sample-name").fill("Ada")
  await page.locator("#sample-reminder").press("Space")
  await form.getByRole("button", { name: "Add to schedule" }).press("Enter")
  await page.locator("#sample-contrast").press("Space")
  await page.locator("#sample-clarity").press("Space")
  await expect(excerpt).toHaveAttribute("data-structured", "false")
  await expect(form.locator("..")).toHaveAttribute("data-motion", "reduce")
  for (const dark of [false, true]) {
    await chooseScheme(page, dark)
    for (const contrast of ["Standard", "High Contrast"]) {
      for (const clarity of [false, true]) {
        await page.getByRole("banner").getByRole("button").click()
        const dialog = page.getByRole("dialog")
        await dialog.getByRole("radio", { name: contrast, exact: true }).click()
        await dialog
          .locator(
            '[aria-labelledby="site-cognitive"] [value="' +
              (clarity ? "enhanced" : "standard") +
              '"]'
          )
          .click()
        await page.keyboard.press("Escape")
        await expect(form).toHaveCSS("color-scheme", "light")
        await expect(excerpt).toHaveCSS("color-scheme", dark ? "dark" : "light")
        await expect(form.locator("output")).toHaveText(/Ada .* 10:00 .* Reminder off/)
        await expect(page.locator("#sample-reminder")).not.toBeChecked()
        await expect(page.locator("#sample-name")).toHaveValue("Ada")
        for (const mode of ["Structured Clarity", "Standard"]) {
          await page
            .getByRole("main")
            .getByRole("button", { name: mode, exact: true })
            .press("Space")
          await expect(reading).toHaveText(initial, { useInnerText: true })
          if (mode === "Standard") await expect(reading).toHaveCSS("gap", gap)
          else await expect(reading).not.toHaveCSS("gap", gap)
          await expect(excerpt.locator("[inert] > button").first()).toHaveText(
            mode === "Standard" ? "" : "Copy"
          )
        }
      }
    }
  }
  await page.locator("#docs").press("Enter")
  await expect(page.locator("#research-accessibility-validation")).toBeFocused()
})

test("Workshop keeps the same task and focus across all local settings", async ({ page }) => {
  await page.goto("/")
  await page.waitForLoadState("networkidle")
  const form = page.locator("#sample form")
  await expect(form).toHaveAccessibleName("Accessible typography")
  const input = form.getByRole("textbox")
  await input.fill("Design")
  await input.press("Tab")
  await page.keyboard.down("ArrowRight")
  const session = form.getByRole("radio", { name: "16:00" })
  await expect(session).toBeFocused()
  await page.keyboard.up("ArrowRight")
  await expect(session).toBeChecked()
  await page.keyboard.press("Tab")
  await page.keyboard.press("Space")
  await page.keyboard.press("Tab")
  await page.keyboard.press("Enter")
  const node = await input.elementHandle()
  for (const key of ["contrast", "dark", "contrast", "clarity", "contrast", "dark", "contrast", "clarity"]) {
    const control = page.locator("#sample-" + key)
    await control.press("Space")
    await expect(control).toBeFocused()
    expect(await node.evaluate(el => el.isConnected)).toBe(true)
    await expect(input).toHaveValue("Design")
    await expect(session).toBeChecked()
    await expect(form.getByRole("checkbox")).not.toBeChecked()
    await expect(form.locator("output")).toHaveText(/Design .* 16:00 .* Reminder off/)
    await expect(form).toHaveCSS("color-scheme", (await page.locator("#sample-dark").isChecked()) ? "dark" : "light")
    await expect(page.locator("#top")).toHaveCSS("color-scheme", "light")
  }
  await form.getByRole("button", {name: "Reset example"}).press("Enter")
  await expect(input).toHaveValue("Typography workshop")
  await expect(form.getByRole("checkbox")).toBeChecked()
  await expect(form.getByRole("radio", {name:"10:00"})).toBeChecked()
  await expect(form.locator("output")).toBeEmpty()
})

async function audit(page) {
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
    []
  )
}
test("Sepia scopes, keyboard, portal and session continuity", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" })
  await page.goto("/")
  await page.waitForLoadState("networkidle")
  await page.keyboard.press("Tab")
  await expect(page.getByText("Skip to content")).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.locator("main")).toBeFocused()
  await audit(page)
  await page.locator("#sample-name").fill("Ada")
  await page.locator("#sample-reminder").press("Space")
  const sample = page.locator("#sample [data-contrast]").first()
  const standard = await sample.evaluate((el) =>
    getComputedStyle(el).getPropertyValue("--primary")
  )
  await page.locator("#sample-contrast").press("Space")
  await expect(sample).toHaveAttribute("data-contrast", "high")
  expect(
    await sample.evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--primary")
    )
  ).not.toBe(standard)
  await page.locator("#sample-clarity").press("Space")
  for (const form of await page.locator("#sample form").all()) {
    await expect(form.getByText("Reset example")).toBeVisible()
  }
  await expect(page.locator("header")).toHaveAttribute(
    "data-contrast",
    "standard"
  )
  await page.locator("#sample-contrast").click()
  await page.locator("#sample-clarity").click()
  const trigger = page.getByRole("button", { name: "Preferences" })
  await trigger.press("Enter")
  await page.getByRole("radio", { name: "High Contrast" }).press("Space")
  await page.getByRole("radio", { name: "On", exact: true }).press("Space")
  const dialog = page.getByRole("dialog")
  for (const [key, value] of Object.entries({
    contrast: "high",
    legibility: "enhanced",
    motion: "reduce",
  }))
    await expect(dialog).toHaveAttribute("data-" + key, value)
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await expect(page.locator("#sample-reminder")).not.toBeChecked()
  await expect(page.locator("#sample-name")).toHaveValue("Ada")
  await sample.getByText("Add to schedule", { exact: true }).click()
  await expect(page.locator("#sample output")).toHaveText(/Ada .* 10:00 .* Reminder off/)
  expect(
    await sample.evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--primary")
    )
  ).toBe(standard)
  await audit(page)
  await page.getByText("Explore the system").click()
  await expect(page.locator("[data-contrast=high]").first()).toHaveAttribute(
    "data-legibility",
    "enhanced"
  )
  await page.getByRole("link", { name: "Demo", exact: true }).click()
  await expect(page.locator("[data-structured=true]")).toHaveAttribute(
    "data-contrast",
    "high"
  )
  await page.getByRole("button", { name: "Preferences", exact: true }).click()
  await expect(dialog).toHaveAttribute("data-standard-light", "")
})
test("Sepia reflow and links", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto("/")
  await page.waitForLoadState("networkidle")
  await page.addStyleTag({
    content:
      "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}",
  })
  for (const href of await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => links.map((a) => a.hash)))
    await expect(page.locator(href)).toHaveCount(1)
  await expect(page.locator('a[href*="/lab/"]')).toHaveCount(0)
  await expect(page.locator("#research a")).toHaveCount(1)
  await expect(page.locator("#research a")).toHaveAttribute("href", "/research")
  const nvda = page.locator("[data-nvda-specimen]")
  await expect(nvda).toHaveAccessibleName(
    "Reconstruction: Guide has DOM focus; Detailed guide retains the confirmed value checkmark."
  )
  await expect(nvda.locator("button, [role=option], [role=listbox], [tabindex]")).toHaveCount(0)
  expect(await nvda.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
  await expect(page.locator("main > section")).toHaveCount(6)
  const mapping = page.locator('[data-semantic-mapping="home"]')
  await expect(mapping.locator("[data-semantic-specimen]")).toHaveCount(2)
  await expect(mapping.locator('[data-semantic-specimen="input"]')).toHaveAttribute("aria-hidden", "true")
  await expect(mapping.locator('[data-semantic-specimen="overlay"]')).toHaveAttribute("aria-hidden", "true")
  expect(await mapping.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
  await page.locator("#saved").press("Space")
  await expect(page.locator("#saved")).not.toBeChecked()
  await page.locator("#sample-clarity").click()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320
  )
  await page.getByRole("button", { name: "Preferences" }).click()
  expect(
    await page
      .getByRole("dialog")
      .evaluate((el) => el.scrollWidth - el.clientWidth)
  ).toBe(0)
})
test("Keyboard focus has room at narrow viewport edges", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto("/")
  await page.waitForLoadState("networkidle")
  const controls = page
    .locator(
      '#top :is(a[href],button:enabled,select,input:enabled:not([type=hidden])):not([tabindex="-1"], [inert] *)'
    )
    .filter({ visible: true })
  const count = await controls.count()
  for (let i = 0; i < count; i++) {
    await page.keyboard.press("Tab")
    const focused = page.locator(":focus-visible")
    await expect(controls.nth(i)).toBeFocused()
    await expect(focused).toHaveCount(1)
    await expect
      .poll(() =>
        focused.evaluate((el) => {
          const r = el.getBoundingClientRect()
          return Math.min(r.top, innerHeight - r.bottom)
        })
      )
      .toBeGreaterThanOrEqual(3)
  }
})

async function chooseLanguage(page, lang) {
  const trigger = page.locator("footer [data-slot=select-trigger]")
  await trigger.press("Enter")
  const menu = page.getByRole("listbox")
  await expect(menu).toHaveAttribute(
    "data-contrast",
    await page.locator("header").getAttribute("data-contrast")
  )
  await page.keyboard.press(lang === "es" ? "Home" : "End")
  await expect(
    page.getByRole("option", { name: lang === "es" ? "Español" : "English" })
  ).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(trigger).toBeFocused()
}

test("Public shell keeps language, global and local state separate at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.goto("/")
  await page.waitForLoadState("networkidle")
  const header = page.getByRole("banner")
  const current = header.locator("[aria-current]")
  const language = page.locator("footer [data-slot=select-trigger]")
  const trigger = header.getByRole("button")
  const dialog = page.getByRole("dialog")
  const check = async (label, lang) => {
    await expect(current).toHaveText(label)
    await expect(language).toHaveText(lang === "es" ? "Español" : "English")
    await expect(page.locator("html")).toHaveAttribute("lang", lang)
    await expect(header.getByRole("combobox")).toHaveCount(0)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBe(320)
  }
  await check("sepia", "en")
  await page.locator("#sample-name").fill("Ada")
  await chooseLanguage(page, "es")
  await check("sepia", "es")
  await expect(language).toBeFocused()
  await expect(page.locator("#sample-name")).toHaveValue("Ada")
  await expect(page).toHaveTitle(/Un sistema/)
  await trigger.press("Enter")
  await expect(
    dialog.getByRole("radio", { name: "Standard", exact: true })
  ).toBeFocused()
  for (const name of ["High Contrast", "Activada", "Reducido"])
    await dialog.getByRole("radio", { name, exact: true }).press("Space")
  await dialog
    .getByRole("button", { name: "Cerrar preferencias" })
    .press("Enter")
  await expect(trigger).toBeFocused()
  await header.getByText("Sistema").click()
  await check("Sistema", "es")
  const local = page.locator("#playground-start")
  await local.getByLabel("High Contrast", { exact: true }).uncheck()
  await local.getByLabel("Structured Clarity").uncheck()
  await page.getByRole("button", { name: "Abrir diálogo" }).click()
  await expect(dialog).toHaveAttribute("data-contrast", "standard")
  await expect(dialog).toHaveAttribute("data-legibility", "standard")
  await page.keyboard.press("Escape")
  await trigger.press("Enter")
  for (const name of ["High Contrast", "Activada", "Reducido"])
    await expect(dialog.getByRole("radio", { name, exact: true })).toBeChecked()
  await page.keyboard.press("Escape")
  await local
    .getByRole("button", { name: "Usar preferencias globales" })
    .click()
  await expect(local.getByLabel("Structured Clarity")).toBeChecked()
  await expect(local.getByLabel("High Contrast")).toBeChecked()
  await header.getByText("Demo").click()
  await check("Demo", "es")
  await page.locator("#chat-prompt").fill("My draft")
  await chooseLanguage(page, "en")
  await check("Demo", "en")
  await expect(page).toHaveTitle(/Planning chat/)
  await expect(page.getByLabel("Message", { exact: true })).toHaveValue(
    "My draft"
  )
  await header.getByText("Design System", { exact: true }).click()
  await check("Design System", "en")
  await page.locator('header a[href="/research"]').press("Enter")
  await expect(page.locator("#research")).toBeInViewport()
  await trigger.press("Enter")
  for (const name of ["High Contrast", "On", "Reduced"])
    await expect(dialog.getByRole("radio", { name, exact: true })).toBeChecked()
  await page.keyboard.press("Escape")
  await header.getByText("sepia").click()
  await check("sepia", "en")
  await chooseLanguage(page, "es")
  await page.reload()
  await check("sepia", "es")
  await expect(header).toHaveAttribute("data-contrast", "standard")
})

test("Language survives client navigation with storage blocked", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = Storage.prototype.setItem
    Storage.prototype.setItem = function (key, value) {
      if (key === "sepia.language")
        throw new DOMException("Storage blocked", "SecurityError")
      original.call(this, key, value)
    }
  })
  await page.goto("/doc")
  await page.waitForLoadState("networkidle")
  await page.locator("#form-name").fill("Ada")
  await page.getByRole("combobox", { name: "Idioma", exact: true }).click()
  await page.getByRole("option", { name: "English" }).click()
  await expect(page.locator("#form-name")).toHaveValue("Ada")
  await expect(
    page.getByRole("heading", { name: "Exploration preferences" })
  ).toBeVisible()
  await page.getByRole("banner").getByText("Demo").click()
  await expect(
    page.getByRole("heading", { name: "Planning chat" })
  ).toBeVisible()
  await expect(page).toHaveTitle("Planning chat | Sepia")
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Explore Sepia in a planning chat with simulated responses."
  )
  await page
    .getByRole("banner")
    .getByText("Design System", { exact: true })
    .click()
  await expect(page.locator("header [aria-current]")).toHaveText(
    "Design System"
  )
  await page.goBack()
  await expect(page.locator("header [aria-current]")).toHaveText("Demo")
  await expect(page.locator("footer [data-slot=select-trigger]")).toHaveText(
    "English"
  )
})

test("Public pages start light and allow a temporary override despite a previous theme choice", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" })
  await page.addInitScript(() => localStorage.setItem("theme", "dark"))
  for (const path of ["/", "/doc", "/research", "/demo"]) {
    await page.goto(path)
    await page.waitForLoadState("networkidle")
    await expect(page.locator("html")).not.toHaveClass(/\bdark\b/)
    await expect(page.locator("#top")).toHaveCSS("color-scheme", "light")
    await expect(
      page.locator(
        '[data-adaptive-scheme="dark"]:not(#foundation-color figure, #card [data-contrast]), .dark'
      )
    ).toHaveCount(0)
    if (path === "/doc") {
      await expect(
        page.locator('#card [data-adaptive-scheme="dark"]')
      ).toHaveCount(2)
      await expect(
        page.locator("#color-roles input[type=radio]").first()
      ).toBeChecked()
      await expect(
        page.locator("#color-roles input[type=radio]").last()
      ).not.toBeChecked()
    }
    await page.getByRole("banner").getByRole("button").click()
    await expect(page.getByRole("dialog")).toHaveCSS("color-scheme", "light")
    await expect(
      page.getByRole("dialog").getByRole("radio", { name: /^(Light|Claro)$/ })
    ).toBeChecked()
    await page
      .getByRole("dialog")
      .getByRole("radio", { name: /^(Dark|Oscuro)$/ })
      .click()
    await expect(page.locator("#top")).toHaveCSS("color-scheme", "dark")
    await expect(page.getByRole("dialog")).toHaveCSS("color-scheme", "dark")
    await page
      .getByRole("dialog")
      .getByRole("radio", { name: /^(Light|Claro)$/ })
      .click()
    await expect(page.locator("#top")).toHaveCSS("color-scheme", "light")
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe(
      "dark"
    )
    await expect(page.getByRole("radiogroup")).toHaveCount(4)
  }
})

test("Explore links preserve the working example at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto("/doc#checkbox")
  await page.locator("main nav > button").press("Enter")
  const nav = page.locator("main nav")
  await expect(nav.locator("[aria-current]")).toHaveText("Checkbox")
  await expect(page.locator('a[href^="/lab/"]')).toHaveCount(0)
  const box = page.locator("#check-default")
  await box.press("Space")
  for (const id of [
    "foundations",
    "components",
    "tokens",
    "components",
    "checkbox",
  ]) {
    await nav.locator('a[href="#' + id + '"]').press("Enter")
    await expect(page.locator("#" + id)).toBeFocused()
    await expect(nav.locator("[aria-current]")).toHaveAttribute(
      "href",
      "#" + id
    )
  }
  await expect(box).toBeChecked()
  await page.keyboard.press("Tab")
  await expect(box).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320
  )
})

test("Explore examples match the documented keyboard behaviour", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/doc")
  await page.waitForLoadState("networkidle")
  const controls = page.locator("#playground-start")
  await expect(controls.locator('[data-slot="checkbox"]')).toHaveCount(3)
  const contrast = controls.getByRole("checkbox", { name: "High Contrast" })
  await controls.getByText("High Contrast", { exact: true }).click()
  await expect(contrast).toBeChecked()
  await contrast.press("Space")
  await expect(contrast).not.toBeChecked()
  const motion = controls.getByRole("checkbox", { name: "Reducir movimiento" })
  await expect(motion).toBeChecked()
  await expect(motion).toBeDisabled()
  await page.locator('#button button[data-variant="link"]').press("Space")
  await expect(page.locator("#button output")).toContainText("1")
  await page.locator("#input-readonly").press("Tab")
  await expect(page.locator("#input-file")).toBeFocused()
  await page.locator("#radio-daily").focus()
  for (const id of ["#radio-weekly", "#radio-monthly"]) {
    await page.keyboard.down("ArrowDown")
    await expect(page.locator(id)).toBeFocused()
    await page.keyboard.up("ArrowDown")
    await expect(page.locator(id)).toBeChecked()
  }
  const open = page.locator("#dialog button[aria-haspopup=dialog]")
  await open.press("Enter")
  await page.locator("#dialog-name").fill("Eva")
  await page.keyboard.press("Escape")
  await expect(open).toBeFocused()
  await open.press("Enter")
  await expect(page.locator("#dialog-name")).toHaveValue("Ana")
  await page.keyboard.press("Escape")
  await expect(open).toBeFocused()
  const top = page.locator("#tooltip").getByRole("button", { name: "Copiar" })
  await page.locator("#dialog summary").focus()
  await top.scrollIntoViewIfNeeded()
  await expect(top).toBeInViewport({ ratio: 1 })
  await page.keyboard.press("Tab")
  await expect(top).toBeFocused()
  await expect(page.getByRole("tooltip")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("tooltip")).toBeHidden()
  await expect(top).toBeFocused()
})

test("Hero starts static with reduced motion and forced colors", async ({ page }) => {
  for (const media of [
    { reducedMotion: "reduce", forcedColors: "none" },
    { reducedMotion: "no-preference", forcedColors: "active" },
  ]) {
    await page.emulateMedia(media)
    await page.goto("/")
    const art = page.locator("[data-live]").filter({ has: page.locator("[data-pattern]") })
    await expect(art).toHaveAttribute("data-live", "false")
    await expect(art.locator("[data-active=true]")).toHaveAttribute("data-pattern", "Disruptive")
    await expect(art.locator("canvas")).toHaveCSS("visibility", "hidden")
    await expect(page.getByRole("button", { name: "Pause animation", exact: true })).toHaveCount(0)
    await expect(page.getByRole("button", { name: "Resume animation", exact: true })).toHaveCount(0)
  }
})

test("Hero autoplays, pauses persistently and resumes from the paused geometry", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference", forcedColors: "none" })
  await page.goto("/")
  const art = page.locator("[data-live]").filter({ has: page.locator("[data-pattern]") })
  const canvas = art.locator("canvas")
  const pause = page.getByRole("button", { name: "Pause animation", exact: true })
  const resume = page.getByRole("button", { name: "Resume animation", exact: true })
  await expect(pause).toBeVisible()
  await expect(art).toHaveAttribute("data-live", "true")
  const first = await canvas.evaluate(el => el.toDataURL())
  await expect.poll(() => canvas.evaluate(el => el.toDataURL()), { timeout: 8000 }).not.toBe(first)
  await pause.press("Space")
  await expect(resume).toBeFocused()
  const paused = await canvas.evaluate(el => el.toDataURL())
  await page.keyboard.press("Tab")
  await page.waitForTimeout(300)
  expect(await canvas.evaluate(el => el.toDataURL())).toBe(paused)
  await resume.click()
  await expect(pause).toBeVisible()
  await expect.poll(() => canvas.evaluate(el => el.toDataURL()), { timeout: 8000 }).not.toBe(paused)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(art).toHaveAttribute("data-live", "false")
  await expect(pause).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await expect(resume).toBeVisible()
  await expect(art).toHaveAttribute("data-live", "false")
  await resume.click()
  await expect(art).toHaveAttribute("data-live", "true")
})

test("HC.1 specimens stay control-sized on Home and Research", async ({ page }) => {
  for (const route of ["/", "/research#research-high-contrast"]) {
    await page.goto(route)
    const directions = page.locator("[data-hc-directions]")
    const samples = directions.locator("[data-direction]")
    await expect(samples).toHaveCount(3)
    await expect(directions.locator("img, svg, input, button")).toHaveCount(0)
    for (const viewport of [320, 768, 1440]) {
      await page.setViewportSize({ width: viewport, height: 900 })
      for (const [id, border, focus] of [["HC-A", "1px", "2px"], ["HC-B", "2px", "3px"], ["HC-C", "2px", "3px"]]) {
        const sample = directions.locator('[data-direction="' + id + '"]')
        const field = sample.locator("span")
        await expect(sample).toHaveAttribute("aria-hidden", "true")
        await expect(field).toHaveCSS("border-top-width", border)
        await expect(field).toHaveCSS("outline-width", focus)
        expect(await sample.evaluate((el) => {
          const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize)
          return el.getBoundingClientRect().width <= 10.5 * rootSize + 1
        })).toBe(true)
        expect(await field.evaluate((el) => {
          const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize)
          return el.getBoundingClientRect().height <= 3 * rootSize + 1
        })).toBe(true)
      }
    }
    await page.setViewportSize({ width: 320, height: 900 })
    const stress = await page.addStyleTag({
      content: "html{font-size:200%} *{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important} p{margin-block-end:2em!important}",
    })
    await expect.poll(() => directions.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    await stress.evaluate((el) => el.remove())
  }
})

test("Selection geometry figure separates spatial layers", async ({ page }) => {
  await page.goto("/doc#foundation-spacing")
  const figure = page.locator("[data-selection-geometry]")
  await expect(figure.locator("[data-geometry-kind]")).toHaveCount(4)
  await expect(figure.locator("button, input, [tabindex]")).toHaveCount(0)
  const focus = figure.locator('[data-geometry-kind="focus"]')
  const target = figure.locator('[data-geometry-kind="target"] > span')
  await expect(focus).toHaveCSS("outline-width", "6px")
  await expect(focus).toHaveCSS("outline-offset", "6px")
  await expect(target).toHaveCSS("top", "-18px")
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    expect(await figure.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
  }
})

test("Token architecture traces the active primary mapping without resetting Button", async ({ page }) => {
  await page.goto("/doc#foundation-tokens")
  const section = page.locator("#foundation-tokens")
  const mapping = section.locator("[data-token-mapping]")
  const primitive = mapping.locator("[data-token-primitive]")
  const role = mapping.locator('[data-token-role="primary"]')
  const button = mapping.getByRole("button")
  await expect(button).toContainText("0")
  await button.click()
  await page.mouse.move(0, 0)
  for (const [mode, source] of [
    ["Standard Light", "primitive-sea-600"],
    ["High Contrast Light", "primitive-sea-700"],
    ["Standard Dark", "primitive-sea-400"],
    ["High Contrast Dark", "primitive-sea-200"],
  ]) {
    await section.getByRole("radio", { name: mode, exact: true }).check()
    await expect(primitive).toHaveAttribute("data-token-primitive", source)
    const colour = await primitive.evaluate((el) => getComputedStyle(el).backgroundColor)
    await expect(role).toHaveCSS("background-color", colour)
    await expect(button).toHaveCSS("background-color", colour)
    await expect(button).toContainText("1")
  }
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    expect(await mapping.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
  }
})
