import { chromium, expect } from "@playwright/test"
import { mkdir } from "node:fs/promises"
import { resolve } from "node:path"

const baseURL = process.env.BUTTON_BASE_URL || "http://127.0.0.1:3000"
const output = resolve("docs/img/demo")
const viewport = { width: 1440, height: 1000 }
const draft = "¿Qué material necesitamos para el taller?"
const variants = [
  { name: "standard-light", contrast: "standard", structured: false, dark: false },
  { name: "high-contrast-light", contrast: "high", structured: false, dark: false },
  { name: "structured-clarity-light", contrast: "standard", structured: true, dark: false },
  { name: "standard-dark", contrast: "standard", structured: false, dark: true },
]

await mkdir(output, { recursive: true })
const browser = await chromium.launch({
  channel: process.env.BUTTON_BROWSER_CHANNEL || undefined,
})

try {
  for (const variant of variants) {
    // Each image starts with the same local conversation and fresh session.
    const context = await browser.newContext({
      viewport,
      deviceScaleFactor: 2,
      colorScheme: "light",
      reducedMotion: "reduce",
    })
    try {
      await context.addInitScript(() =>
        localStorage.setItem("sepia.language", "es")
      )
      const page = await context.newPage()
      await page.goto(new URL("/demo/chat", baseURL).href)
      await expect(page.getByRole("heading", { name: "Chat de planificación" })).toBeVisible()
      const workspace = page.locator("[data-structured]").first()
      const region = page.getByRole("region", { name: "Mensajes" })
      const message = page.getByRole("textbox", { name: "Mensaje" })
      await expect(region.getByRole("group", { name: "Acciones de respuesta" })).toBeVisible()
      await message.fill(draft)

      if (variant.contrast === "high" || variant.structured || variant.dark) {
        const open = page.getByRole("button", { name: "Preferencias", exact: true })
        await open.click()
        const dialog = page.getByRole("dialog", { name: "Preferencias globales" })
        if (variant.contrast === "high")
          await dialog.getByRole("radio", { name: "High Contrast", exact: true }).click()
        if (variant.structured)
          await dialog.getByRole("radiogroup", { name: "Structured Clarity" })
            .getByRole("radio", { name: "Activada", exact: true }).click()
        if (variant.dark)
          await dialog.getByRole("radio", { name: "Oscuro", exact: true }).click()
        await dialog.getByRole("button", { name: "Cerrar preferencias" }).click()
        await expect(dialog).toBeHidden()
      }

      await expect(workspace).toHaveAttribute("data-structured", String(variant.structured))
      await expect(workspace).toHaveAttribute("data-contrast", variant.contrast)
      if (variant.dark)
        await expect(page.locator("html")).toHaveAttribute("data-adaptive-scheme", "dark")
      else
        await expect(page.locator("html")).not.toHaveAttribute("data-adaptive-scheme", "dark")
      await expect(message).toHaveValue(draft)
      await page.evaluate(async () => {
        await document.fonts.ready
        window.scrollTo(0, 0)
      })
      await region.evaluate((el) => { el.scrollTop = 0 })
      await page.mouse.move(0, 0)
      await expect(region.getByRole("group", { name: "Acciones de respuesta" })).toBeInViewport({ ratio: 1 })
      const file = resolve(output, `demo-${variant.name}.png`)
      await page.screenshot({ path: file, animations: "disabled", scale: "device" })
      console.log(file)
    } finally {
      await context.close()
    }
  }
} finally {
  await browser.close()
}
