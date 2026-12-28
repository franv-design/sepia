import { expect, test } from "@playwright/test"

const strategies = ["baseline", "scoped", "explicit"]
const rootColors = (page) => page.locator("body").evaluate((body) => {
  const probe = document.createElement("span")
  probe.style.cssText = "background:var(--popover);color:var(--popover-foreground);border:1px solid var(--overlay-border);outline-color:var(--list-highlighted);border-left-color:var(--ring);border-right-color:var(--selection)"
  body.append(probe)
  const style = getComputedStyle(probe)
  const colors = {
    background: style.backgroundColor,
    foreground: style.color,
    border: style.borderTopColor,
    highlighted: style.outlineColor,
    ring: style.borderLeftColor,
    selection: style.borderRightColor,
  }
  probe.remove()
  return colors
})
const amber = {
  background: "rgb(255, 242, 204)", foreground: "rgb(62, 36, 0)",
  border: "rgb(155, 68, 0)", highlighted: "rgb(248, 212, 129)",
  ring: "rgb(132, 53, 0)", selection: "rgb(112, 49, 0)",
}
const blue = {
  background: "rgb(224, 242, 255)", foreground: "rgb(17, 43, 84)",
  border: "rgb(0, 90, 156)", highlighted: "rgb(168, 215, 247)",
  ring: "rgb(20, 78, 149)", selection: "rgb(21, 62, 112)",
}
const nested = {
  ...amber, background: "rgb(245, 225, 255)", highlighted: "rgb(223, 182, 245)",
}
const updated = {
  background: "rgb(219, 255, 222)", border: "rgb(23, 105, 59)",
  highlighted: "rgb(169, 229, 179)",
}

async function setup(page, strategy) {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/lab/integration")
  await page.getByLabel("Estrategia", { exact: true }).selectOption(strategy)
}

async function open(page, trigger) {
  await trigger.scrollIntoViewIfNeeded()
  await trigger.press("Space")
  const menu = page.getByRole("listbox")
  await expect(menu.getByRole("option", { name: "Alfa" })).toBeFocused()
  return menu
}

async function expectColors(menu, expected) {
  await expect.poll(() => menu.evaluate((element) => {
    const style = getComputedStyle(element)
    const item = element.querySelector("[data-highlighted]")
    const check = element.querySelector('[data-slot="selection-check"]')
    return {
      background: style.backgroundColor,
      foreground: style.color,
      border: style.borderTopColor,
      highlighted: item && getComputedStyle(item).backgroundColor,
      ring: item && getComputedStyle(item).outlineColor,
      selection: check && getComputedStyle(check).color,
    }
  })).toEqual(expected)
}

async function expectHost(menu, strategy, owner) {
  await expect.poll(() => menu.evaluate((element) => {
    const parent = element.closest("[data-radix-popper-content-wrapper]")?.parentElement
    return parent === document.body ? "body" : parent?.dataset.portalHost
  })).toBe(strategy === "scoped" ? owner : "body")
}

function isTopmostAtBottom(locator) {
  return locator.evaluate((element) => {
    const rect = element.getBoundingClientRect()
    return element.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.bottom - 12))
  })
}

for (const strategy of strategies) {
  test(`${strategy}: local roles, live update, sibling isolation and Select keyboard`, async ({ page }) => {
    await setup(page, strategy)
    const global = await rootColors(page)
    const expected = (roles) => strategy === "baseline" ? global : roles
    const amberTrigger = page.getByRole("combobox", { name: "Select ámbar" })
    const menu = await open(page, amberTrigger)
    await expectHost(menu, strategy, "Ámbar")
    await expectColors(menu, expected(amber))
    const initial = await menu.elementHandle()
    await page.keyboard.press("F8")
    await expectColors(menu, expected({ ...amber, ...updated }))
    await expect.poll(() => initial.evaluate((element) => element.isConnected)).toBe(true)
    await expect(menu.getByRole("option", { name: "Alfa" })).toBeFocused()
    await expect(page.locator('[data-portal-scope="Ámbar"] > div').first()).toHaveCSS("background-color", updated.background)
    await page.keyboard.press("ArrowDown")
    await expect(menu.getByRole("option", { name: "Gamma" })).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(amberTrigger).toBeFocused()
    await expect(amberTrigger).toHaveText("Gamma")

    const blueTrigger = page.getByRole("combobox", { name: "Select azul" })
    await open(page, blueTrigger)
    await expectHost(menu, strategy, "Azul")
    await expectColors(menu, expected(blue))
    await page.keyboard.press("Escape")
    await expect(blueTrigger).toBeFocused()

    const nestedTrigger = page.getByRole("combobox", { name: "Select anidado" })
    await open(page, nestedTrigger)
    await expectHost(menu, strategy, "Anidado")
    await expectColors(menu, expected({ ...nested, border: updated.border }))
    await page.keyboard.press("Escape")
    await expect(nestedTrigger).toBeFocused()
    expect(await rootColors(page)).toEqual(global)
  })

  test(`${strategy}: modal stacking, nested updates and both focus returns`, async ({ page }) => {
    await setup(page, strategy)
    const global = await rootColors(page)
    const launch = page.getByRole("button", { name: "Abrir diálogo de contexto" })
    await launch.press("Enter")
    const dialog = page.getByRole("dialog", { name: "Diálogo de contexto" })
    const dialogPanel = page.locator('[data-slot="dialog-content"]').filter({ hasText: "Diálogo de contexto" })
    await expect(dialog).toHaveCSS("background-color", strategy === "baseline" ? global.background : nested.background)
    const trigger = dialog.getByRole("combobox", { name: "Select en diálogo" })
    await expect(trigger).toBeFocused()
    const focusable = dialog.getByRole("button", { name: "Cerrar" })
    await page.keyboard.press("Tab")
    await expect(focusable).toBeFocused()
    await page.keyboard.press("Tab")
    await expect(trigger).toBeFocused()
    const menu = await open(page, trigger)
    await expectHost(menu, strategy, "Anidado")
    await expectColors(menu, strategy === "baseline" ? global : nested)
    await expect.poll(() => isTopmostAtBottom(menu)).toBe(true)
    await page.keyboard.press("F8")
    await expectColors(menu, strategy === "baseline" ? global : { ...nested, ...updated })
    await expect(dialogPanel).toHaveCSS("background-color", strategy === "baseline" ? global.background : updated.background)
    await page.keyboard.press("Escape")
    await expect(menu).toHaveCount(0)
    await expect(dialog).toBeVisible()
    await expect(trigger).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(dialog).toBeHidden()
    await expect(launch).toBeFocused()
    await expect(page.locator('[data-portal-scope="Ámbar"] > div').first()).toHaveCSS("background-color", amber.background)
  })

  test(`${strategy}: Popper tracks scroll and reveals the owner clipping boundary`, async ({ page }) => {
    await setup(page, strategy)
    const scroll = page.locator('[data-scroll-fixture="Select azul"]')
    const trigger = page.getByRole("combobox", { name: "Select azul" })
    await scroll.evaluate((element) => element.scrollIntoView({ block: "center" }))
    const menu = await open(page, trigger)
    await expect.poll(() => isTopmostAtBottom(menu)).toBe(true)
    // The opening animation offsets and scales the menu independently of Popper's wrapper.
    await expect.poll(() => menu.evaluate((element) =>
      element.getAnimations().some((animation) => animation.pending || animation.playState === "running")
    ), { message: "Select menu finishes opening before its initial geometry is measured" }).toBe(false)
    // Radix hides the trigger from the accessibility tree while the listbox is open.
    const anchorNode = scroll.locator('[data-slot="select-trigger"]')
    const before = await menu.boundingBox()
    const anchorBefore = await anchorNode.boundingBox()
    await scroll.evaluate((element) => { element.scrollTop = 8 })
    const anchor = await anchorNode.boundingBox()
    expect(anchorBefore.y - anchor.y).toBeCloseTo(8)
    await expect.poll(async () => Math.abs(before.y - (await menu.boundingBox()).y - 8)).toBeLessThanOrEqual(1)
    const content = await menu.boundingBox()
    expect(Math.abs(anchor.x - content.x)).toBeLessThan(3)
    expect(Math.abs(anchor.y + anchor.height - content.y)).toBeLessThan(8)
    expect(content.y + content.height).toBeGreaterThan((await scroll.boundingBox()).y + (await scroll.boundingBox()).height)
    await page.keyboard.press("Escape")
    await expect(menu).toHaveCount(0)

    await page.getByLabel("Recortar también el ámbito propietario").check()
    await scroll.evaluate((element) => element.scrollIntoView({ block: "center" }))
    await open(page, trigger)
    await expect.poll(() => isTopmostAtBottom(menu)).toBe(strategy !== "scoped")
    await page.keyboard.press("Escape")
    await expect(menu).toHaveCount(0)

    await page.getByRole("button", { name: "Abrir diálogo de contexto" }).press("Enter")
    const overlay = page.locator('[data-slot="dialog-overlay"]')
    await expect(overlay).toBeVisible()
    const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth)
    expect((await overlay.boundingBox()).width < viewportWidth).toBe(strategy === "scoped")
  })
}
