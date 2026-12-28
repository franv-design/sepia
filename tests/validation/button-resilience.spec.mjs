import { writeFile } from "node:fs/promises"
import { expect, test } from "@playwright/test"
import { readGeometry } from "./browser-measurements.mjs"

const section = '[aria-labelledby="resilience"]'
const cohort = (page, id) => page.locator(`[data-resilience="${id}"]`)
const actions = (page, id) => cohort(page, id).getByRole("button")
const contentControl = (page) => page.getByRole("combobox", { name: "Contenido" })
const sizeControl = (page) => page.getByRole("combobox", { name: /^Tama.o Maia$/ })

async function save(info, name, data) {
  const path = info.outputPath(`${name}.json`)
  await writeFile(path, JSON.stringify(data, null, 2))
  await info.attach(name, { path, contentType: "application/json" })
}

async function capture(info, name, locator) {
  const path = info.outputPath(`${name}.png`)
  await locator.screenshot({
    path,
    animations: "disabled",
    style: "nextjs-portal { display: none; }",
  })
  await info.attach(name, { path, contentType: "image/png" })
}

test.beforeEach(async ({ page }) => {
  await page.goto("/lab/button")
  await expect(page.locator(section)).toBeVisible()
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
})

test("004E conserva la geometría nominal en seis variantes y ocho tamaños", async ({ page }, info) => {
  const measurements = []
  for (const [content, sizes] of [
    ["both", { xs: 24, sm: 32, default: 36, lg: 40 }],
    ["icon", { "icon-xs": 24, "icon-sm": 32, icon: 36, "icon-lg": 40 }],
  ]) {
    await contentControl(page).selectOption(content)
    for (const [size, height] of Object.entries(sizes)) {
      await sizeControl(page).selectOption(size)
      for (let index = 0; index < 6; index++) {
        const fixed = await actions(page, "fixed").nth(index).evaluate(readGeometry)
        const fluid = await actions(page, "fluid").nth(index).evaluate(readGeometry)
        const relative = ({ rect, label, icons }) => [label, ...icons].filter(Boolean)
          .map(({ x, y, width, height }) => [x - rect.x, y - rect.y, width, height])
        measurements.push({ size, index, fixed, fluid })
        expect.soft(fluid.rect.height).toBe(height)
        expect.soft(fluid.rect.width).toBe(fixed.rect.width)
        expect.soft(relative(fluid)).toEqual(relative(fixed))
        expect.soft(fluid.typography).toEqual(fixed.typography)
        expect.soft(fluid.gapAndPadding).toEqual(fixed.gapAndPadding)
      }
    }
  }
  await save(info, "nominal", measurements)
})

function fit(list) {
  const bounds = list.getBoundingClientRect()
  const buttons = [...list.querySelectorAll("button")].map((button) => {
    const box = button.getBoundingClientRect()
    const label = button.querySelector("[data-label]")
    const range = document.createRange()
    range.selectNodeContents(label)
    const lines = [...range.getClientRects()]
    return {
      width: box.width, height: box.height, lines: lines.length,
      labelLineHeight: getComputedStyle(label).lineHeight,
      withinList: box.left >= bounds.left && box.right <= bounds.right &&
        box.top >= bounds.top && box.bottom <= bounds.bottom,
      labelWithinButton: lines.every((line) => line.left >= box.left && line.right <= box.right &&
        line.top >= box.top && line.bottom <= box.bottom),
    }
  })
  return { overflow: list.scrollWidth - list.clientWidth, buttons }
}

test("004E reflow predeterminado con texto largo, ajustes separados y estrés combinado", async ({ page }, info) => {
  const measurements = []
  const zoom = page.getByLabel(/Texto al 200%/)
  const spacing = page.getByLabel(/Espaciado de texto personalizado/)
  await contentControl(page).selectOption("long")
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 900 })
    for (const size of ["xs", "sm", "default", "lg"]) {
      await sizeControl(page).selectOption(size)
      for (const [scaled, spaced] of [[false, false], [true, false], [false, true], [true, true]]) {
        await zoom.setChecked(scaled)
        await spacing.setChecked(spaced)
        const fluid = await cohort(page, "fluid").locator("ul").evaluate(fit)
        const hierarchy = await page.locator('[aria-labelledby="hierarchy"] ul').evaluate(fit)
        const live = await page.locator('[aria-labelledby="live"] [data-layout="adaptive"]').evaluate(fit)
        const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth)
        measurements.push({ width, size, scaled, spaced, fluid, hierarchy, live, pageWidth })
        const context = `${width}/${size}/${scaled}/${spaced}`
        expect.soft(pageWidth, context).toBe(width)
        for (const [region, row] of Object.entries({ fluid, hierarchy, live })) {
          expect.soft(row.overflow, `${context}/${region}`).toBe(0)
          expect.soft(row.buttons.every(({ withinList, labelWithinButton }) => withinList && labelWithinButton), `${context}/${region}`).toBe(true)
        }
        if (width === 320 && scaled && spaced) {
          expect.soft(fluid.buttons[0].lines, context).toBeGreaterThan(1)
        }
      }
    }
  }
  await save(info, "reflow-comparison", measurements)
  await capture(info, "320-reflow-comparison", page.locator("[class*='resilienceComparisons']"))
  await capture(info, "320-fluid-actions", cohort(page, "fluid"))
  await expect(page.getByLabel("Reproducir la composición original de 004C")).not.toBeChecked()
  const buttons = page.locator('[aria-labelledby="hierarchy"]').getByRole("button")
  await buttons.first().focus()
  const resting = await buttons.first().evaluate(readGeometry)
  await page.keyboard.down("Space")
  const pressed = await buttons.first().evaluate(readGeometry)
  expect(pressed.rect).toEqual(resting.rect)
  expect(pressed.label.y - resting.label.y).toBe(1)
  await page.keyboard.up("Space")
  for (let index = 1; index < 6; index++) {
    await page.keyboard.press("Tab")
    await expect(buttons.nth(index)).toBeFocused()
    await expect(buttons.nth(index)).toBeInViewport()
    await page.keyboard.press("Enter")
  }
  await expect(page.locator('[aria-labelledby="hierarchy"] output')).toHaveText(/Activaciones: 6/)
})

test("004E comprueba la reserva de foco y el feedback predeterminado de Link icon-only", async ({ page }, info) => {
  const focus = page.locator('[aria-labelledby="focus-check"]')
  const track = focus.getByRole("group")
  const first = track.getByRole("button").first()
  const clip = focus.getByLabel(/Recortar el indicador/)
  const reserve = focus.getByLabel(/Reservar espacio/)
  await expect(reserve).toBeChecked()
  await reserve.uncheck()
  await clip.check()
  await page.keyboard.press("Tab")
  await expect(first).toBeFocused()
  const outline = await first.evaluate(readGeometry)
  expect(outline.outline).toEqual(["solid", "2px", "rgb(0, 101, 179)", "2px"])
  await capture(info, "focus-without-clearance", track)
  await reserve.check()
  await clip.focus()
  await page.keyboard.press("Tab")
  await expect(first).toBeFocused()
  expect((await first.evaluate(readGeometry)).outline).toEqual(outline.outline)
  const clearance = await track.evaluate((node) => {
    const outer = node.getBoundingClientRect()
    const [first, second] = [...node.querySelectorAll("button")].map((button) => button.getBoundingClientRect())
    return [first.left - outer.left, first.top - outer.top, outer.bottom - first.bottom, second.left - first.right]
  })
  expect(clearance).toEqual([4, 4, 4, 5])
  await capture(info, "focus-with-clearance", track)
  await page.keyboard.press("Tab")
  await expect(track.getByRole("button").last()).toBeFocused()
  await page.keyboard.press("Shift+Tab")
  await expect(first).toBeFocused()

  const links = page.locator('[aria-labelledby="link-press"]')
  const rows = []
  for (const reducedMotion of ["no-preference", "reduce"]) {
    await page.emulateMedia({ reducedMotion, forcedColors: reducedMotion === "reduce" ? "active" : "none" })
    for (const [index, button] of (await links.getByRole("button").all()).entries()) {
      await button.scrollIntoViewIfNeeded()
      await page.keyboard.press("Tab")
      await button.focus()
      const resting = await button.evaluate(readGeometry)
      await page.keyboard.down("Space")
      const pressed = await button.evaluate(readGeometry)
      rows.push({ reducedMotion, index, resting, pressed })
      expect(pressed.active).toBe(true)
      expect(pressed.rect).toEqual(resting.rect)
      expect(pressed.outline).toEqual(resting.outline)
      expect(pressed.icons[0].y - resting.icons[0].y).toBe(index && reducedMotion === "no-preference" ? 1 : 0)
      if (index && reducedMotion === "no-preference") await capture(info, "link-icon-active", links)
      await page.keyboard.up("Space")
    }
  }
  await save(info, "link-and-focus", { clearance, rows })
})

test("004E sondea targets nativos y ampliados, separación y activación en los bordes", async ({ page }, info) => {
  const rows = []
  for (const track of await page.locator("[data-target-mode]").all()) {
    await track.scrollIntoViewIfNeeded()
    const measurement = await track.evaluate((node) => {
      const buttons = [...node.querySelectorAll("button")]
      const rects = buttons.map((button) => button.getBoundingClientRect())
      const centers = rects.map((rect) => [rect.x + rect.width / 2, rect.y + rect.height / 2])
      const samples = rects.map((rect, index) => {
        const [cx, cy] = centers[index]
        const [otherX, otherY] = centers[1 - index]
        const owns = (x, y) => document.elementFromPoint(x, y)?.closest("button") === buttons[index]
        let pixels = 0
        let closestToNeighbor = Infinity
        for (let x = rect.left - 3.5; x < rect.right + 4; x++) {
          for (let y = rect.top - 3.5; y < rect.bottom + 4; y++) {
            if (!owns(x, y)) continue
            pixels++
            closestToNeighbor = Math.min(closestToNeighbor, Math.hypot(x - otherX, y - otherY))
          }
        }
        return {
          width: rect.width, height: rect.height, sampledArea: pixels, closestToNeighbor,
          square24: [-11.9, 0, 11.9].every((x) => [-11.9, 0, 11.9].every((y) => owns(cx + x, cy + y))),
          outside: { x: index ? rect.right + 1 : rect.left - 1, y: cy },
        }
      })
      return {
        mode: node.dataset.targetMode, size: node.closest("[data-target-size]").dataset.targetSize,
        centerDistance: Math.hypot(centers[0][0] - centers[1][0], centers[0][1] - centers[1][1]),
        gap: rects[1].left - rects[0].right,
        midpoint: { x: (rects[1].left + rects[0].right) / 2, y: centers[0][1] },
        samples,
      }
    })
    rows.push(measurement)
    if (measurement.mode === "expanded") {
      expect(measurement.gap - 4).toBeGreaterThan(0)
      const native = rows.find(({ size, mode }) => size === measurement.size && mode === "spaced")
      expect(measurement.samples.map(({ width, height }) => [width, height]))
        .toEqual(native.samples.map(({ width, height }) => [width, height]))
      for (const [index, { outside, square24 }] of measurement.samples.entries()) {
        expect(square24).toBe(true)
        await page.mouse.click(outside.x, outside.y)
        await expect(page.locator("[data-resilience-output]")).toHaveText(index ? /^Siguiente/ : /^Anterior/)
      }
      const feedback = page.locator("[data-resilience-output]")
      const count = await feedback.textContent()
      await page.mouse.click(measurement.midpoint.x, measurement.midpoint.y)
      await expect(feedback).toHaveText(count, { useInnerText: false })
    } else {
      expect(measurement.samples.every(({ square24 }) => !square24)).toBe(true)
      expect(measurement.centerDistance).toBeGreaterThan(24)
      expect(measurement.samples.every(({ closestToNeighbor }) => closestToNeighbor > 12)).toBe(true)
    }
  }
  await save(info, "pointer-targets", rows)
  expect(rows.filter(({ mode }) => mode === "dense").every(({ gap }) => gap - 4 < 0)).toBe(true)
  await capture(info, "icon-xs-targets", page.locator('[data-target-size="icon-xs"]'))
})
