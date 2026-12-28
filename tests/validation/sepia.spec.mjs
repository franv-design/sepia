import { test, expect } from "@playwright/test"
import { readFile } from "node:fs/promises"
import { generate } from "../../app/lab/sepia/engine"
import {
  initial,
  parseConfig,
  presets,
  parameters,
  ranges,
} from "../../app/lab/sepia/config"

test("bounded, deterministic geometry", () => {
  const large = { ...initial, width: 4096, height: 4096 }
  expect(generate(large).length).toBeGreaterThan(
    generate({ ...large, density: 500 }).length
  )
  const signatures = new Set()
  for (const preset of Object.values(presets)) {
    const c = { ...initial, ...preset }
    const result = JSON.stringify(generate(c))
    expect(JSON.stringify(generate(parseConfig(JSON.stringify(c))))).toBe(
      result
    )
    signatures.add(result)
  }
  expect(signatures.size).toBe(3)
  for (const index of [1, 2]) {
    const c = { ...initial, width: 4096, height: index === 1 ? 128 : 4096 }
    for (const key of parameters) c[key] = ranges[key][index]
    const cells = generate(c)
    expect(cells.length).toBeLessThan(4400)
    expect(JSON.stringify(cells)).not.toContain("null")
  }
  for (const patch of [
    { version: 4 },
    { width: 0 },
    { seed: -1 },
    { density: 99999 },
    { foreground: "url(x)" },
  ])
    expect(() =>
      parseConfig(JSON.stringify({ ...initial, ...patch }))
    ).toThrow()
})

test("keyboard, preferences, configuration and downloads", async ({ page }) => {
  await page.goto("/lab/sepia")
  const art = page.locator("main").getByRole("img")
  await expect(art).toBeVisible()
  await page.waitForFunction(() =>
    document.querySelector("[role=combobox]")?.textContent.includes("Mottle")
  )
  const box = await art.boundingBox()
  expect(box.width / box.height).toBeCloseTo(16 / 9)
  expect(box.width).toBeGreaterThan(650)
  const slider = page.getByRole("slider").first()
  await slider.focus()
  await slider.press("ArrowRight")
  await expect(slider).toBeFocused()
  await expect(slider).toHaveCSS("outline-style", "solid")
  await expect(slider).toHaveValue("2300")
  await page.getByText("Interface preferences").click()
  for (const name of ["High Contrast", "Low Cognitive Load", "Reduce motion"])
    await page.getByLabel(name).check()
  await expect(
    page.locator(
      "main[data-contrast=high][data-legibility=enhanced][data-motion=reduce]"
    )
  ).toBeVisible()
  await page.getByRole("spinbutton", { name: "Width" }).fill("720")
  await page.getByLabel("Transparent background").check()
  await expect(art).toHaveAttribute("width", "720")
  await page.getByText("Configuration", { exact: true }).click()
  await page.getByText("Save locally").click()
  await page.getByRole("button", { name: "Generate variation" }).click()
  await page.getByText("Restore local").click()
  await expect(page.getByRole("spinbutton", { name: "Seed" })).toHaveValue(
    "2417"
  )
  for (const format of ["SVG", "PNG", "JSON"]) {
    if (format !== "SVG") {
      await page.getByRole("combobox").nth(1).click()
      await page.getByRole("option", { name: format }).click()
    }
    const waiting = page.waitForEvent("download", { timeout: 8000 })
    await page.getByRole("button", { name: "Export" }).click()
    const file = await readFile(await (await waiting).path())
    if (format === "SVG") {
      expect(file.toString().slice(0, 1200)).toMatch(/#0c0a08/i)
      expect(file.toString()).not.toMatch(/var\(|<rect/)
    } else if (format === "PNG") {
      expect([file.readUInt32BE(16), file.readUInt32BE(20)]).toEqual([720, 810])
    } else
      expect(parseConfig(file.toString())).toMatchObject({
        width: 720,
        density: 2300,
        transparent: true,
      })
  }
  await page.setViewportSize({ width: 360, height: 740 })
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(360)
})

import { appearance } from "../../app/lab/sepia/config"
import { pigmentFor } from "../../app/lab/sepia/appearance"

test("v1 migration, independent seeded paint", () => {
  const old = { ...initial, version: 1, foreground: "sea-500" }
  for (const key of Object.keys(appearance)) delete old[key]
  const migrated = parseConfig(JSON.stringify(old))
  expect(migrated.palette).toEqual([{ color: "sea-500", weight: 1 }])
  expect(migrated.version).toBe(3)
  expect(
    parseConfig(
      JSON.stringify({
        ...initial,
        version: 2,
        blurRadius: 24,
        blurVariation: 100,
        blurMode: "Individual",
      })
    )
  ).toEqual(initial)
  for (const palette of [
    [],
    Array(7).fill(initial.palette[0]),
    [{ color: "sea-500", weight: 0 }],
  ]) {
    expect(() => parseConfig(JSON.stringify({ ...initial, palette }))).toThrow()
  }
  for (const preset of Object.values(presets)) {
    const base = { ...initial, ...preset }
    const cells = generate(base)
    const signatures = new Set()
    for (const distribution of ["Random", "Activation", "Spatial"]) {
      const c = {
        ...base,
        distribution,
        palette: [...base.palette, ...migrated.palette],
      }
      expect(JSON.stringify(generate(c))).toBe(JSON.stringify(cells))
      const colors = cells.map(pigmentFor(c))
      expect(new Set(colors).size).toBe(2)
      expect(colors).toEqual(
        cells.map(
          pigmentFor(parseConfig(JSON.stringify({ ...c, intensity: 0 })))
        )
      )
      signatures.add(colors.join())
    }
    expect(signatures.size).toBe(3)
  }
})

test("sharp contours, gradient and standalone files", async ({ page }) => {
  await page.goto("/lab/sepia")
  const art = page.locator("main svg[role=img]")
  await expect(art).toBeVisible()
  await expect(art.locator("filter")).toHaveCount(0)
  await page.getByRole("spinbutton", { name: "Width" }).fill("480")
  await page.getByRole("spinbutton", { name: "Height" }).fill("360")
  await expect(art).toHaveAttribute("height", "360")
  const paths = () =>
    art
      .locator("path")
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("d")))
  const original = await paths()
  await page.getByText("Add pigment").click()
  const choose = async (label, name) => {
    await page.getByRole("combobox", { name: label }).click()
    await page.getByRole("option", { name, exact: true }).click()
  }
  await choose("Color distribution", "Spatial")
  await page.getByRole("slider", { name: "Color clustering" }).press("End")
  await expect(page.getByText("Edge Definition")).toHaveCount(0)
  await choose("Color distribution", "Gradient")
  await expect(art.locator("stop")).toHaveCount(2)
  expect(await paths()).toEqual(original)

  const download = async () => {
    const pending = page.waitForEvent("download")
    await page.getByRole("button", { name: "Export" }).click()
    return readFile(await (await pending).path())
  }
  const svg = (await download()).toString()
  expect(svg.includes("var(")).toBe(false)
  expect(svg.includes("feGaussianBlur")).toBe(false)
  expect(svg.includes("#0065b3")).toBe(true)
  const external = await page.context().newPage()
  await external.goto(
    "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64")
  )
  await expect(external.locator("svg")).toBeVisible()
  await external.close()
  await choose("File type", "PNG")
  const png = await download()
  expect(png.readUInt32BE(16)).toBe(480)
  await choose("File type", "JSON")
  const config = parseConfig((await download()).toString())
  expect(config).toMatchObject({
    version: 3,
    distribution: "Gradient",
  })
  await page.getByText("Remove pigment 2").click()
  await expect(art.locator("stop")).toHaveCount(0)
  await page.getByText("Configuration", { exact: true }).click()
  await page.locator("textarea").fill(JSON.stringify(config))
  await page.getByText("Load JSON").click()
  await expect(art.locator("stop")).toHaveCount(2)
  expect(await paths()).toEqual(original)
})

test("pattern families share settings and remember their own grouping", async ({
  page,
}) => {
  await page.goto("/lab/sepia")
  await page.getByText("Configuration", { exact: true }).click()
  const source = page.locator("textarea")
  const base = {
    ...initial,
    seed: 445105922,
    density: 1700,
    size: 6,
    scale: 395,
    clustering: 69,
    breaks: 54,
    transparent: true,
    contrast: 100,
  }
  await source.fill(JSON.stringify(base))
  await page.getByText("Load JSON", { exact: true }).click()
  for (const preset of ["Uniform", "Disruptive", "Mottle"]) {
    await page.getByRole("combobox").first().click()
    await page.getByRole("option", { name: preset, exact: true }).click()
    await page.getByText("Copy current JSON").click()
    const { scale, clustering, breaks } =
      preset === base.preset ? base : presets[preset]
    expect(JSON.parse(await source.inputValue())).toEqual({
      ...base,
      preset,
      scale,
      clustering,
      breaks,
    })
  }
})
