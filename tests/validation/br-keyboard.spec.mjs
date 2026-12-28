import { expect, test } from "@playwright/test"

test("D and d preserve the public light scheme and system preferences inside and outside the composer", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "dark"))
  await page.goto("/demo")
  const trigger = page.getByRole("button", { name: "Preferencias", exact: true })
  const message = page.getByRole("textbox", { name: "Mensaje", exact: true })
  const root = page.locator("html")
  for (const scheme of ["light", "dark"]) {
    await page.emulateMedia({colorScheme:scheme})
    await expect(root).not.toHaveClass(/\bdark\b/)
    const stored = () => page.evaluate(() => localStorage.getItem("theme"))
    const initial = await stored()
    await expect(page.locator("[data-structured]")).toHaveAttribute("data-standard-light","")
    await message.fill("")
    for (const target of [trigger, message]) {
      await target.focus()
      for (const key of ["d", "D"]) {
        await page.keyboard.press(key)
        await expect(root).not.toHaveClass(/\bdark\b/)
        expect(await stored()).toBe(initial)
      }
    }
    await expect(message).toHaveValue("dD")
  }
})

test("both Spanish Dialog closes restore keyboard focus", async ({ page }) => {
  await page.goto("/doc")
  const trigger = page.getByRole("button", { name: "Abrir diálogo" })
  const dialog = page.getByRole("dialog")
  const cancel = dialog.getByRole("button", { name: "Cancelar", exact: true })
  const close = dialog.getByRole("button", { name: "Cerrar", exact: true })
  for (const [button, key] of [
    [cancel, "Enter"],
    [close, "Space"],
    [cancel, "Escape"],
  ]) {
    await trigger.press("Enter")
    await expect(cancel).toBeVisible()
    await expect(close).toBeVisible()
    await button.press(key)
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  }
})
