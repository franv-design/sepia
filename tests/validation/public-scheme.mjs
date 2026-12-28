import { expect } from "@playwright/test"

export async function chooseScheme(page, dark) {
  const trigger = page.getByRole("banner").getByRole("button")
  await trigger.click()
  const name = dark ? /^(Dark|Oscuro)$/ : /^(Light|Claro)$/
  await page.getByRole("dialog").getByRole("radio", { name }).click()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await expect(page.locator("#top")).toHaveCSS("color-scheme", dark ? "dark" : "light")
}
